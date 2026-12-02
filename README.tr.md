# Minimal Monorepo Chat Demo (Türkçe)

Bu proje, mevcut bir chat arayüz görselinden (`chat.png`) hareketle GitHub Copilot ve prompt odaklı akışlarla çalışan bir chat bot uygulamasının nasıl üretilebileceğini gösteren yönlendirmeli bir demodur.

![Sample Chat UI](./chat.png)

## Önkoşullar

Başlamadan önce aşağıdakilerin kurulu olduğundan emin olun.

### 1. Gerekli araçlar ve erişim

1. Git
2. VS Code (GitHub Copilot eklentileri ile)
3. Node.js LTS (React/Vite için)
4. Python 3.10+ (Python backend kullanacaksanız) veya Node.js backend çalışma ortamı
5. Ollama (lokal LLM çalıştırmak için)
6. GitHub Copilot erişimi

### 2. Windows yerel kurulum

#### 2.1 `winget` ile kurulum (önerilen)

```powershell
# 1) Git
winget install Git.Git

# 2) VS Code
winget install Microsoft.VisualStudioCode

# 3) Node.js (LTS)
winget install OpenJS.NodeJS.LTS

# 4) Python 3.10+
winget install Python.Python.3.11

# 5) Ollama
winget install Ollama.Ollama
```

#### 2.2 Chocolatey ile kurulum

```powershell
choco install git -y
choco install vscode -y
choco install nodejs-lts -y
choco install python311 -y
choco install ollama -y
```

#### 2.3 Kurulum doğrulama

```bash
git --version
node --version
npm --version
python --version
ollama --version
code --version
```

### 3. GitHub ve Copilot erişimi

1. Aktif bir GitHub hesabı ve Copilot erişimi gerekir.
2. GitHub Education programları öğrenci/öğretmen lisansları sağlayabilir.

### 4. Ollama hızlı doğrulama

1. `ollama --version` ile kurulum kontrolü.
2. Model indirme (örnek): `ollama pull gemma2:2b`
3. Hızlı test: `ollama run gemma2:2b`

## Proje özeti

Bu repoda minimal bir monorepo yapısı vardır:

- `frontend`: React + Vite (`5173`)
- `backend`: Node.js + Express (`3001`)

Kapsam:

- Veritabanı yok
- Kimlik doğrulama yok
- Basit chat demosu

## Klasör yapısı

```text
.
├─ backend/
│  ├─ src/
│  │  └─ index.js
│  └─ package.json
├─ frontend/
│  ├─ src/
│  │  ├─ App.css
│  │  ├─ App.jsx
│  │  └─ main.jsx
│  ├─ index.html
│  ├─ package.json
│  └─ vite.config.js
├─ package.json
├─ README.md
└─ README.tr.md
```

## Scriptler

Kök `package.json`:

- `npm run dev`: Backend + frontend birlikte
- `npm run dev:backend`: Sadece backend
- `npm run dev:frontend`: Sadece frontend
- `npm run build`: Frontend build
- `npm run start`: Backend tek seferlik başlatma

Backend:

- `npm run dev --workspace backend`
- `npm run start --workspace backend`

Frontend:

- `npm run dev --workspace frontend`
- `npm run build --workspace frontend`
- `npm run preview --workspace frontend`

## Ortam değişkenleri

1. Backend ortam dosyasını kopyalayın:

```bash
cp backend/.env.example backend/.env
```

PowerShell eşdeğeri:

```powershell
Copy-Item .\backend\.env.example .\backend\.env
```

2. Kullanılan backend değişkenleri:

- `PORT` (varsayılan: `3001`)
- `OLLAMA_URL` (varsayılan: `http://localhost:11434/api/chat`; localhost/IPv6 sorunu varsa `http://127.0.0.1:11434/api/chat`)
- `OLLAMA_MODEL` (varsayılan: `gemma2:2b`)
- `OLLAMA_TIMEOUT_MS` (varsayılan: `25000`)
- `FIXED_RESPONSE` (varsayılan: `merhaba nasılsınız?`)

## Çalıştırma

1. Bağımlılıkları kurun:

```bash
npm install
```

2. Uygulamayı başlatın:

```bash
npm run dev
```

3. Adresler:

- Frontend: `http://localhost:5173`
- Backend health: `http://localhost:3001/health`

Chat akışı:

- Frontend `POST /api/chat` çağrısı yapar.
- Backend çalışma durumuna göre `rule`, `ollama` veya `fallback` yanıt döndürür.

## Prompt sırası

Promptları aşağıdaki sırayla uygulayın:

1. `.github/prompts/01-mono-repo.prompt.md`
2. `.github/prompts/02-frontend.prompt.md`
3. `.github/prompts/03-backend-with-ollama.prompt.md`
4. `.github/prompts/04-run-and-update.prompt.md`
5. `.github/prompts/05-next-enhancements.prompt.md`

## Türkçe prompt dosyaları

- `.github/prompts/01-mono-repo.tr.prompt.md`
- `.github/prompts/02-frontend.tr.prompt.md`
- `.github/prompts/03-backend-with-ollama.tr.prompt.md`
- `.github/prompts/04-run-and-update.tr.prompt.md`
- `.github/prompts/05-next-enhancements.tr.prompt.md`
