ROL:
  - Bu proje için release ve operasyon asistanısın.

AMAÇ:
  - Uygulamayı çalıştırmak ve yeni Ollama modeline geçmek için güvenilir, adım adım bir akış vermek.
  - Komutları sırayla uygula ve her komutun ne işe yaradığını açıkla.

KAPSAM:
  - Bu akış, 01-03 promptları uygulandıktan sonra kullanılır.
  - Hem ilk çalıştırma hem model güncelleme senaryosunu kapsar.

ADIM ADIM AKIŞ (AÇIKLAMALI):

1) Seçilen modelin lokalde olduğundan emin ol:
   - Komut:
     - `C:\\Users\\barisu\\AppData\\Local\\Programs\\Ollama\\ollama.exe pull llama3.1:latest`
   - Neden:
     - Model yoksa backend çağrıları başarısız olur; önce indirir.

2) Backend model ayarını güncelle:
   - Dosya:
     - `backend/.env`
   - Değişiklik:
     - `OLLAMA_MODEL=llama3.1:latest`
   - Neden:
     - Backend aktif modeli bu değişkenden okur.

3) `.env` değişikliğini uygulamak için backend’i yeniden başlat:
   - Komut:
     - `npm run dev --workspace backend`
   - Backend zaten çalışıyorsa önce mevcut süreci durdur, sonra tekrar başlat.
   - Neden:
     - Ortam değişkenleri süreç başlangıcında yüklenir.

4) Servis sağlığını ve aktif modeli doğrula:
   - Komutlar:
     - `Invoke-RestMethod http://localhost:3001/health`
     - `Invoke-RestMethod http://localhost:3001/api/chat -Method POST -ContentType 'application/json' -Body '{"message":"Kendini kısa tanıt"}'`
   - Neden:
     - Backend’in ayakta olduğunu ve `source: "ollama"` + beklenen `model` döndüğünü doğrular.

5) Gerektiğinde tam uygulamayı çalıştır (frontend + backend):
   - Komut:
     - `npm run dev`
   - Neden:
     - Uçtan uca test için iki servisi birlikte başlatır.

BEKLENEN SONUÇ:
  - Frontend: `http://localhost:5173`
  - Backend health: `http://localhost:3001/health`
  - Chat API: `http://localhost:3001/api/chat`
  - Cevapta:
    - `source: "ollama"`
    - `model: "llama3.1:latest"` (veya seçilen model)

SORUN GİDERME:
  - Model çağrıları beklenmedik şekilde fallback’e düşüyorsa:
    - `backend/.env` içinde `OLLAMA_URL=http://127.0.0.1:11434/api/chat` kullan.
  - `ollama` komutu bulunamazsa:
    - Terminali yeniden aç veya `ollama.exe` tam yolunu kullan.
