# VAKA #1224: KIZIL KIZAK — İyileştirme ve Geliştirme Planı

> **Amaç:** Projedeki tasarım, mantık, mobil/PWA deneyimi, yazdırma ve kod kalitesi iyileştirmelerini öncelik ve kritikliğine göre takip etmek. Her madde tamamlandıkça `[x]` olarak işaretlenir.
>
> **Hedef Oynanış Ortamı:** Kafe ortamı — Fiziksel kağıt deliller + **Telefondan açılan PWA (Progressive Web App)** (laptop ihtiyacı olmadan, QR kod ile hızlı erişim).

---

## İlerleme Özeti

| Öncelik | Kapsam | Durum |
| :--- | :--- | :--- |
| **P0 — Kritik** | Oyun kırıcı spoiler ve teknik mantık hataları (4 madde) | `4 / 4` ✅ |
| **P1 — Yüksek** | Kafe & Mobil PWA dönüşümü ve temel oyun akışı (5 madde) | `5 / 5` ✅ |
| **P2 — Orta** | Kafe masası yazdırma ergonomisi, QR erişim, kod sağlamlığı (4 madde) | `4 / 4` ✅ |
| **Sprint 4 — İçerik & Hikaye** | Sadeleştirme, jargonsuz kapsayıcı dil, Red Herring, SVG görseller (4 madde) | `4 / 4` ✅ |
| **P3 — Düşük / Opsiyonel** | Ses efektleri, hafif gizleme ve durum aktarımı (3 madde) | `3 / 3` ✅ |
| **Sprint 6 — Final Cilalama** | Son spoiler temizliği, Wake Lock, konfeti, moderatör skoru & yayın (5 madde) | `5 / 5` ✅ |
| **Sprint 7 — Oyun Testi Revizyonu** | `#D7` netliği, spoiler/örnek temizliği, Bölüm 3 Kat Planı & Kör Nokta Rotası (4 madde) | `4 / 4` ✅ |
| **Sprint 8 — Hikaye Anlatımı** | Dengeli ton, sorgu tutanağı, diegetik kağıtlar + web perde geçişleri & epilog (5 madde) | `5 / 5` ✅ |

---

## P0 — Kritik (İlk Etkinlikten Önce Mutlaka Düzeltilmeli)

Bu maddeler oyunun gizemini bozan spoilerları ve teknik tutarsızlıkları giderir.

- [x] **P0.1 — Final Raporu sekmesinin Bölüm 3 açılana kadar kilitlenmesi**
  - **Etkilenen Dosyalar:** `web/index.html`, `web/app.js`
  - **Sorun:** Final Raporu sekmesinde önkoşul kilidi yok. Oyuncular en baştan bu sekmeye tıklayıp `q3` ve `q4` şıklarından `A4:C9:12` MAC adresini, kart klonlamayı, `AURORA2` şifresini ve saat dilimi hatasını görebiliyor.
  - **Çözüm:** `prereq-final` kutusu ekleyerek Bölüm 3 açılmadan `#final-form-wrapper` formunu gizle/kilitle.
  - **Doğrulama:** Sıfır durumdaki uygulamada Final Raporu sekmesine tıklandığında form ve şıklar görünmemeli; Bölüm 3 açılınca aktif olmalı.

- [x] **P0.2 — `EVRAK #J9` içindeki `AURORA2` spoilerının kaldırılması**
  - **Etkilenen Dosyalar:** `printables/daginik_delil_dosyasi.html`, `web/app.js` (ipucu metni), `docs/OYUN_KILAVUZU.md`
  - **Sorun:** `#J9` (Yırtık Yönetim Kurulu Mektubu) en baştan masada ve üzerinde açıkça `AURORA2` yazıyor. Bölüm 3 "7 karakterli proje kodunu girin" dediğinde oyuncular `#H6` 5×5 şifre ızgarasını hiç çözmeden doğrudan `AURORA2` yazarak bölümü atlayabiliyor.
  - **Çözüm:** `#J9` mektubundaki proje adını yırtık/sansürlü hale getir (örn. `A█R███2` veya `[PROJE KODU YIRTILMIŞ] — Yedek Rota Mimarisi`) ki oyuncular 5×5 şifre ızgarasını gerçekten çözmek zorunda kalsın; çözdüklerinde `#J9` ile bağlantıyı kursun.
  - **Doğrulama:** `#J9` tek başına okunduğunda 7 karakterli şifre çıkarılamamalı, `#H6` + Bölüm 2 dizisi çözüldüğünde `AURORA2` net biçimde elde edilmeli.

- [x] **P0.3 — `UTC+3` saat dilimi hesap hatasının düzeltilmesi**
  - **Etkilenen Dosyalar:** `web/index.html`, `docs/OYUN_KILAVUZU.md`
  - **Sorun:** Sunucu `UTC+0`, yama `UTC+3`, hedef geri alma `21:55` olarak verilip bunun sunucuda `00:55`'e kaydığı yazılmış. Oysa `21:55 UTC+3`, `UTC+0`'da `18:55` eder (ileri değil geri kayar). Yazılım kulübü katılımcıları bu hatayı kolayca fark eder.
  - **Çözüm:** Yama kodundaki hatayı matematiksel olarak doğru hale getir: ya `SCRIPT_TIMEZONE = "UTC-3"` yap (21:55 UTC-3 = 00:55 UTC+0) ya da `UTC+0` saatine yanlış yönde offset eklendiğini (`+3 saat` yerine `-3 saat` işareti ters yazıldığı için `21:55 + 3s = 00:55`) açıkça kodda göster. Final şıkkını ve kılavuzu buna göre eşitle.
  - **Doğrulama:** Saat dilimi dönüşümü yazılımcı gözüyle kontrol edildiğinde `21:55` → `00:55` kayması matematiksel olarak doğru olmalı.

- [x] **P0.4 — Ortak Soruşturma Panosu'ndaki Bölüm 2 format spoilerının gizlenmesi**
  - **Etkilenen Dosyalar:** `printables/ortak_sorusturma_panosu.html`
  - **Sorun:** Masanın ortasındaki panoda en baştan `Biçim: [Çakışma Tesis]-[Klon Kart]-[MAC Son 2]` yazıyor. Oyuncular daha Bölüm 1'i çözmeden "kart klonlandı" sürprizini panodan görüyor.
  - **Çözüm:** Bölüm 2 kutusunda format yerine *"Bölüm 1 günlüğü açıldığında terminaldeki biçime göre doldurun"* yaz. Bölüm 3 kutusunu da sadeleştir (*"Bölüm 2'deki şifreli dizinin çözümü"*).
  - **Doğrulama:** Pano tek başına okunduğunda kart klonlama veya MAC detayı sızdırılmamalı.

---

## P1 — Yüksek (Kafe & Mobil PWA Deneyimi ve Temel Oyun Akışı)

Oyunun kafede, laptopsuz ve telefon üzerinden sorunsuz oynanabilmesi için temel geliştirmeler.

- [x] **P1.1 — Web uygulamasının PWA (Progressive Web App) haline getirilmesi**
  - **Etkilenen Dosyalar:** `web/manifest.webmanifest` (yeni), `web/sw.js` (yeni), `web/icons/` (yeni SVG/PNG ikonlar), `web/index.html`, `web/app.js`
  - **Sorun:** Şu an yalnızca düz web sayfası; kafede internet dalgalanırsa sayfa yenilenmesinde sorun çıkabilir, tarayıcı adres çubuğu küçük telefon ekranında yer kaplar.
  - **Çözüm:**
    - `manifest.webmanifest` oluştur (`display: "standalone"`, uygulama adı, tema rengi `#071217`, 192×192 ve 512×512 ikonlar).
    - `sw.js` (Service Worker) ile tüm statik varlıkları (`index.html`, `styles.css`, `app.js`, ikonlar) önbellekle (çevrimdışı / zayıf kafe Wi-Fi desteği).
    - iOS Safari (`apple-mobile-web-app-capable`, `apple-touch-icon`, `theme-color`) meta etiketlerini ekle.
    - *Not:* PWA kurulumu ve Service Worker için HTTPS gerekir; ücretsiz statik barındırma (GitHub Pages / Cloudflare Pages / Netlify) ile yayınlayıp masaya QR kod koymak kafede sıfır kurulum sağlar.
  - **Doğrulama:** Mobil tarayıcıda "Ana Ekrana Ekle" çıkmalı, uçak modunda sayfa yenilendiğinde terminal çalışmaya devam etmeli.

- [x] **P1.2 — Mobil-Öncelikli (Mobile-First) arayüz ve kafe okunabilirliği**
  - **Etkilenen Dosyalar:** `web/styles.css`, `web/index.html`, `web/app.js`
  - **Sorun:** Mevcut arayüz masaüstü/laptop öncelikli; `.log-block` uzun satırları telefonda yatay kaydırma (scroll) gerektiriyor, üst HUD mobilde fazla dikey yer kaplayabilir, kod giriş alanları mobil klavyeye optimize değil.
  - **Çözüm:**
    - `360px–430px` ekranlar için kompakt üst HUD ve tek elle rahat tıklanabilir (min `44px`) buton/sekme boyutları.
    - `.log-block` için mobilde satır kırma veya okunabilir kart/satır görünümü (yatay kaydırma işkencesi olmadan log okuma).
    - Kod girişlerinde `autocapitalize="characters"`, `autocorrect="off"`, `spellcheck="false"` ekle.
    - Bir bölüm açıldığında içeriğin altına **"Sonraki Bölüme Geç →"** butonu ekle (mobilde yukarı kaydırıp sekme aramayı ortadan kaldırır).
    - Gündüz/aydınlık kafe ortamı için yüksek kontrast kontrolü (gerekirse açık/koyu tema anahtarı).
  - **Doğrulama:** 375px genişlikte tüm ekranlar yatay taşma olmadan, loglar rahat okunarak tek elle kullanılabilmeli.

- [x] **P1.3 — Başlangıç ekranı (Ekip Adı + Başlat) ve zamanlayıcı düzeltmesi**
  - **Etkilenen Dosyalar:** `web/index.html`, `web/app.js`, `web/styles.css`
  - **Sorun:** Sayfa açılır açılmaz sayaç başlıyor (kurallar anlatılırken süre boşa işliyor). Ayrıca oyun bittiğinde `setInterval` durdurulmuyor.
  - **Çözüm:**
    - İlk açılışta kısa bir görev karşılama kartı: **Ekip/Masa Adı** girişi + **"🚀 Soruşturmayı Başlat"** butonu. Sayaç bu butona basınca başlasın.
    - Oyun tamamlandığında (`state.solved === true`) `clearInterval(timerInterval)` çağrılarak arka plan zamanlayıcısı durdurulsun.
  - **Doğrulama:** Sayfa açıldığında sayaç `00:00`'da beklemeli; başlatınca işlemeli; zafer ekranında kesin olarak durmalı.

- [x] **P1.4 — Esnek erişim kodu doğrulama ve Final Raporu deneme koruması**
  - **Etkilenen Dosyalar:** `web/app.js`
  - **Sorun:** `normalizeCode` boşlukları silip tireleri zorunlu tutuyor; `1225 4 KUTUP` yazan ekip doğru cevabı bulsa bile hata alıyor. Ayrıca Final Raporu'nda sınırsız deneme ile brute-force yapılabiliyor.
  - **Çözüm:**
    - Karşılaştırmada tire, boşluk ve alt çizgi farklarını tolere et (alfanümerik çekirdek üzerinden kontrol: `1225-4-KUTUP`, `1225 4 KUTUP`, `12254KUTUP` hepsi kabul edilsin).
    - Final Raporu'nda yanlış cevap gönderildiğinde kısa bir bekleme süresi (örn. `15 saniye` geri sayımlı cooldown) ve yanlış deneme sayacı ekle.
  - **Doğrulama:** Tireli/boşluklu doğru kodlar kabul edilmeli; Final'de yanlış cevap sonrası buton 15 sn kilitlenip geri sayım göstermeli.

- [x] **P1.5 — Yarışma puanlama ekranı (Ceza Süresi) ve İpucu onayı**
  - **Etkilenen Dosyalar:** `web/index.html`, `web/app.js`, `web/styles.css`
  - **Sorun:** Kılavuzda her ipucu `+2 dk` ceza olarak öneriliyor ama web zafer ekranı bunu hesaplamıyor. Ayrıca mobilde ipucu butonuna yanlışlıkla dokunulabilir.
  - **Çözüm:**
    - İpucu butonuna tıklandığında kısa onay (*"İpucu açılsın mı? (+2 dk ceza)"*) göster.
    - Zafer ekranında **Ekip Adı**, **Ham Süre**, **İpucu Cezası (`+X dk`)**, **Net Yarışma Süresi** ve **Ekip Derecesi**ni tek bir kartta (moderatöre ekran görüntüsü gösterilebilecek biçimde) sun. Derece hesabını net süre üzerinden yap.
  - **Doğrulama:** 2 ipucuyla 20:00'de bitiren ekip zafer ekranında `Ham: 20:00`, `Ceza: +04:00`, `Net: 24:00` görmeli.

---

## P2 — Orta (Kafe Masası Yazdırma Ergonomisi, QR Erişim ve Kod Sağlamlığı)

Fiziksel çıktıları kafe masasına uygun hale getirme ve kenar durumlarını sağlamlaştırma.

- [x] **P2.1 — Yazdırma düzeni ve siyah-beyaz baskı iyileştirmesi**
  - **Etkilenen Dosyalar:** `printables/daginik_delil_dosyasi.html`, `printables/ortak_sorusturma_panosu.html`
  - **Sorun:** `ortak_sorusturma_panosu.html` tek A4 yatay sayfaya sığmayıp 2. sayfaya taşabilir; `daginik_delil_dosyasi.html` içinde `#D7 + #E3` tek A4 dikey sayfadan sarkabilir. Siyah-beyaz yazıcıda renkli vurgular silik çıkabilir.
  - **Çözüm:**
    - Her iki dosyada `@media print` içine `-webkit-print-color-adjust: exact; print-color-adjust: exact;` ekle ve siyah-beyaz baskıda da okunacak kenarlık/kontrast ayarla.
    - `ortak_sorusturma_panosu.html` yükseklik/padding değerlerini kesin olarak 1 A4 yatay sayfaya sığacak şekilde sıkılaştır (kafe masası için ideal boyut).
    - `daginik_delil_dosyasi.html` sayfa geçişlerini tüm 5 sayfa 2'şer kart olacak şekilde test edip sabitle.
  - **Doğrulama:** Tarayıcı "Yazdır → PDF olarak kaydet" önizlemesinde pano tam 1 sayfa, delil dosyası tam 5 sayfa çıkmalı.

- [x] **P2.2 — `EVRAK #K0`'a QR kod alanı ve delil dosyasına "Kartları Karıştır" butonu**
  - **Etkilenen Dosyalar:** `printables/daginik_delil_dosyasi.html`
  - **Sorun:** Kafede oyuncuların uzun URL yazması zor. Ayrıca delil dosyası çözüm sırasıyla dizili olduğu için moderatör karıştırmayı unutabilir.
  - **Çözüm:**
    - `EVRAK #K0` (Acil Brifing) içine web terminal URL'si için şık bir **QR Kod kutusu** (isteğe bağlı link girilip anında QR üretilebilen veya görsel yer tutuculu alan) ekle.
    - Yazdırma araç çubuğuna (`no-print`) moderatör için **"🔀 Kartları Karıştır"** butonu ekle (`#K0` ilk sırada sabit kalıp diğer 9 kartı rastgele sıralasın).
  - **Doğrulama:** Karıştır butonuna basınca `#K0` üstte kalmalı, diğer 9 evrak sırası değişmeli; yazdırma çıktısında araç çubuğu gizlenmeli.

- [x] **P2.3 — `localStorage` dayanıklılığı ve Erişilebilirlik (a11y)**
  - **Etkilenen Dosyalar:** `web/app.js`, `web/index.html`, `web/styles.css`
  - **Sorun:** `loadState()` sığ `Object.assign` kullanıyor (eski sürüm veya bozuk kayıtta iç nesneler eksik kalabilir). Sekmelerde `aria-selected`/`aria-controls`, mesajlarda `aria-live="polite"`, kar animasyonunda `prefers-reduced-motion` eksik.
  - **Çözüm:**
    - `loadState()` içinde `unlocked` ve `hintsUsed` nesnelerini güvenli varsayılanlarla derin birleştir (`STORAGE_KEY` sürümünü yeni alanlara göre güncelle: `kizil_kizak_v2_state`).
    - Sekme ve panellere tam ARIA özellikleri ekle; feedback alanlarına `aria-live="polite"` koy.
    - `styles.css`'e `@media (prefers-reduced-motion: reduce)` kuralı ekle.
  - **Doğrulama:** Eski/eksik JSON `localStorage` verisiyle sayfa hatasız açılmalı.

- [x] **P2.4 — Dokümantasyonun Kafe & PWA senaryosuna göre güncellenmesi**
  - **Etkilenen Dosyalar:** `README.md`, `docs/OYUN_KILAVUZU.md`
  - **Sorun:** Dokümanlar şu an masa başına laptop + yerel `python -m http.server` öneriyor; çoklu telefonun `localStorage` nedeniyle senkronize olmadığı belirtilmiyor.
  - **Çözüm:**
    - Kafe etkinliği kurulum akışını ekle: statik HTTPS yayın (örn. GitHub Pages) → QR kod ile telefonlardan PWA açılışı → *"Masa başına 1 telefon (Terminal Operatörü) önerilir; ilerleme cihazda saklanır"* notu.
    - Kılavuzdaki değişen detayları (`#J9`, saat dilimi, ceza puanı) güncel tut.
  - **Doğrulama:** Yeni bir moderatör sadece `README.md` ve `OYUN_KILAVUZU.md` okuyarak kafe etkinliğini eksiksiz kurabilmeli.

---

## Sprint 4 — İçerik, Hikaye & Kapsayıcılık (Kafe & Farklı Bölümler İçin)

Oyunun her bölümden katılımcı için yormadan okunabilir, teknik jargondan arınmış ve masada gerçek tartışma yaratan bir tempoya kavuşması için içerik iyileştirmeleri.

- [x] **S4.1 — Metin sadeleştirme ve aşırı açıklamaların kaldırılması (~%35–40 daha az metin)**
  - **Etkilenen Dosyalar:** `printables/daginik_delil_dosyasi.html`, `web/index.html`, `web/app.js`
  - **Sorun:** Toplam ~1.830 kelime kafe ortamı için yoğun; `#A1`, `#C2`, `#F5` kartlarında oyuncunun yerine düşünen hazır "Sonuç/Not" açıklamaları keşif hissini azaltıyor, `#D7`'de baş harfler fazla bariz kalınlaştırılmış, `#E3` ifadeleri ve web Bölüm 3 metni fazla uzun.
  - **Çözüm:** Kartların altındaki hazır özetleri kaldır, her kartı ham ve vurucu delile dönüştür, `#D7` baş harflerindeki kalın vurguyu kaldır, `#E3` ifadelerini ve web ekran metinlerini ~%35–40 kısalt.
  - **Doğrulama:** Tüm ipucu ve şifre zinciri eksiksiz korunurken toplam kelime sayısı belirgin biçimde düşmeli (~1.100–1.250 kelime bandına inmeli).

- [x] **S4.2 — Teknik jargonun her bölüme açık, anlaşılır dile çevrilmesi**
  - **Etkilenen Dosyalar:** `printables/daginik_delil_dosyasi.html`, `web/index.html`, `web/app.js`, `docs/OYUN_KILAVUZU.md`
  - **Sorun:** `Air-Gapped`, `Null Island`, `MAC Öneki`, `RFID`, JavaScript kodu, `SSH brute-force`, `ransomware` gibi terimler yazılım dışı bölümlerden gelen oyuncuları oyundan koparabiliyor.
  - **Çözüm:** Yazılımcı tadını bozmadan jargonu herkesin anlayacağı ifadelerle sadeleştir; Bölüm 3'teki JS kod bloğunu herkesin tek bakışta okuyabileceği 4 satırlık sade **"Otomatik Geri Alma Ayarı"** paneline dönüştür.
  - **Doğrulama:** Yazılım dışı bir öğrenci tüm kartları ve web ekranlarını teknik destek almadan anlayabilmeli.

- [x] **S4.3 — Eğlenceli yanlış iz (Red Herring) eklenmesi — Failin erken belli olmasının önlenmesi**
  - **Etkilenen Dosyalar:** `printables/daginik_delil_dosyasi.html`, `web/index.html`, `web/app.js`, `docs/OYUN_KILAVUZU.md`
  - **Sorun:** Kağıtlarda 4 kişi hemen aklanıp yalnızca Sena (`AHR-03 Kayıt Yok`) kaldığı için fail daha 10. dakikada, Bölüm 2 açılmadan belli oluyor.
  - **Çözüm:** `#G8`'de Bora'nın da 21:35–21:45 arası paketleme bandından kaybolduğunu gösteren şüpheli bir not ekle; Web Bölüm 2 açıldığında Bora'nın aslında kendi adını "Uslu" listesine çekmeye çalışırken yakalandığı (komik ama masum sırrı) ortaya çıkıp gerçek fail Sena o anda netleşsin.
  - **Doğrulama:** Bölüm 1–2 arasında en az 2 şüpheli (Bora ve Sena) masada aktif tartışma konusu olmalı; Bölüm 2 açıldığında Sena tek kesin fail olarak ayrışmalı.

- [x] **S4.4 — `#B4` (Kıta Haritası) ve `#C2` (Ağ Bağlantı Şeması) için vektörel SVG görseller**
  - **Etkilenen Dosyalar:** `printables/daginik_delil_dosyasi.html`
  - **Sorun:** Düz tablo ve ASCII metin hem yazılımcı olmayanlar için kuru duruyor hem kafe masasında görsel çekiciliği düşük.
  - **Çözüm:** `#B4`'e 6 kıtayı gösteren sade vektörel SVG harita (4 kırmızı `✖` / 2 yeşil `✓`) ve `#C2`'ye temiz SVG bağlantı diyagramı ekle (5 sayfa A4 yazdırma sınırını koruyarak).
  - **Doğrulama:** Hem renkli hem siyah-beyaz baskıda net görünmeli ve 5 sayfa A4 düzenini bozmamalı.

---

## P3 — Düşük / Opsiyonel (Atmosfer ve Ekstra Özellikler)

Ana sistem sorunsuz çalıştıktan sonra deneyimi bir üst seviyeye taşıyacak eklemeler.

- [x] **P3.1 — Opsiyonel ses efektleri (kafe dostu sessiz varsayılan)**
  - **Etkilenen Dosyalar:** `web/app.js`, `web/index.html`
  - **Fayda:** Web Audio API ile harici dosya gerektirmeden kilit açılma / hata / zafer sesleri eklenebilir. Kafe ortamı için **varsayılan olarak kapalı** (veya üstte 🔇/🔊 aç-kapa butonlu) olmalı.

- [x] **P3.2 — İstemci tarafı hafif çözüm gizleme (Opsiyonel)**
  - **Etkilenen Dosyalar:** `web/app.js`, `web/index.html`
  - **Not:** Telefondan PWA ile kafede oynanacağı için F12 DevTools riski oldukça düşük; bu nedenle düşük öncelikli tutulmuştur. İstenirse erişim kodları SHA-256 hash ile kontrol edilip kilitli metinler basit şifrelemeyle saklanabilir.

- [x] **P3.3 — Masa içi cihazlar arası "Durumu Aktar" (Opsiyonel)**
  - **Etkilenen Dosyalar:** `web/app.js`, `web/index.html`
  - **Fayda:** Bir oyuncunun telefonunun şarjı biterse veya başka biri ekranı görmek isterse mevcut oyun durumunu kısa bir URL parametresiyle başka telefona aktarma butonu eklenebilir.

---

## Sprint 6 — Final Cilalama, Etkinlik Yönetimi & Yayın Hazırlığı

İkinci tur tam denetimde tespit edilen son gizli spoilerlar ve kafe etkinlik yönetimi cilalamaları.

- [x] **S6.1 — Kalan gizli spoiler ve terim temizliği (`aurora2_manifest.log`, `aurora_not.enc`, `"Ahır"`, kılavuz)**
  - **Etkilenen Dosyalar:** `web/index.html`, `printables/ortak_sorusturma_panosu.html`, `docs/OYUN_KILAVUZU.md`
  - **Sorun:** Bölüm 3 başlığında kilitliyken bile `aurora2_manifest.log` yazıyor (şifreyi sızdırıyor), Bölüm 2'de `aurora_not.enc` geçiyor, Bölüm 2 başlıklarında erken `"Ahır"` ipucu var ve kılavuzda eski terimler kalmış.
  - **Çözüm:** `SIFRELI_TASLAK.enc` / `gizli_taslak.enc` ve *"Donanım & Tesis Sensör Arşivi"* şeklinde nötrleştir; kılavuz terimlerini birebir eşitle.

- [x] **S6.2 — Mobil kafe cilaları: Screen Wake Lock, HUD canlı ceza ve zafer konfetisi**
  - **Etkilenen Dosyalar:** `web/app.js`, `web/styles.css`, `web/index.html`
  - **Çözüm:** Oyun aktifken ekranın kapanmasını önleyen Wake Lock desteği, üst HUD'da canlı `2 (+4dk)` ceza görünümü ve zafer ekranında `prefers-reduced-motion` uyumlu hafif yılbaşı konfetisi ekle.

- [x] **S6.3 — `#B4` SVG + tablo yazdırma yüksekliği sıkılaştırması**
  - **Etkilenen Dosyalar:** `printables/daginik_delil_dosyasi.html`
  - **Çözüm:** `#B4` tablosunu baskıda 2 sütunlu kompakt görünümle sıkılaştırarak karıştırma sonrası `#B4 + #E3` eşleşmesinde bile 5 sayfa A4 düzenini garanti altına al.

- [x] **S6.4 — Moderatör canlı liderlik tablosu & 1 dakikalık açılış konuşma kartı**
  - **Etkilenen Dosyalar:** `web/moderator.html` (yeni), `README.md`
  - **Çözüm:** Ekiplerin kopyaladığı sonuç mesajını otomatik ayrıştıran, net süreye göre 1./2./3. sıralayan tek dosyalık moderatör panosu + 1 dakikalık kafe açılış metni ekle.

- [x] **S6.5 — GitHub Pages hızlı yayın yönlendirmesi**
  - **Etkilenen Dosyalar:** `index.html` (yeni kök yönlendirme), `README.md`
  - **Çözüm:** Repo doğrudan GitHub Pages'te yayınlandığında kök URL'yi otomatik `./web/` PWA terminaline yönlendir.

---

## Sprint 7 — Oyun Testi Bulmaca & Mantık Revizyonu

Gerçek oyun testi sonrasında tespit edilen belirsizliklerin giderilmesi ve Bölüm 3'ün derinleştirilmesi.

- [x] **S7.1 — `EVRAK #D7` sıralama netliği ve `PUTUK` akıllı yönlendirmesi**
  - **Etkilenen Dosyalar:** `printables/daginik_delil_dosyasi.html`, `web/app.js`, `docs/OYUN_KILAVUZU.md`
  - **Çözüm:** *"Eskiden yeniye"* ifadesi **"İlk saatten son saate (en erken → en geç)"** olarak netleştirildi; `1225-4-PUTUK` girildiğinde cevabı vermeden ters sıralama uyarısı eklendi.

- [x] **S7.2 — Bölüm 2 (`KNT-02-ELF-104-12`) tesis, kart ve cihaz kodu kaynak netliği**
  - **Etkilenen Dosyalar:** `web/index.html`, `web/styles.css`, `web/app.js`, `docs/OYUN_KILAVUZU.md`
  - **Çözüm:** *"Çakışma Tesis Kodu"* → **`Doğrulanan Gerçek Tesis Kodu`** yapıldı; Bölüm 2 ekranına cevabı vermeyen 3 maddeli kaynak rehberi ve açılır **`📄 Bölüm 1 Günlüğünü Hatırla`** çekmecesi eklendi.

- [x] **S7.3 — Bölüm 2→3 mekaniğinin tamamen yenilenmesi: Yerleşke Krokisi (`#H6`) & Kör Nokta Rotası (`ELF-317-B4-M7-R9`)**
  - **Etkilenen Dosyalar:** `printables/daginik_delil_dosyasi.html`, `printables/ortak_sorusturma_panosu.html`, `web/index.html`, `web/app.js`, `web/moderator.html`, `docs/OYUN_KILAVUZU.md`
  - **Çözüm:** Basit 5×5 şifre ızgarası tamamen kaldırıldı. Yerine `EVRAK #H6` için **SVG Kuzey Kutbu Yerleşke Krokisi** eklendi; Bölüm 2'deki `#CAM-04` kısa devre arızası + `#G8`/`#F5` tanık/kamera kayıtlarıyla tek kör nokta rotası (`B4-M7-R9`) ve fail kartı (`ELF-317`) birleştirildi. Tanıklı `PKT-04`/`ARV-05` tuzaklarına düşenler için akıllı hata geri bildirimleri eklendi.

- [x] **S7.4 — Cevap/ipucu sızdıran örnek placeholder, saat ve kullanım notlarının temizlenmesi**
  - **Etkilenen Dosyalar:** `web/index.html`, `printables/daginik_delil_dosyasi.html`
  - **Çözüm:** Bölüm 1 uyarısındaki `(21:38–21:43)` saati, `#input-stage2` (`Örn: XXX-00-ELF-000-00`), `#input-stage3` (`Örn: ELF-000-XXXXXXX`) örnek formatları ve `#H6`'daki `Kullanım: ...` açıklaması tamamen kaldırıldı.

---

## Sprint 8 — Hikaye Anlatımı (Storytelling) Güçlendirmesi

Dengeli (ne çok kuru ne aşırı sulu) dedektiflik tonu ve gerçekçi belge kimlikleriyle kağıtların ve web deneyiminin hikayesel derinliğini artırma.

- [x] **S8.1 — Sinematik açılış kancası (`EVRAK #K0`)**
  - **Etkilenen Dosyalar:** `printables/daginik_delil_dosyasi.html`, `printables/ortak_sorusturma_panosu.html`
  - **Çözüm:** `#K0` kırmızı alarm şeritli **Acil Görev Emri** haline getirildi; pistte bekleyen 9 ren geyiği ve suçlamayı reddeden Elif sahnesiyle ilk 10 saniyede aciliyet kuruldu.

- [x] **S8.2 — Karakterli kısa sorgu tutanağı (`EVRAK #E3`)**
  - **Etkilenen Dosyalar:** `printables/daginik_delil_dosyasi.html`
  - **Çözüm:** 5 şüpheli için güvenlik sorgusu formatında kendi ses tonunda ifadeler ve ince göndermeler eklendi (geri bildirim üzerine yapay tavır etiketleri çıkarıldı).

- [x] **S8.3 — Diegetik belge kimlikleri (Tüm 10 kart)**
  - **Etkilenen Dosyalar:** `printables/daginik_delil_dosyasi.html`
  - **Çözüm:** `#A1` yazıcı dökümü, `#B4` kokpit telemetrisi, `#C2`/`#H6` teknik mavi kroki, `#D7` kantin servis peçetesi, `#F5` CCTV `● REC` kamera çerçevesi, `#G8` nöbetçi vardiya defteri ve `#J9` Yönetim Kurulu antetli yırtık karar + el yazısı `"GÖRECEKSİNİZ!"` notu stillendirildi.

- [x] **S8.4 — Web terminalinde perde geçişleri (`Bölüm 1–2–3` açılış anonsları + dengeli açılış sahnesi)**
  - **Etkilenen Dosyalar:** `web/index.html`, `web/styles.css`
  - **Çözüm:** Başlangıç ekranı 9 ren geyiği ve Elif sahnesiyle güçlendirildi; Bölüm 1, 2 ve 3 kilit açılışlarına 2 cümlelik dengeli **📡 Telsiz Notu** perde geçişleri eklendi.

- [x] **S8.5 — Zafer ekranına "O Gece Gerçekte Ne Oldu?" Epilogu**
  - **Etkilenen Dosyalar:** `web/index.html`, `web/styles.css`, `web/sw.js`
  - **Çözüm:** Zafer ekranına `21:10 → 00:00` arası tüm olayları (Sena'nın kart kopyalaması, `#CAM-04`, Bora'nın Uslu listesi sırrı, `+3 saat` hatası ve Noel kalkışı) bağlayan 5 maddelik kronolojik epilog eklendi (`sw.js` `v6`).
