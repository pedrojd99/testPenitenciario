-- Cuentas y sincronización de IIAPP. Pégalo entero en el editor SQL de Supabase.
-- Se puede ejecutar más de una vez sin perder datos.
--
-- Cada persona solo alcanza sus filas (RLS). El navegador nunca escribe en las
-- tablas directamente: todo pasa por las tres funciones del final.

create table if not exists public.cuentas (
  user_id uuid primary key references auth.users (id) on delete cascade,
  epoca integer not null default 1,           -- sube al borrar el progreso: los demás dispositivos lo borran también
  seq bigint not null default 0,              -- contador de cambios de esta cuenta
  creada timestamptz not null default now()
);

create table if not exists public.progreso (
  user_id uuid not null references auth.users (id) on delete cascade,
  tipo text not null check (tipo in ('respuestas', 'sesion', 'perfil')),
  clave text not null check (length(clave) between 1 and 80),
  datos jsonb not null check (pg_column_size(datos) < 100000),
  cambiado bigint not null,                   -- milisegundos, reloj del dispositivo
  seq bigint not null,
  primary key (user_id, tipo, clave)
);
create index if not exists progreso_seq on public.progreso (user_id, seq);

alter table public.cuentas enable row level security;
alter table public.progreso enable row level security;
revoke all on public.cuentas, public.progreso from anon, authenticated;

-- Las funciones van con los permisos de quien las crea y filtran siempre por
-- auth.uid(); RLS sin políticas cierra cualquier otro camino.

-- Sube cambios y devuelve lo que este dispositivo aún no tiene.
create or replace function public.sincroniza(cambios jsonb, desde bigint, epoca_local integer)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  yo uuid := auth.uid();
  c public.cuentas;
  total integer;
  salida jsonb;
begin
  if yo is null then raise exception 'sin sesión' using errcode = '42501'; end if;
  if jsonb_typeof(cambios) <> 'array' or jsonb_array_length(cambios) > 200 then
    raise exception 'cambios no válidos' using errcode = '22023';
  end if;

  insert into public.cuentas (user_id) values (yo) on conflict do nothing;
  -- El bloqueo pone en fila los dispositivos de una misma cuenta: así ningún
  -- cambio queda con un seq menor que el que otro ya ha leído.
  select * into c from public.cuentas where user_id = yo for update;

  if epoca_local is not null and epoca_local <> c.epoca then
    -- Se borró el progreso desde otro dispositivo: no se acepta nada antiguo.
    return jsonb_build_object('epoca', c.epoca, 'reinicia', true, 'filas', '[]'::jsonb, 'seq', 0, 'mas', false);
  end if;

  if jsonb_array_length(cambios) > 0 then
    with nuevos as (
      select distinct on (x.tipo, x.clave) x.tipo, x.clave, x.datos,
        least(x.cambiado, (extract(epoch from now()) * 1000)::bigint + 86400000) as cambiado
      from jsonb_to_recordset(cambios) as x(tipo text, clave text, datos jsonb, cambiado bigint)
      order by x.tipo, x.clave, x.cambiado desc
    ), numerados as (
      select n.*, c.seq + row_number() over (order by n.tipo, n.clave) as seq from nuevos n
    )
    insert into public.progreso as p (user_id, tipo, clave, datos, cambiado, seq)
    select yo, tipo, clave, datos, cambiado, seq from numerados
    on conflict (user_id, tipo, clave) do update
      set datos = excluded.datos, cambiado = excluded.cambiado, seq = excluded.seq
      where excluded.cambiado > p.cambiado;
    update public.cuentas set seq = c.seq + jsonb_array_length(cambios) where user_id = yo;

    select count(*) into total from public.progreso where user_id = yo;
    if total > 20000 then raise exception 'demasiado progreso guardado' using errcode = '54000'; end if;
  end if;

  select jsonb_build_object(
    'epoca', c.epoca, 'reinicia', false,
    'filas', coalesce(jsonb_agg(jsonb_build_object('tipo', f.tipo, 'clave', f.clave, 'datos', f.datos, 'cambiado', f.cambiado) order by f.seq), '[]'::jsonb),
    'seq', coalesce(max(f.seq), desde), 'mas', count(*) = 500)
  into salida
  from (select * from public.progreso where user_id = yo and seq > desde order by seq limit 500) f;
  return salida;
end $$;

-- Borra el progreso en todos los dispositivos y conserva la cuenta.
create or replace function public.borra_progreso()
returns integer language plpgsql security definer set search_path = '' as $$
declare e integer;
begin
  if auth.uid() is null then raise exception 'sin sesión' using errcode = '42501'; end if;
  insert into public.cuentas (user_id) values (auth.uid()) on conflict do nothing;
  update public.cuentas set epoca = epoca + 1 where user_id = auth.uid() returning epoca into e;
  delete from public.progreso where user_id = auth.uid();
  return e;
end $$;

-- Elimina la cuenta, el correo y todo lo guardado.
create or replace function public.borra_cuenta()
returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'sin sesión' using errcode = '42501'; end if;
  delete from auth.users where id = auth.uid();
end $$;

revoke all on function public.sincroniza(jsonb, bigint, integer), public.borra_progreso(), public.borra_cuenta() from public, anon;
grant execute on function public.sincroniza(jsonb, bigint, integer), public.borra_progreso(), public.borra_cuenta() to authenticated;
