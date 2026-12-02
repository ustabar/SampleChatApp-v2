import { useMemo, useState } from "react";
import MessageInput from "./MessageInput";
import MessageList from "./MessageList";
import "./chat.css";

const API_URL = import.meta.env.VITE_API_URL || "/api/chat";

function createMessage(role, text, extras = {}) {
  return {
    id: crypto.randomUUID(),
    role,
    text,
    reasoning: extras.reasoning || "",
    source: extras.source || ""
  };
}

export default function ChatPage() {
  const [messages, setMessages] = useState([
    createMessage("bot", "Hello. I can show a brief reasoning summary.", {
      reasoning: "Initial assistant greeting.",
      source: "system"
    })
  ]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);

  const title = useMemo(() => "Live Chat", []);

  async function sendMessage() {
    const trimmed = draft.trim();
    if (!trimmed || loading) {
      return;
    }

    const userMessage = createMessage("user", trimmed);
    setMessages((prev) => [...prev, userMessage]);
    setDraft("");
    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: trimmed })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const reason =
          typeof errorData.details === "string"
            ? errorData.details
            : "Backend request failed.";

        setMessages((prev) => [
          ...prev,
          createMessage("bot", "LLM response could not be parsed.", {
            reasoning: reason,
            source: "error"
          })
        ]);
        return;
      }

      const data = await response.json();
      const answer =
        typeof data.reply === "string"
          ? data.reply
          : "No valid reply received from backend.";
      const reasoning =
        typeof data.reasoning === "string" ? data.reasoning : "";
      const source = typeof data.source === "string" ? data.source : "";

      setMessages((prev) => [
        ...prev,
        createMessage("bot", answer, { reasoning, source })
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        createMessage("bot", "Cannot reach backend endpoint.", {
          reasoning: "Network or server connectivity issue.",
          source: "error"
        })
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="chat-page">
      <div className="bg-glow bg-glow-a" aria-hidden="true" />
      <div className="bg-glow bg-glow-b" aria-hidden="true" />

      <section className="chat-shell">
        <header className="chat-header">
          <div className="avatar">C</div>
          <div>
            <h1>{title}</h1>
            <p>Online now</p>
          </div>
        </header>

        <MessageList messages={messages} />

        <MessageInput
          value={draft}
          onChange={setDraft}
          onSend={sendMessage}
          loading={loading}
        />
      </section>
    </main>
  );
}
