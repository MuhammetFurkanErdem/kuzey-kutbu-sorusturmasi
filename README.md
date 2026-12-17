# VAKA #1224: KIZIL KIZAK — Kuzey Kutbu Siber Soruşturması

Üniversite **Yazılım Geliştirme Kulübü** kafe ve sosyal etkinlikleri için tasarlanmış, **Noel temalı, kağıt + mobil PWA (Progressive Web App) hibrit** işbirlikçi dedektiflik masa oyunudur.

- **Oyuncu Sayısı:** 3–7 kişi (Gizli rol yok, oyuncu elemesi yok; ortak dedektif masası)
- **Oyun Süresi:** 30–40 dakika (Kurallar 2–3 dakikada anlatılır)
- **Oynanış Ortamı:** Kafe masası uyumlu — Fiziksel kağıt deliller + **masa başına 1 akıllı telefon (PWA)** (laptop gerektirmez)
- **Zorluk:** Dengeli (Hem yazılım/sistem mantığı hem de teknik olmayan üyelerin çözebileceği çapraz delil eşleştirmesi)

## Proje Yapısı

```text
kuzey-kutbu-sorusturmasi/
├── index.html                             # GitHub Pages kök yönlendirmesi (→ web/)
├── README.md                              # Kafe & PWA kurulum ve başlatma rehberi
├── docs/
│   ├── OYUN_KILAVUZU.md                   # Vaka özeti, kurallar, moderatör notları, tam çözüm zinciri
│   └── IYILESTIRME_PLANI.md               # Önceliklendirilmiş geliştirme ve kontrol listesi
├── printables/
│   ├── daginik_delil_dosyasi.html         # 10 adet yazdırılabilir delil kartı (5 sayfa A4 + SVG + QR + karıştırıcı)
│   └── ortak_sorusturma_panosu.html       # Kafe masası için tek sayfa A4 yatay ortak çalışma panosu
└── web/
    ├── index.html                         # Mobil-öncelikli Kuzey Kutbu Siber Günlük & Delil Terminali (PWA)
    ├── moderator.html                     # Moderatör canlı liderlik tablosu + 1 dakikalık kafe açılış kartı
    ├── styles.css                         # Koyu & Aydınlık kafe temalı mobil arayüz stilleri
    ├── app.js                             # Ekip başlatma, SHA-256 doğrulama, Wake Lock, durum aktarım, konfeti
    ├── manifest.webmanifest               # PWA uygulama bildirimi (Ana Ekrana Ekle / tam ekran)
    ├── sw.js                              # Service Worker (zayıf kafe Wi-Fi'si için çevrimdışı önbellek)
    └── icons/                             # SVG, 192×192 ve 512×512 PWA uygulama ikonları
```

## Hızlı Başlatma (Kafe Etkinliği — Önerilen Akış)

### 1. Web Terminalini HTTPS Üzerinden Yayınlama (PWA)
Web uygulaması saf HTML/CSS/JS'tir; herhangi bir backend veya paket kurulumu gerektirmez. Telefondan **PWA (çevrimdışı destek + tam ekran)** olarak çalışması için `web/` klasörünü ücretsiz bir HTTPS statik barındırmaya yükleyin:
- **GitHub Pages**, **Cloudflare Pages** veya **Netlify Drop** (`web/` klasörünü sürükle-bırak).
- Yayınladığınız HTTPS adresini (örn. `https://kulup.github.io/kizil-kizak/`) kopyalayın.

### 2. Yazdırılabilir Materyalleri Hazırlama
1. `printables/daginik_delil_dosyasi.html` dosyasını tarayıcıda açın:
   - Üst çubuktaki URL alanına yayınladığınız PWA adresini yapıştırın (`EVRAK #K0` üzerindeki **QR Kodu** otomatik oluşur; çevrimdışıysanız *"Özel QR Görseli"* de yükleyebilirsiniz).
   - İsterseniz **"🔀 Kartları Karıştır"** butonuna basıp `#K0` hariç diğer 9 kartı rastgele sıralayın.
   - **Yazdır (Ctrl+P)** ile A4 dikey (tam **5 sayfa**, sayfa başı 2 kart) basın, kesim çizgilerinden ayırıp masaya bırakın.
2. `printables/ortak_sorusturma_panosu.html` dosyasını tek sayfa **A4 yatay** olarak yazdırıp masanın ortasına koyun. Yanına 2–3 kalem bırakın.

### 3. Masada Oynanış (Önemli Not)
- Her masadan **1 kişi ("Terminal Operatörü")** `EVRAK #K0`'daki QR kodu telefonla okutup terminali açar (isteğe bağlı olarak *"📲 Yükle / Ana Ekrana Ekle"* ile tam ekran PWA olarak kullanabilir; aydınlık kafe ortamında üstteki `☀️` butonuyla açık temaya geçilebilir).
- **Tek Cihaz & Aktarım:** İlerleme ve zamanlayıcı telefonun yerel belleğinde (`localStorage`) saklandığı için masa başına tek telefon kullanılması önerilir. Şarj azalması durumunda üst çubuktaki **📤 Aktar** butonuyla (QR kod veya link üzerinden) mevcut ilerleme anında başka bir telefona devredilebilir. Ses efektleri kafe ortamı için varsayılan kapalıdır (`🔇`), istenirse açılabilir.
- Ekip adını yazıp **"🚀 Soruşturmayı Başlat"** butonuna basıldığında süre başlar; oyun bitince zafer ekranındaki **"📋 Yarışma Sonucunu Kopyala"** ile net skor kulüp grubuna gönderilebilir.

### Yerel Test (Geliştirme İçin)
Bilgisayarda PWA ve Service Worker'ı test etmek için yerel sunucu başlatabilirsiniz:
```powershell
python -m http.server 8080 --directory web
```
Ardından `http://localhost:8080` üzerinden açabilirsiniz.

## Moderatör İçin
- Etkinlik öncesinde `docs/OYUN_KILAVUZU.md` dosyasını okumanız yeterlidir.
- Etkinlik sırasında `web/moderator.html` sayfasını kendi telefonunuzda/laptopunuzda açarak **1 dakikalık kafe açılış metnini** okuyabilir ve ekiplerin WhatsApp'tan attığı sonuç mesajlarını yapıştırıp **canlı liderlik tablosu** oluşturabilirsiniz.
- Projeyi doğrudan **GitHub Pages** (`main` dalı, kök klasör) ile yayınlarsanız kök `index.html` otomatik olarak `./web/` PWA terminaline yönlendirir.
