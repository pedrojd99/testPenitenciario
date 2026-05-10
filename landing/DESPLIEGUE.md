# Despliegue gratuito a Cloudflare Pages

Pasos para tener la landing pública en menos de 10 minutos sin gastar nada.

## Por qué Cloudflare Pages

- **Gratis para siempre** sin tarjeta de crédito (a diferencia de Vercel free, no caduca trial)
- **Sin caps de bandwidth** prácticos para validación (cientos de GB/mes)
- **HTTPS automático** con certificado Let's Encrypt
- **Subdominio gratis** `<lo-que-elijas>.pages.dev`
- **Analytics integrados** sin cookies (visitantes únicos, países, referers — gratis)
- **Cuando compres iaiipp.com**, conectas el dominio en 2 clicks

## Pasos

### 1. Crear cuenta Cloudflare (1 minuto)

1. Ve a <https://dash.cloudflare.com/sign-up>
2. Email + contraseña (no piden tarjeta)
3. Confirma el email

### 2. Acceder a Pages

1. En el dashboard, busca «**Workers & Pages**» en el menú izquierdo
2. Pestaña «**Pages**»
3. Botón «**Create application**» → «**Upload assets**»

### 3. Subir la carpeta `landing/`

1. Pon el nombre del proyecto: `iiapp-landing` (será `iiapp-landing.pages.dev`)
2. Arrastra la carpeta `landing/` completa
3. Click «**Deploy site**»
4. En 30 segundos tienes la URL pública

### 4. Verificar

Tu landing está en: `https://iiapp-landing.pages.dev/`

Comprueba que funcionan:

- `https://iiapp-landing.pages.dev/` → landing principal
- `https://iiapp-landing.pages.dev/recursos/cuaderno-iipp-2026.html` → lead magnet
- `https://iiapp-landing.pages.dev/privacidad.html` → política
- `https://iiapp-landing.pages.dev/terminos.html` → términos
- `https://iiapp-landing.pages.dev/cookies.html` → cookies
- `https://iiapp-landing.pages.dev/sitemap.xml` → sitemap
- `https://iiapp-landing.pages.dev/robots.txt` → robots

### 5. Generar `og-image.png` y subirla

La imagen de previsualización (la que aparece cuando compartes el link en WhatsApp, Twitter, etc.) es la pieza visual que más impacta la tasa de click.

1. Abre `https://iiapp-landing.pages.dev/og-builder.html`
2. Espera 2 segundos a que el SVG se rasterice en el canvas
3. Click «Descargar PNG»
4. Vuelve a Cloudflare Pages → tu proyecto → **Settings** → **Builds & deployments** → **Add file** o redespliega arrastrando la carpeta de nuevo con el `og-image.png` añadido en la raíz de `landing/`

Pruébala en <https://www.opengraph.xyz/url/https%3A%2F%2Fiiapp-landing.pages.dev%2F> antes de difundir.

### 6. Actualizar URLs en el HTML (importante)

Antes de difundir, edita `landing/index.html` y reemplaza todas las apariciones de `https://iaiipp.com/` por tu URL de Cloudflare Pages: `https://iiapp-landing.pages.dev/`. Afecta a:

- `<link rel="canonical">`
- Las propiedades `og:url`, `og:image`, `twitter:image`
- El `Schema.org` JSON-LD

Después redespliega.

Cuando compres el dominio iaiipp.com (post-validación), revertirás estos cambios y conectarás el dominio en Cloudflare → Custom Domains.

## Analítica de Cloudflare (gratis)

En tu dashboard del proyecto Pages, pestaña «**Analytics**»:

- Visitantes únicos por día
- Países de origen
- Páginas más visitadas
- Referers principales

Sin cookies, sin tracking individual, conforme al RGPD. Suficiente para Semana 0.

## Difusión: dónde y cómo (sin gastar)

### Lugares prioritarios (en orden)

| Plataforma | Por qué | Esperado |
|---|---|---|
| Telegram «Futuros funcionarios de prisiones» | Audiencia hyperdirecta | 30-50 inscritos en 24h |
| foro-prisiones.mforos.com | Foro IIPP más activo | 20-40 en 48h |
| Grupos Facebook «Oposiciones IIPP» (5+) | Públicos numerosos | 40-80 en una semana |
| r/opositores en Reddit | Tráfico orgánico SEO | 10-30 acumulado |
| Twitter/X con hashtags | Algorítmico | 5-15 |
| TikTok / Instagram orgánico | Si quieres invertir tiempo | Variable |

### Plantilla de mensaje para Telegram/foros

```
Hola, llevo meses preparando IIPP y me cansé de las apps que hay (todas filtran preguntas, ninguna explica POR QUÉ fallaste). Me he juntado con dos colegas (un funcionario de Madrid IV y un developer) para construir una app con IA generativa real.

Acabo de subir la landing con la propuesta y un PDF gratis con el temario completo + las plantillas oficiales 2018-2025. Si os apuntáis a la lista de espera nos ayudáis muchísimo a validar que esto interesa.

[URL]

Los primeros 200 inscritos tienen 30% de descuento al lanzamiento.
```

Adapta el mensaje a cada plataforma — en Reddit lo importante es contar la historia personal, en Telegram va más al grano.

### Lo que NO hacer

- No spammear el mismo mensaje literal en 10 grupos en 1 hora (te banean)
- No comprar listas de emails (ilegal RGPD + bajo retorno)
- No anunciar en Google Ads aún (gasta antes de validar)
- No registrar en Producthunt/IndieHackers todavía (mejor cuando tengas v1 real)

## Métricas a vigilar (los 10 días de Semana 0)

Visita `https://iiapp-landing.pages.dev/admin.html` cada día:

| Métrica | Meta | Si no llegas |
|---|---|---|
| Visitantes/día (post-difusión) | ≥30 | Más difusión, otros canales |
| Tasa de conversión email | ≥6% | Mejorar copy del hero o de los perks |
| Suscriptores totales día 10 | ≥200 | Re-evaluar producto/mensaje |

## Después de pasar validación

Si llegas a 200+ con feedback positivo:

1. **Comprar dominio iaiipp.com** (~12€/año en Cloudflare Registrar — al precio de coste, sin sobreprecio)
2. **Conectar el dominio** a tu Pages project (Cloudflare lo hace en 1 click si compraste el dominio aquí)
3. **Migrar formulario** de IndexedDB → Cloudflare Worker + KV (lee `SEMANA_0.md` para el código)
4. **Empezar Semana 1** del plan principal (`app_test_oposiciones.md` §16)

A partir de aquí, los gastos de Semana 1-3 son ~50-100€ totales (Vercel free, Supabase free, Resend free, dominio comprado), y los gastos significativos solo arrancan cuando tengas pagos reales (Vercel Pro 20€/mes + Supabase Pro 25€/mes a partir del primer cobro).
