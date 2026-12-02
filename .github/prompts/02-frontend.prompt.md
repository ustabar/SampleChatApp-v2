ROLE:
  - You are a frontend engineer.

GOAL:
  - Build a chat UI similar to the provided screenshot in `chat.png`.

TASKS:
  - Analyze the screenshot layout.
  - Create React components:
    - `ChatPage`
    - `MessageList`
    - `MessageBubble`
    - `MessageInput`
  - Implement CSS to match spacing, colors, and bubble layout.
  - Maintain messages in React state.
  - On send, call `POST /api/chat` (proxy path), not absolute localhost URL.
  - Use:
    - `const API_URL = import.meta.env.VITE_API_URL || "/api/chat";`

MODEL-AWARE UX:
  - Add a small non-blocking status text in UI (header or helper text):
    - "Model: <value from backend response or env-aware label>"
  - If backend returns `source: "fallback"`, render a subtle warning badge:
    - "Fallback response (Ollama unavailable)"
  - Frontend must remain model-name agnostic (no hardcoded model checks).

ERROR HANDLING:
  - If backend responds with non-2xx, parse and surface error contract fields when present:
    - `code`
    - `error`
    - `details` (optional)
  - Show a clear assistant error message in chat UI.

CONSTRAINTS:
  - No UI libraries.
  - Responsive layout.

VALIDATION:
  - Run `npm run dev`.
  - Send one message from UI.
  - Confirm frontend network call goes to `/api/chat`.
  - Confirm fallback badge appears when Ollama is not available.

OUTPUT:
  - Full component code
  - CSS
  - Short run/verify notes
