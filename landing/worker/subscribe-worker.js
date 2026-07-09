// Cloudflare Worker — captura de suscriptores IIAPP (endpoint POST /subscribe)
//
// Guarda cada email en KV (namespace SUBSCRIBERS) con dedupe por email.
// Opcional: si RESEND_KEY esta configurada, envia email de bienvenida via Resend.
//
// Despliegue: ver landing/worker/README.md
//
// Variables/bindings esperados (wrangler.toml o dashboard):
//   - KV namespace  SUBSCRIBERS
//   - var           ALLOWED_ORIGIN   (ej. https://iaiipp.com)  -- CORS
//   - secret        RESEND_KEY       (opcional, para email de bienvenida)

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function corsHeaders(env) {
  return {
    'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
  };
}

function json(body, status, env) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders(env) },
  });
}

async function sendWelcome(env, email) {
  if (!env.RESEND_KEY) return;
  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'IIAPP <hola@iaiipp.com>',
        to: email,
        subject: 'Estas en la lista de IIAPP',
        html: 'Gracias por apuntarte. Te avisaremos en cuanto abramos la beta.',
      }),
    });
  } catch (_) {
    // El email de bienvenida es best-effort: no bloquea la suscripcion
  }
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(env) });
    }
    const url = new URL(request.url);
    if (request.method !== 'POST' || url.pathname !== '/subscribe') {
      return json({ error: 'not_found' }, 404, env);
    }

    let data;
    try {
      data = await request.json();
    } catch (_) {
      return json({ error: 'invalid_json' }, 400, env);
    }

    const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : '';
    if (!EMAIL_RE.test(email) || email.length > 254) {
      return json({ error: 'invalid_email' }, 400, env);
    }

    if (!env.SUBSCRIBERS) {
      return json({ error: 'storage_unavailable' }, 503, env);
    }

    const existing = await env.SUBSCRIBERS.get(email);
    if (existing) {
      return json({ ok: true, deduped: true }, 200, env);
    }

    const record = {
      email,
      source: typeof data.source === 'string' ? data.source.slice(0, 40) : 'landing',
      ts: typeof data.ts === 'string' ? data.ts.slice(0, 40) : new Date().toISOString(),
      previous_app: typeof data.previous_app === 'string' ? data.previous_app.slice(0, 60) : null,
      exam_when: typeof data.exam_when === 'string' ? data.exam_when.slice(0, 60) : null,
      need: typeof data.need === 'string' ? data.need.slice(0, 500) : null,
    };

    await env.SUBSCRIBERS.put(email, JSON.stringify(record));
    await sendWelcome(env, email);

    return json({ ok: true }, 200, env);
  },
};
