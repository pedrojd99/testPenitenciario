# Semana 0 — Validación sin gastar un euro

> **Actualizado el 26 de diciembre de 2026.** Se mantiene como registro del plan de validación. Para desplegar, sigue el `README.md` de la raíz; para difundir, usa los textos de `comunicacion/mensajes-difusion.md`. Las altas llegan a Resend a través de `/api/subscribe`; el navegador solo guarda una copia de las hechas desde ese equipo.

Plan de validación basado en la sección 16 del plan principal (`app_test_oposiciones.md`). Objetivo: **≥200 emails con respuestas concretas antes de invertir nada**. Si <100 → pivotar mensaje, no construir.

## Lo que ya tienes listo (sin desplegar)

Todo en `iaiipp/landing/`:
- `index.html` — landing pública con hero, comparativa, planes, FAQ, formulario
- `styles.css` — diseño responsive, sin frameworks
- `landing.js` — captura de emails con IndexedDB local + helpers de exportación

Pruébalo abriéndolo desde el servidor local: <http://localhost:8765/landing/>

## Coste real hasta ahora: 0 €

| Componente | Estado | Coste |
|---|---|---|
| Landing | Construida en local | 0 € |
| Captura emails | IndexedDB del navegador | 0 € |
| Hosting | Pendiente (Cloudflare Pages cuando despliegues) | 0 € |
| Dominio | Pendiente (no comprar todavía) | 0 € |
| Servicio email | Pendiente (Resend free tier o Tally) | 0 € |
| **Total Semana 0** | | **0 €** |

## Roadmap zero-cost

### Día 1–2: revisar y ajustar el mensaje

1. Abre la landing local y léela como si fueses opositor a IIPP. ¿El claim te convence? ¿La comparativa con InnoTest/OpositaTest/Opoprisiones es justa? ¿Los planes son creíbles?
2. Edita textos en `index.html` directamente. La estructura permite cambiar copy sin tocar JS ni CSS.
3. Pídele a 3-5 amigos que lo lean en el móvil y te digan en una frase qué entendieron.

### Día 3: desplegar a Cloudflare Pages (gratis, sin tarjeta)

1. Crear cuenta en <https://pages.cloudflare.com> (con email, sin tarjeta)
2. New project → Connect to Git **o** Upload directly
3. Subir directamente: arrastra la carpeta `landing/` y se despliega como `<algo>.pages.dev`
4. URL pública gratuita activada en 30 segundos. Ejemplo: `iiapp-landing.pages.dev`
5. **Sin dominio propio todavía** — esto es solo validación, no marca

Alternativa igual de gratis: **Vercel** (con cuenta gratuita), **Netlify Drop** (drag & drop sin cuenta).

### Día 4: difusión orgánica

Foros, grupos y subreddits del nicho. Mensaje base:

> Hola, llevo meses preparando IIPP y me he cansado de las apps actuales. Estoy construyendo una con IA generativa real (no filtrado). He montado una landing con la propuesta de valor y un par de preguntas. Me ayudaría muchísimo si me dejas tu email y feedback: [URL]
>
> A los 200 primeros doy 30% de descuento. No te llamo, solo email.

Lugares (gratis):

- **Telegram**: "Futuros funcionarios de prisiones", grupos de Adams/Cep, oposiciones IIPP general
- **Facebook**: grupos cerrados "Oposiciones IIPP", "Ayudantes Instituciones Penitenciarias"
- **Reddit**: r/opositores, r/spain (si tema relacionado)
- **Foros**:
  - foro-prisiones.mforos.com (el más activo)
  - todopolicia.com (sección IIPP)
  - prisiones.es/foro
- **Twitter/X**: hashtag #oposicionesIIPP, #ayudantesIIPP, mencionar @ACAIPSindicato
- **TikTok / Instagram**: vídeos cortos comparando "lo que tienen vs lo que falta", linkar landing en bio

### Día 5–7: medición continua

Abre la consola del navegador (F12) en la landing y ejecuta:

```javascript
IIAPP_LANDING.count()       // cuántos inscritos
IIAPP_LANDING.list()        // tabla de todos
IIAPP_LANDING.csv()         // descarga CSV (para Resend/Tally cuando llegue)
```

Mide cada 24h. Anota:

- **Tasa de inscripción** = inscritos / visitas (Cloudflare Pages te da analytics gratis)
- **Conversión por canal** = de dónde vienen los que más se inscriben
- **Frase repetida** = qué dicen en el campo "qué te falta"

### Día 8–10: decisión Go / No-go

| Resultado | Decisión |
|---|---|
| **≥200 emails** con feedback concreto | ✅ **Construir v1**. Siguiente: comprar dominio iaiipp.com (~12€), Vercel + Supabase + Stripe |
| 100–200 | ⚠ **Construir v1 reducido**. Lite + Pro solamente, no Top inicial |
| 50–100 | 🔁 **Pivotar mensaje** (no producto). Cambiar hero, ofertas, perks. Repetir Semana 0 |
| <50 | 🛑 **No construir**. Análisis: ¿el problema no es real, o no llegas al público? |

## Por qué ESTE orden es importante

El plan principal (`app_test_oposiciones.md` §19 Riesgos) dice:

> **Riesgo nº1**: "<100 emails en lista de espera (semana 0). Probabilidad: media. Plan B: pivotar mensaje. NO construir todavía"

Construir antes de validar es **el error más caro de los side-projects**. La inversión técnica de la app demo ya está hecha (regalo). El gasto real empieza solo si pasamos validación.

## Cuándo migrar a servicios pagados

| Hito | Acción | Coste |
|---|---|---|
| **150 inscritos** | Comprar dominio iaiipp.com | ~12€/año |
| **200 inscritos** | Migrar formulario a Resend (free 3000 emails/mes) | 0€ |
| **Construyes v1** | Vercel + Supabase Free | 0€ |
| **Primer pago real** | Vercel Pro + Supabase Pro | 45€/mes (cubre 7 usuarios) |
| **Primera campaña paga** | Google Ads test | 50–100€ máx, según ROI |

Resumen: **hasta tu primer cobro real, no gastas nada (excepto los 12€ del dominio cuando confirmes interés)**.

## Migración del formulario IndexedDB → Resend (cuando lo necesites)

Cuando llegues a ~150 inscritos, conviene migrar a un servicio real:

### Opción A — Resend (free tier 3.000 emails/mes)

1. Crear cuenta en <https://resend.com>
2. Crear API key
3. Crear endpoint Cloudflare Workers (gratis):
   ```javascript
   // worker.js
   export default {
     async fetch(request, env) {
       if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });
       const data = await request.json();
       await fetch('https://api.resend.com/emails', {
         method: 'POST',
         headers: { 'Authorization': `Bearer ${env.RESEND_KEY}`, 'Content-Type': 'application/json' },
         body: JSON.stringify({
           from: 'IIAPP <hola@iaiipp.com>',
           to: data.email,
           subject: 'Bienvenido a la lista IIAPP',
           html: 'Te avisaremos al lanzamiento. <br>Código de descuento: IIAPP30'
         })
       });
       // Guardar también en KV de Cloudflare gratis
       await env.SUBSCRIBERS.put(data.email, JSON.stringify(data));
       return new Response('ok');
     }
   };
   ```
4. En `landing.js`, asignar `IIAPP_LANDING.HOOK_URL = 'https://tuworker.workers.dev'` y descomentar el fetch en `saveSubscriber`.

### Opción B — Tally (form + email todo-en-uno)

Más simple aún si no quieres tocar código:

1. Crear formulario en <https://tally.so> (free 100 submissions/mes — sirve para validación)
2. Embed iframe en `index.html` reemplazando el formulario actual
3. Tally te envía el email automáticamente y los datos van a su dashboard

Recomendación: **Tally para Semana 0**, Resend cuando empieces a tener producto real.

## Anti-patrones a evitar

1. **No comprar dominio antes de validar** — ahorra 12€ y la frustración de un dominio no usado
2. **No instalar Stripe ni Vercel Pro hasta que haya pagos reales** — los planes free cubren todo el período de validación
3. **No abrir cuenta de empresa / autónomos antes de los primeros cobros** — los 80€ tarifa plana se pueden esperar
4. **No publicar en App Store / Play Store antes de v2** — costes y trámites prematuros
5. **No comprar bases de datos de emails** — opositores son nicho pequeño, mejor alcance orgánico

## Métrica clave a vigilar

**Tasa de conversión visitor → email** debería ser ≥**4%** en este nicho (opositores tienen alta intención).

Si visitan 100 personas y solo se inscriben 2 → el mensaje no convence. Pivotar antes de difundir más.

Si visitan 100 personas y se inscriben 8+ → mensaje sólido, escalar difusión.

---

**Siguiente paso recomendado** (cero coste): abre <http://localhost:8765/landing/> y revisa el contenido. Cualquier ajuste de copy lo haces editando `index.html`. Cuando estés satisfecho, despliega a Cloudflare Pages drag & drop (5 minutos, gratis, sin tarjeta).
