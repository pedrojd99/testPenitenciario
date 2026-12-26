// /api/subscribe — captura de emails de la landing (sustituye al Worker de
// Cloudflare: mismo contrato, pero desplegado junto a la app en Vercel).
//
// Guarda el contacto en una Audience de Resend y (opcional) envía el email de
// bienvenida. Si RESEND_API_KEY no está configurada devuelve 503 y la landing
// mantiene el registro en su cola local de IndexedDB para reintentarlo.
//
// Env:
//   RESEND_API_KEY      obligatoria para activar el endpoint
//   RESEND_AUDIENCE_ID  opcional — audience donde guardar contactos
//   RESEND_FROM         opcional — remitente verificado (ej. "IIAPP <hola@iaiipp.com>");
//                       si está definida se envía el email de bienvenida

const RL_WINDOW_MS = 10 * 60 * 1000;
const RL_MAX = 10;
const rlHits = new Map();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clientIp(req) {
  const xff = req.headers["x-forwarded-for"];
  if (typeof xff === "string" && xff.length) return xff.split(",")[0].trim();
  return req.socket?.remoteAddress || "unknown";
}

function rateLimited(req) {
  const ip = clientIp(req);
  const now = Date.now();
  const hits = (rlHits.get(ip) || []).filter((t) => now - t < RL_WINDOW_MS);
  hits.push(now);
  rlHits.set(ip, hits);
  return hits.length > RL_MAX;
}

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

function clip(v, n) {
  return typeof v === "string" ? v.slice(0, n) : null;
}

async function resend(path, apiKey, body) {
  const r = await fetch(`https://api.resend.com${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const data = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, data };
}

function welcomeHtml() {
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#18212c;line-height:1.55">
    <h1 style="margin:0 0 16px;font-size:22px">Ya estás en la lista de IIAPP</h1>
    <p>Te avisaremos cuando se publique la próxima convocatoria de Ayudantes de Instituciones Penitenciarias y si cambia alguna ley del programa.</p>
    <p>Mientras tanto:</p>
    <ul>
      <li><a href="https://iaiipp.com/app#/examenes">Haz el examen de 2026</a> con su reloj y su nota de corte</li>
      <li><a href="https://iaiipp.com/recursos/cuaderno-iipp-2026.html">Imprime el cuaderno</a> con el programa y las plantillas</li>
      <li><a href="https://iaiipp.com/herramientas/simulador-nota.html">Calcula tu nota</a></li>
    </ul>
    <p style="color:#566270;font-size:13px">Para darte de baja, responde a este correo con la palabra BAJA.</p>
  </div>`;
}

export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.end();
    return;
  }
  res.setHeader("Access-Control-Allow-Origin", "*");

  if (req.method !== "POST") return json(res, 405, { error: "method_not_allowed" });
  if (rateLimited(req)) return json(res, 429, { error: "rate_limited" });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return json(res, 503, { error: "service_disabled" });

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const email = (typeof body?.email === "string" ? body.email : "").trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return json(res, 400, { error: "invalid_email" });
  }

  const meta = {
    source: clip(body.source, 60),
    previous_app: clip(body.previous_app, 120),
    exam_when: clip(body.exam_when, 60),
    need: clip(body.need, 300),
    ts: clip(body.ts, 40),
  };

  // 1) Guardar contacto en la audience (idempotente: Resend deduplica por email)
  const audienceId = process.env.RESEND_AUDIENCE_ID;
  if (audienceId) {
    const r = await resend(`/audiences/${audienceId}/contacts`, apiKey, {
      email,
      unsubscribed: false,
    });
    // 409/422 por duplicado no es error para el usuario
    if (!r.ok && r.status !== 409 && r.status !== 422) {
      console.error("[subscribe] resend_contact_failed:", r.status, r.data);
      return json(res, 502, { error: "upstream_error" });
    }
  }

  // 2) Email de bienvenida (best-effort: no bloquea el alta)
  const from = process.env.RESEND_FROM;
  if (from) {
    const r = await resend("/emails", apiKey, {
      from,
      to: [email],
      subject: "Ya estás en la lista de IIAPP",
      html: welcomeHtml(),
      headers: { "X-Entity-Ref-ID": `sub-${Date.now()}` },
    });
    if (!r.ok) console.error("[subscribe] welcome_email_failed:", r.status, r.data);
  }

  // Sin el correo: los registros de Vercel no son sitio para datos personales.
  console.log("[subscribe] ok", JSON.stringify(meta));
  return json(res, 200, { ok: true });
}
