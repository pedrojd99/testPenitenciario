# Worker de suscripción IIAPP

Endpoint serverless (Cloudflare Workers, gratis) que recibe los emails de la
landing y los guarda en KV. **Es obligatorio desplegarlo antes de difundir la
landing**: sin él, los emails se quedan en el navegador de cada visitante y
nunca te llegan.

## Despliegue (5 comandos)

```bash
cd landing/worker
npm install -g wrangler          # si no lo tienes
wrangler login                   # abre el navegador para autenticarte
wrangler kv namespace create SUBSCRIBERS
#   -> copia el "id" que imprime y pégalo en wrangler.toml ([[kv_namespaces]] id)
wrangler deploy
```

`wrangler deploy` imprime la URL pública del Worker, algo como:

```
https://iiapp-subscribe.TU-USUARIO.workers.dev
```

## Conectar la landing

En `landing/landing.js`, pon esa URL (con el path `/subscribe`) en `CONFIG.HOOK_URL`:

```js
const CONFIG = {
  HOOK_URL: 'https://iiapp-subscribe.TU-USUARIO.workers.dev/subscribe',
};
```

Vuelve a desplegar la landing. A partir de ahí, cada suscripción se envía al
Worker (con respaldo local y cola de reintento si el Worker no responde).

## Ver los suscriptores

```bash
wrangler kv key list --binding SUBSCRIBERS
wrangler kv key get --binding SUBSCRIBERS "email@ejemplo.com"
```

## Email de bienvenida (opcional)

Si quieres que el Worker mande un email de bienvenida vía Resend:

```bash
wrangler secret put RESEND_KEY   # pega tu API key de resend.com
```

Sin `RESEND_KEY` configurada, el Worker solo guarda en KV (suficiente para validar).

## CORS

Antes de difundir, ajusta `ALLOWED_ORIGIN` en `wrangler.toml` al dominio real
de la landing (por defecto `https://iaiipp.com`) para que solo tu web pueda
enviar suscripciones.
