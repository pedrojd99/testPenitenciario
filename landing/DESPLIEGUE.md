# Despliegue

La página pública comparte estilos, reglas de puntuación y preguntas con la app, así que se despliegan juntas en Vercel. Subir solo la carpeta `landing/` a Cloudflare Pages o Netlify ya no funciona.

Sigue los pasos del `README.md` de la raíz. Después:

1. Apunta el dominio al proyecto en Vercel.
2. Date de alta en la lista con un correo tuyo y comprueba que llega a Resend.
3. Añade el dominio a Google Search Console y envía `sitemap.xml`.

La imagen para redes y los iconos se generan con `python scripts/imagenes.py`, y el cuaderno con `node scripts/cuaderno.mjs`.
