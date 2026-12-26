# Datos de la app

Todo lo que se estudia en la app sale de esta carpeta. No se publica.

## Regenerar

```bash
python oficial/leyes.py      # 42 normas desde la API del BOE -> data/leyes/
python oficial/apuntes.py    # oficial/apuntes/*.md -> data/apuntes.json
python oficial/enlaza.py     # texto/ + claves.json + leyes -> data/oficial/
node oficial/propias.mjs     # oficial/nuevas/*.json -> data/propias.json
npm test                     # comprueba la coherencia de los datos
```

`leyes.py` guarda la fecha de la última redacción de cada artículo. Si es posterior a un examen, la app avisa de que la respuesta oficial puede haber cambiado. Vuelve a ejecutarlo, seguido de `enlaza.py`, cuando haya reformas y antes de cada convocatoria.

## Archivos

| Archivo | Contenido |
|---|---|
| `texto/AÑO.json` | Enunciados y opciones extraídos de los cuadernillos |
| `claves.json` | Plantillas oficiales de respuestas (`t` test, `s` supuestos) |
| `revisa_temas.py` | Tema asignado a mano a las preguntas que no citan artículo |
| `apuntes/` | Temas sin una ley detrás: 5, 28, 48, 49 y 50 |

## Preguntas propias

Hay 434. Las `q-` son las 108 de la primera versión y solo viven en `data/propias.json`. Las `p-` salen de `nuevas/*.json` (formato en `nuevas/README.md`).

- `propias.mjs` rechaza una pregunta si la cita no es literal, el artículo no es del tema, falta explicar un distractor o se parece demasiado a otra. No comprueba que la respuesta sea la correcta.
- Eso se revisa a mano. En la tanda de diciembre de 2026, una IA redactó las preguntas y otra las resolvió sin ver la solución: coincidieron todas. No las ha revisado una persona experta en la materia.
- Para retirar una, añade su identificador a `nuevas/descartadas.txt` y vuelve a ejecutar el script.
- Si cambias un enunciado, cambia su identificador y se pierde el progreso guardado de esa pregunta.
- Tras una reforma legal, el script avisa de las citas que han dejado de ser literales.

Del Reglamento de 1981 solo se guardan los artículos vigentes según el RD 190/1996 (disposiciones derogatoria única y transitoria tercera): 108 a 111, 124, 277 a 324, 328 a 332 y 334 a 343.

## Añadir una convocatoria

1. Crea `texto/AÑO.json` con el mismo formato que el último y añade su plantilla **definitiva** a `claves.json`.
2. Ejecuta `enlaza.py` y revisa a mano los temas dudosos en `revisa_temas.py`.
3. Añade sus cortes y fechas a `CONVOCATORIAS` en `js/nucleo.js`.
4. Si cambia el programa, actualiza `data/temas.json`.
5. Ejecuta `npm test` y `node scripts/cuaderno.mjs`.

## Fuentes

- Programa y bases: BOE-A-2026-13226. El programa coincide con el de 2024.
- Exámenes y plantillas: Instituciones Penitenciarias y ACAIP. Los de 2024 a 2026 están completos. De los anteriores se han descartado las preguntas ilegibles en el escaneo.
- Plantilla de 2025: publicada el 19 de enero de 2026. No se ha localizado una definitiva posterior.
- Notas de corte: acuerdo del tribunal de 6 de noviembre de 2026, contrastado con las tablas de esferaoposiciones.com y prisionesformacion.com. Antes de 2023 el examen tenía otra estructura y los cortes no son comparables.

## Scripts anteriores

`pipeline_oficial.py`, `pipeline_temario_oficial.py`, `parse_plantilla.py` y `_legacy/` generaban los archivos de la versión anterior. La app ya no los usa.
