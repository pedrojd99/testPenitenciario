"""Cuentas y sincronización con dos dispositivos. Uso: python pruebas/cuentas.py [carpeta_capturas]
Necesita `npm run local` y `node pruebas/supabase-local.mjs`."""
import os, sys
from playwright.sync_api import sync_playwright

URL, NUBE = "http://localhost:4173", "http://localhost:4174"
CAP = sys.argv[1] if len(sys.argv) > 1 else None
fallos, errores = [], []


def ok(cond, que):
    print(("ok    " if cond else "FALLO ") + que)
    if not cond:
        fallos.append(que)


with sync_playwright() as pw:
    nav = pw.chromium.launch()

    def dispositivo(ancho=1280, cuentas=True):
        ctx = nav.new_context(viewport={"width": ancho, "height": 844}, service_workers="block")
        if cuentas:
            def config(r):
                t = r.fetch().text().replace("supabaseUrl: ''", f"supabaseUrl: '{NUBE}'").replace("supabaseClave: ''", "supabaseClave: 'publica'")
                r.fulfill(body=t, content_type="text/javascript")
            ctx.route("**/js/config.js", config)
        p = ctx.new_page()
        p.set_default_timeout(8000)
        p.on("pageerror", lambda e: errores.append(str(e)))
        p.goto(f"{URL}/app")
        p.wait_for_selector("main h1")
        return p

    def ve(p, h):
        p.goto(f"{URL}/app#/{h}")
        p.wait_for_selector(f"body[data-ruta='#/{h}'] main h1")

    def cuantas(p):
        return p.evaluate("import('/js/db.js').then((m) => m.todos('answers')).then((a) => a.length)")

    def practica(p, n):
        p.evaluate("import('/js/db.js').then((m) => m.guardaPerfil({ meta: 10 }))")
        ve(p, "estudiar")
        ve(p, "")
        p.click("[data-acc=mezcla] >> nth=0")
        for i in range(n):
            p.wait_for_selector(".opcion")
            p.keyboard.press("a")
            p.wait_for_selector(".explicacion")
            if i < n - 1:
                p.click("#siguiente")
                p.wait_for_function("!document.querySelector('.explicacion')")
        p.click("[data-acc=terminar-practica] >> nth=0")
        p.wait_for_selector(".cifras")

    def entra(p, correo, codigo="123456"):
        ve(p, "ajustes")
        p.fill("#cuenta-correo [name=email]", correo)
        p.click("#cuenta-correo button")
        p.fill("#codigo", codigo)
        p.click("#cuenta-codigo .lleno")

    def dentro(p):
        p.wait_for_function("location.hash === '#/'")
        ve(p, "ajustes")
        p.wait_for_selector("[data-acc=sal]")

    def sincroniza(p):
        ve(p, "ajustes")
        p.click("[data-acc=sincroniza-ya]")
        p.wait_for_function("document.querySelector('#avisos').textContent.includes('Todo al día')")
        p.evaluate("document.querySelector('#avisos').textContent = ''")

    def si(p):
        p.click("dialog button[value=si]")

    def foto(p, n):
        if CAP:
            p.wait_for_timeout(350)
            p.screenshot(path=os.path.join(CAP, n + ".png"))

    s = dispositivo(cuentas=False)
    ve(s, "ajustes")
    ok(s.locator("#cuenta").count() == 0, "sin configurar no aparece nada de cuentas")

    movil = dispositivo(390)
    practica(movil, 3)
    ve(movil, "")
    ok("No pierdas tu progreso" in movil.inner_text("main"), "propone crear la cuenta tras la primera práctica")
    foto(movil, "c-inicio")
    movil.locator("text=No pierdas tu progreso").scroll_into_view_if_needed()
    foto(movil, "c-aviso")
    ve(movil, "ajustes")
    foto(movil, "c-correo")
    entra(movil, "ana@ejemplo.es", "000000")
    movil.wait_for_selector("#avisos.visible")
    ok("no es correcto" in movil.inner_text("#avisos"), "rechaza un código equivocado")
    foto(movil, "c-codigo")
    movil.fill("#codigo", "123 456")
    movil.click("#cuenta-codigo .lleno")
    dentro(movil)
    foto(movil, "c-dentro")
    ok(cuantas(movil) == 3, "al entrar conserva lo que había")
    ok(movil.evaluate("document.documentElement.scrollWidth <= innerWidth"), "sin desbordamiento en el móvil")

    pc = dispositivo()
    practica(pc, 2)
    entra(pc, "ana@ejemplo.es")
    dentro(pc)
    ok(cuantas(pc) == 5, "el segundo dispositivo suma lo suyo y lo del primero")
    foto(pc, "c-pc")
    sincroniza(movil)
    ok(cuantas(movil) == 5, "el primero recibe lo del segundo")
    leer = "import('/js/db.js').then((m) => m.todos('srs')).then((a) => JSON.stringify(a.sort((x, y) => x.questionId < y.questionId ? -1 : 1)))"
    ok(movil.evaluate(leer) == pc.evaluate(leer), "los dos calculan el mismo repaso")
    sincroniza(movil)
    sincroniza(pc)
    ok(cuantas(movil) == 5 and cuantas(pc) == 5, "repetir no duplica")

    ve(pc, "ajustes")
    pc.fill("[name=alias]", "Ana PC")
    pc.click("#perfil .lleno")
    pc.wait_for_function("import('/js/db.js').then((m) => m.perfil()).then((p) => p.alias === 'Ana PC')")
    sincroniza(pc)
    sincroniza(movil)
    ok(movil.evaluate("import('/js/db.js').then((m) => m.perfil()).then((p) => p.alias)") == "Ana PC", "el perfil viaja")

    ve(movil, "")
    movil.context.set_offline(True)
    movil.click("[data-acc=mezcla] >> nth=0")
    movil.wait_for_selector(".opcion")
    movil.keyboard.press("b")
    movil.wait_for_selector(".explicacion")
    movil.click("[data-acc=terminar-practica] >> nth=0")
    movil.wait_for_selector(".cifras")
    ok(cuantas(movil) == 6, "sin conexión se sigue guardando")
    movil.context.set_offline(False)
    movil.wait_for_timeout(1200)
    sincroniza(pc)
    ok(cuantas(pc) == 6, "al volver la conexión se sube solo")

    # Acceso rechazado por el servidor aunque el reloj local lo dé por bueno
    pc.evaluate("import('/js/db.js').then(async (m) => { const c = await m.lee('cache', 'cuenta'); c.value.acceso = 'roto'; await m.guarda('cache', c); })")
    sincroniza(pc)
    ok(True, "renueva el acceso rechazado")

    # Otra persona en el mismo ordenador
    ve(pc, "ajustes")
    pc.click("[data-acc=sal]")
    pc.wait_for_selector("dialog[open]")
    ok("guardado en la cuenta" in pc.inner_text("dialog"), "salir explica que está a salvo")
    si(pc)
    pc.wait_for_selector("#bienvenida")
    ok(cuantas(pc) == 0, "al salir no deja progreso en el dispositivo")
    entra(pc, "luis@ejemplo.es")
    dentro(pc)
    ok(cuantas(pc) == 0, "otra cuenta no ve lo ajeno")
    pc.click("[data-acc=borra-cuenta]")
    si(pc)
    pc.wait_for_selector("#cuenta-correo")
    ok(True, "elimina la cuenta")
    entra(pc, "ana@ejemplo.es")
    dentro(pc)
    ok(cuantas(pc) == 6, "volver a entrar recupera todo")

    # Borrar en un dispositivo borra en los demás
    pc.click("[data-acc=borra]")
    pc.wait_for_selector("dialog[open]")
    ok("todos tus dispositivos" in pc.inner_text("dialog"), "avisa del alcance del borrado")
    si(pc)
    pc.wait_for_selector("#bienvenida")
    sincroniza(movil)
    ok(cuantas(movil) == 0 and cuantas(pc) == 0, "el borrado llega al otro dispositivo")
    sincroniza(pc)
    ok(cuantas(pc) == 0, "y nada resucita")

    # Sesión caducada
    practica(movil, 1)
    movil.wait_for_timeout(600)
    movil.request.post(f"{NUBE}/pruebas/caduca", headers={"apikey": "x"}, data={})
    ve(movil, "ajustes")
    movil.click("[data-acc=sincroniza-ya]")
    movil.wait_for_selector("text=Vuelve a entrar")
    ok(cuantas(movil) == 1, "con la sesión caducada no se pierde nada")
    foto(movil, "c-caducada")
    # Entrar con otro correo pide permiso antes de quitar lo que hay
    entra(movil, "eva@ejemplo.es")
    movil.wait_for_selector("dialog[open]")
    ok("otra cuenta" in movil.inner_text("dialog"), "avisa si hay progreso de otra cuenta")
    movil.click("dialog button:not([value=si])")
    movil.wait_for_timeout(500)
    ok(cuantas(movil) == 1, "al cancelar todo sigue igual")
    ve(movil, "ajustes")
    entra(movil, "ana@ejemplo.es")
    dentro(movil)
    ok(cuantas(movil) == 1, "la misma persona vuelve a entrar sin perder nada")
    nav.close()

ok(not errores, f"sin errores de página {errores[:3]}")
print(f"\n{len(fallos)} fallos")
sys.exit(bool(fallos))
