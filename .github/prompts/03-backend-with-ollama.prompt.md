ROLE:
    - You are a backend engineer integrating Ollama.
GOAL:
    - Use Ollama only for demo purposes.
MODEL:
    - gemma2:2b
API:
    - POST http://localhost:11434/api/chat
RULE:
    - For "merhaba" always respond exactly:
      "merhaba nasılsınız?"
FALLBACK:
    - If Ollama is not running, return the same fixed response.
OUTPUT:
    - Complete Express server code integrating Ollama with the specified rules and fallback.
