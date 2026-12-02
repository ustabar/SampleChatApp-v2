ROL:
  - Ollama entegrasyonu yapan backend mühendisi olarak hareket et.

AMAÇ:
  - Demo amaçlı Ollama entegrasyonu eklerken sağlam fallback davranışını koru.

HAFİF MODEL SEÇİMİ (ZORUNLU):
  - Kodlamadan önce kullanıcıya model seçtir:
    - `gemma2:2b`
    - `llama3.2:3b`
    - `qwen2.5:3b`
    - `phi3.5:3.8b`
  - Seçilen modeli runtime’da `OLLAMA_MODEL` olarak kullan.
  - Handler mantığında model adını hardcode etme.

OLLAMA KURULUM + HAZIRLIK (ZORUNLU):
  1) Kontrol:
     - `ollama --version`
  2) Yoksa otomatik kurulum:
     - Windows (winget): `winget install Ollama.Ollama`
     - Windows (choco alternatif): `choco install ollama -y`
     - macOS (brew): `brew install ollama`
     - Linux: Ollama resmi dokümantasyonundaki kurulum adımları.
  3) Servisin erişilebilir olduğundan emin ol:
     - `ollama serve`
  4) Seçilen modeli indir:
     - `ollama pull <selected_model>`
  5) Smoke test:
     - `ollama run <selected_model> "hello"`

ORTAM:
  - Backend ayarlarını `backend/.env` içinden oku (güvenli varsayılanlar `.env.example`):
    - `PORT`
    - `OLLAMA_URL`
    - `OLLAMA_MODEL`
    - `OLLAMA_TIMEOUT_MS`
    - `FIXED_RESPONSE`
  - `.env` yoksa `.env.example` üzerinden oluştur.

API SÖZLEŞMESİ:
  - Kanonik chat endpoint: `POST /api/chat`
  - Geriye dönük uyumluluk endpoint'i (opsiyonel): `POST /chat` (aynı handler)
  - Başarılı yanıt şekli:
    - `reply` (string)
    - `reasoning` (string)
    - `source` (rule | ollama | fallback | error)
    - `model` (string, seçilen model adı)
    - `at` (ISO timestamp)
  - Hata yanıtı şekli:
    - `code` (string)
    - `error` (string)
    - `details` (opsiyonel string)

KURAL:
  - Gelen mesaj tam olarak `"merhaba"` ise her zaman:
    - `reply: "merhaba nasılsınız?"`

OLLAMA ENTEGRASYONU:
  - İstekleri `POST http://localhost:11434/api/chat` (veya `OLLAMA_URL`) adresine gönder.
  - Sadece `OLLAMA_MODEL` değerini kullan.
  - Bu demo için non-streaming yeterlidir.

FALLBACK:
  - Ollama erişilemezse veya timeout olursa, aynı sabit yanıtı (`FIXED_RESPONSE`) `source: "fallback"` ile döndür.
  - Uygulama çökmeden çalışmaya devam etmeli.

WATCH MODU REHBERİ:
  - Bağımlılık değişimlerinden kaynaklı gereksiz restartlardan kaçın.
  - Backend dev scriptini `src` ile sınırlandır:
    - `node --watch-path src src/index.js`

DOĞRULAMA:
  - `GET /health` -> `ok: true`
  - `POST /api/chat` + `"merhaba"` -> rule-based yanıt
  - `POST /api/chat` + boş mesaj -> 400 ve `{ code, error }`
  - `POST /api/chat` + normal mesaj -> Ollama veya fallback, çökme yok
  - Yanıtta `model` alanı seçilen model ile eşleşmeli

ÇIKTI:
  - Ollama entegrasyonlu tam Express server kodu
  - Güncellenmiş backend script/env kullanımı
  - Kurulum/kontrol komutlarını da içeren kısa doğrulama notları
