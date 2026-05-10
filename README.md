# IIAPP — Tutor IA para Ayudantes de Instituciones Penitenciarias

App de tests con IA generativa real para preparar la oposición al Cuerpo de Ayudantes IIPP. Demo funcional en HTML/CSS/JS puro, pipelines de extracción del BOE en Python, landing pública con captura de emails.

## Estado

Fase de validación (Semana 0 del plan). Demo y landing funcionales en local sin costes operativos. Pendiente de despliegue público para arrancar la captación de los primeros 200 inscritos.

## Estructura

```
iaiipp/
├── index.html              · Demo PWA — punto de entrada
├── manifest.json           · Manifest PWA
├── service-worker.js       · Cache offline
├── css/styles.css          · Estilos demo
├── js/                     · Lógica demo (storage, srs, stats, data, app)
├── data/
│   ├── temario.js              · Estructura oficial 50 temas (BOE-A-2024-20599)
│   ├── temario_content.js      · Resumen pedagógico por tema
│   ├── temario_full.js         · Articulado íntegro del BOE (regenerado por pipeline)
│   ├── questions.js            · 45 preguntas-IA con explicación
│   ├── oficiales.js            · Bundle de las 7 plantillas oficiales
│   └── oficiales/*.json        · Plantillas individuales por convocatoria
├── oficial/
│   ├── pipeline_oficial.py            · OCR + IA exámenes oficiales 2018-2025
│   ├── pipeline_temario_boe.py        · Extracción articulado consolidado BOE
│   ├── pipeline_temario_oficial.py    · Genera temario con estructura oficial BOE
│   ├── sources.json                   · URLs de las leyes y exámenes en BOE/ACAIP
│   ├── README.md                      · Documentación del pipeline
│   └── OEP_*/plantilla.json           · Respuestas oficiales extraídas (1.153 totales)
└── landing/
    ├── index.html              · Landing pública
    ├── styles.css, landing.js  · Estilos + captura emails (IndexedDB)
    ├── recursos/
    │   └── cuaderno-iipp-2026.html   · Lead magnet PDF (12 pp)
    ├── comunicacion/
    │   ├── mensajes-difusion.md          · Plantillas por canal
    │   ├── email-1-bienvenida.html       · Email transaccional
    │   ├── email-2-recordatorio-d7.html  · Email D+7
    │   ├── email-3-lanzamiento.html      · Email beta
    │   └── PLAN_EMAIL.md                 · Cadencia y métricas
    ├── privacidad.html, terminos.html, cookies.html  · Legal
    ├── og-image.svg, favicon.svg
    ├── admin.html              · Dashboard privado de métricas
    ├── sitemap.xml, robots.txt
    ├── SEMANA_0.md             · Playbook de validación
    └── DESPLIEGUE.md           · Guía Cloudflare Pages
```

## Cómo arrancar

### Demo en local

```bash
python -m http.server 8765
```

Abrir <http://localhost:8765>.

### Landing en local

<http://localhost:8765/landing/>

### Pipelines (regenerar contenido oficial)

Requisitos: Python 3, `tesseract` (OCR), `poppler` (`pdftoppm`, `pdftotext`).

```bash
cd oficial

# Plantillas oficiales 2018-2025 (gratis, sin IA)
python pipeline_oficial.py descargar OEP_2024
python pipeline_oficial.py plantilla OEP_2024

# Temario completo desde BOE consolidado (gratis, sin IA)
python pipeline_temario_oficial.py
```

Para el pipeline IA completo (estructurar OCR, generar explicaciones) hace falta `pip install anthropic` + `ANTHROPIC_API_KEY`. Detalles en `oficial/README.md`.

## Datos oficiales incluidos

- **Temario**: 50 temas oficiales según BOE-A-2024-20599 (Anexo II)
- **Plantillas**: 1.153 respuestas oficiales 2018-2025 verificadas con la firma del Tribunal IIPP (publicadas por ACAIP)
- **Articulado**: texto íntegro consolidado de 20 leyes del BOE (CE, LOGP, RP, CP, TREBEP, etc.)

Marco legal: art. 13 TRLPI — leyes y disposiciones reglamentarias son dominio público.

## Documentos clave

- `app_test_oposiciones.md` (en Downloads, no en repo) — Plan completo del producto (1.900 líneas, 20 secciones)
- `landing/SEMANA_0.md` — Cómo validar antes de gastar
- `landing/DESPLIEGUE.md` — Despliegue gratuito en Cloudflare Pages
- `landing/comunicacion/PLAN_EMAIL.md` — Cadencia de email + métricas

## Coste operativo actual

**0 €**. Todos los pipelines, demo, landing y emails funcionan sin servicios pagados. Los gastos arrancan solo después de validación con dominio (12€/año) y, tras los primeros pagos, Vercel/Supabase Pro (~45€/mes).

## Licencia y autoría

Proyecto privado en validación. Contenido legal del BOE: dominio público. Resto del código y materiales: copyright IIAPP.
