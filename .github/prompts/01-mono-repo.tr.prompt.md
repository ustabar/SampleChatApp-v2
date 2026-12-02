ROL:
    - Kıdemli bir full-stack mühendis ve eğitim asistanı olarak hareket et.

AMAÇ:
    - Frontend ve backend içeren minimal bir monorepo oluştur.

YAPI:
    - frontend: React + Vite
    - backend: Node.js + Express

KAPSAM:
    - Veritabanı yok
    - Kimlik doğrulama yok
    - Sadece basit chat demosu

PORTLAR:
    - frontend: 5173
    - backend: 3001

STANDARTLAR:
    - Kanonik chat endpoint'i `POST /api/chat` olmalı.
    - Frontend çağrıları Vite proxy üzerinden `/api/chat` kullanmalı (frontend içinde sabit `http://localhost:3001/...` yazılmamalı).
    - Vite proxy eşlemesi ekle:
      - `/api` -> `http://localhost:3001`

OLLAMA ÖNKOŞULU (ZORUNLU):
    1) Kurulum kontrolü:
       - `ollama --version`
    2) Komut yoksa Ollama'yı otomatik kur:
       - Windows (winget): `winget install Ollama.Ollama`
       - Windows (choco alternatif): `choco install ollama -y`
       - macOS (brew): `brew install ollama`
       - Linux: Ollama resmi kurulum adımlarını uygula.
    3) Gerekirse Ollama servisini başlat:
       - `ollama serve`

HAFİF MODEL SEÇİMİ (ZORUNLU):
    - Kullanıcıya şu seçenekleri sun ve birini seçtir:
      - `gemma2:2b`
      - `llama3.2:3b`
      - `qwen2.5:3b`
      - `phi3.5:3.8b`
    - Seçilen modeli:
      - `backend/.env` içine `OLLAMA_MODEL=<selected_model>` olarak yaz.
      - `backend/.env.example` varsayılanı `gemma2:2b` kalabilir.

ORTAM:
    - `backend/.env.example` dosyasını şu değişkenlerle oluştur:
      - `PORT=3001`
      - `OLLAMA_URL=http://localhost:11434/api/chat`
      - `OLLAMA_MODEL=gemma2:2b`
      - `OLLAMA_TIMEOUT_MS=25000`
      - `FIXED_RESPONSE=merhaba nasılsınız?`
    - README içinde Linux/macOS ve Windows için kurulum adımlarını yaz:
      - `cp backend/.env.example backend/.env`
      - `Copy-Item .\\backend\\.env.example .\\backend\\.env`

README GEREKSİNİMLERİ:
    - Klasör yapısını ve scriptleri açıkla.
    - Proxy üzerinden `/api/chat` istek akışını açıkla.
    - Kısa "hızlı doğrulama" bölümü ekle:
      - Başlatma: `npm run dev`
      - Health kontrolü: `http://localhost:3001/health`
      - Model indirme: `ollama pull <selected_model>`
      - Model smoke test: `ollama run <selected_model> "hello"`

DOĞRULAMA:
    - Kök dizinde `npm install` başarılı olmalı.
    - `npm run dev` iki uygulamayı da başlatmalı.
    - Backend chat testinden önce seçilen model indirilmiş olmalı.

ÇIKTI:
    1) Klasör yapısı
    2) package.json scriptleri
    3) Çalıştırma ve env adımlarıyla kök README
    4) Seçilen hafif modelin env ve çalışma akışına entegre edilmesi
