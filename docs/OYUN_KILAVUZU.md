# VAKA #1224: KIZIL KIZAK — Oyun Kılavuzu ve Moderatör Rehberi

> **Uyarı (Oyuncular Okumasın):** Bu dosya vakanın tam çözümünü, tüm erişim kodlarını ve moderatör notlarını içerir.

---

## 1. Vaka Özeti (Hikaye)

Tarih **24 Aralık, saat 22:00**. Noel Baba'nın dünya turuna kalkmasına tam **2 saat** kalmıştır. Ancak Kuzey Kutbu'nun merkezi dağıtım ve rota motoru olan **ROTA-ÇEKİRDEK (NOEL-OS v4.2)** aniden kilitlenir.

İlk teşhis korkutucudur: Küresel dağıtım haritasındaki **4 kıtanın** hediye teslimat koordinatları `0.0000, 0.0000` (**Okyanusun Ortası!**) olarak sıfırlanmıştır. Sistemdeki ilk izler Baş Rota Mimarı **Elif "Elfi" Karadağ**'ı işaret etmektedir; ancak olay yerinde tuhaf çelişkiler vardır.

Masa etrafındaki ekip, **Kuzey Kutbu Acil Siber Müdahale Masası**'dır. Amaçları masadaki dağınık evrakları incelemek, **Kuzey Kutbu Siber Günlük & Delil Terminali** üzerinden kilitli kayıtları açmak, gerçek faili, yöntemini ve sistemin neden kilitli kaldığını bulup Noel kalkışını kurtarmaktır.

---

## 2. Temel Kurallar (2–3 Dakikada Anlatım)

1. **Gizli Rol Yok, Ortak Ekip Var:** Masada kaç kişi olursa olsun (3–7 kişi) herkes aynı takımdadır. Kimse casus değildir, kimse oyundan elenmez.
2. **Kağıtları Bölüşün:** Masanın ortasında 10 adet karışık delil kağıdı vardır. İlk 1 dakikada herkes eline 1–2 kağıt alır, okur ve önemli gördüğü saatleri, kodları, isimleri yüksek sesle paylaşır.
3. **Ortak Panoyu Kullanın:** Masadaki **Ortak Soruşturma Panosu**'na şüphelilerin 21:00–22:00 arası nerede olduğunu, aklananları ve bulduğunuz kodları not edin.
4. **Kağıt + Mobil PWA Terminali Birlikte Çalışır:** Hiçbir kağıt tek başına vakayı çözmez. Her masadan **1 kişi (Terminal Operatörü)** `EVRAK #K0`'daki QR kodu telefonuyla okutup terminali açar, ekip adını yazarak sayacı başlatır. Kağıtlardan bulunan erişim kodları (tire/boşluk fark etmeksizin) terminale girilerek yeni dijital kayıtlar açılır.
5. **Kademeli İpucu Sistemi (+2 dk Ceza):** Bir aşamada 5–7 dakikadan fazla takılırsanız Web Terminali'ndeki **"İpucu İste"** butonunu kullanabilirsiniz. İpuçları 3 kademelidir (hafif yönlendirme → net bağlantı → doğrudan çözüm yolu) ve her ipucu yarışma süresine otomatik **+2 dakika ceza** ekler.
6. **Zafer Koşulu:** 3 dijital bölümü sırayla açtıktan sonra kilidi açılan **Final Raporu** sekmesindeki 4 soruyu doğru yanıtlayıp **ROTA-ÇEKİRDEK** kilidini kaldırmak. (Yanlış denemede 15 saniye bekleme süresi uygulanır.)

---

## 3. Masa Kurulumu ve Moderatör Notları

### Etkinlik Öncesi Hazırlık (Kafe & Mobil PWA)
- `web/` klasörünü ücretsiz bir HTTPS statik barındırmaya (GitHub Pages / Cloudflare Pages / Netlify) yükleyip URL'yi alın.
- `printables/daginik_delil_dosyasi.html` dosyasını tarayıcıda açın, üst çubuğa PWA URL'sini yazarak **`EVRAK #K0`** üzerindeki QR kodu oluşturun, **"🔀 Kartları Karıştır"** ile `#K0` hariç diğer 9 kartı karıştırıp 5 sayfa A4 olarak yazdırın ve kesin.
- `printables/ortak_sorusturma_panosu.html` dosyasını tek sayfa **A4 yatay** olarak yazdırıp kafe masasının ortasına koyun. 2–3 kalem ekleyin.
- **Laptop gerekmez:** Her masadan **1 kişi** telefon kamerasıyla `#K0`'daki QR kodu okutur. İlerleme cihazın yerel belleğinde (`localStorage`) tutulduğu için masa başına tek telefon kullanılması önerilir. Aydınlık kafe ortamlarında üst çubuktaki `☀️` butonuyla yüksek kontrastlı açık temaya geçilebilir.

### Süre Yönetimi (Hedef: 30–40 Dakika)
- **0–5 dk:** Evrakların bölüşülmesi, Brifing Kartı'nın okunması.
- **5–15 dk:** Aşama 1 (`1225-4-KUTUP`) çözümü ve Sunucu Logu'nun incelenmesi.
- **15–25 dk:** Aşama 2 (`KNT-02-ELF-104-12`) alibi çapraz kontrolü, Elif'in aklanması, Donanım/Ahır loglarının açılması.
- **25–33 dk:** Aşama 3 (`ELF-317-B4-M7-R9`) fail tespiti + `#H6` yerleşke krokisinde kamera/tanık elemesiyle kör nokta rotasının bulunması ve gizli günlüğün okunması.
- **33–40 dk:** Final Raporu'nun doğrulanması ve kutlama.

### Moderatör İpuçları
- Oyuncular ilk 3 dakika biraz kaotik hissedebilir — bu normaldir ve oyunun en eğlenceli parçasıdır. Hemen müdahale etmeyin.
- Eğer bir grup yalnızca tek bir kağıda takılıp kalırsa *"Elinizdeki saatleri ve tesis kodlarını başka bir kağıttaki tabloyla eşleştirmeyi denediniz mi?"* diyerek küçük bir dürtme verebilirsiniz.
- Kulüp etkinliğinde birden fazla masa yarışıyorsa, Final Ekranı otomatik olarak **Ham Süre**, **İpucu Cezası (+2 dk/ipucu)** ve **Net Yarışma Süresi**ni hesaplar. Ekipler **"📋 Yarışma Sonucunu Kopyala"** butonuyla net sonuçlarını kulüp sohbet grubuna anında gönderebilir.

---

## 4. Şüpheliler ve Gerçek Alibiler Özeti

| Şüpheli | Görev | Kart ID | İddia Ettiği Yer (21:00–22:00) | Gerçek Durum & Kanıt |
| :--- | :--- | :--- | :--- | :--- |
| **Elif "Elfi" Karadağ** | Baş Rota Mimarı | `ELF-104` | Kantin'de sıcak çikolata içiyordu | **MASUM (Kartı Kopyalandı).** `#F5` Kantin (`KNT-02`) POS fişi (`21:39:04`) ve kamera kaydı 21:35–21:48 arası Kantin'de olduğunu kanıtlar. |
| **Bora "Buzul" Demir** | Veri Tabanı Sorumlusu | `ELF-209` | Paketleme Bandı 3'ten hiç ayrılmadı | **MASUM (Yanlış İz / Red Herring).** `#G8`'de 21:36–21:46 arası ortadan kaybolduğu için başlangıçta şüpheli görünür; ancak Web Bölüm 2'de aslında arka ofisten kendi adını "Yaramaz" listesinden "Uslu"ya taşımaya çalışırken yakalandığı ortaya çıkar. |
| **Sena "Kıvılcım" Yılmaz** | Ağ & Donanım Teknisyeni | `ELF-317` | Geyik Ahırı sensörlerini onarıyordu | **GERÇEK FAİL.** Web Bölüm 2 Ahır (`AHR-03`) sensör kaydında 21:00–22:00 arası `0` giriş var. Sızmada kullanılan `A4:C9:12` USB bakım cihazı ona zimmetli. |
| **Mert "Çıngırak" Arslan** | Lojistik Şefi | `ELF-422` | 21:40 civarı Kantin'deydi | **MASUM.** `#F5` kamera özeti 21:35–21:48 arası Kantin'de Elif ile aynı masada oturduğunu doğrular. |
| **Zeynep "Kutup" Kaya** | YZ Skorlama Analisti | `ELF-508` | 21:35'te Evrak Arşivi'ndeydi | **MASUM.** `#G8` Vardiya Çizelgesi'nde 21:35–21:45 arası `ARV-05`'te güvenlik görevlisi eşliğinde mühürleme kaydı var. |

---

## 5. Tüm İpuçlarının Mantıksal Çözüm Zinciri

### AŞAMA 1 — Sunucu Odası A Günlüklerini Açma
- **Gerekli Kağıtlar:** `#A1`, `#B4`, `#C2`, `#D7`
- **Format (`#A1`):** `[Bakım Portu]-[Bozulan Kıta Sayısı]-[Çekirdek Kodu]`
  1. **Bakım Portu (`#C2`):** Ağ topolojisinde `ROTA-ÇEKİRDEK` üzerine bağlı tek açık bakım portu **`1225`**.
  2. **Bozulan Kıta Sayısı (`#B4`):** Küresel Dağıtım Haritası tablosunda 6 bölgeden **4** tanesinin (Avrupa, Asya, Kuzey Amerika, Afrika) koordinatı `0.0000, 0.0000` (Okyanusun Ortası) olarak sıfırlanmış; Güney Amerika ve Okyanusya sağlam. Değer: **`4`**.
  3. **Çekirdek Kodu (`#D7`):** Kahve lekeli peçetedeki 5 bakım notu **karışık** verilmiştir. Saat sırasına (kronolojik) dizildiğinde baş harfler **`KUTUP`** kelimesini verir:
     - `20:10` — **K**urulum kontrolü tamamlandı
     - `20:20` — **U**ydu bağlantısı doğrulandı
     - `20:35` — **T**ermal sensör sıfırlandı
     - `20:45` — **U**slu/Yaramaz veritabanı mühürlendi
     - `20:55` — **P**aketleme bandı bekleme moduna alındı
- **Erişim Kodu 1:** `1225-4-KUTUP`
- **Açılan Web İçeriği (Bölüm 1 — `AUTH_LOG_24DEC`):**
  - `21:38:12` Kapı Girişi: `ELF-104` (Sunucu Odası A)
  - `21:41:05` USB Bakım Cihazı takıldı — Port `1225` — Cihaz Kodu (MAC): `A4:C9:12`
  - `21:42:00` Yama yüklendi: `rota_tatbikat.patch` (İmza: `ekaradag`)
  - `21:43:18` Kapı Çıkışı: `ELF-104`
  - Sistem uyarısı: Eşzamanlı konum çakışması şüphesi! Bölüm 2 için format: `[Doğrulanan Gerçek Tesis Kodu]-[Kopyalanan Kart ID]-[Cihaz Kodu Son 2 Hane]`

---

### AŞAMA 2 — Alibi Çapraz Kontrolü ve Donanım/Sensör Arşivi
- **Gerekli Kağıtlar:** `#E3`, `#F5`, `#G8` + Web Bölüm 1 Logu
- **Çapraz Eşleştirme:**
  1. Web logu `ELF-104` (Elif) kartının `21:38–21:43` arası Sunucu Odası A'da olduğunu söyler.
  2. Ancak `#F5` (Kantin POS Fişi & Kamera Özeti), Elif'in `21:39:04`'te **Kantin**'de sıcak çikolata aldığını ve `21:35–21:48` arası Mert ile orada olduğunu kanıtlar.
  3. `#G8` (Tesis Kodları) tablosunda Kantin'in tesis kodu **`KNT-02`**'dir.
  4. Kopyalanan kart **`ELF-104`**, Web Bölüm 1'deki cihaz kodunun (`A4:C9:12`) son 2 hanesi **`12`**'dir.
- **Erişim Kodu 2:** `KNT-02-ELF-104-12`
- **Açılan Web İçeriği (Bölüm 2 — `HW_SENSOR_DUMP`):**
  - **Donanım Zimmeti:** `A4:C9:12` cihaz kodlu `KIVILCIM-BRIDGE-07` USB bakım cihazı **`ELF-317` (Sena Yılmaz)** üzerine kayıtlıdır.
  - **Geyik Ahırı (`AHR-03`) Sensör Kaydı:** `21:00–22:00` arası aktif bakım oturumu `0`, kapı geçişi `0`. Sena'nın alibisi tamamen çöker.
  - **Ek Güvenlik Kaydı (Bora'nın Aklanması):** Bora (`ELF-209`) `21:40`'ta arka ofiste kendi adını "Yaramaz" listesinden "Uslu"ya taşımaya çalışırken yakalanmıştır (sabotajla ilgisi yok, utandığı için yerini gizlemiş).
  - **Kamera Arızası & Kör Nokta Analizi:** `#CAM-04` (Kuzey Tüneli) `21:36–21:46` arası kısa devre nedeniyle devre dışı kalmıştır. Fail, Teknik Atölye (`ATK`) çıkışından Sunucu Odası A (`SVR-01`) kapısına kadar hiçbir aktif kameraya ve hiçbir tanığa görünmeden ulaşmıştır.

---

### AŞAMA 3 — Fail Doğrulama, Yerleşke Krokisi Kör Nokta Rotası ve Gizli Günlük
- **Gerekli Kağıtlar:** `#H6` (Kuzey Kutbu Yerleşke Krokisi), `#G8` (Vardiya Tanıkları), `#F5` (Kantin Kaydı) + Web Bölüm 2 Bulguları
- **Format:** `[Gerçek Fail Kart ID]-[Gizli Rota Kapı Kodları]`
  1. **Gerçek Fail Kart ID:** Bölüm 2'deki cihaz zimmeti (`A4:C9:12`) ve boş Geyik Ahırı kaydıyla kesinleşen fail Sena Yılmaz → **`ELF-317`**.
  2. **Kör Nokta Rota Elemesi (`#H6` Krokisi — `ATK → SVR-01`):**
     - Üst yol (`Kantin → Ana Hol`): `#CAM-KNT2` + Elif & Mert (`#F5`) + `#CAM-01` aktif → **Elendi.**
     - Alt yol (`Paketleme → Bakım Holü` veya `Paketleme → Arşiv`): Kamera yok ama `#G8`'e göre `PKT-04`'te **3 işçi**, `ARV-05`'te **Güvenlik #09 + Zeynep** var → **Elendi.**
     - Orta yol (`Kuzey Tüneli → Bakım Holü`): Bölüm 2'ye göre **`#CAM-04` 21:36–21:46 arası kısa devreyle kapalı**, `Bakım Holü`'nde kamera ve tanık yok → **Tek geçerli gizli rota!**
     - Geçilen kapı sensör kodları (`ATK → SVR-01`): **`B4 - M7 - R9`**.
- **Erişim Kodu 3:** `ELF-317-B4-M7-R9`
- **Açılan Web İçeriği (Bölüm 3 — `ROTA_KURTARMA`):**
  - Sena'nın günlüğü ortaya çıkar: `#J9`'daki bütçe reddinden sonra, yönetim kuruluna mevcut sistemin güvensiz olduğunu ve kendi geliştirdiği **AURORA2** yedek mimarisinin şart olduğunu kanıtlamak için `21:55`'te kendini otomatik geri alacak kontrollü bir tatbikat yaması planlamıştır.
  - Ham Sistem Otomatik Geri Alma Kaydı'nda `AYARLANAN HEDEF SAAT: 21:55`, `AKTİF TEST AYARI: YEREL_TEST (UTC+3 / +3 SAAT)` ve `PLANLANAN GERİ ALMA: 00:55 (Beklemede — Kalkış: 00:00)` değerleri görünür; ekip unutulan `+3 saat` test ayarının geri almayı kalkıştan sonraya kaydırdığını kendisi çıkarır.

---

### AŞAMA 4 — Final Soruşturma Raporu (Doğru Yanıtlar)
Web Terminali'nin **Final Raporu** sekmesinde ekip aşağıdaki 4 seçimi doğrulayarak oyunu tamamlar:
1. **Gerçek Fail:** `Sena "Kıvılcım" Yılmaz (ELF-317)`
2. **Kartı Kopyalanan Personel:** `Elif "Elfi" Karadağ (ELF-104)`
3. **Sızma Yöntemi ve Kullanılan Araç:** `Kart Kopyalama + Port 1225 USB Bakım Cihazı (A4:C9:12)`
4. **Kilitlenmenin Asıl Nedeni ve Hatası:** `AURORA2 projesini onaylatmak için tatbikat + unutulan +3 saat (UTC+3) ayarı`

---

## 6. Kademeli İpucu (Hint) Rehberi

Aşağıdaki ipuçları Web Terminali'ne gömülüdür; moderatör gerekirse sözlü olarak da kullanabilir:

- **Bölüm 1 İpuçları:**
  1. İhtiyacınız olan 3 parça tek bir kağıtta değil; masadaki teknik şema, dağıtım durumu ve el yazısı notlar arasında dağılmış durumda.
  2. Bağlantı şemasında yama yüklemeye açık tek bir hat var. Haritada ise yalnızca koordinatı sıfırlanan bölgeleri sayın.
  3. 5 harfli çekirdek kodu için peçetedeki saatleri en erken saatten en geçe doğru sıralayıp her satırın ilk harfine bakın; sonra bulduğunuz 3 parçayı sırayla birleştirin.
- **Bölüm 2 İpuçları:**
  1. Bölüm 1 günlüğündeki kapı giriş-çıkış saatlerine dikkat edin. Aynı dakikalarda o kişi başka bir yerde görünüyor olabilir mi?
  2. Bir personel aynı anda iki farklı birimde bulunamayacağına göre, fiziksel fiş veya kamera kaydıyla doğrulanan konumun tesis kodunu yerleşke listesinden bulun.
  3. İlk parça o kişinin gerçekte bulunduğu birimin tesis kodu, ikinci parça o kişinin kart numarası, üçüncü parça ise Bölüm 1'deki şüpheli USB cihaz kodunun son 2 hanesidir.
- **Bölüm 3 İpuçları:**
  1. İlk parça için Bölüm 2'deki cihaz zimmeti ile sensör kayıtlarını karşılaştırıp ifadesi tamamen çöken kişiyi belirleyin.
  2. Kat planında kamerasız görünen koridorlar sizi yanıltmasın — o saatte vardiya kayıtlarına göre içeride çalışan veya nöbette olan birileri var mı kontrol edin.
  3. Bölüm 2'de kısa devre yüzünden geçici olarak kapanan kameranın bulunduğu koridoru takip edin; Teknik Atölye'den Sunucu Odası A'ya giderken geçtiğiniz kapı kodlarını failin kart koduyla birleştirin.
