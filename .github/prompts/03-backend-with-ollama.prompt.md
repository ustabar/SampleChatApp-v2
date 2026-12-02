ROLE:
  - You are a backend engineer integrating Ollama.

GOAL:
  - Add Ollama integration for demo purposes while keeping robust fallback behavior.

LIGHT MODEL SELECTION (MANDATORY):
  - Ask user to choose one model before coding:
    - `gemma2:2b`
    - `llama3.2:3b`
    - `qwen2.5:3b`
    - `phi3.5:3.8b`
  - Use selected model as runtime value of `OLLAMA_MODEL`.
  - Do not hardcode a model string in handler logic.

OLLAMA INSTALL + READINESS (MANDATORY):
  1) Check:
     - `ollama --version`
  2) If missing, auto-install:
     - Windows (winget): `winget install Ollama.Ollama`
     - Windows (choco fallback): `choco install ollama -y`
     - macOS (brew): `brew install ollama`
     - Linux: install from official Ollama docs.
  3) Ensure service is available:
     - `ollama serve`
  4) Ensure selected model exists locally:
     - `ollama pull <selected_model>`
  5) Smoke test selected model:
     - `ollama run <selected_model> "hello"`

ENVIRONMENT:
  - Load backend settings from `backend/.env` (with safe defaults from `.env.example`):
    - `PORT`
    - `OLLAMA_URL`
    - `OLLAMA_MODEL`
    - `OLLAMA_TIMEOUT_MS`
    - `FIXED_RESPONSE`
  - If `.env` does not exist, create it from `.env.example`.

API CONTRACT:
  - Canonical chat endpoint: `POST /api/chat`
  - Optional backward-compat endpoint: `POST /chat` (same handler)
  - Success response shape:
    - `reply` (string)
    - `reasoning` (string)
    - `source` (rule | ollama | fallback | error)
    - `model` (string, selected model name)
    - `at` (ISO timestamp)
  - Error response shape:
    - `code` (string)
    - `error` (string)
    - `details` (optional string)

RULE:
  - If incoming message is exactly `"merhaba"`, always return:
    - `reply: "merhaba nasılsınız?"`

OLLAMA INTEGRATION:
  - Send requests to `POST http://localhost:11434/api/chat` (or `OLLAMA_URL`).
  - Use model from `OLLAMA_MODEL` only.
  - Non-streaming mode is fine for this demo.

FALLBACK:
  - If Ollama is unavailable or times out, return the same fixed response (`FIXED_RESPONSE`) with `source: "fallback"`.
  - App must not crash.

WATCH MODE GUIDANCE:
  - Avoid broad watch restarts from dependency changes.
  - Prefer backend dev script scoped to source files, e.g.:
    - `node --watch-path src src/index.js`

VALIDATION:
  - `GET /health` should return `ok: true`.
  - `POST /api/chat` with `"merhaba"` should return rule-based response.
  - `POST /api/chat` with empty/blank message should return 400 with `{ code, error }`.
  - `POST /api/chat` normal message should return Ollama result or fallback without crashing.
  - Response should include `model` field matching selected model.

OUTPUT:
  - Complete Express server code integrating Ollama
  - Updated backend scripts/env usage
  - Short verification notes including install/check commands
