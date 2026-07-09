# Pipeline de exámenes oficiales IIPP

Convierte PDFs oficiales (Ministerio Interior / Secretaría General IIPP / ACAIP) en preguntas estructuradas listas para tu app IIAPP.

## Lo que produce

Por cada convocatoria procesada, este pipeline genera:

| Archivo | Contenido |
|---|---|
| `OEP_XXXX/test.pdf`, `supuestos.pdf`, `plantilla.pdf` | PDFs originales descargados |
| `OEP_XXXX/plantilla.json` | Respuestas oficiales correctas (120 + reservas + supuestos) |
| `OEP_XXXX/test_ocr.txt` | Texto bruto del enunciado (tras OCR) |
| `OEP_XXXX/preguntas_raw.json` | Preguntas estructuradas por Claude desde el OCR |
| `OEP_XXXX/preguntas_validadas.json` | Solo las que pasan validación + cruce con plantilla |
| `OEP_XXXX/preguntas_finales.json` | Con explicación, iaFallo, cita del temario |
| `OEP_XXXX/questions-oep_XXXX.js` | Listo para copiar a `iaiipp/data/` |

## Dependencias

### Mínimas (descarga + plantilla)
Ya las tienes:
- `curl` ✓
- `pdftotext` (poppler-utils) ✓
- Python 3 ✓

### Para procesar el enunciado escaneado (OCR)
```powershell
# Tesseract OCR + idioma español
choco install tesseract --params "/InstallationPath:C:\tesseract"
choco install tesseract-spa-data

# Poppler con pdftoppm (rasterización PDF -> PNG)
choco install poppler
```

Verificar: `where tesseract` y `where pdftoppm` deben devolver una ruta.

### Para estructurar y enriquecer con IA
```bash
pip install anthropic
$env:ANTHROPIC_API_KEY = "sk-ant-..."   # tu API key
```

Coste estimado por convocatoria (120 preguntas):
- Estructurar OCR → JSON: ~$0,30 (Sonnet 4.6, ~10 chunks)
- Generar explicaciones + iaFallo + temario: ~$2,50 (120 × ~$0,02)
- **Total: ~$2,80 por año** = ~$20 los 7 años (2018–2024)

## Uso

### Procesar todo OEP 2024 de una sola tacada
```bash
python pipeline_oficial.py todo OEP_2024
```

### O paso a paso (recomendado la primera vez)
```bash
python pipeline_oficial.py descargar OEP_2024     # 5s
python pipeline_oficial.py plantilla OEP_2024     # 1s, sin IA
python pipeline_oficial.py ocr OEP_2024           # 5-15 min
python pipeline_oficial.py estructurar OEP_2024   # 2 min
python pipeline_oficial.py validar OEP_2024       # 1s
python pipeline_oficial.py explicar OEP_2024      # 8 min
python pipeline_oficial.py export OEP_2024        # 1s
```

### Cargar en la app
```bash
copy oficial/OEP_2024/questions-oep_2024.js iaiipp/data/
```

Y en `iaiipp/index.html`, añade después de `data/questions.js`:
```html
<script src="data/questions-oep_2024.js"></script>
```

Tu `data.js` ya consume `window.IIAPP.QUESTIONS`. Para incluir las oficiales,
extiende ese array al cargar:
```js
// al inicio de js/data.js, opcional
if (window.IIAPP.OFFICIAL_QUESTIONS) {
  window.IIAPP.QUESTIONS.push(...window.IIAPP.OFFICIAL_QUESTIONS);
}
```

## Añadir más convocatorias

Edita `sources.json` para incluir las URLs de descarga de cada año. Las URLs
suelen venir de la página del item en ACAIP (formato
`...item/download/NNNN_HASH`). Para conseguirlas:

1. Ir a https://www.acaip.es/areas/concursos-oposiciones/oposiciones/cuerpo-ayudantes
2. Abrir cada item de convocatoria
3. Click derecho sobre cada PDF → "Copiar dirección del enlace"
4. Pegar en `sources.json` bajo la convocatoria correspondiente

Si una convocatoria no está en ACAIP, usar respaldos:
- `funcionarioprisiones.com/examenes-anteriores/`
- `lusalprisiones.com/examen-test-supuestos-XXXX-ayudantes-iipp`
- `aladinoprisiones.com` (archivo histórico desde 1996)

## Generación del temario (`data/temario_full.js`)

El temario desarrollado se genera con **`pipeline_temario_oficial.py`**, que
extrae el articulado íntegro de los HTML consolidados del BOE cacheados en
`oficial/boe/` (sin IA, sin red si la caché existe). Uso:

```bash
python pipeline_temario_oficial.py
```

> `_legacy/pipeline_temario_boe.py` está **superseded** por
> `pipeline_temario_oficial.py` (estructura de temas antigua, sin epígrafes
> oficiales ni manejo de variantes bis/ter). Conservado solo como referencia;
> no lo ejecutes.

## Marco legal

Los exámenes oficiales son **dominio público** según el art. 13 del Texto
Refundido de la Ley de Propiedad Intelectual (TRLPI). Puedes:

- Descargar y reproducir los enunciados y plantillas íntegros
- Usarlos comercialmente con atribución
- Generar tus propias explicaciones a partir de ellos

NO puedes copiar literalmente las explicaciones publicadas por terceros
(Funcionarioprisiones, Lusal, OpositaTest, ACAIP, GoKoan) — esas sí tienen
copyright. Por eso este pipeline genera explicaciones nuevas con Claude.

## Validación humana recomendada

Las primeras 100 preguntas de cada lote conviene revisarlas a mano:
1. Compara la respuesta marcada con la plantilla (auto-cruce ya lo hace)
2. Lee la explicación generada — si suena vaga o inventa una referencia, descarta
3. Verifica que la cita del temario es real (busca en BOE el artículo citado)

Tras validar 100 muestras y ajustar el prompt, calidad estable. Después puedes
batchear con muestreo del 10%.

## Roadmap

- [ ] Añadir scraping automático de URLs ACAIP (parsear listado del área de oposiciones)
- [ ] Modo `--retry` para reintentar solo preguntas que fallaron en JSON
- [ ] Soporte de prompt caching de Anthropic (5 min ephemeral, baja coste explicación 60%)
- [ ] Exportador a SQL para insertar directamente en Supabase
- [ ] Detección automática de cambios legales por año (CP 2015, RP, LOPDGDD)
