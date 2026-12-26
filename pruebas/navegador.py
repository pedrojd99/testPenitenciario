"""Recorrido completo en Chromium. Uso: python pruebas/navegador.py [carpeta_capturas]
Necesita el servidor local: npm run local"""
import json, sys, os, re
from playwright.sync_api import sync_playwright

URL = "http://localhost:4173"
CAP = sys.argv[1] if len(sys.argv) > 1 else None
fallos, errores = [], []


def ok(cond, que):
    print(("ok    " if cond else "FALLO ") + que)
    if not cond:
        fallos.append(que)


with sync_playwright() as pw:
    nav = pw.chromium.launch()
    ctx = nav.new_context(viewport={"width": 1280, "height": 860}, accept_downloads=True)
    p = ctx.new_page()
    p.set_default_timeout(8000)
    p.on("pageerror", lambda e: errores.append(str(e)))
    p.on("console", lambda m: errores.append(m.text) if m.type == "error" else None)

    def foto(n):
        if CAP:
            p.wait_for_timeout(350)
            p.screenshot(path=os.path.join(CAP, n + ".png"))

    def ve(h):
        p.goto(f"{URL}/app#/{h}")
        p.wait_for_selector(f"body[data-ruta='#/{h}'] main h1")

    def estrecho(n):
        ok(p.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"sin desbordamiento horizontal: {n}")

    # Datos de la versión anterior: deben conservarse
    p.goto(f"{URL}/manifest.json")
    p.evaluate("""() => new Promise((ok) => {
      const r = indexedDB.open('iiapp_db', 1);
      r.onupgradeneeded = () => { const d = r.result;
        d.createObjectStore('sessions', {keyPath:'id'}).createIndex('finishedAt','finishedAt');
        const a = d.createObjectStore('answers', {keyPath:'id', autoIncrement:true});
        for (const i of ['sessionId','questionId','answeredAt']) a.createIndex(i, i);
        d.createObjectStore('srs', {keyPath:'questionId'}); d.createObjectStore('profile', {keyPath:'key'}); d.createObjectStore('cache', {keyPath:'key'}); };
      r.onsuccess = () => { const t = r.result.transaction(['sessions','answers','srs','profile'], 'readwrite');
        t.objectStore('sessions').put({id:'vieja', mode:'test', score:5, finishedAt: Date.now()});
        t.objectStore('answers').add({sessionId:'vieja', questionId:'q-009', given:'A', correct:'B', isCorrect:false, answeredAt:new Date().toISOString()});
        t.objectStore('srs').put({questionId:'q-009', easeFactor:2.3, intervalDays:1, repetitions:0, nextReviewAt: Date.now()-1000, lastReviewedAt: 0});
        t.objectStore('profile').put({key:'alias', value:'<b>Ana</b>'});
        t.oncomplete = () => { r.result.close(); ok(); }; };
    })""")
    ve("")
    ok("Hola, <b>Ana</b>" in p.inner_text("h1"), "conserva el perfil antiguo y escapa el HTML")
    ok("1 pregunta te toca hoy" in p.inner_text("main"), "conserva el repaso pendiente antiguo")
    foto("01-inicio")

    # Práctica
    p.click("[data-acc=repaso]")
    p.wait_for_selector(".opcion")
    p.keyboard.press("a")
    p.wait_for_selector(".explicacion")
    ok("Error" in p.inner_text(".explicacion") and "tres meses" in p.inner_text(".explicacion"), "corrige y explica una pregunta propia")
    ok("Artículo 36" in p.inner_text(".cita-ley"), "muestra el artículo citado")
    foto("02-practica")
    p.click("[data-acc=terminar-practica] >> nth=0")
    p.wait_for_selector(".cifras")
    ok("0 % de aciertos" in p.inner_text("h1"), "resultado de la práctica")

    # Examen real 2026: responder bien con el banco y comprobar la nota
    ve("examenes")
    foto("03-examenes")
    p.click("[data-acc=examen][data-anio='2026'][data-parte=test]")
    p.wait_for_selector("#reloj")
    ok(p.locator(".hoja-fila").count() == 120, "la hoja tiene 120 filas")
    ok(p.inner_text("#reloj").startswith("1:4"), "el reloj empieza en 1:45:00")
    datos = json.loads(ctx.request.get(f"{URL}/data/oficial/2026.json").body())
    clave = [q["correcta"] for q in datos["test"] if not q.get("reserva")]
    for i in range(9):  # 6 aciertos, 3 errores
        l = clave[i] if i < 6 else next(x for x in "ABCD" if x != clave[i])
        p.keyboard.press(l.lower())
        p.wait_for_function("(l) => document.querySelector('#op-' + l)?.classList.contains('elegida')", arg=l)
        if i == 2:
            p.click("#marcar")
        p.keyboard.press("ArrowRight")
        p.wait_for_function("(n) => document.querySelector('.enunciado span').textContent === String(n)", arg=i + 2)
    ok(p.locator(".explicacion").count() == 0 and p.locator(".opcion.bien").count() == 0, "no corrige durante el examen")
    foto("04-examen")
    p.reload()
    p.wait_for_selector("#reloj")
    ok("Pregunta 10 de 120, 9 contestadas" in p.inner_text(".sesion-cab"), "retoma el examen al recargar")
    ok(p.locator(".hoja-fila.marcada").count() == 1, "conserva las marcas")
    p.click(".sesion-cab [data-acc=entregar]")
    ok("111 preguntas en blanco" in p.inner_text("dialog"), "avisa de los blancos antes de entregar")
    p.click("dialog button[value=si]")
    p.wait_for_selector(".cifras")
    cifras = re.sub(r"\s+", " ", p.inner_text(".cifras"))
    ok("Aciertos 6 Errores 3 En blanco 111 Puntos 5" in cifras, f"nota con penalización ({cifras[:60]})")
    ok("0,75" in p.inner_text("main"), "nota transformada sobre 20")
    foto("05-resultado")
    p.click(".hoja-fila >> nth=6")
    p.wait_for_selector(".explicacion")
    ok(p.locator(".opcion.mal").count() == 1 and p.locator(".opcion.bien").count() == 1, "revisión de una pregunta fallada")

    # Agotar el tiempo
    ve("examenes")
    p.click("[data-acc=simulacro][data-n='30']")
    p.wait_for_selector("#reloj")
    p.evaluate("import('/js/sesion.js').then((m) => { m.actual.segundos = 26*60 - 1; })")
    p.wait_for_selector(".cifras", timeout=6000)
    ok("Simulacro de 30" in p.inner_text(".cabecera"), "al agotarse el tiempo se entrega solo")

    # Supuestos
    ve("examenes")
    p.click("[data-acc=simulacro-sup]")
    p.wait_for_selector(".caso")
    ok(p.locator(".hoja-caso").count() == 8 and p.locator(".hoja-fila").count() == 40, "simulacro de supuestos: 8 casos y 40 preguntas")
    foto("06-supuestos")

    # Temario
    for n in (32, 48, 10, 1):
        ve(f"tema/{n}")
        ok(p.locator(".articulo, .apuntes p").count() > 5, f"tema {n} con contenido")
    ve("estudiar")
    ok(p.locator(".temas li").count() == 50, "50 temas en el programa")
    foto("07-estudiar")
    ve("tema/32")
    p.fill("#busca-ley", "intervención comunicaciones")
    p.wait_for_function("document.querySelector('#busca-res').textContent.includes('contiene')")
    ok(0 < p.locator(".articulo:visible").count() < 15, "la búsqueda filtra artículos")
    p.fill("#busca-ley", "")
    p.wait_for_function("document.querySelector('#busca-res').textContent === ''")
    p.locator(".articulo >> nth=0").locator("summary").click()
    p.wait_for_selector(".articulo[open] .ley-texto")
    foto("08-tema")
    ve("ley/RP/72")
    ok("medios coercitivos" in p.inner_text("article").lower(), "lector de artículo")
    foto("09-articulo")
    ve("progreso")
    ok(p.locator(".medidas li").count() > 4, "progreso por bloques y temas")
    foto("10-progreso")

    # Copia: exportar, borrar, importar
    ve("ajustes")
    with p.expect_download() as d:
        p.click("[data-acc=exporta]")
    copia = d.value.path()
    c = json.load(open(copia, encoding="utf8"))
    p.click("[data-acc=borra]")
    p.click("dialog button[value=si]")
    p.wait_for_function("document.querySelector('h1').textContent === 'Prepara Ayudantes con preguntas de examen'")
    ve("ajustes")
    p.set_input_files("#importa", files=[{"name": "x.json", "mimeType": "application/json", "buffer": b'{"sessions":[]}'}])
    p.wait_for_selector("#avisos.visible")
    ok("no es una copia" in p.inner_text("#avisos"), "rechaza una copia inválida")
    p.set_input_files("#importa", copia)
    p.click("dialog button[value=si]")
    p.wait_for_function("location.hash === '#/progreso'")
    n = p.evaluate("import('/js/db.js').then((m) => m.todos('answers')).then((a) => a.length)")
    ok(n == len(c["answers"]) and n > 5, f"copia recuperada entera ({n} respuestas)")

    # Sin conexión
    p.wait_for_function("navigator.serviceWorker.controller !== null")
    ctx.set_offline(True)
    p.goto(f"{URL}/app#/estudiar")
    p.reload()
    p.wait_for_selector(".temas li")
    ok(p.locator(".temas li").count() == 50, "funciona sin conexión")
    ctx.set_offline(False)

    # Reto: se comparte una práctica corta y otra persona la acepta
    ve("")
    p.click(".ficha[data-acc=mezcla]")
    p.wait_for_selector(".opcion")
    for i in range(10):
        p.keyboard.press("a")
        p.wait_for_selector(".explicacion")
        p.click("#siguiente")
        p.wait_for_function("(n) => !document.querySelector('.explicacion') || location.hash.startsWith('#/resultado')", arg=i)
    p.wait_for_selector(".cifras")
    p.evaluate("() => { window.copiado = ''; navigator.share = undefined; navigator.clipboard.writeText = async (t) => { window.copiado = t; }; }")
    p.click("[data-acc=comparte]")
    p.wait_for_function("window.copiado")
    enlace = p.evaluate("window.copiado").split(" ")[-1]
    ok("#/reto/" in enlace and len(enlace) < 400, f"enlace de reto ({len(enlace)} caracteres)")
    otro = nav.new_context(viewport={"width": 390, "height": 844})
    q = otro.new_page()
    q.set_default_timeout(8000)
    q.on("pageerror", lambda e: errores.append(str(e)))
    q.goto(enlace)
    q.wait_for_selector(".reto")
    if CAP:
        q.screenshot(path=os.path.join(CAP, "n-reto.png"))
    q.click("[data-acc=acepta-reto]")
    q.wait_for_selector(".opcion")
    q.click(".opcion >> nth=0")
    q.wait_for_selector(".explicacion")
    q.wait_for_timeout(300)
    if CAP:
        q.screenshot(path=os.path.join(CAP, "n-sesion.png"))
    ok(q.locator(".barra-sup").is_hidden(), "la sesión ocupa toda la pantalla en el móvil")
    q.click("[data-acc=terminar-practica] >> nth=0")
    q.wait_for_selector(".cifras")
    ok("quien te retó" in q.inner_text(".cabecera"), "compara con quien reta")
    q.goto(f"{URL}/app#/reto/a.b.c.d.e/3")
    q.wait_for_selector("text=Este reto no es válido")
    otro.close()

    # Primera visita
    otro = nav.new_context(viewport={"width": 390, "height": 844})
    q = otro.new_page()
    q.set_default_timeout(8000)
    q.on("pageerror", lambda e: errores.append(str(e)))
    q.goto(f"{URL}/app")
    q.wait_for_selector("#bienvenida")
    if CAP:
        q.screenshot(path=os.path.join(CAP, "n-bienvenida.png"))
    q.check("#bienvenida input[value='10']")
    q.click("#bienvenida button")
    q.wait_for_selector(".opcion")
    clave = q.evaluate("import('/js/sesion.js').then((m) => m.actual.ids.map((_, i) => m.pregunta(i).correcta))")
    ok(len(clave) == 10, "la bienvenida lleva a 10 preguntas")
    for i, l in enumerate(clave):
        q.click(f"#op-{l}")
        q.wait_for_selector(".explicacion")
        if i == 4:
            ok("5 seguidas" in q.inner_text(".sesion-cab"), "cuenta los aciertos seguidos")
        q.click("#siguiente")
        q.wait_for_function("!document.querySelector('.explicacion')")
    q.wait_for_selector(".novedades")
    ok("Meta de hoy cumplida" in q.inner_text(".novedades"), "celebra la meta diaria")
    ok(q.locator(".fiesta").count() == 1, "lanza la celebración")
    if CAP:
        q.wait_for_timeout(700)
        q.screenshot(path=os.path.join(CAP, "n-meta.png"))
    q.goto(f"{URL}/app#/")
    q.wait_for_selector(".banda-meta")
    ok(q.locator(".meta-burbujas .llena").count() == 10, "la meta aparece completa en el inicio")
    otro.close()

    # Móvil y modo oscuro
    p.set_viewport_size({"width": 375, "height": 780})
    for v in ("", "estudiar", "tema/32", "examenes", "progreso", "ajustes", "ley/RP/72", "sesion"):
        ve(v)
        estrecho(v or "inicio")
        foto("m-" + (v or "inicio").replace("/", "-"))
    p.emulate_media(color_scheme="dark")
    ve("")
    foto("o-inicio")
    p.click("[data-acc=mezcla], [data-acc=repaso]") if p.locator("[data-acc=mezcla], [data-acc=repaso]").count() else None
    p.set_viewport_size({"width": 1280, "height": 860})
    p.wait_for_timeout(300)
    foto("o-sesion")
    nav.close()

reales = [e for e in errores if "ERR_INTERNET_DISCONNECTED" not in e]
ok(not reales, f"sin errores en consola {reales[:3]}")
print(f"\n{len(fallos)} fallos")
sys.exit(bool(fallos))
