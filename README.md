# IIAPP

Web app para preparar la oposición al Cuerpo de Ayudantes de Instituciones Penitenciarias. HTML, CSS y JavaScript sin compilación, funciones en Vercel y scripts de datos en Python.

| Ruta | Qué es |
|---|---|
| `/` | Página pública, con una pregunta de muestra, calculadora de nota y lista de correo |
| `/app` | La app: estudio por temas, leyes, exámenes, repaso y progreso |
| `/api/tutor` | Tutor con Claude, que busca primero en el articulado |
| `/api/subscribe` | Alta en la lista de correo con Resend |

## En local

```bash
npm install
npm run local        # http://localhost:4173, con las mismas rutas que Vercel
npm test             # reglas de puntuación, datos y tutor (con una API simulada)
python pruebas/navegador.py   # recorrido completo en Chromium; necesita el servidor en marcha
```

Las pruebas de cuentas usan un Supabase simulado sobre PostgreSQL real:

```bash
node pruebas/supabase-local.mjs    # http://localhost:4174, el código de acceso es 123456
python pruebas/cuentas.py          # dos dispositivos, sin conexión, borrado, salida
```

## Despliegue en Vercel

1. Vincula el repositorio y define las variables de `.env.example`.
2. Para activar el tutor, pon el mismo valor en `APP_TOKEN` y en `appToken` de `js/config.js`. Si está vacío, la app oculta el botón del tutor.
3. Completa el NIF y el domicilio, marcados como pendientes, en `landing/privacidad.html` y `landing/terminos.html`.
4. `vercel deploy --prod`.

El tutor usa `claude-opus-5-6`, que exige retención de datos de 30 días en la cuenta de Anthropic. Si el modelo rechaza una consulta por seguridad, la API la reintenta con otro modelo (`fallbacks`).

Al cambiar archivos de la app, sube el número de `iiapp-vN` en `service-worker.js`.

## Estructura

```
app.html, css/app.css     Interfaz de la app
js/nucleo.js              Reglas: puntuación, cortes, repaso. Sin DOM, con pruebas
js/banco.js, db.js        Carga de datos e IndexedDB
js/vistas/                Una vista por pantalla
supabase/                 Esquema y puesta en marcha de las cuentas
api/                      Funciones de Vercel (_recupera.js es el buscador del tutor)
prompts/                  Prompts con versión
data/temas.json           Programa oficial de 50 temas
data/leyes/               42 normas consolidadas del BOE
data/oficial/             Preguntas oficiales por convocatoria
data/propias.json         434 preguntas propias
data/apuntes.json         Temas sin ley, generado desde oficial/apuntes/
oficial/                  Scripts y fuentes de los datos. No se publica
landing/                  Página pública, páginas legales y correos
pruebas/                  Pruebas automáticas y servidor local
```

El progreso se guarda en el navegador (IndexedDB `iiapp_db`), con copia de seguridad manual en Ajustes. Con las cuentas activadas se sincroniza además entre dispositivos: ver `supabase/README.md`.

## Datos

- 1.036 preguntas oficiales de ocho convocatorias. Las de 2024, 2025 y 2026 están completas; de las anteriores solo se incluyen las que se leen bien en los escaneos.
- La plantilla de 2025 es la publicada el 19 de enero de 2026. No se ha localizado una versión definitiva posterior.
- Cómo regenerarlo todo: `oficial/README.md`.

El contenido del BOE es de dominio público (art. 13 del texto refundido de la Ley de Propiedad Intelectual). El resto es copyright de IIAPP.
