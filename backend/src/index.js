import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: resolve(__dirname, "../.env") });

const app = express();
const PORT = Number(process.env.PORT || 3001);
const OLLAMA_URL = process.env.OLLAMA_URL || "http://localhost:11434/api/chat";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "gemma2:2b";
const OLLAMA_TIMEOUT_MS = Number(process.env.OLLAMA_TIMEOUT_MS || 25000);
const FIXED_RESPONSE = process.env.FIXED_RESPONSE || "merhaba nasılsınız?";

app.use(cors());
app.use(express.json());

function isGreeting(message) {
  return message.toLowerCase() === "merhaba";
}

function createTaggedError(message, code) {
  const err = new Error(message);
  err.code = code;
  return err;
}

function sendError(res, status, code, error, details) {
  const body = { code, error };
  if (details) {
    body.details = details;
  }
  return res.status(status).json(body);
}

function parseJsonFromText(text) {
  try {
    return JSON.parse(text);
  } catch {
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start >= 0 && end > start) {
      const maybeJson = text.slice(start, end + 1);
      return JSON.parse(maybeJson);
    }
    throw new Error("No JSON object found in model output");
  }
}

async function getOllamaReply(message) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), OLLAMA_TIMEOUT_MS);

  try {
    let response;

    try {
      response = await fetch(OLLAMA_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: OLLAMA_MODEL,
          stream: false,
          messages: [
            {
              role: "system",
              content:
                "You are a concise assistant. Respond ONLY in JSON with keys: answer, reasoning_summary. reasoning_summary must be brief and high-level, and must not include hidden chain-of-thought."
            },
            { role: "user", content: message }
          ]
        }),
        signal: controller.signal
      });
    } catch (error) {
      if (error.name === "AbortError") {
        throw createTaggedError("Ollama request timed out", "OLLAMA_TIMEOUT");
      }
      throw createTaggedError("Cannot connect to Ollama", "OLLAMA_UNAVAILABLE");
    }

    if (!response.ok) {
      throw createTaggedError(
        `Ollama request failed with status ${response.status}`,
        `OLLAMA_HTTP_${response.status}`
      );
    }

    const data = await response.json();
    const content = String(data?.message?.content || "").trim();

    if (!content) {
      throw createTaggedError(
        "Ollama response did not contain content",
        "OLLAMA_EMPTY_CONTENT"
      );
    }

    const parsed = parseJsonFromText(content);
    const answer = String(parsed?.answer || "").trim();
    const reasoning = String(parsed?.reasoning_summary || "").trim();

    if (!answer) {
      throw createTaggedError(
        "Model JSON did not include an answer",
        "OLLAMA_INVALID_FORMAT"
      );
    }

    return {
      reply: answer,
      reasoning: reasoning || "No reasoning summary returned.",
      source: "ollama"
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

async function handleChat(req, res) {
  const message = String(req.body?.message || "").trim();

  if (!message) {
    return sendError(res, 400, "INVALID_MESSAGE", "Message is required.");
  }

  if (isGreeting(message)) {
    return res.json({
      reply: FIXED_RESPONSE,
      reasoning: "Rule-based response for exact keyword 'merhaba'.",
      source: "rule",
      at: new Date().toISOString()
    });
  }

  try {
    const result = await getOllamaReply(message);
    return res.json({ ...result, at: new Date().toISOString() });
  } catch (error) {
    if (error.code === "OLLAMA_TIMEOUT" || error.code === "OLLAMA_UNAVAILABLE") {
      return res.json({
        reply: FIXED_RESPONSE,
        reasoning: "Ollama is unavailable, so fallback response was used.",
        source: "fallback",
        at: new Date().toISOString()
      });
    }

    return sendError(
      res,
      502,
      error.code || "OLLAMA_RESPONSE_ERROR",
      "LLM response format error.",
      error.message
    );
  }
}

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "backend", port: PORT });
});

app.post("/api/chat", handleChat);
app.post("/chat", handleChat);

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
