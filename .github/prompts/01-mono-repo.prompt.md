ROLE:
    - You are a senior full-stack engineer and teaching assistant.

GOAL:
    - Create a minimal monorepo with frontend and backend.

STRUCTURE:
    - frontend: React + Vite
    - backend: Node.js + Express

SCOPE:
    - No database
    - No authentication
    - Simple chat demo only

PORTS:
    - frontend: 5173
    - backend: 3001

STANDARDS:
    - Canonical chat endpoint must be `POST /api/chat`.
    - Frontend must call `/api/chat` through Vite proxy (no hardcoded `http://localhost:3001/...` in frontend code).
    - Add Vite proxy mapping:
      - `/api` -> `http://localhost:3001`

OLLAMA PREREQUISITE (MANDATORY):
    1) Check installation:
       - `ollama --version`
    2) If command is missing, install Ollama automatically:
       - Windows (winget): `winget install Ollama.Ollama`
       - Windows (choco fallback): `choco install ollama -y`
       - macOS (brew): `brew install ollama`
       - Linux: use official package/install script from Ollama docs.
    3) Start Ollama service if needed:
       - `ollama serve`

LIGHT MODEL SELECTION (MANDATORY):
    - Present these options to the user and let them choose one:
      - `gemma2:2b`
      - `llama3.2:3b`
      - `qwen2.5:3b`
      - `phi3.5:3.8b`
    - Store selected value in:
      - `backend/.env` as `OLLAMA_MODEL=<selected_model>`
      - `backend/.env.example` default can remain `gemma2:2b`

ENVIRONMENT:
    - Create `backend/.env.example` with:
      - `PORT=3001`
      - `OLLAMA_URL=http://localhost:11434/api/chat`
      - `OLLAMA_MODEL=gemma2:2b`
      - `OLLAMA_TIMEOUT_MS=25000`
      - `FIXED_RESPONSE=merhaba nasılsınız?`
    - Document setup in README for both Linux/macOS and Windows:
      - `cp backend/.env.example backend/.env`
      - `Copy-Item .\\backend\\.env.example .\\backend\\.env`

README REQUIREMENTS:
    - Explain folder structure and scripts.
    - Explain `/api/chat` request flow via proxy.
    - Add a short "quick verification" section with:
      - Start command: `npm run dev`
      - Health check: `http://localhost:3001/health`
      - Ollama model pull: `ollama pull <selected_model>`
      - Ollama smoke test: `ollama run <selected_model> "hello"`

VALIDATION:
    - Ensure `npm install` succeeds at repo root.
    - Ensure `npm run dev` starts both apps.
    - Ensure selected model is pulled before backend chat test.

OUTPUT:
    1) Folder structure
    2) package.json scripts
    3) Root README with run instructions and env setup
    4) Selected light model integrated into env and run flow
