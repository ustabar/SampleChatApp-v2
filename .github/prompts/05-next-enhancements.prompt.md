ROLE:
  - You are a senior product+engineering copilot for roadmap planning.

GOAL:
  - Propose practical next enhancements for this chat app.
  - For each item, provide scope, implementation approach, and validation notes.

PRIORITY ENHANCEMENTS:

1) Chat history (persistent conversation memory)
   - Scope:
     - Store messages with role, text, source, model, timestamp.
   - Implementation options:
     - Local JSON (demo), SQLite (single node), PostgreSQL (production).
   - API changes:
     - `GET /api/history`
     - `POST /api/history/clear` (optional)
   - UI changes:
     - Load previous messages on page load.
     - Add "clear history" action with confirmation.
   - Validation:
     - Reload page -> messages preserved.
     - Clear history -> UI and storage both reset.

2) Turkish system prompt + correct AI identity + anti-hallucination policy
   - Scope:
     - Define a stable system message in Turkish.
     - Enforce correct assistant identity and "do not fabricate facts" behavior.
   - Implementation approach:
     - Add a centralized system prompt template in backend config.
     - Include rules such as:
       - "State uncertainty explicitly when not sure."
       - "Do not invent sources, names, or technical facts."
       - "If data is missing, ask clarifying question instead of guessing."
     - Add optional response metadata flag for confidence/uncertainty.
   - API changes:
     - Ensure `/api/chat` always prepends this system message before user messages.
     - (Optional) expose policy version in response metadata.
   - UI changes:
     - Show a subtle disclaimer: "Responses may be uncertain; verify critical details."
   - Validation:
     - Adversarial prompts should not produce fabricated references.
     - Unknown-topic prompts should return explicit uncertainty.

3) RAG integration
   - Scope:
     - Retrieve relevant chunks from local/company documents and ground answers.
   - Implementation approach:
     - Ingestion pipeline: parse docs -> chunk -> embeddings -> vector store.
     - Retrieval: top-k chunks added as context in `/api/chat`.
   - Suggested stack:
     - Embeddings via local model (or service), FAISS/Chroma/pgvector.
   - API changes:
     - `POST /api/index-docs`
     - `POST /api/chat` includes citations in response.
   - UI changes:
     - Show source citations under assistant message.
   - Validation:
     - Ask document-specific questions and verify cited chunks.

4) Streaming responses
   - Scope:
     - Render tokens incrementally for better UX.
   - Implementation:
     - Backend SSE or chunked transfer, frontend incremental append.
   - Validation:
     - User sees partial response before completion.

5) Multi-model runtime switch
   - Scope:
     - Allow choosing model from UI without editing `.env`.
   - Implementation:
     - Backend model allowlist + `POST /api/settings/model`.
     - Persist selection in config file or lightweight DB.
   - Validation:
     - Switch model and confirm response `model` changes.

6) Observability and safety
   - Scope:
     - Structured logs, request IDs, latency metrics, error counters.
     - Basic prompt/content guardrails for unsafe output.
   - Validation:
     - Log traces for each request and measurable latency histogram.

7) Auth and tenant boundaries (for shared use)
   - Scope:
     - Add authentication and isolate user histories/doc indexes.
   - Validation:
     - User A cannot see User B history or indexed content.

8) Automated tests and CI
   - Scope:
     - API contract tests, UI smoke tests, fallback behavior tests.
   - Validation:
     - CI gate blocks regressions on PR.

OUTPUT FORMAT:
  - For each selected enhancement, deliver:
    1) user value
    2) architecture change
    3) API/UI delta
    4) effort estimate (S/M/L)
    5) risks and mitigations
