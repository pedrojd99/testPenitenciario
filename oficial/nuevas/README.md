# Preguntas propias nuevas

Cada archivo es una lista JSON. La primera opción es siempre la correcta; `oficial/propias.mjs` baraja y numera.

```json
{
  "tema": 33, "ley": "RP", "art": "72",
  "prueba": "Fragmento LITERAL del artículo que demuestra la respuesta (de 20 a 400 caracteres).",
  "enunciado": "Según el artículo 72 del Reglamento Penitenciario, ...",
  "opciones": [
    { "texto": "La correcta" },
    { "texto": "Distractor", "fallo": "Por qué no es: de dónde sale la confusión." },
    { "texto": "Distractor", "fallo": "..." },
    { "texto": "Distractor", "fallo": "..." }
  ],
  "explicacion": "Dos o tres frases, con lo decisivo en **negrita**."
}
```

En los temas sin ley (5, 28, 48, 49 y 50) se puede omitir `ley` y `art`; la `prueba` sale entonces de `oficial/apuntes/NN.md`.

Comprobar un archivo: `node oficial/propias.mjs --revisa oficial/nuevas/A.json`
Integrar todos: `node oficial/propias.mjs`
