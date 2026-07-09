// Configuración de despliegue de la PWA + helper de streaming SSE.
//
// appToken: token compartido con /api/* (se envía en la cabecera X-App-Token).
// Debe coincidir con la variable de entorno APP_TOKEN configurada en Vercel.
// No es un secreto fuerte (viaja en el cliente): solo disuade el abuso casual;
// el corte real lo hacen el rate-limit y el max_tokens del servidor.
// Si queda vacío, la app muestra las funciones de IA como "no disponibles".

window.IIAPP = window.IIAPP || {};

window.IIAPP.CONFIG = {
  apiBase: '',
  appToken: '',
  tutorDailyLimit: 10
};

// POST con respuesta text/event-stream. handlers = { token, done, error, ... }
// (una función por nombre de evento SSE). Lanza Error(code) si el HTTP falla.
window.IIAPP.streamSSE = async function(path, body, handlers) {
  const cfg = window.IIAPP.CONFIG || {};
  const res = await fetch((cfg.apiBase || '') + path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-App-Token': cfg.appToken || ''
    },
    body: JSON.stringify(body)
  });
  if (!res.ok || !res.body) {
    let code = 'http_' + res.status;
    try {
      const j = await res.json();
      if (j && j.error) code = j.error;
    } catch (e) { /* cuerpo no JSON */ }
    throw new Error(code);
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buf = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    let idx;
    while ((idx = buf.indexOf('\n\n')) !== -1) {
      const raw = buf.slice(0, idx);
      buf = buf.slice(idx + 2);
      let event = 'message';
      let data = '';
      for (const line of raw.split('\n')) {
        if (line.startsWith('event: ')) event = line.slice(7).trim();
        else if (line.startsWith('data: ')) data += line.slice(6);
      }
      if (!data) continue;
      let parsed;
      try { parsed = JSON.parse(data); } catch (e) { parsed = data; }
      if (handlers[event]) handlers[event](parsed);
    }
  }
};
