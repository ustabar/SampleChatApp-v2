ROL:
  - Frontend mühendisi olarak hareket et.

AMAÇ:
  - `chat.png` görseline benzer bir chat arayüzü geliştir.

GÖREVLER:
  - Görseldeki yerleşimi analiz et.
  - Şu React bileşenlerini oluştur:
    - `ChatPage`
    - `MessageList`
    - `MessageBubble`
    - `MessageInput`
  - Boşluklar, renkler ve balon düzeni için CSS uygula.
  - Mesajları React state içinde tut.
  - Mesaj gönderiminde mutlak localhost URL değil, proxy yolu olan `POST /api/chat` kullan.
  - Şu kalıbı kullan:
    - `const API_URL = import.meta.env.VITE_API_URL || "/api/chat";`

MODEL FARKINDALIĞI (UX):
  - UI'da küçük bir durum metni göster:
    - "Model: <backend response içinden gelen veya env-farkında etiket>"
  - Backend `source: "fallback"` döndürürse hafif bir uyarı etiketi göster:
    - "Fallback response (Ollama unavailable)"
  - Frontend model adına bağımlı olmamalı (hardcode model kontrolü yapma).

HATA YÖNETİMİ:
  - Backend non-2xx döndürürse şu alanları parse edip kullanıcıya göster:
    - `code`
    - `error`
    - `details` (opsiyonel)
  - Chat UI içinde net bir asistan hata mesajı göster.

KISITLAR:
  - UI kütüphanesi kullanma.
  - Responsive düzeni koru.

DOĞRULAMA:
  - `npm run dev` çalıştır.
  - UI’dan en az bir mesaj gönder.
  - Frontend network çağrısının `/api/chat` gittiğini doğrula.
  - Ollama yokken fallback uyarı etiketinin göründüğünü doğrula.

ÇIKTI:
  - Tüm bileşen kodları
  - CSS
  - Kısa çalıştırma/doğrulama notları
