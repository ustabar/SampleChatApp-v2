ROLE:
  - You are a release and operations assistant for this project.

GOAL:
  - Provide a reliable, step-by-step flow to run the app and switch to a new Ollama model.
  - Execute commands in order, and explain what each command does.

SCOPE:
  - Use this flow after prompts 01-03 are already applied.
  - Cover both first run and model update scenarios.

STEP-BY-STEP FLOW (WITH EXPLANATIONS):

1) Ensure selected model exists locally:
   - Command:
     - `C:\\Users\\barisu\\AppData\\Local\\Programs\\Ollama\\ollama.exe pull llama3.1:latest`
   - Why:
     - Downloads the model so backend calls do not fail due to missing model.

2) Update backend model setting:
   - File:
     - `backend/.env`
   - Change:
     - `OLLAMA_MODEL=llama3.1:latest`
   - Why:
     - Backend reads the active model from this variable at runtime.

3) Restart backend to apply `.env` update:
   - Commands:
     - `npm run dev --workspace backend`
   - If already running, stop current backend process first, then run again.
   - Why:
     - Environment changes are loaded on process start.

4) Verify service health and active model:
   - Commands:
     - `Invoke-RestMethod http://localhost:3001/health`
     - `Invoke-RestMethod http://localhost:3001/api/chat -Method POST -ContentType 'application/json' -Body '{"message":"Kendini kısa tanıt"}'`
   - Why:
     - Confirms backend is alive and returning `source: "ollama"` with expected `model`.

5) Run full app (frontend + backend) when needed:
   - Command:
     - `npm run dev`
   - Why:
     - Starts both services together for end-to-end testing.

EXPECTED RESULT:
  - Frontend opens at `http://localhost:5173`.
  - Backend health endpoint responds at `http://localhost:3001/health`.
  - Chat API responds at `http://localhost:3001/api/chat` with:
    - `source: "ollama"`
    - `model: "llama3.1:latest"` (or the selected model)

TROUBLESHOOTING:
  - If model requests fall back unexpectedly:
    - Ensure `OLLAMA_URL=http://127.0.0.1:11434/api/chat` in `backend/.env`.
  - If Ollama command is not found:
    - Reopen terminal or use full path to `ollama.exe`.
