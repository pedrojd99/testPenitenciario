# Cuentas y sincronización

Mientras `supabaseUrl` y `supabaseClave` estén vacíos en `js/config.js`, la app no muestra nada de cuentas. Para activarlas:

1. **Proyecto.** En supabase.com, crea uno en una región de la UE. El plan gratuito se pausa tras una semana sin actividad.
2. **Base de datos.** En *SQL Editor*, pega `esquema.sql` y ejecútalo. Se puede repetir sin perder datos.
3. **Plantillas de correo.** En *Authentication > Emails*, cambia «Magic link or OTP» y «Confirm sign up» para que lleven el código, no un enlace:

   ```html
   <h2>Tu código para entrar en IIAPP</h2>
   <p style="font-size:28px;letter-spacing:4px"><strong>{{ .Token }}</strong></p>
   <p>Caduca en una hora. Si no lo has pedido, ignora este correo.</p>
   ```

4. **Correo propio.** El servidor de prueba de Supabase solo escribe a miembros del proyecto y muy pocas veces por hora. En *SMTP Settings* pon el de Resend (`smtp.resend.com`, puerto 465, usuario `resend`, contraseña = una clave de API) con el dominio verificado. Después sube el límite de correos en *Rate Limits*: empieza en 30 por hora.
5. **Claves.** En *Settings > API Keys* copia la URL y la clave **publishable** a `js/config.js`. La clave secreta no se usa en ningún sitio: no la pegues.
6. **Caché.** Sube el número de versión en `service-worker.js` para que las apps instaladas reciban el cambio.
7. **Comprobación.** Entra con el mismo correo en dos dispositivos, responde en uno y pulsa «Sincronizar ahora» en el otro. Prueba también «Eliminar la cuenta».

Antes de abrirlo al público, acepta el acuerdo de tratamiento de datos (DPA) de Supabase y revisa `landing/privacidad.html`. Los textos de la portada que dicen «sin cuenta» siguen siendo ciertos: la cuenta es opcional.

## Cómo funciona

- Se entra con un código por correo. No hay contraseñas.
- Las tablas están cerradas. Solo se accede con tres funciones (`sincroniza`, `borra_progreso`, `borra_cuenta`) que siempre actúan sobre quien ha entrado.
- La app escribe primero en local y sincroniza al abrir, al terminar una práctica, al pasar a segundo plano y al recuperar la conexión. Una práctica a medias no cambia de dispositivo; sus respuestas sí.
- Las respuestas de todos los dispositivos se suman. En el perfil gana el último cambio.
- «Borrar todo» y «Recuperar copia» afectan a la cuenta y a todos los dispositivos.
