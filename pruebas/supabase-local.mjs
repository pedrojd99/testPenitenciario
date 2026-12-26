// Doble local de Supabase para las pruebas: PostgreSQL real (PGlite) con
// supabase/esquema.sql y las rutas de Auth y RPC que usa la app.
// Uso suelto: node pruebas/supabase-local.mjs [puerto]
import http from 'node:http';
import fs from 'node:fs';
import { randomUUID } from 'node:crypto';
import { PGlite } from '@electric-sql/pglite';

export const CODIGO = '123456';

export async function base() {
  const db = new PGlite();
  await db.exec(`
    create role anon nologin; create role authenticated nologin;
    create schema auth; grant usage on schema auth, public to anon, authenticated;
    create table auth.users (id uuid primary key, email text unique not null);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    -- Como en un proyecto antiguo de Supabase: todo lo nuevo de public nace expuesto.
    alter default privileges in schema public grant all on tables to anon, authenticated;
    alter default privileges in schema public grant execute on functions to anon, authenticated;`);
  const sql = fs.readFileSync(new URL('../supabase/esquema.sql', import.meta.url), 'utf8');
  await db.exec(sql);
  await db.exec(sql); // se puede repetir
  return db;
}

// Ejecuta como lo haría la API: con el rol y el usuario del token.
export const como = (db, uid, tarea) => db.transaction(async (t) => {
  await t.query("select set_config('request.jwt.claim.sub', $1, true)", [uid || '']);
  await t.exec(`set local role ${uid ? 'authenticated' : 'anon'}`);
  return tarea(t);
});

export async function arranca(puerto = 4174, { vida = 3600 } = {}) {
  const db = await base();
  const accesos = new Map();
  const refrescos = new Map();
  const sesion = (u) => {
    const s = { access_token: randomUUID(), refresh_token: randomUUID(), expires_in: vida, token_type: 'bearer', user: u };
    accesos.set(s.access_token, u);
    refrescos.set(s.refresh_token, u);
    return s;
  };
  const rutas = {
    '/auth/v1/otp': async (c) => (/^[^@\s]+@[^@\s]+$/.test(c.email) ? [200, {}] : [400, { error_code: 'validation_failed' }]),
    '/auth/v1/verify': async (c) => {
      if (c.type !== 'email' || c.token !== CODIGO) return [403, { error_code: 'otp_expired' }];
      const r = await db.query('insert into auth.users values ($1, $2) on conflict (email) do update set email = excluded.email returning id, email', [randomUUID(), c.email]);
      return [200, sesion(r.rows[0])];
    },
    '/auth/v1/token': async (c) => {
      const u = refrescos.get(c.refresh_token);
      refrescos.delete(c.refresh_token);
      return u ? [200, sesion(u)] : [400, { error_code: 'refresh_token_not_found' }];
    },
    '/auth/v1/logout': async (c, token) => { accesos.delete(token); return [204, null]; },
  };
  const ARGS = { sincroniza: ['cambios', 'desde', 'epoca_local'], borra_progreso: [], borra_cuenta: [] };
  const servidor = http.createServer(async (req, res) => {
    const cab = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'apikey, authorization, content-type', 'Content-Type': 'application/json' };
    const envia = (estado, datos) => { res.writeHead(estado, cab); res.end(datos === null ? undefined : JSON.stringify(datos)); };
    if (req.method === 'OPTIONS') return envia(204, null);
    let texto = '';
    for await (const t of req) texto += t;
    const c = JSON.parse(texto || '{}');
    const ruta = new URL(req.url, 'http://x').pathname;
    const token = req.headers.authorization?.slice(7);
    if (!req.headers.apikey) return envia(401, { message: 'No API key' });
    if (ruta === '/pruebas/caduca') { accesos.clear(); refrescos.clear(); return envia(200, {}); }
    if (rutas[ruta]) return envia(...await rutas[ruta](c, token));
    const f = ruta.match(/^\/rest\/v1\/rpc\/(\w+)$/)?.[1];
    if (!ARGS[f]) return envia(404, { code: 'PGRST202' });
    if (token && !accesos.has(token)) return envia(401, { code: 'PGRST303' });
    try {
      const r = await como(db, accesos.get(token)?.id, (t) => t.query(
        `select public.${f}(${ARGS[f].map((a, i) => `${a} => $${i + 1}`).join(', ')}) as r`,
        ARGS[f].map((a) => (a === 'cambios' ? JSON.stringify(c[a]) : c[a])),
      ));
      return envia(200, r.rows[0].r || null);
    } catch (e) { return envia(e.code === '42501' ? 403 : 400, { code: e.code, message: e.message }); }
  });
  await new Promise((ok) => servidor.listen(puerto, '127.0.0.1', ok));
  return { db, cierra: () => new Promise((ok) => servidor.close(() => db.close().then(ok))) };
}

if (process.argv[1]?.endsWith('supabase-local.mjs')) {
  await arranca(Number(process.argv[2] || 4174));
  console.log(`Supabase de pruebas en http://localhost:${process.argv[2] || 4174} (código ${CODIGO})`);
}
