/**
 * Anis — hamkorlik arizasini Telegram'ga yuboruvchi Cloudflare Worker.
 *
 * Secret'lar (wrangler secret put ...):
 *   TELEGRAM_BOT_TOKEN  — @BotFather bergan token
 *   TELEGRAM_CHAT_ID    — savdo bo'limi guruhi ID (masalan -1001234567890)
 * O'zgaruvchi (wrangler.toml [vars]):
 *   ALLOWED_ORIGIN      — vergul bilan ajratilgan ruxsat etilgan domenlar,
 *                         masalan "https://sanjarbekadirov.github.io,https://anis.uz"
 */

const MAX_BODY = 4096;
const TYPES = { diler: "Diler", dokon: "Do'kon", restoran: "Restoran / oshxona" };

function allowedOrigins(env) {
  return String(env.ALLOWED_ORIGIN || "")
    .split(",")
    .map((s) => s.trim().replace(/\/$/, ""))
    .filter(Boolean);
}

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function json(data, status, headers) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...headers },
  });
}

function esc(v, max = 300) {
  return String(v == null ? "" : v)
    .slice(0, max)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export default {
  async fetch(request, env) {
    const origin = (request.headers.get("Origin") || "").replace(/\/$/, "");
    const allowed = allowedOrigins(env);
    const originOk = origin && allowed.includes(origin);
    const cors = originOk ? corsHeaders(origin) : { Vary: "Origin" };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: originOk ? 204 : 403, headers: cors });
    }
    if (request.method !== "POST") return json({ ok: false, error: "method" }, 405, cors);
    if (!originOk) return json({ ok: false, error: "origin" }, 403, cors);
    if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return json({ ok: false, error: "config" }, 500, cors);

    const raw = await request.text();
    if (raw.length > MAX_BODY) return json({ ok: false, error: "too_large" }, 413, cors);

    let d;
    try {
      d = JSON.parse(raw);
    } catch {
      return json({ ok: false, error: "bad_json" }, 400, cors);
    }

    // Honeypot: bot to'ldirgan bo'lsa — jim "muvaffaqiyat", Telegram'ga yubormaymiz
    if (d.company_website) return json({ ok: true }, 200, cors);

    const name = String(d.name || "").trim();
    const phoneDigits = String(d.phone || "").replace(/\D/g, "");
    if (name.length < 2 || name.length > 80) return json({ ok: false, error: "name" }, 422, cors);
    if (phoneDigits.length !== 12 || !phoneDigits.startsWith("998")) return json({ ok: false, error: "phone" }, 422, cors);

    const phone = `+${phoneDigits.slice(0, 3)} (${phoneDigits.slice(3, 5)}) ${phoneDigits.slice(5, 8)}-${phoneDigits.slice(8, 10)}-${phoneDigits.slice(10, 12)}`;
    const type = TYPES[d.type] || esc(d.type_label, 40) || "—";
    const lines = [
      "🧂 <b>Yangi hamkorlik arizasi — Anis</b>",
      "",
      `👤 <b>Ism:</b> ${esc(name, 80)}`,
      `📞 <b>Telefon:</b> <a href="tel:+${phoneDigits}">${phone}</a>`,
      `📍 <b>Viloyat:</b> ${esc(d.region, 60) || "—"}`,
      `🏷 <b>Mijoz turi:</b> ${type}`,
      `📦 <b>Mahsulot:</b> ${esc(d.sku_label || d.sku, 60) || "—"}`,
    ];
    if (d.comment) lines.push(`💬 <b>Izoh:</b> ${esc(d.comment, 600)}`);
    lines.push("", `🌐 ${esc(d.lang, 5).toUpperCase() || "UZ"} · ${esc(d.page, 200)}`);

    const tg = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: env.TELEGRAM_CHAT_ID,
        text: lines.join("\n"),
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });

    if (!tg.ok) return json({ ok: false, error: "telegram" }, 502, cors);
    return json({ ok: true }, 200, cors);
  },
};
