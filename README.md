# IIAPP — Tutor IA para Ayudantes de Instituciones Penitenciarias

App de tests con IA generativa real para preparar la oposición al Cuerpo de Ayudantes IIPP.
PWA en HTML/CSS/JS puro + funciones serverless en Vercel (tutor IA, simulador de entrevista,
captura de emails), pipelines de extracción del BOE en Python, landing pública.

## Estado

**Beta pública lista para desplegar en Vercel.** Un único deploy sirve:

| Ruta | Qué es |
|---|---|
| `/` | Landing pública (captura de emails, simulador de nota, baremo) |
| `/app` | La PWA de estudio (tests, simulacros, SRS, temario con audio, tribunal, tutor IA) |
| `/api/tutor` | Tutor IA con RAG sobre el articulado (SSE streaming, Claude) |
| `/api/tribunal` | Simulador de entrevista personal (SSE streaming, Claude) |
| `/api/subscribe` | Alta de emails de la landing (Resend) |

## Despliegue (Vercel)

1. `npm i -g vercel` (o usar el dashboard) y vincular el repo.
2. Configurar variables de entorno (ver `.env.example`):
   - `ANTHROPIC_API_KEY` — activa tutor y entrevista.
   - `APP_TOKEN` — token compartido PWA↔API (`openssl rand -hex 24`). **El mismo valor
     debe pegarse en `js/config.js` → `appToken` antes de desplegar.** Sin él, la app
     funciona pero las funciones de IA aparecen como "no disponibles".
   - `RESEND_API_KEY` (+ `RESEND_AUDIENCE_ID`, `RESEND_FROM`) — activa la captura de
     emails real. Sin ella la landing guarda los emails en cola local del navegador.
3. `vercel deploy --prod`.

Los rewrites de `vercel.json` montan la landing en la raíz y la app en `/app`.
`.vercelignore` excluye pipelines y material interno del deploy.

## Estructura

```
iaiipp/
├── app.html                · La PWA (servida en /app)
├── manifest.json           · Manifest PWA (start_url /app)
├── service-worker.js       · Cache offline (shell network-first, data cache-first)
├── css/styles.css          · Estilos
├── js/
│   ├── config.js               · Config de despliegue (appToken) + helper SSE
│   ├── storage.js              · IndexedDB (sesiones, respuestas, SRS, perfil)
│   ├── srs.js                  · Repaso espaciado (SM-2)
│   ├── stats.js                · Métricas y predicción de aprobado
│   ├── data.js                 · Selección de preguntas por modo
│   ├── app.js                  · UI y router de pantallas
│   ├── tutor.js                · Chat flotante del tutor IA (streaming)
│   └── entrevista.js           · Simulador de entrevista personal (streaming)
├── api/
│   ├── tutor.js                · Función Vercel — tutor RAG con prompt caching
│   ├── tribunal.js             · Función Vercel — entrevista personal
│   └── subscribe.js            · Función Vercel — alta de emails (Resend)
├── prompts/                · Prompts versionados (tutor-system-v1, tribunal-v1...)
├── data/
│   ├── temario.js              · Estructura oficial 50 temas (BOE-A-2024-20599)
│   ├── temario_content.js      · Resumen pedagógico por tema (audio/PDF)
│   ├── temario_full.js         · Articulado íntegro del BOE (global TEMARIO_FULL)
│   ├── questions.js            · Banco de preguntas con explicación e IA-fallo
│   ├── oficiales.js            · Bundle de las 7 plantillas oficiales
│   └── oficiales/*.json        · Plantillas individuales por convocatoria
├── oficial/                · Pipelines Python OCR/BOE (no se despliega)
└── landing/
    ├── index.html              · Landing pública (servida en /)
    ├── styles.css, landing.js  · Estilos + captura emails (POST /api/subscribe + cola local)
    ├── recursos/cuaderno-iipp-2026.html   · Lead magnet
    ├── herramientas/simulador-nota.html   · Simulador de nota neta
    ├── privacidad.html, terminos.html, cookies.html  · Legal (servidas en /)
    ├── admin.html              · Métricas locales privadas (noindex)
    ├── sitemap.xml, robots.txt
    ├── comunicacion/           · Plantillas de email (no se despliega)
    └── worker/                 · Alternativa Cloudflare Worker (no se despliega)
```

## Cómo arrancar en local

```bash
# PWA + landing estáticas
python -m http.server 8765
# App:      http://localhost:8765/app.html
# Landing:  http://localhost:8765/landing/

# Con funciones API (requiere .env con las variables)
vercel dev
```

### Pipelines (regenerar contenido oficial)

Requisitos: Python 3, `tesseract` (OCR), `poppler` (`pdftoppm`, `pdftotext`).

```bash
cd oficial
python pipeline_oficial.py descargar OEP_2024
python pipeline_oficial.py plantilla OEP_2024
python pipeline_temario_oficial.py
```

Para el pipeline IA completo (estructurar OCR, generar explicaciones) hace falta
`pip install anthropic` + `ANTHROPIC_API_KEY`. Detalles en `oficial/README.md`.

## Datos oficiales incluidos

- **Temario**: 50 temas oficiales según BOE-A-2024-20599 (Anexo II)
- **Plantillas**: 1.153 respuestas oficiales 2018-2025 verificadas (publicadas por ACAIP);
  los huecos de algunas convocatorias corresponden a preguntas anuladas
- **Articulado**: texto íntegro consolidado de 20 leyes del BOE (CE, LOGP, RP, CP, TREBEP, etc.)

Marco legal: art. 13 TRLPI — leyes y disposiciones reglamentarias son dominio público.

## Pendiente conocido (post-lanzamiento)

- Seguir ampliando el banco de preguntas (hoy 108, los 50 temas cubiertos; objetivo ~500
  antes de salir de beta) con el pipeline IA.
- OCR de los enunciados oficiales para practicar exámenes completos en Modo Tribunal.
- Pagos reales con Stripe (durante la beta la activación de planes es simulada y gratuita).
- Voces premium MP3 para el audio-temario (hoy SpeechSynthesis del navegador).
- Completar NIF/domicilio en `landing/privacidad.html` y `landing/terminos.html`
  (alta de autónomo pendiente).

## Documentos clave

- `landing/SEMANA_0.md` — Cómo validar antes de gastar
- `landing/DESPLIEGUE.md` — Guía de despliegue alternativa (Cloudflare Pages, solo landing)
- `landing/comunicacion/PLAN_EMAIL.md` — Cadencia de email + métricas

## Licencia y autoría

Proyecto privado en beta. Contenido legal del BOE: dominio público. Resto del código y
materiales: copyright IIAPP.
