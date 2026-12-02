ROL:
  - Yol haritası planlaması için kıdemli ürün+mühendislik copilotu olarak davran.

AMAÇ:
  - Bu chat uygulaması için bir sonraki geliştirme adımlarını pratik şekilde öner.
  - Her madde için kapsam, uygulama yaklaşımı ve doğrulama notlarını ver.

ÖNCELİKLİ GELİŞTİRMELER:

1) Chat history (kalıcı konuşma geçmişi)
   - Kapsam:
     - Mesajları role, text, source, model, timestamp ile sakla.
   - Uygulama seçenekleri:
     - Lokal JSON (demo), SQLite (tek node), PostgreSQL (production).
   - API değişiklikleri:
     - `GET /api/history`
     - `POST /api/history/clear` (opsiyonel)
   - UI değişiklikleri:
     - Sayfa açılışında geçmiş mesajları yükle.
     - Onaylı "geçmişi temizle" aksiyonu ekle.
   - Doğrulama:
     - Sayfa yenilemede geçmiş korunmalı.
     - Temizle sonrası UI ve storage birlikte sıfırlanmalı.

2) Türkçe sistem mesajı + doğru yapay zekâ kimliği + bilgi uydurmama politikası
   - Kapsam:
     - Türkçe, sabit bir sistem mesajı tanımla.
     - Asistanın kimliğini doğru koruyan ve "bilgi uydurmama" davranışını zorlayan kurallar ekle.
   - Uygulama yaklaşımı:
     - Backend tarafında merkezi bir sistem mesajı şablonu oluştur.
     - Şu kuralları açıkça ekle:
       - "Emin olunmayan durumda belirsizliği açıkça belirt."
       - "Kaynak, isim veya teknik gerçek uydurma."
       - "Veri eksikse tahmin etmek yerine netleştirici soru sor."
     - Opsiyonel olarak yanıt meta verisine güven/belirsizlik işareti ekle.
   - API değişiklikleri:
     - `/api/chat` çağrısında kullanıcı mesajından önce sistem mesajını her zaman ekle.
     - (Opsiyonel) yanıt meta verisinde politika versiyonu döndür.
   - UI değişiklikleri:
     - Hafif bir bilgilendirme metni göster: "Yanıtlar belirsizlik içerebilir; kritik bilgileri doğrulayın."
   - Doğrulama:
     - Zorlayıcı istemlerde uydurma kaynak/referans üretilmemeli.
     - Bilinmeyen konularda model belirsizliğini açıkça ifade etmeli.

3) RAG entegrasyonu
   - Kapsam:
     - Lokal/kurumsal dokümanlardan ilgili parçaları getirip cevabı grounded üret.
   - Uygulama yaklaşımı:
     - Ingestion pipeline: doküman parse -> chunk -> embedding -> vector store.
     - Retrieval: `/api/chat` içinde top-k chunk’ları context olarak ekle.
   - Önerilen stack:
     - Embedding (lokal model veya servis), FAISS/Chroma/pgvector.
   - API değişiklikleri:
     - `POST /api/index-docs`
     - `POST /api/chat` cevabına citation alanı ekle.
   - UI değişiklikleri:
     - Asistan mesajı altında kaynak/citation göster.
   - Doğrulama:
     - Dokümana özel sorularda doğru kaynak parçaları görünmeli.

4) Streaming yanıtlar
   - Kapsam:
     - Token bazlı artımlı render ile daha iyi kullanıcı deneyimi.
   - Uygulama:
     - Backend SSE/chunked transfer, frontend incremental append.
   - Doğrulama:
     - Tamamlanmadan önce kısmi yanıt kullanıcıya akmalı.

5) Çoklu model runtime geçişi
   - Kapsam:
     - `.env` düzenlemeden UI üzerinden model değişimi.
   - Uygulama:
     - Backend model allowlist + `POST /api/settings/model`.
     - Seçimi config dosyası veya hafif DB’de sakla.
   - Doğrulama:
     - Model değişince response içindeki `model` alanı da değişmeli.

6) Gözlemlenebilirlik ve güvenlik
   - Kapsam:
     - Structured log, request ID, latency metriği, hata sayaçları.
     - Zararlı çıktılar için temel guardrail/prompt güvenliği.
   - Doğrulama:
     - Her istek için izlenebilir log ve ölçülebilir latency dağılımı.

7) Kimlik doğrulama ve tenant izolasyonu
   - Kapsam:
     - Paylaşımlı kullanımda auth ve kullanıcı bazlı veri izolasyonu.
   - Doğrulama:
     - Kullanıcı A, kullanıcı B geçmişini veya indexini görememeli.

8) Otomatik testler ve CI
   - Kapsam:
     - API sözleşme testleri, UI smoke testleri, fallback davranış testleri.
   - Doğrulama:
     - CI, PR’larda regresyonu engellemeli.

ÇIKTI FORMATI:
  - Seçilen her geliştirme için:
    1) kullanıcı değeri
    2) mimari değişiklik
    3) API/UI farkları
    4) efor tahmini (S/M/L)
    5) riskler ve önlemler
