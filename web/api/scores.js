// Vercel Serverless Function — VAKA #1224 Canlı Skor & İlerleme API'si
// Bağımlılıksız saf Upstash Redis REST API kullanır (Vercel Storage -> Upstash Redis)

const REDIS_HASH_KEY = "kizil_kizak:teams:v1";
const HINT_PENALTY_SEC = 120; // +2 dk / ipucu

const MODERATOR_ANSWERS = [
  { label: "Bölüm 1 Kodu", code: "1225-4-KUTUP", note: "Port 1225, 4 bozuk kıta, #D7 en erken → en geç baş harfler" },
  { label: "Bölüm 2 Kodu", code: "KNT-02-ELF-104-12", note: "Gerçek tesis KNT-02, Kopyalanan kart ELF-104, Cihaz kodu A4:C9:12 son 2 hane" },
  { label: "Yanlış İz (Red Herring)", code: "Bora (ELF-209)", note: "21:36–21:46 arası kaybolur; Bölüm 2'de kendini 'Uslu' listesine almaya çalışırken yakalanır" },
  { label: "Bölüm 3 Kodu", code: "ELF-317-B4-M7-R9", note: "Fail ELF-317 + #CAM-04 arızalı tek kör nokta rotası: ATK → B4 → Kuzey Tüneli → M7 → Bakım Holü → R9 → SVR-01" },
  { label: "Final Raporu", code: "4 Doğru Seçim", note: "1) Sena Yılmaz (ELF-317) • 2) Elif Karadağ (ELF-104) • 3) Kart Kopyalama + Port 1225 USB (A4:C9:12) • 4) AURORA2 tatbikatı + unutulan +3 saat (UTC+3)" }
];

function getRedisConfig() {
  const url = (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "").replace(/\/+$/, "");
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
  return url && token ? { url, token } : null;
}

function getExpectedPin() {
  return String(process.env.MODERATOR_PIN || "1224").trim();
}

function isPinValid(req) {
  const provided = String(req.headers["x-mod-pin"] || "").trim();
  return provided.length > 0 && provided === getExpectedPin();
}

async function redisCmd(cfg, commandArray) {
  const resp = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(commandArray)
  });
  if (!resp.ok) {
    throw new Error(`Redis HTTP ${resp.status}`);
  }
  const data = await resp.json();
  if (data.error) throw new Error(data.error);
  return data.result;
}

function sanitizeTeamPayload(body) {
  if (!body || typeof body !== "object") return null;
  const teamId = String(body.teamId || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 48);
  const teamName = String(body.teamName || "").trim().slice(0, 40);
  const startedAt = Number(body.startedAt);
  if (!teamId || !teamName || !Number.isFinite(startedAt) || startedAt <= 0) return null;

  const unlockedCount = Math.min(3, Math.max(0, Math.floor(Number(body.unlockedCount) || 0)));
  const hints = Math.min(9, Math.max(0, Math.floor(Number(body.hints) || 0)));
  const solved = Boolean(body.solved);
  const finishedAt = solved && Number.isFinite(Number(body.finishedAt)) ? Number(body.finishedAt) : null;
  const rawSec = solved && finishedAt ? Math.max(0, Math.floor((finishedAt - startedAt) / 1000)) : null;
  const penaltySec = hints * HINT_PENALTY_SEC;
  const netSec = rawSec !== null ? rawSec + penaltySec : null;

  return {
    teamId,
    teamName,
    startedAt,
    finishedAt,
    unlockedCount,
    hints,
    penaltySec,
    rawSec,
    netSec,
    solved,
    updatedAt: Date.now()
  };
}

function parseHgetall(raw) {
  const list = [];
  if (Array.isArray(raw)) {
    for (let i = 0; i < raw.length; i += 2) {
      try {
        const parsed = JSON.parse(raw[i + 1]);
        if (parsed && parsed.teamId) list.push(parsed);
      } catch {
        // bozuk kaydı atla
      }
    }
  } else if (raw && typeof raw === "object") {
    Object.values(raw).forEach((val) => {
      try {
        const parsed = typeof val === "string" ? JSON.parse(val) : val;
        if (parsed && parsed.teamId) list.push(parsed);
      } catch {
        // bozuk kaydı atla
      }
    });
  }
  return list;
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store, max-age=0");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const cfg = getRedisConfig();

  // OYUNCU SENKRONİZASYONU (Herkese açık — yalnızca kendi ekip ilerlemesini yazar)
  if (req.method === "POST") {
    if (!cfg) {
      return res.status(503).json({ ok: false, configured: false, error: "Veritabanı henüz yapılandırılmadı." });
    }
    try {
      const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
      const clean = sanitizeTeamPayload(body);
      if (!clean) {
        return res.status(400).json({ ok: false, error: "Geçersiz ekip verisi." });
      }
      await redisCmd(cfg, ["HSET", REDIS_HASH_KEY, clean.teamId, JSON.stringify(clean)]);
      return res.status(200).json({ ok: true, updatedAt: clean.updatedAt });
    } catch (err) {
      return res.status(500).json({ ok: false, error: "Kayıt sırasında hata oluştu." });
    }
  }

  // MODERATÖR GİRİŞİ / CANLI LİSTE (PIN korumalı)
  if (req.method === "GET") {
    if (!isPinValid(req)) {
      return res.status(401).json({ ok: false, error: "Geçersiz moderatör PIN kodu." });
    }
    if (!cfg) {
      return res.status(200).json({
        ok: true,
        configured: false,
        serverTime: Date.now(),
        teams: [],
        answers: MODERATOR_ANSWERS
      });
    }
    try {
      const raw = await redisCmd(cfg, ["HGETALL", REDIS_HASH_KEY]);
      const teams = parseHgetall(raw);
      return res.status(200).json({
        ok: true,
        configured: true,
        serverTime: Date.now(),
        teams,
        answers: MODERATOR_ANSWERS
      });
    } catch (err) {
      return res.status(500).json({ ok: false, error: "Veritabanı okunamadı." });
    }
  }

  // MODERATÖR SİLME / TABLOYU TEMİZLEME (PIN korumalı)
  if (req.method === "DELETE") {
    if (!isPinValid(req)) {
      return res.status(401).json({ ok: false, error: "Geçersiz moderatör PIN kodu." });
    }
    if (!cfg) {
      return res.status(503).json({ ok: false, configured: false, error: "Veritabanı bağlı değil." });
    }
    try {
      const teamId = req.query && req.query.teamId ? String(req.query.teamId).trim() : "";
      if (teamId) {
        await redisCmd(cfg, ["HDEL", REDIS_HASH_KEY, teamId]);
      } else {
        await redisCmd(cfg, ["DEL", REDIS_HASH_KEY]);
      }
      return res.status(200).json({ ok: true });
    } catch (err) {
      return res.status(500).json({ ok: false, error: "Silme işlemi başarısız." });
    }
  }

  return res.status(405).json({ ok: false, error: "Desteklenmeyen istek türü." });
};
