# Plan de comunicación por email

Cadencia, plantillas y métricas para gestionar los suscriptores desde el día 1 hasta el lanzamiento.

## Las 3 plantillas

| Email | Cuándo | Ratio esperado | Archivo |
|---|---|---|---|
| **Bienvenida** | Inmediato tras registro (transaccional) | 90%+ open rate | [email-1-bienvenida.html](email-1-bienvenida.html) |
| **Recordatorio D+7** | 7 días después del registro | 35-50% open | [email-2-recordatorio-d7.html](email-2-recordatorio-d7.html) |
| **Planes de pago** | Solo cuando existan los planes, con código personal | 50-65% open | [email-3-lanzamiento.html](email-3-lanzamiento.html) |

## Variables `{{...}}` que hay que sustituir antes de enviar

Las plantillas usan placeholders estilo Handlebars. Resend (y casi todos los proveedores) los soportan nativamente.

| Variable | Dónde aparece | Ejemplo |
|---|---|---|
| `{{codigo}}` | Email 3 | "K7M2X9" — generado random alfanumérico 6 chars |
| `{{que_incluye}}`, `{{que_sigue_gratis}}`, `{{url_planes}}` | Email 3 | Solo funciones que ya existan |
| `{{fecha_caducidad}}` | Email 3 | "17 de mayo de 2026" |
| `{{{RESEND_UNSUBSCRIBE_URL}}}` | Footer de los 3 | Placeholder nativo de Resend para el enlace de baja (triple llave = sin escapar). Resend lo sustituye por la URL de unsubscribe gestionada por el proveedor. No hace falta generar token propio. |

> **Nota:** el formulario de la landing **no pide nombre**, así que los emails usan el saludo genérico «Hola,». No uses `{{nombre}}`.
>
> **Baja / unsubscribe:** se usa el placeholder `{{{RESEND_UNSUBSCRIBE_URL}}}` de Resend en el footer de los tres emails, en lugar de una ruta propia `/baja?token=...` (que requeriría backend). Resend gestiona la baja de forma conforme al RGPD/LOPDGDD.

## Cadencia recomendada

```
Día 0: Email 1 (Bienvenida) — INMEDIATO al inscribirse
       → Entrega del Cuaderno IIPP 2026 PDF
       → CTA principal: descargar
       → CTA secundaria: probar la demo
       → Petición de feedback

Día 7: Email 2 (Recordatorio educativo)
       → 3 datos del examen
       → Re-link al PDF (algunos lo perdieron)
       → CTA: probar la demo

Día 14-30: SILENCIO
       → No volver a escribir hasta el lanzamiento
       → Cualquier email extra antes del lanzamiento erosiona la lista

Día N (apertura de los planes de pago): Email 3
       → Código personal único de 30%
       → Caducidad explícita 7 días (urgencia honesta)
       → CTA: activar mi descuento

Día N+5 (si no han activado): Email 3-bis (Recordatorio del código)
       → "Tu código caduca en 48h"
       → Mismo CTA con énfasis en la fecha
```

## Cuándo escribir un email NO programado

Solo en estos casos:

- **Reforma legal importante** del temario (CP, LOGP, RP modificados): aviso obligatorio sobre qué cambia
- **Convocatoria publicada en BOE**: aviso con fecha del examen
- **Crisis real** (downtime de varios días, brecha de seguridad): comunicación obligatoria por LOPDGDD

Todo lo demás (newsletter, tips, content marketing) en email NO se hace en Semana 0 ni Semana 1. Erosiona la lista.

## Configuración técnica con Resend

### 1. Crear cuenta y dominio (cuando llegues a 150+ inscritos)

1. Cuenta en <https://resend.com> (free 3.000 emails/mes para siempre)
2. Add Domain → `iaiipp.com`
3. Resend te da 4 DNS records (DKIM, SPF, DMARC, return-path) → los pegas en Cloudflare DNS
4. En 5-30 min queda verificado

### 2. Configurar las 3 plantillas como Templates

En el dashboard de Resend:

```
Emails → Templates → Create
- Nombre: "lead-magnet-bienvenida"
- Subject: "Tu cuaderno de Ayudantes está listo"
- HTML: pegar email-1-bienvenida.html
- Variables: ninguna propia (el enlace de baja usa el placeholder nativo {{{RESEND_UNSUBSCRIBE_URL}}})
```

Repite con las otras dos.

### 3. Disparar emails desde tu código (Cloudflare Worker)

```javascript
// En tu Worker de captura de emails
async function enviarBienvenida(email) {
  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${env.RESEND_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: 'IIAPP <hola@iaiipp.com>',
      to: email,
      subject: 'Tu cuaderno de Ayudantes está listo',
      template: 'lead-magnet-bienvenida',  // o html: pegado directo
      // El enlace de baja lo resuelve Resend con {{{RESEND_UNSUBSCRIBE_URL}}}
      // Activa "Managed unsubscribe" en el dashboard de Resend.
    })
  });
}
```

### 4. Programar el email D+7 con cron

Cloudflare Workers Cron Triggers (gratis):

```javascript
// Se ejecuta cada día a las 8:00
async scheduled(event, env, ctx) {
  const sieteDiasAtras = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    .toISOString().split('T')[0];

  const subs = await env.SUBSCRIBERS.list({
    prefix: `created:${sieteDiasAtras}`
  });

  for (const s of subs.keys) {
    const data = JSON.parse(await env.SUBSCRIBERS.get(s.name));
    if (!data.email_d7_sent) {
      await enviarRecordatorioD7(data.email);
      data.email_d7_sent = true;
      await env.SUBSCRIBERS.put(s.name, JSON.stringify(data));
    }
  }
}
```

## Métricas a vigilar (en el dashboard de Resend)

| Métrica | Bueno | Alerta | Crítico |
|---|---|---|---|
| Open rate Email 1 | ≥85% | <70% | <50% |
| Click rate Email 1 (PDF) | ≥40% | <25% | <10% |
| Open rate Email 2 | ≥35% | <20% | <10% |
| Bounce rate global | <2% | 2-5% | >5% (revisar reputación) |
| Spam complaints | <0,1% | 0,1-0,3% | >0,3% (banneo Resend) |
| Unsubscribe rate | <2% | 2-5% | >5% (cambiar contenido) |

## Anti-patrones que matan la lista

1. **Enviar el Cuaderno en otro email distinto al de bienvenida**: descarga inmediata = expectativa cumplida
2. **Frecuencia >1 email/semana antes del lanzamiento**: erosionas conversion 50%+
3. **Subject lines clickbait** ("URGENTE!!!", "Imprescindible", emoji excesivo): te marcan como spam
4. **Sin botón "Darme de baja" visible**: ilegal en España (LOPDGDD) + Gmail/Outlook te marcan
5. **`from:` con `noreply@`**: el visitante no puede responder con feedback. Usar `hola@` siempre
6. **Imágenes pesadas inline**: Gmail trunca el email si pesa >102 KB. Usar emojis Unicode, no imágenes

## Plan de testing antes de difundir

Antes de enviar el primer email real, prueba:

1. **Vista previa en Gmail, Outlook, Apple Mail, Yahoo**: usa <https://litmus.com> (free trial 7 días) o <https://www.emailonacid.com> (free trial)
2. **Spam score**: <https://www.mail-tester.com> — pega el email completo, te puntúa de 0 a 10. Apunta a 9+
3. **Dark mode**: cambia tu Gmail a tema oscuro y verifica que se lee bien
4. **Móvil**: el 60% del tráfico abre en móvil — prueba en al menos un Android y un iPhone
5. **Sin imágenes cargadas**: muchos clientes bloquean imágenes por defecto. El email debe ser entendible sin imágenes (los emails actuales lo cumplen — sin imágenes salvo emojis Unicode)

## Coste hasta el lanzamiento

| Concepto | Coste mensual | Notas |
|---|---|---|
| Resend (free tier) | 0 € | 3.000 emails/mes — cubre hasta ~3.000 usuarios |
| Dominio iaiipp.com | ~1 €/mes amortizado | Solo cuando pases validación |
| Cloudflare KV (free) | 0 € | Para guardar suscriptores con metadata |
| Cloudflare Workers Cron (free) | 0 € | Hasta 100k requests/día |
| **TOTAL hasta v1** | **0 €** (excepto dominio) | |

Si superas los 3.000 suscriptores en lista de espera, Resend Pro son 20€/mes (50k emails). A esa escala ya tienes pagos reales y se justifica.
