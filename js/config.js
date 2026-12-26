// appToken debe coincidir con APP_TOKEN en Vercel. No es un secreto (viaja al
// navegador): solo frena el abuso casual. Vacío = el tutor no se muestra.
export const CONFIG = {
  apiBase: '',
  appToken: '',
  tutorDailyLimit: 10,
  // Cuentas y sincronización (ver supabase/README.md). La clave es la pública
  // («publishable»), pensada para ir en el navegador. Vacío = no hay cuentas.
  supabaseUrl: '',
  supabaseClave: '',
};
