# Prompts engineered — IIAPP (Ayudantes Instituciones Penitenciarias)

Framework de prompting de 8 piezas adaptado al dominio de la oposición a
Ayudantes IIPP (Cuerpo Especial, 50 temas BOE-A-2026-13226).

## Las 8 piezas

| # | Bloque | Función |
|---|---|---|
| 1 | `<role>` | Quién es el modelo, autoridad y tono. |
| 2 | `<context cache="true">` | Material grande estable (articulado consolidado, rúbricas). |
| 3 | `<context cache="false">` | Material dinámico de cada llamada. |
| 4 | `<task>` | Instrucción específica. |
| 5 | `<constraints>` | Límites de longitud, idioma, formato + prohibiciones. |
| 6 | `<reasoning_hint>` | Pasos mentales internos. |
| 7 | `<output_format>` | Forma exacta de la respuesta. |
| 8 | `<safety>` | Inyección, off-topic, datos personales. |

## Prompts disponibles

| Archivo | Uso |
|---|---|
| [`tutor-system-v2.md`](tutor-system-v2.md) | En uso. Tutor con búsqueda sobre el articulado consolidado del BOE |
| [`fact-check-v1.md`](fact-check-v1.md) | Validador anti-alucinación legal: verifica cada cita contra el BOE |
| [`judge-v1.md`](judge-v1.md) | Control calidad sobre explicaciones de preguntas IA-generadas |
| [`explanation-v1.md`](explanation-v1.md) | Generador de explicación + análisis distractor |

## Diferencial vs correos-app

IIPP exige más rigor legal — el contenido es articulado denso (LO 1/1979,
RD 190/1996, CE 1978). El **validador** (`fact-check-v1`) es prioritario:
ninguna afirmación legal sin cita verificable.

## Modelo

`api/tutor.js` usa `claude-opus-5-6` con esfuerzo bajo. Los demás prompts son de trabajo interno y ninguna función los llama.

## Convenciones

- Versionar por nombre de archivo (`-vN.md`).
- Bloque cacheable: temario BOE + rúbricas. Bloque dinámico: estado opositor + conversación.
- Citas obligatorias en formato `(LO 1/1979 art. X)` o `(RD 190/1996 art. Y)`.
- Idioma: español neutro profesional. El tutor trata de tú.
