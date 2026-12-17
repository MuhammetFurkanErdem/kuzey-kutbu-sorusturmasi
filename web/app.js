(() => {
  "use strict";

  const STORAGE_KEY = "kizil_kizak_v2_state";
  const THEME_KEY = "kizil_kizak_theme";
  const SOUND_KEY = "kizil_kizak_sound";
  const HASH_SALT = "kizil_kizak_1224";
  const HINT_PENALTY_MS = 2 * 60 * 1000; // Her ipucu +2 dakika ceza
  const FINAL_COOLDOWN_SEC = 15;

  // Meraklı yazılımcılar için konsol selamı
  try {
    console.log(
      "%c❄️ VAKA #1224: Hey dedektif, konsolda ipucu yok — masadaki kağıtlara dön! 🛷",
      "color:#38bdf8;font-weight:bold;font-size:13px;"
    );
  } catch {
    // yoksay
  }

  // Tüm çözümler tuzlanmış SHA-256 özetleriyle saklanır (file:// ve https:// üzerinde sorunsuz çalışır)
  const SOLUTION_HASHES = {
    1: "d3dd2809d20b8e39659ec50884fd4ed1d4098c58cf6f0d6d68391613ba91ec8d",
    2: "69caf61771f234fecdc20a0548cde931b6ecfe10b90989d596cfa19c4f9e5519",
    3: "2d1e55242cb1ac7dfeaa73b6b6068cf5d3132423efb6155ddf03ce41e68db936",
    final: {
      q1: "213575fb4398e3706aed1b0a1ac5ba5b74dd1e88e6248ca46eeff197b8a46a4c",
      q2: "460cefe8bbfef1e6f7d3d19bf6449d6020aa8430ddefcd721aeb979a33e9ebce",
      q3: "7e62ab6142e37d9b9436bde7ad3772845257e1e1c5ddaf73b920531b6a4190c1",
      q4: "b0bbc2f36ccac4e67319eca77e73923467d9312a4428cfd6eab28ada8cef592e"
    }
  };

  // Yaygın yön/tuzak/eksik parça hatalarında cevabı vermeden akıllı yönlendirme özetleri
  const SMART_FEEDBACK_HASHES = {
    s1Reversed: "b6a6e5356efa5e8db6539f2fde9f23d0fdb98bec529294305cdd74b3dd24ce1d",
    s3MissingCulprit: "7d8914923d7db1c9dd705cfb4713d152acf66bd858881584ed5d239838a0c579",
    s3RevFull: "f61ae71cb8c9952750ddbe256d762c5182fd2b2c3823b490632e2ab78f7e13a3",
    s3RevShort: "064375ec8846cd2fdf46dc9f04a523ab8615c251e026d3d4985b484f24a40e3d",
    s3PktTrapFull: "5348ce742d471ad79f8ac7ef45f38143eb4d627d032da02fcf629411f9a2bb09",
    s3PktTrapShort: "85ccb28ea95dc80368836f80236da8364a51576983c079caa654ee47792e672e",
    s3PktArvTrapFull: "5e6fba576cb1b84ee46886d8089dca477f74403c768f4486cebcae83b1fbef97",
    s3PktArvTrapShort: "7f806ba6ff04d2defe11471921ff87d1edbd5e41d6a0af543c48939d22194e5d"
  };

  const HINTS = {
    1: [
      "İpucu 1/3: İhtiyacınız olan 3 parça tek bir kağıtta değil; masadaki teknik şema, dağıtım durumu ve el yazısı notlar arasında dağılmış durumda.",
      "İpucu 2/3: Bağlantı şemasında yama yüklemeye açık tek bir hat var. Haritada ise yalnızca koordinatı sıfırlanan bölgeleri sayın.",
      "İpucu 3/3: 5 harfli çekirdek kodu için peçetedeki saatleri en erken saatten en geçe doğru sıralayıp her satırın ilk harfine bakın; sonra bulduğunuz 3 parçayı sırayla birleştirin."
    ],
    2: [
      "İpucu 1/3: Bölüm 1 günlüğündeki kapı giriş-çıkış saatlerine dikkat edin. Aynı dakikalarda o kişi başka bir yerde görünüyor olabilir mi?",
      "İpucu 2/3: Bir personel aynı anda iki farklı birimde bulunamayacağına göre, fiziksel fiş veya kamera kaydıyla doğrulanan konumun tesis kodunu yerleşke listesinden bulun.",
      "İpucu 3/3: İlk parça o kişinin gerçekte bulunduğu birimin tesis kodu, ikinci parça o kişinin kart numarası, üçüncü parça ise Bölüm 1'deki şüpheli USB cihaz kodunun son 2 hanesidir."
    ],
    3: [
      "İpucu 1/3: İlk parça için Bölüm 2'deki cihaz zimmeti ile sensör kayıtlarını karşılaştırıp ifadesi tamamen çöken kişiyi belirleyin.",
      "İpucu 2/3: Kat planında kamerasız görünen koridorlar sizi yanıltmasın — o saatte vardiya kayıtlarına göre içeride çalışan veya nöbette olan birileri var mı kontrol edin.",
      "İpucu 3/3: Bölüm 2'de kısa devre yüzünden geçici olarak kapanan kameranın bulunduğu koridoru takip edin; Teknik Atölye'den Sunucu Odası A'ya giderken geçtiğiniz kapı kodlarını failin kart koduyla birleştirin."
    ]
  };

  // Bağımlılıksız, güvenli bağlam (HTTPS) gerektirmeyen saf JS SHA-256
  function sha256Hex(str) {
    const bytes = new TextEncoder().encode(str);
    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const bitLen = bytes.length * 8;
    const padLen = (bytes.length + 9 + 63) & ~63;
    const buf = new Uint8Array(padLen);
    buf.set(bytes);
    buf[bytes.length] = 0x80;
    const view = new DataView(buf.buffer);
    view.setUint32(padLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(padLen - 4, bitLen >>> 0, false);

    const W = new Uint32Array(64);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    for (let off = 0; off < padLen; off += 64) {
      for (let i = 0; i < 16; i++) W[i] = view.getUint32(off + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(W[i - 15], 7) ^ rotr(W[i - 15], 18) ^ (W[i - 15] >>> 3);
        const s1 = rotr(W[i - 2], 17) ^ rotr(W[i - 2], 19) ^ (W[i - 2] >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0;
      H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
      H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    return H.map((x) => x.toString(16).padStart(8, "0")).join("");
  }

  function hashAnswer(key, value) {
    return sha256Hex(`${HASH_SALT}:${key}:${value}`);
  }

  function generateTeamId() {
    const rand = Math.random().toString(36).slice(2, 8);
    return `t_${Date.now().toString(36)}_${rand}`;
  }

  function defaultState() {
    return {
      teamId: generateTeamId(),
      teamName: "",
      started: false,
      startedAt: null,
      finishedAt: null,
      unlocked: { 1: false, 2: false, 3: false },
      hintsUsed: { 1: 0, 2: 0, 3: 0 },
      finalWrongAttempts: 0,
      finalCooldownUntil: 0,
      solved: false
    };
  }

  function loadState() {
    const base = defaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return base;
      return {
        ...base,
        ...parsed,
        teamId: parsed.teamId || base.teamId,
        unlocked: { ...base.unlocked, ...(parsed.unlocked || {}) },
        hintsUsed: { ...base.hintsUsed, ...(parsed.hintsUsed || {}) }
      };
    } catch {
      return base;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // localStorage kapalıysa sessizce devam et
    }
  }

  // Esnek normalizasyon: Türkçe harfler, büyük/küçük harf, tire/boşluk/alt çizgi toleransı
  function normalizeCode(value) {
    return String(value || "")
      .replace(/[ıİi]/g, "I")
      .replace(/[üÜ]/g, "U")
      .replace(/[öÖ]/g, "O")
      .replace(/[şŞ]/g, "S")
      .replace(/[çÇ]/g, "C")
      .replace(/[ğĞ]/g, "G")
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "");
  }

  function formatDuration(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const secs = String(totalSec % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  }

  function totalHintsCount() {
    return (state.hintsUsed[1] || 0) + (state.hintsUsed[2] || 0) + (state.hintsUsed[3] || 0);
  }

  function computeRank(netElapsedMs, hints) {
    const netMinutes = netElapsedMs / 60000;
    if (hints <= 1 && netMinutes <= 35) return "🏆 Baş Kutup Dedektifleri";
    if (netMinutes <= 45) return "⭐ Kıdemli Siber Analistler";
    return "❄️ Azimli Kutup Müfettişleri";
  }

  // --- OPSİYONEL WEB AUDIO SES EFEKTLERİ (KAFE DOSTU: VARSAYILAN KAPALI) ---
  let soundEnabled = false;
  let audioCtx = null;

  try {
    soundEnabled = localStorage.getItem(SOUND_KEY) === "on";
  } catch {
    soundEnabled = false;
  }

  function playTone(freq, startOffset, duration, type, gainLevel) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime + startOffset;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playSound(kind) {
    if (!soundEnabled) return;
    const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextCtor) return;
    try {
      if (!audioCtx) audioCtx = new AudioContextCtor();
      if (audioCtx.state === "suspended") audioCtx.resume();
      if (kind === "unlock") {
        playTone(523.25, 0, 0.14, "triangle", 0.12);
        playTone(783.99, 0.11, 0.22, "triangle", 0.14);
      } else if (kind === "error") {
        playTone(220, 0, 0.12, "sawtooth", 0.07);
        playTone(174.61, 0.12, 0.16, "sawtooth", 0.07);
      } else if (kind === "hint") {
        playTone(659.25, 0, 0.16, "sine", 0.09);
      } else if (kind === "victory") {
        playTone(523.25, 0, 0.15, "triangle", 0.12);
        playTone(659.25, 0.12, 0.15, "triangle", 0.12);
        playTone(783.99, 0.24, 0.15, "triangle", 0.13);
        playTone(1046.5, 0.36, 0.35, "triangle", 0.15);
      }
    } catch {
      // Ses engellendiyse sessizce geç
    }
  }

  // --- CİHAZLAR ARASI DURUM AKTARIMI (BASE64URL) ---
  function encodeSyncPayload(s) {
    const compact = {
      id: s.teamId || generateTeamId(),
      t: (s.teamName || "Kutup Ekibi").slice(0, 40),
      sa: s.startedAt || Date.now(),
      fa: s.finishedAt || 0,
      u: (s.unlocked[1] ? 1 : 0) | (s.unlocked[2] ? 2 : 0) | (s.unlocked[3] ? 4 : 0),
      h: [s.hintsUsed[1] || 0, s.hintsUsed[2] || 0, s.hintsUsed[3] || 0],
      w: s.finalWrongAttempts || 0,
      c: s.finalCooldownUntil || 0,
      s: s.solved ? 1 : 0
    };
    const bytes = new TextEncoder().encode(JSON.stringify(compact));
    let bin = "";
    bytes.forEach((b) => {
      bin += String.fromCharCode(b);
    });
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodeSyncPayload(token) {
    const b64 = token.replace(/-/g, "+").replace(/_/g, "/");
    const pad = b64.length % 4 ? "=".repeat(4 - (b64.length % 4)) : "";
    const bin = atob(b64 + pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const data = JSON.parse(new TextDecoder().decode(bytes));
    if (!data || typeof data !== "object" || typeof data.sa !== "number") return null;

    const u = Number(data.u) || 0;
    const h = Array.isArray(data.h) ? data.h : [0, 0, 0];
    return {
      teamId: data.id ? String(data.id).slice(0, 48) : generateTeamId(),
      teamName: String(data.t || "Kutup Ekibi").slice(0, 40),
      started: true,
      startedAt: data.sa,
      finishedAt: data.fa ? Number(data.fa) : null,
      unlocked: { 1: Boolean(u & 1), 2: Boolean(u & 2), 3: Boolean(u & 4) },
      hintsUsed: {
        1: Math.min(3, Math.max(0, Number(h[0]) || 0)),
        2: Math.min(3, Math.max(0, Number(h[1]) || 0)),
        3: Math.min(3, Math.max(0, Number(h[2]) || 0))
      },
      finalWrongAttempts: Math.max(0, Number(data.w) || 0),
      finalCooldownUntil: Math.max(0, Number(data.c) || 0),
      solved: Boolean(data.s)
    };
  }

  // --- CANLI MODERATÖR TABLOSUNA OTOMATİK GÖNDERİM (SESSİZ & ÇEVRİMDIŞI DOSTU) ---
  async function syncScoreToServer() {
    if (!state.started || !state.startedAt) return;
    if (location.protocol !== "https:" && location.protocol !== "http:") return;

    const syncNote = document.getElementById("syncStatusNote");
    const payload = {
      teamId: state.teamId || generateTeamId(),
      teamName: state.teamName || "Kutup Ekibi",
      startedAt: state.startedAt,
      finishedAt: state.finishedAt,
      unlockedCount: [1, 2, 3].filter((s) => state.unlocked[s]).length,
      hints: totalHintsCount(),
      solved: Boolean(state.solved)
    };

    try {
      const resp = await fetch("./api/scores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (resp.ok && state.solved && syncNote) {
        syncNote.textContent = "✓ Sonucunuz moderatörün canlı liderlik tablosuna otomatik iletildi!";
        syncNote.classList.remove("hidden", "offline");
      } else if (!resp.ok && state.solved && syncNote) {
        syncNote.textContent = "ℹ️ Canlı sunucuya ulaşılamadı — sonucu kopyalayarak moderatöre gösterebilirsiniz.";
        syncNote.classList.remove("hidden");
        syncNote.classList.add("offline");
      }
    } catch {
      if (state.solved && syncNote) {
        syncNote.textContent = "ℹ️ Çevrimdışı mod — internet gelince sonucunuz otomatik iletilir.";
        syncNote.classList.remove("hidden");
        syncNote.classList.add("offline");
      }
    }
  }

  window.addEventListener("online", () => {
    if (state.started) syncScoreToServer();
  });

  let state = loadState();
  let timerInterval = null;
  let cooldownInterval = null;
  let deferredInstallPrompt = null;
  let wakeLockSentinel = null;

  // --- EKRAN UYANIK TUTMA (KAFEDE MASA ÜSTÜNDE EKRAN KARARMASIN) ---
  async function acquireWakeLock() {
    if (!state.started || state.solved) return;
    if (!("wakeLock" in navigator) || document.visibilityState !== "visible") return;
    if (wakeLockSentinel) return;
    try {
      wakeLockSentinel = await navigator.wakeLock.request("screen");
      wakeLockSentinel.addEventListener("release", () => {
        wakeLockSentinel = null;
      });
    } catch {
      // Desteklenmiyorsa veya pil tasarrufu açıksa sessizce geç
    }
  }

  function releaseWakeLock() {
    if (!wakeLockSentinel) return;
    try {
      wakeLockSentinel.release();
    } catch {
      // yoksay
    }
    wakeLockSentinel = null;
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && state.started && !state.solved) {
      acquireWakeLock();
    }
  });

  // --- ZAFER KONFETİSİ (HAFİF, HAREKET TERCİHİNE SAYGILI) ---
  function launchConfetti() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.createElement("canvas");
    canvas.className = "confetti-canvas";
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      canvas.remove();
      return;
    }

    const colors = ["#e11d48", "#10b981", "#f59e0b", "#38bdf8", "#ffffff"];
    const particles = Array.from({ length: 85 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      vx: (Math.random() - 0.5) * 3.2,
      vy: 2.2 + Math.random() * 3.6,
      size: 5 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.18,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    const startTime = performance.now();
    function frame(now) {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const alpha = elapsed > 2400 ? Math.max(0, 1 - (elapsed - 2400) / 800) : 1;
      ctx.globalAlpha = alpha;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6);
        ctx.restore();
      }

      if (elapsed < 3200) {
        requestAnimationFrame(frame);
      } else {
        canvas.remove();
      }
    }
    requestAnimationFrame(frame);
  }

  // --- ÖZEL ONAY MODALI (window.confirm() yerine şık uygulama içi pencere) ---
  let pendingConfirmResolve = null;

  function showConfirmModal({ icon = "⚠️", title = "Onay", message = "", badge = "", okText = "Onayla", danger = false }) {
    const modal = document.getElementById("confirmModal");
    const iconEl = document.getElementById("confirmModalIcon");
    const titleEl = document.getElementById("confirmModalTitle");
    const msgEl = document.getElementById("confirmModalMessage");
    const badgeEl = document.getElementById("confirmModalBadge");
    const okBtn = document.getElementById("confirmOkBtn");

    iconEl.textContent = icon;
    titleEl.textContent = title;
    msgEl.textContent = message;
    if (badge) {
      badgeEl.textContent = badge;
      badgeEl.classList.remove("hidden");
    } else {
      badgeEl.classList.add("hidden");
    }
    okBtn.textContent = okText;
    okBtn.classList.toggle("btn-danger", Boolean(danger));
    modal.classList.remove("hidden");

    return new Promise((resolve) => {
      pendingConfirmResolve = resolve;
    });
  }

  function resolveConfirmModal(result) {
    document.getElementById("confirmModal").classList.add("hidden");
    if (pendingConfirmResolve) {
      const fn = pendingConfirmResolve;
      pendingConfirmResolve = null;
      fn(result);
    }
  }

  document.getElementById("confirmCancelBtn").addEventListener("click", () => resolveConfirmModal(false));
  document.getElementById("confirmOkBtn").addEventListener("click", () => resolveConfirmModal(true));
  document.getElementById("confirmModal").addEventListener("click", (e) => {
    if (e.target.id === "confirmModal") resolveConfirmModal(false);
  });

  // URL hash üzerinden aktarılan durum varsa al (#sync=...)
  async function tryImportFromHash() {
    const hash = location.hash || "";
    const match = hash.match(/sync=([A-Za-z0-9_-]+)/);
    if (!match) return;
    try {
      const imported = decodeSyncPayload(match[1]);
      if (!imported) return;
      const shouldApply =
        !state.started ||
        (await showConfirmModal({
          icon: "📤",
          title: "İlerlemeyi Yükle",
          message: `"${imported.teamName}" ekibinin aktarılan ilerlemesi yüklensin mi? Bu telefondaki mevcut ilerlemenin üzerine yazılır.`,
          okText: "Yükle"
        }));
      if (shouldApply) {
        state = imported;
        saveState();
        renderUI();
        if (state.started && !state.solved) {
          startTimer();
          acquireWakeLock();
        }
      }
      if (history && history.replaceState) {
        history.replaceState(null, "", location.pathname + location.search);
      }
    } catch {
      // Geçersiz aktarım linkini sessizce yoksay
    }
  }

  // DOM referansları
  const startScreen = document.getElementById("start-screen");
  const gameWorkspace = document.getElementById("game-workspace");
  const activeTeamLabel = document.getElementById("activeTeamLabel");
  const timerDisplay = document.getElementById("timerDisplay");
  const finalSubmitBtn = document.getElementById("finalSubmitBtn");
  const transferBtn = document.getElementById("transferBtn");
  const transferModal = document.getElementById("transferModal");
  const transferUrlInput = document.getElementById("transferUrlInput");
  const transferQrWrap = document.getElementById("transferQrWrap");
  const transferQrImg = document.getElementById("transferQrImg");
  const transferFeedback = document.getElementById("transferFeedback");
  const shareTransferBtn = document.getElementById("shareTransferBtn");
  const soundToggleBtn = document.getElementById("soundToggleBtn");
  const tabBtns = document.querySelectorAll(".tab-btn");
  const panels = {
    stage1: document.getElementById("panel-stage1"),
    stage2: document.getElementById("panel-stage2"),
    stage3: document.getElementById("panel-stage3"),
    final: document.getElementById("panel-final")
  };

  // --- SES BUTONU ---
  function renderSoundToggle() {
    soundToggleBtn.textContent = soundEnabled ? "🔊" : "🔇";
    soundToggleBtn.setAttribute("aria-pressed", String(soundEnabled));
  }
  renderSoundToggle();

  soundToggleBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    try {
      localStorage.setItem(SOUND_KEY, soundEnabled ? "on" : "off");
    } catch {
      // yoksay
    }
    renderSoundToggle();
    if (soundEnabled) playSound("hint");
  });

  // --- TEMA (Koyu / Aydınlık Kafe Modu) ---
  function applyTheme(theme) {
    const isLight = theme === "light";
    document.documentElement.dataset.theme = isLight ? "light" : "dark";
    const toggleBtn = document.getElementById("themeToggleBtn");
    const meta = document.getElementById("themeColorMeta");
    if (toggleBtn) toggleBtn.textContent = isLight ? "🌙" : "☀️";
    if (meta) meta.setAttribute("content", isLight ? "#eef4f7" : "#071217");
  }

  try {
    applyTheme(localStorage.getItem(THEME_KEY) || "dark");
  } catch {
    applyTheme("dark");
  }

  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // yoksay
    }
  });

  // --- DURUM AKTARMA MODALI ---
  function buildTransferUrl() {
    const base = `${location.origin && location.origin !== "null" ? location.origin : ""}${location.pathname}${location.search}`;
    return `${base}#sync=${encodeSyncPayload(state)}`;
  }

  function openTransferModal() {
    if (!state.started) return;
    const url = buildTransferUrl();
    transferUrlInput.value = url;
    transferFeedback.textContent = "";

    if (location.protocol === "https:" || location.protocol === "http:") {
      transferQrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=6&data=${encodeURIComponent(url)}`;
      transferQrWrap.classList.remove("hidden");
    } else {
      transferQrWrap.classList.add("hidden");
    }

    shareTransferBtn.classList.toggle("hidden", typeof navigator.share !== "function");
    transferModal.classList.remove("hidden");
  }

  function closeTransferModal() {
    transferModal.classList.add("hidden");
  }

  transferQrImg.addEventListener("error", () => {
    transferQrWrap.classList.add("hidden");
  });

  transferBtn.addEventListener("click", openTransferModal);
  document.getElementById("closeTransferBtn").addEventListener("click", closeTransferModal);
  transferModal.addEventListener("click", (e) => {
    if (e.target === transferModal) closeTransferModal();
  });

  document.getElementById("copyTransferBtn").addEventListener("click", async () => {
    const url = transferUrlInput.value;
    try {
      await navigator.clipboard.writeText(url);
      transferFeedback.textContent = "✓ Aktarım bağlantısı kopyalandı!";
    } catch {
      transferUrlInput.select();
      window.prompt("Bağlantıyı kopyalayın:", url);
    }
  });

  shareTransferBtn.addEventListener("click", async () => {
    if (typeof navigator.share !== "function") return;
    try {
      await navigator.share({
        title: `VAKA #1224 — ${state.teamName || "Kutup Ekibi"} İlerleme Aktarımı`,
        text: "Kızıl Kızak soruşturmasına bu telefondan devam et:",
        url: transferUrlInput.value
      });
    } catch {
      // Kullanıcı iptal etti
    }
  });

  // --- PWA KURULUM & SERVICE WORKER ---
  const installBtn = document.getElementById("installPwaBtn");
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    installBtn.classList.remove("hidden");
  });

  installBtn.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installBtn.classList.add("hidden");
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    installBtn.classList.add("hidden");
  });

  if (
    "serviceWorker" in navigator &&
    (location.protocol === "https:" ||
      location.hostname === "localhost" ||
      location.hostname === "127.0.0.1")
  ) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // Yerel dosya veya desteklenmeyen ortamda sessizce geç
      });
    });
  }

  // --- ZAMANLAYICI ---
  function updateTimerDisplay() {
    if (!state.started || !state.startedAt) {
      timerDisplay.textContent = "00:00";
      return;
    }
    const end = state.solved && state.finishedAt ? state.finishedAt : Date.now();
    timerDisplay.textContent = formatDuration(end - state.startedAt);
  }

  function startTimer() {
    stopTimer();
    if (!state.started || state.solved) return;
    updateTimerDisplay();
    timerInterval = setInterval(updateTimerDisplay, 1000);
  }

  function stopTimer() {
    if (timerInterval !== null) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  // --- FİNAL COOLDOWN ---
  function syncCooldownUI() {
    const remainingMs = (state.finalCooldownUntil || 0) - Date.now();
    if (remainingMs > 0 && !state.solved) {
      const secs = Math.ceil(remainingMs / 1000);
      finalSubmitBtn.disabled = true;
      finalSubmitBtn.textContent = `⏳ Tekrar denemek için ${secs} sn bekleyin...`;
      if (cooldownInterval === null) {
        cooldownInterval = setInterval(syncCooldownUI, 500);
      }
    } else {
      if (cooldownInterval !== null) {
        clearInterval(cooldownInterval);
        cooldownInterval = null;
      }
      finalSubmitBtn.disabled = false;
      finalSubmitBtn.textContent = "🚀 Raporu Onayla ve Kızağı Kurtar";
    }
  }

  // --- SEKME GEÇİŞİ ---
  function switchTab(tabName) {
    tabBtns.forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    Object.entries(panels).forEach(([key, el]) => {
      el.classList.toggle("active", key === tabName);
    });
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll(".btn-next").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchTab(btn.dataset.nextTab);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  function renderHints(stage) {
    const count = state.hintsUsed[stage] || 0;
    const listEl = document.getElementById(`hints-stage${stage}`);
    const remEl = document.getElementById(`hint-rem-${stage}`);
    const btn = document.querySelector(`[data-hint-stage="${stage}"]`);

    remEl.textContent = `${count}/3`;
    btn.disabled = count >= 3;

    listEl.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const div = document.createElement("div");
      div.className = "hint-card";
      div.textContent = HINTS[stage][i];
      listEl.appendChild(div);
    }
  }

  function renderUI() {
    startScreen.classList.toggle("hidden", state.started);
    gameWorkspace.classList.toggle("hidden", !state.started);
    transferBtn.classList.toggle("hidden", !state.started);

    if (state.started && state.teamName) {
      activeTeamLabel.textContent = `Ekip: ${state.teamName} • VAKA #1224`;
    } else {
      activeTeamLabel.textContent = "VAKA #1224: KIZIL KIZAK • Acil Müdahale Konsolu";
    }

    const unlockedCount = [1, 2, 3].filter((s) => state.unlocked[s]).length;
    const hCount = totalHintsCount();
    document.getElementById("progressDisplay").textContent = `${unlockedCount} / 3`;
    document.getElementById("hintCountDisplay").textContent =
      hCount > 0 ? `${hCount} (+${hCount * 2}dk)` : "0";

    // Bölüm 1
    const s1 = Boolean(state.unlocked[1]);
    document.getElementById("badge-stage1").textContent = s1 ? "🔓" : "🔒";
    document.getElementById("tag-stage1").textContent = s1 ? "AÇILDI" : "KİLİTLİ";
    document.getElementById("tag-stage1").classList.toggle("unlocked", s1);
    document.getElementById("lock-stage1").classList.toggle("hidden", s1);
    document.getElementById("content-stage1").classList.toggle("hidden", !s1);
    renderHints(1);

    // Bölüm 2
    const s2 = Boolean(state.unlocked[2]);
    document.getElementById("badge-stage2").textContent = s2 ? "🔓" : "🔒";
    document.getElementById("tag-stage2").textContent = s2 ? "AÇILDI" : "KİLİTLİ";
    document.getElementById("tag-stage2").classList.toggle("unlocked", s2);
    document.getElementById("prereq-stage2").classList.toggle("hidden", s1);
    document.getElementById("lock-stage2").classList.toggle("hidden", !s1 || s2);
    document.getElementById("content-stage2").classList.toggle("hidden", !s2);
    renderHints(2);

    // Bölüm 3
    const s3 = Boolean(state.unlocked[3]);
    document.getElementById("badge-stage3").textContent = s3 ? "🔓" : "🔒";
    document.getElementById("tag-stage3").textContent = s3 ? "AÇILDI" : "KİLİTLİ";
    document.getElementById("tag-stage3").classList.toggle("unlocked", s3);
    document.getElementById("prereq-stage3").classList.toggle("hidden", s2);
    document.getElementById("lock-stage3").classList.toggle("hidden", !s2 || s3);
    document.getElementById("content-stage3").classList.toggle("hidden", !s3);
    renderHints(3);

    // Final
    const banner = document.getElementById("statusBanner");
    const statusText = document.getElementById("statusText");
    const prereqFinal = document.getElementById("prereq-final");
    const finalFormWrapper = document.getElementById("final-form-wrapper");
    const victoryScreen = document.getElementById("victory-screen");
    const badgeFinal = document.getElementById("badge-final");
    const tagFinal = document.getElementById("tag-final");

    if (state.solved) {
      badgeFinal.textContent = "✅";
      tagFinal.textContent = "ÇÖZÜLDÜ";
      tagFinal.classList.add("unlocked");
      prereqFinal.classList.add("hidden");
      finalFormWrapper.classList.add("hidden");
      victoryScreen.classList.remove("hidden");

      const hints = totalHintsCount();
      const rawElapsed = (state.finishedAt || Date.now()) - (state.startedAt || Date.now());
      const penaltyMs = hints * HINT_PENALTY_MS;
      const netElapsed = rawElapsed + penaltyMs;

      document.getElementById("finalTeam").textContent = state.teamName || "Kutup Ekibi";
      document.getElementById("finalRawTime").textContent = formatDuration(rawElapsed);
      document.getElementById("finalPenalty").textContent =
        hints > 0 ? `+${formatDuration(penaltyMs)} (${hints} ipucu)` : "00:00 (0 ipucu)";
      document.getElementById("finalNetTime").textContent = formatDuration(netElapsed);
      document.getElementById("finalRank").textContent = computeRank(netElapsed, hints);

      banner.classList.remove("alert-danger");
      banner.classList.add("alert-success");
      statusText.innerHTML =
        "<strong>SİSTEM KURTARILDI:</strong> ROTA-ÇEKİRDEK yeniden aktif! Tüm kıtaların teslimat koordinatları doğrulandı.";
    } else {
      badgeFinal.textContent = s3 ? "🎯" : "🔒";
      tagFinal.textContent = s3 ? "HAZIR" : "KİLİTLİ";
      tagFinal.classList.remove("unlocked");
      prereqFinal.classList.toggle("hidden", s3);
      finalFormWrapper.classList.toggle("hidden", !s3);
      victoryScreen.classList.add("hidden");

      banner.classList.add("alert-danger");
      banner.classList.remove("alert-success");
      statusText.innerHTML =
        "<strong>SİSTEM KİLİTLİ:</strong> 4 kıtanın koordinatı sıfırlandı. Kağıtlardaki kodlarla günlükleri açın.";
    }

    updateTimerDisplay();
    syncCooldownUI();
  }

  // --- BAŞLATMA FORMU ---
  document.getElementById("startForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("teamNameInput");
    state.teamId = state.teamId || generateTeamId();
    state.teamName = input.value.trim() || "Kutup Ekibi";
    state.started = true;
    state.startedAt = Date.now();
    saveState();
    syncScoreToServer();
    playSound("unlock");
    switchTab("stage1");
    renderUI();
    startTimer();
    acquireWakeLock();
  });

  // --- KOD FORMLARI (SHA-256 DOĞRULAMA) ---
  document.querySelectorAll(".code-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const stage = Number(form.dataset.stage);
      const input = document.getElementById(`input-stage${stage}`);
      const msg = document.getElementById(`msg-stage${stage}`);
      const normalized = normalizeCode(input.value);

      if (!normalized) {
        msg.className = "feedback error";
        msg.textContent = "Lütfen bir erişim kodu girin.";
        playSound("error");
        return;
      }

      const digest = hashAnswer(stage, normalized);
      if (digest === SOLUTION_HASHES[stage]) {
        state.unlocked[stage] = true;
        saveState();
        syncScoreToServer();
        msg.className = "feedback ok";
        msg.textContent = "Erişim kodu doğrulandı!";
        playSound("unlock");
        renderUI();
      } else {
        msg.className = "feedback error";
        if (stage === 1 && digest === SMART_FEEDBACK_HASHES.s1Reversed) {
          msg.textContent =
            "Sıralama ters görünüyor! EVRAK #D7 peçetesindeki maddeleri en erken saatten en geçe doğru dizmeyi deneyin.";
        } else if (stage === 3 && digest === SMART_FEEDBACK_HASHES.s3MissingCulprit) {
          msg.textContent =
            "Gizli rota kapı kodları doğru! Ancak başına Bölüm 2'de kesinleşen gerçek failin Kart ID'sini eklemelisiniz.";
        } else if (
          stage === 3 &&
          (digest === SMART_FEEDBACK_HASHES.s3RevFull || digest === SMART_FEEDBACK_HASHES.s3RevShort)
        ) {
          msg.textContent =
            "Rota yönü ters görünüyor! Teknik Atölye (ATK) çıkışından Sunucu Odası A (SVR-01) yönüne doğru sıralayın.";
        } else if (
          stage === 3 &&
          (digest === SMART_FEEDBACK_HASHES.s3PktTrapFull || digest === SMART_FEEDBACK_HASHES.s3PktTrapShort)
        ) {
          msg.textContent =
            "Dikkat! Paketleme Bandı (PKT-04) koridorunda kamera yok ama EVRAK #G8'e göre o saatte içeride 3 işçi çalışıyor — fail oradan gizlice geçemez!";
        } else if (
          stage === 3 &&
          (digest === SMART_FEEDBACK_HASHES.s3PktArvTrapFull || digest === SMART_FEEDBACK_HASHES.s3PktArvTrapShort)
        ) {
          msg.textContent =
            "Dikkat! Bu yolda kamera yok ama EVRAK #G8'e göre Paketleme'de 3 işçi, Evrak Arşivi'nde ise Güvenlik #09 nöbette!";
        } else {
          msg.textContent = "Geçersiz erişim kodu. Kağıtlardaki ve önceki bölümdeki değerleri tekrar kontrol edin.";
        }
        playSound("error");
      }
    });
  });

  // --- İPUCU BUTONLARI (+2 DK CEZA ONAYLI) ---
  document.querySelectorAll(".btn-hint").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const stage = Number(btn.dataset.hintStage);
      const current = state.hintsUsed[stage] || 0;
      if (current >= 3) return;

      const confirmed = await showConfirmModal({
        icon: "💡",
        title: `Bölüm ${stage} — ${current + 1}. İpucu`,
        message: "Bu aşama için sıradaki yönlendirme ipucu açılsın mı?",
        badge: "⏱️ Yarışma süresine +2 dakika ceza eklenir",
        okText: "İpucunu Aç"
      });
      if (!confirmed) return;

      state.hintsUsed[stage] = current + 1;
      saveState();
      syncScoreToServer();
      playSound("hint");
      renderUI();
    });
  });

  // --- FİNAL FORMU (SHA-256 + COOLDOWN KORUMALI) ---
  document.getElementById("finalForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!state.unlocked[3] || state.solved) return;

    if (Date.now() < (state.finalCooldownUntil || 0)) {
      syncCooldownUI();
      return;
    }

    const answers = {
      q1: document.getElementById("q1").value,
      q2: document.getElementById("q2").value,
      q3: document.getElementById("q3").value,
      q4: document.getElementById("q4").value
    };

    let correctCount = 0;
    Object.keys(SOLUTION_HASHES.final).forEach((key) => {
      if (hashAnswer(key, answers[key]) === SOLUTION_HASHES.final[key]) correctCount += 1;
    });

    const msg = document.getElementById("msg-final");
    if (correctCount === 4) {
      state.solved = true;
      state.finishedAt = Date.now();
      state.finalCooldownUntil = 0;
      stopTimer();
      releaseWakeLock();
      saveState();
      syncScoreToServer();
      msg.textContent = "";
      playSound("victory");
      renderUI();
      launchConfetti();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      state.finalWrongAttempts = (state.finalWrongAttempts || 0) + 1;
      state.finalCooldownUntil = Date.now() + FINAL_COOLDOWN_SEC * 1000;
      saveState();
      playSound("error");
      msg.className = "feedback error";
      msg.textContent =
        `Rapor reddedildi: 4 sorudan ${correctCount} tanesi doğru ` +
        `(Hatalı deneme: ${state.finalWrongAttempts}). ${FINAL_COOLDOWN_SEC} saniye sonra tekrar deneyebilirsiniz.`;
      syncCooldownUI();
    }
  });

  // --- YARIŞMA SONUCUNU KOPYALA ---
  document.getElementById("copyScoreBtn").addEventListener("click", async () => {
    const hints = totalHintsCount();
    const rawElapsed = (state.finishedAt || Date.now()) - (state.startedAt || Date.now());
    const penaltyMs = hints * HINT_PENALTY_MS;
    const netElapsed = rawElapsed + penaltyMs;
    const rank = computeRank(netElapsed, hints);
    const summary =
      `🎄 VAKA #1224: KIZIL KIZAK — ÇÖZÜLDÜ!\n` +
      `Ekip: ${state.teamName || "Kutup Ekibi"}\n` +
      `Ham Süre: ${formatDuration(rawElapsed)}\n` +
      `İpucu Cezası: +${formatDuration(penaltyMs)} (${hints} ipucu)\n` +
      `Net Yarışma Süresi: ${formatDuration(netElapsed)}\n` +
      `Derece: ${rank}`;

    const fb = document.getElementById("copyFeedback");
    try {
      await navigator.clipboard.writeText(summary);
      fb.textContent = "✓ Sonuç panoya kopyalandı! Kulüp grubuna yapıştırabilirsiniz.";
    } catch {
      window.prompt("Sonucu kopyalayın:", summary);
    }
  });

  // --- SIFIRLAMA BUTONU ---
  document.getElementById("resetBtn").addEventListener("click", async () => {
    const ok = await showConfirmModal({
      icon: "↺",
      title: "Soruşturmayı Sıfırla",
      message: "Ekip adı, geçen süre, açılan bölümler ve ipucu sayacı tamamen sıfırlansın mı?",
      okText: "Sıfırla",
      danger: true
    });
    if (!ok) return;
    stopTimer();
    releaseWakeLock();
    if (cooldownInterval !== null) {
      clearInterval(cooldownInterval);
      cooldownInterval = null;
    }
    closeTransferModal();
    state = defaultState();
    saveState();
    document.getElementById("teamNameInput").value = "";
    ["input-stage1", "input-stage2", "input-stage3"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });
    ["msg-stage1", "msg-stage2", "msg-stage3", "msg-final", "copyFeedback"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = "";
    });
    const syncNote = document.getElementById("syncStatusNote");
    if (syncNote) syncNote.classList.add("hidden");
    document.getElementById("finalForm").reset();
    switchTab("stage1");
    renderUI();
  });

  // İlk yükleme: Aktarım sonrası doğru sekmeye yönlendir
  if (state.started) {
    if (state.solved || state.unlocked[3]) switchTab("final");
    else if (state.unlocked[2]) switchTab("stage3");
    else if (state.unlocked[1]) switchTab("stage2");
    else switchTab("stage1");
  }

  renderUI();
  if (state.started) {
    syncScoreToServer();
  }
  if (state.started && !state.solved) {
    startTimer();
    acquireWakeLock();
  }
  tryImportFromHash();
})();
