# Prompts engineered — IIAPP (Ayudantes Instituciones Penitenciarias)

Framework de prompting de 8 piezas adaptado al dominio de la oposición a
Ayudantes IIPP (Cuerpo Especial, 50 temas BOE-A-2024-20599).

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
| [`tutor-system-v1.md`](tutor-system-v1.md) | Tutor IA con RAG sobre articulado consolidado del BOE |
| [`tribunal-v1.md`](tribunal-v1.md) | **Simulador entrevista personal** — único diferenciador del mercado |
| [`fact-check-v1.md`](fact-check-v1.md) | Validador anti-alucinación legal: verifica cada cita contra el BOE |
| [`judge-v1.md`](judge-v1.md) | Control calidad sobre explicaciones de preguntas IA-generadas |
| [`explanation-v1.md`](explanation-v1.md) | Generador de explicación + análisis distractor |

## Diferencial vs correos-app

IIPP exige más rigor legal — el contenido es articulado denso (LO 1/1979,
RD 190/1996, CE 1978). El **validador** (`fact-check-v1`) es prioritario:
ninguna afirmación legal sin cita verificable.

El **simulador de entrevista personal** (`tribunal-v1`) es lo más vendible
porque ninguna editorial de IIPP lo ofrece.

## Modelos recomendados

| Tarea | Slot | Coste estimado batch |
|---|---|---|
| Tutor runtime | `reasoning` | ≈ 0,001€/turno con Mistral large |
| Tribunal entrevista | `reasoning` | ≈ 0,002€/turno |
| Fact-check | `fast` | ≈ 0,30€ las 45 preguntas |
| Judge | `critical` | ≈ 1€ las 45 preguntas |
| Explanation batch | `fast` | ≈ 0,15€ las 45 preguntas |

## Convenciones

- Versionar por nombre de archivo (`-vN.md`).
- Bloque cacheable: temario BOE + rúbricas. Bloque dinámico: estado opositor + conversación.
- Citas obligatorias en formato `(LO 1/1979 art. X)` o `(RD 190/1996 art. Y)`.
- Idioma: español neutro profesional, trato de usted en tribunal, tú en tutor.
