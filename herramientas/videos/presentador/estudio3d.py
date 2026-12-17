# Estudio 3D propio de Tecnocríticos para los videos con presentador (Hype-ómetro).
# Todo se modela aquí (sin fotos de terceros ni imágenes generadas por IA) y se renderiza con Cycles.
# Uso: python3 estudio3d.py <variante> <salida.png> [ancho alto muestras] [texturas]
#   variante: noche | ladrillo | dia | concreto | jade | ambar | tela | marino | terracota | salvia | vino | pizarra | piedra | blanco | led | marmol (del 17 de diciembre de 2026, para no repetir set) | juntas | gerencia | lobby (descartados)
import bpy, math, random, sys, os

VAR = sys.argv[1] if len(sys.argv) > 1 else "noche"
CONCEPTO = VAR in ("juntas", "gerencia", "lobby")  # sets con muebles propios
SALIDA = sys.argv[2] if len(sys.argv) > 2 else "/tmp/estudio.png"
ANCHO, ALTO, MUESTRAS = (int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5])) if len(sys.argv) > 5 else (1920, 1080, 128)
TEX = sys.argv[6] if len(sys.argv) > 6 else os.path.dirname(SALIDA) + "/tex"
random.seed(4)
FILAS = 6  # filas de las estanterías; el tablero del logo se alinea con la de arriba
SEMILLA = {"tela": "tela-2"}  # orden de los objetos de cada set (en «tela», otro orden: pedido de la dirección, 17 de diciembre de 2026)

bpy.ops.wm.read_factory_settings(use_empty=True)
esc = bpy.context.scene
esc.render.engine = "CYCLES"; esc.cycles.device = "CPU"; esc.cycles.samples = MUESTRAS; esc.cycles.use_denoising = True
esc.render.resolution_x, esc.render.resolution_y = ANCHO, ALTO
esc.view_settings.view_transform = "AgX"; esc.view_settings.look = "AgX - Medium High Contrast"
esc.cycles.max_bounces = 8
esc.view_settings.exposure = {"dia": -0.45, "lobby": 0.55, "blanco": 0.45, "salvia": 0.45}.get(VAR, 0.9)

def hexa(h, a=1):
    h = h.lstrip("#"); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((x / 12.92) if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4) for x in c) + (a,)

MATS = {}
def mat(nombre, color="#888888", rug=0.5, metal=0.0, emis=None, fuerza=0.0, img=None, brillo_img=0.0):
    if nombre in MATS: return MATS[nombre]
    m = bpy.data.materials.new(nombre); m.use_nodes = True; nt = m.node_tree; p = nt.nodes["Principled BSDF"]
    p.inputs["Base Color"].default_value = hexa(color); p.inputs["Roughness"].default_value = rug; p.inputs["Metallic"].default_value = metal
    if emis: p.inputs["Emission Color"].default_value = hexa(emis); p.inputs["Emission Strength"].default_value = fuerza
    if img:
        t = nt.nodes.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(img)
        nt.links.new(t.outputs["Color"], p.inputs["Base Color"])
        if brillo_img: nt.links.new(t.outputs["Color"], p.inputs["Emission Color"]); p.inputs["Emission Strength"].default_value = brillo_img
    MATS[nombre] = m; return m

def suave(o):
    for pl in o.data.polygons: pl.use_smooth = True
def caja(nombre, pos, dim, m, bisel=0.0, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=pos, rotation=rot); o = bpy.context.object; o.name = nombre; o.scale = dim
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bisel: b = o.modifiers.new("b", "BEVEL"); b.width = bisel; b.segments = 4; suave(o)
    o.data.materials.append(m); return o
def cil(nombre, pos, r, h, m, rot=(0, 0, 0), v=48):
    bpy.ops.mesh.primitive_cylinder_add(vertices=v, radius=r, depth=h, location=pos, rotation=rot); o = bpy.context.object; o.name = nombre
    b = o.modifiers.new("b", "BEVEL"); b.width = min(r, h) * 0.15; b.segments = 3; suave(o); o.data.materials.append(m); return o
def esfera(nombre, pos, esc_, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, location=pos, rotation=rot); o = bpy.context.object; o.name = nombre; o.scale = esc_
    suave(o); o.data.materials.append(m); return o
def plano(nombre, pos, dim, m, rot=(math.pi / 2, 0, 0)):
    bpy.ops.mesh.primitive_plane_add(size=1, location=pos, rotation=rot); o = bpy.context.object; o.name = nombre; o.scale = (dim[0], dim[1], 1)
    o.data.materials.append(m); return o
def curva(nombre, puntos, grosor, m, cerrada=False):
    cu = bpy.data.curves.new(nombre, "CURVE"); cu.dimensions = "3D"; cu.bevel_depth = grosor; cu.bevel_resolution = 6
    sp = cu.splines.new("POLY"); sp.points.add(len(puntos) - 1)
    for i, p in enumerate(puntos): sp.points[i].co = (*p, 1)
    sp.use_cyclic_u = cerrada; o = bpy.data.objects.new(nombre, cu); bpy.context.collection.objects.link(o); o.data.materials.append(m); return o
def luz_area(pos, rot, tam, energia, color="#ffffff", forma="RECTANGLE", tam_y=None):
    bpy.ops.object.light_add(type="AREA", location=pos, rotation=rot); l = bpy.context.object.data; l.energy = energia; l.color = hexa(color)[:3]
    l.shape = forma; l.size = tam; l.size_y = tam_y or tam; return bpy.context.object

# ---------- Paleta por variante ----------
P = {
    "noche": dict(pared="#232a27", piso="#6a5040", repisa="#3d2b1f", fondo_est="#1a1614", led="#7FD1B0", led2="#19E39A", fled=30, ambiente=0.03, lampara=60, cub=6, principal=260, relleno=70, banador=260),
    "ladrillo": dict(pared="#2b2826", piso="#5a4a3e", repisa="#3d2b1f", fondo_est="#1a1614", led="#8DF5CF", led2="#19E39A", fled=26, ambiente=0.03, lampara=50, cub=6, principal=240, relleno=70, banador=260),
    "concreto": dict(pared="#2e302f", piso="#5b4a3d", repisa="#2b211a", fondo_est="#141312", led="#7FD1B0", led2="#19E39A", fled=28, ambiente=0.03, lampara=55, cub=6, principal=250, relleno=70, banador=240),
    "jade": dict(pared="#1b2220", piso="#7a5a42", repisa="#8a6440", fondo_est="#16201c", led="#7FD1B0", led2="#19E39A", fled=30, ambiente=0.03, lampara=55, cub=6, principal=260, relleno=70, banador=230),
    "ambar": dict(pared="#2a2420", piso="#6a5040", repisa="#3d2b1f", fondo_est="#1c1612", led="#FFC98A", led2="#7FD1B0", fled=26, ambiente=0.03, lampara=65, cub=6, principal=250, relleno=70, banador=260),
    "juntas": dict(pared="#2e2b29", piso="#6a5040", repisa="#5a3b26", fondo_est="#141312", led="#FFC98A", led2="#7FD1B0", fled=22, ambiente=0.04, lampara=55, cub=6, principal=270, relleno=75, banador=230),
    "gerencia": dict(pared="#3b3530", piso="#8a6a4e", piso2="#6f553f", repisa="#5a3b26", fondo_est="#141312", led="#FFC98A", led2="#7FD1B0", fled=22, ambiente=0.04, lampara=55, cub=6, principal=270, relleno=75, banador=230),
    "lobby": dict(pared="#d8d2c8", piso="#cfc9bf", piso2="#c3bdb2", baldosa=True, repisa="#5a3b26", fondo_est="#E2DBCF", led="#FFC98A", led2="#00875A", fled=8, ambiente=0.25, lampara=40, cub=3, principal=280, relleno=85, banador=150),
    "piedra": dict(pared="#4a4440", piso="#8a6a4e", repisa="#b8875a", fondo_est="#2a2420", led="#FFC98A", led2="#7FD1B0", fled=24, ambiente=0.04, lampara=55, cub=6, principal=270, relleno=75, banador=230),
    "blanco": dict(pared="#cfccc6", piso="#b89a78", piso2="#a8896a", repisa="#c9a57e", fondo_est="#e4e1db", led="#7FD1B0", led2="#19E39A", fled=12, ambiente=0.2, lampara=40, cub=4, principal=300, relleno=90, banador=150),
    "led": dict(pared="#232927", piso="#6a5040", repisa="#3d2b1f", fondo_est="#141816", led="#7FD1B0", led2="#19E39A", fled=26, ambiente=0.03, lampara=55, cub=6, principal=260, relleno=70, banador=200),
    "tela": dict(pared="#33302c", piso="#7a5a42", repisa="#5a3b26", fondo_est="#1c1a18", led="#FFC98A", led2="#7FD1B0", fled=22, ambiente=0.04, lampara=55, cub=6, principal=270, relleno=75, banador=230),
    "marmol": dict(pared="#262b29", piso="#6a5040", repisa="#3d2b1f", fondo_est="#141816", led="#FFC98A", led2="#7FD1B0", fled=24, ambiente=0.03, lampara=60, cub=6, principal=260, relleno=70, banador=240),
    "marino": dict(pared="#2b2d33", piso="#6a5040", repisa="#5a3b26", fondo_est="#1a1c22", led="#FFC98A", led2="#7FD1B0", fled=22, ambiente=0.04, lampara=55, cub=6, principal=270, relleno=75, banador=230),
    "terracota": dict(pared="#3a2d27", piso="#7a5a42", repisa="#b8875a", fondo_est="#2a1f1a", led="#FFC98A", led2="#7FD1B0", fled=22, ambiente=0.04, lampara=55, cub=6, principal=270, relleno=75, banador=230),
    "salvia": dict(pared="#c9cdc4", piso="#b89a78", piso2="#a8896a", repisa="#c9a57e", fondo_est="#e6e8e1", led="#7FD1B0", led2="#19E39A", fled=12, ambiente=0.2, lampara=40, cub=4, principal=300, relleno=90, banador=150),
    "vino": dict(pared="#2c2624", piso="#6a5040", repisa="#3d2b1f", fondo_est="#1c1614", led="#FFC98A", led2="#7FD1B0", fled=22, ambiente=0.04, lampara=55, cub=6, principal=270, relleno=75, banador=230),
    "pizarra": dict(pared="#33373a", piso="#7a5a42", repisa="#8a6440", fondo_est="#1d2023", led="#7FD1B0", led2="#19E39A", fled=26, ambiente=0.03, lampara=55, cub=6, principal=260, relleno=70, banador=230),
    "dia": dict(pared="#ECE9E3", piso="#A9835F", repisa="#C9A57E", fondo_est="#E2DBCF", led="#7FD1B0", led2="#00875A", fled=4, ambiente=0.6, lampara=25, cub=2.5, principal=300, relleno=90, banador=90),
}[VAR]
LED = mat("led", "#000000", emis=P["led"], fuerza=P["fled"]); LED2 = mat("led2", "#000000", emis=P["led2"], fuerza=P["fled"])
NEON = mat("neon", "#000000", emis=P["led"], fuerza=P["fled"] * 0.3); NEON2 = mat("neon2", "#000000", emis=P["led2"], fuerza=P["fled"] * 0.3)

# ---------- Sala ----------
mundo = bpy.data.worlds.new("mundo"); esc.world = mundo; mundo.use_nodes = True
mundo.node_tree.nodes["Background"].inputs["Color"].default_value = hexa("#dfe9f2" if VAR in ("dia", "lobby", "blanco", "salvia") else "#0b0d0c"); mundo.node_tree.nodes["Background"].inputs["Strength"].default_value = P["ambiente"]

if VAR == "ladrillo":
    mp = bpy.data.materials.new("pared"); mp.use_nodes = True; nt = mp.node_tree; pr = nt.nodes["Principled BSDF"]
    co = nt.nodes.new("ShaderNodeTexCoord"); br = nt.nodes.new("ShaderNodeTexBrick"); br.inputs["Scale"].default_value = 2.3
    br.inputs["Color1"].default_value = hexa("#3a3330"); br.inputs["Color2"].default_value = hexa("#2a2523"); br.inputs["Mortar"].default_value = hexa("#151413")
    br.inputs["Mortar Size"].default_value = 0.012; br.inputs["Brick Width"].default_value = 0.5; br.inputs["Row Height"].default_value = 0.17; br.inputs["Bias"].default_value = 0.0; br.offset = 0.5
    ru = nt.nodes.new("ShaderNodeTexNoise"); ru.inputs["Scale"].default_value = 18; ru.inputs["Detail"].default_value = 8
    mx = nt.nodes.new("ShaderNodeMixRGB"); mx.blend_type = "MULTIPLY"; mx.inputs["Fac"].default_value = 0.5
    nt.links.new(co.outputs["Object"], br.inputs["Vector"]); nt.links.new(br.outputs["Color"], mx.inputs["Color1"]); nt.links.new(ru.outputs["Color"], mx.inputs["Color2"])
    nt.links.new(mx.outputs["Color"], pr.inputs["Base Color"]); pr.inputs["Roughness"].default_value = 0.85
    bm = nt.nodes.new("ShaderNodeBump"); bm.inputs["Strength"].default_value = 0.6; nt.links.new(br.outputs["Fac"], bm.inputs["Height"]); nt.links.new(bm.outputs["Normal"], pr.inputs["Normal"])
    MATS["pared"] = mp
else:
    mat("pared", P["pared"], rug=0.9)
pared = (plano("pared", (1.72, 3.0, 1.6), (5.56, 3.6), MATS["pared"]) if VAR in ("juntas", "gerencia")  # a la izquierda va la sala de juntas o el ventanal
         else plano("pared", (0, 3.0, 1.6), (9, 3.6), MATS["pared"]))
bpy.ops.object.select_all(action="DESELECT"); pared.select_set(True); bpy.context.view_layer.objects.active = pared
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)  # textura en metros reales
plano("pared_izq", (-3.2, 1.0, 1.6) if VAR != "gerencia" else (-3.2, 0.31, 1.6), (6 if VAR != "gerencia" else 4.62, 3.6), MATS["pared"], rot=(math.pi / 2, 0, math.pi / 2))  # en «gerencia» no tapa la vista del ventanal
plano("techo", (0, 1.0, 3.3), (9, 6), mat("techo", "#1a1a1a" if VAR not in ("dia", "lobby", "blanco", "salvia") else "#f2f0ec", rug=0.9), rot=(0, 0, 0))

# Piso de madera (tablas con la textura de ladrillo estirada).
mf = bpy.data.materials.new("piso"); mf.use_nodes = True; nt = mf.node_tree; pr = nt.nodes["Principled BSDF"]
co = nt.nodes.new("ShaderNodeTexCoord"); tb = nt.nodes.new("ShaderNodeTexBrick"); tb.inputs["Scale"].default_value = 1.6
tb.inputs["Color1"].default_value = hexa(P["piso"]); tb.inputs["Color2"].default_value = hexa(P.get("piso2", "#4a3a2c" if VAR != "dia" else "#B08C66")); tb.inputs["Mortar"].default_value = hexa("#1a1410")
tb.inputs["Mortar Size"].default_value = 0.0015; tb.inputs["Brick Width"].default_value = 1.4; tb.inputs["Row Height"].default_value = 0.12
if P.get("baldosa"): tb.inputs["Brick Width"].default_value = 0.6; tb.inputs["Row Height"].default_value = 0.6; tb.inputs["Mortar Size"].default_value = 0.004  # piso de baldosas
veta = nt.nodes.new("ShaderNodeTexWave"); veta.inputs["Scale"].default_value = 6; veta.inputs["Distortion"].default_value = 6; veta.inputs["Detail"].default_value = 4
mv = nt.nodes.new("ShaderNodeMixRGB"); mv.blend_type = "MULTIPLY"; mv.inputs["Fac"].default_value = 0.25
nt.links.new(co.outputs["Object"], tb.inputs["Vector"]); nt.links.new(co.outputs["Object"], veta.inputs["Vector"])
nt.links.new(tb.outputs["Color"], mv.inputs["Color1"]); nt.links.new(veta.outputs["Color"], mv.inputs["Color2"]); nt.links.new(mv.outputs["Color"], pr.inputs["Base Color"]); pr.inputs["Roughness"].default_value = 0.4
MATS["piso"] = mf; o = plano("piso", (0, 1.0, 0), (9, 6), mf, rot=(0, 0, math.pi / 2)); o.scale = (6, 9, 1)
bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)

# ---------- Materiales de objetos ----------
NEGRO = mat("negro", "#141414", rug=0.35); GRAF = mat("grafito", "#2d2f30", rug=0.4); BLANCO = mat("blanco", "#e8e8e4", rug=0.3)
METAL = mat("metal", "#9a9ca0", rug=0.25, metal=1.0); MADERA = mat("madera", P["repisa"], rug=0.55); HOJA = mat("hoja", "#2f6f45", rug=0.5)
MACETA = mat("maceta", "#d9d4cb" if VAR != "noche" else "#2a2a2a", rug=0.7); TELA = mat("tela", "#232323", rug=0.95)
PANTALLA = mat("pantalla", "#000000", rug=0.2, img=f"{TEX}/pantalla.png", brillo_img=2.2 if VAR != "dia" else 1.4)
LOGO = mat("logo", "#000000", rug=0.6, img=f"{TEX}/logo.png", brillo_img=0.0)
CALIDA = mat("calida", "#000000", emis="#FFD9A0", fuerza=P["lampara"])
LIBROS = [mat(f"libro{i}", c, rug=0.7) for i, c in enumerate(["#1f1f1f", "#00875A", "#e6e2d8", "#2F5DBA", "#E3B23C", "#3a3a3a", "#7FD1B0"])]

# ---------- Objetos de tecnología (modelos genéricos, sin marcas) ----------
def girar(objs, x, y, ang):
    for o in objs:
        dx, dy = o.location.x - x, o.location.y - y
        o.location.x, o.location.y = x + dx * math.cos(ang) - dy * math.sin(ang), y + dx * math.sin(ang) + dy * math.cos(ang)
        o.rotation_euler[2] += ang
def dron(x, y, z, s=1.0, ang=0.0):
    piezas = []; piezas.append(caja("dron_cuerpo", (x, y, z), (0.16 * s, 0.10 * s, 0.045 * s), GRAF, 0.015 * s))
    for dx, dy in ((1, 1), (1, -1), (-1, 1), (-1, -1)):
        bx, by = x + dx * 0.13 * s, y + dy * 0.10 * s
        piezas.append(caja("brazo", ((x + bx) / 2, (y + by) / 2, z), (0.16 * s, 0.018 * s, 0.014 * s), GRAF, 0.004, rot=(0, 0, math.atan2(dy * 0.10, dx * 0.13))))
        piezas.append(cil("motor", (bx, by, z + 0.015 * s), 0.016 * s, 0.03 * s, NEGRO))
        piezas.append(cil("helice", (bx, by, z + 0.033 * s), 0.07 * s, 0.002 * s, mat("helice", "#3a3a3a", rug=0.3)))
    piezas.append(esfera("camara_dron", (x + 0.09 * s, y, z - 0.03 * s), (0.022 * s, 0.022 * s, 0.022 * s), NEGRO))
    girar(piezas, x, y, ang); return piezas
def consola_torre(x, y, z, color=BLANCO):
    caja("consola", (x, y, z + 0.17), (0.1, 0.27, 0.34), color, 0.02); caja("consola_luz", (x + 0.051, y, z + 0.17), (0.002, 0.2, 0.006), LED, 0)
    caja("consola_base", (x, y, z + 0.005), (0.14, 0.14, 0.01), NEGRO, 0.004)
def consola_plana(x, y, z):
    caja("consola2", (x, y, z + 0.03), (0.3, 0.2, 0.06), NEGRO, 0.012); caja("consola2_luz", (x, y - 0.101, z + 0.03), (0.2, 0.002, 0.004), LED2)
def control(x, y, z, ang=0.3, m=NEGRO):
    c = [caja("control", (x, y, z + 0.025), (0.12, 0.06, 0.035), m, 0.015)]
    for d in (-1, 1): c.append(esfera("agarre", (x + d * 0.055, y - 0.015, z + 0.02), (0.035, 0.05, 0.025), m))
    for d in (-1, 1): c.append(cil("palanca", (x + d * 0.025, y + 0.005, z + 0.047), 0.011, 0.01, GRAF))
    girar(c, x, y, ang)
def audifonos(x, y, z, s=1.0, color=NEGRO):
    # Soporte de verdad: la diadema descansa sobre el apoyo de arriba del soporte (antes quedaban 6 cm de aire
    # entre los dos y los audífonos parecían flotar; corrección de la dirección, 17 de diciembre de 2026).
    cima = z + 0.30 * s; zc = cima - 0.07 * s  # punto más alto de la diadema y centro de su arco
    apoyo = cima - 0.012 * s - 0.009 * s       # centro de la barra de apoyo, pegada por debajo de la diadema
    cil("soporte_base", (x, y, z + 0.006), 0.07 * s, 0.012, METAL)
    alto = apoyo - (z + 0.012); cil("soporte", (x, y, z + 0.012 + alto / 2), 0.008, alto, METAL)
    cil("soporte_apoyo", (x, y, apoyo), 0.009 * s, 0.07 * s, METAL, rot=(0, math.pi / 2, 0))
    pts = [(x + 0.09 * s * math.cos(a), y, zc + 0.07 * s * math.sin(a)) for a in [i * math.pi / 16 for i in range(17)]]
    curva("diadema", pts, 0.012 * s, color)
    for d in (-1, 1):
        cil("copa", (x + d * 0.095 * s, y, zc - 0.035 * s), 0.05 * s, 0.035 * s, color, rot=(0, math.pi / 2, 0))
        cil("almohadilla", (x + d * 0.078 * s, y, zc - 0.035 * s), 0.048 * s, 0.015 * s, TELA, rot=(0, math.pi / 2, 0))
def libros(x0, y, z, n, ancho_max):
    x = x0
    for i in range(n):
        w = random.uniform(0.025, 0.045); h = random.uniform(0.18, 0.26)
        if x + w > x0 + ancho_max: break
        caja("libro", (x + w / 2, y, z + h / 2), (w, 0.16, h), random.choice(LIBROS), 0.003); x += w + 0.003
HOJAS = [mat("hoja1", "#2f5e36", rug=0.45), mat("hoja2", "#3d7343", rug=0.45), mat("hoja3", "#264d2d", rug=0.5)]
TALLO = mat("tallo", "#335a3c")
def planta(x, y, z, s=1.0, n=26):
    cil("maceta", (x, y, z + 0.15 * s), 0.14 * s, 0.3 * s, MACETA)
    for i in range(int(n * 0.6)):
        a = random.uniform(0, 2 * math.pi); alto = random.uniform(0.3, 1.0) * s; r = random.uniform(0.04, 0.26) * s
        tx, ty, tz = x + math.cos(a) * r, y + math.sin(a) * r, z + 0.3 * s + alto
        curva("tallo", [(x + math.cos(a) * 0.02, y + math.sin(a) * 0.02, z + 0.3 * s), (x + math.cos(a) * r * 0.5, y + math.sin(a) * r * 0.5, z + 0.3 * s + alto * 0.6), (tx, ty, tz)], 0.004 * s, TALLO)
        for k in range(4):
            b = a + random.uniform(-1.2, 1.2); L = random.uniform(0.045, 0.085) * s
            esfera("hoja", (tx + math.cos(b) * L * 0.8, ty + math.sin(b) * L * 0.8, tz - k * 0.05 * s + random.uniform(-0.02, 0.02)), (L * 0.42, 0.004 * s, L), random.choice(HOJAS), rot=(random.uniform(0.4, 1.3), random.uniform(-0.4, 0.4), b + math.pi / 2))
def planta_colgante(x, y, z, largo=0.55):
    cil("maceta_p", (x, y, z + 0.06), 0.07, 0.12, MACETA)
    for i in range(7):
        a = random.uniform(-0.9, 0.9); px, l = x + a * 0.08, largo * random.uniform(0.5, 1.0)
        pts = [(px + math.sin(t * 3 + i) * 0.03, y - 0.06 - t * 0.05, z + 0.12 - t * l) for t in [k / 8 for k in range(9)]]
        curva("guia", pts, 0.0025, TALLO)
        for (hx, hy, hz) in pts[1:]:
            esfera("hojita", (hx + random.uniform(-0.02, 0.02), hy - 0.01, hz), (0.018, 0.004, 0.024), random.choice(HOJAS), rot=(random.uniform(0.6, 1.4), 0, random.uniform(0, 6.28)))
    for i in range(8):
        a = random.uniform(0, 6.28); esfera("hojita", (x + math.cos(a) * 0.06, y + math.sin(a) * 0.05, z + 0.13), (0.025, 0.004, 0.032), random.choice(HOJAS), rot=(random.uniform(0.3, 1.0), 0, a))
def camara_foto(x, y, z, m=None):
    m = m or NEGRO
    caja("camara", (x, y, z + 0.045), (0.13, 0.07, 0.09), m, 0.01); cil("lente", (x, y - 0.07, z + 0.045), 0.032, 0.08, GRAF, rot=(math.pi / 2, 0, 0))
    cil("lente_vidrio", (x, y - 0.111, z + 0.045), 0.024, 0.003, VIDRIO, rot=(math.pi / 2, 0, 0)); caja("visor", (x - 0.02, y, z + 0.1), (0.04, 0.05, 0.025), m, 0.006)
def gafas_vr(x, y, z):
    caja("vr", (x, y, z + 0.05), (0.18, 0.1, 0.1), BLANCO, 0.035); caja("vr_frente", (x, y - 0.051, z + 0.05), (0.16, 0.003, 0.07), NEGRO, 0.01)
    curva("vr_correa", [(x - 0.09, y, z + 0.05), (x - 0.11, y + 0.12, z + 0.05), (x, y + 0.17, z + 0.05), (x + 0.11, y + 0.12, z + 0.05), (x + 0.09, y, z + 0.05)], 0.01, GRAF)
def lampara_globo(x, y, z, r=0.11):
    esfera("globo", (x, y, z + r), (r, r, r), CALIDA); bpy.ops.object.light_add(type="POINT", location=(x, y, z + r)); l = bpy.context.object.data; l.energy = P["lampara"] * 1.4; l.color = hexa("#FFD9A0")[:3]; l.shadow_soft_size = r
def robot(x, y, z, s=1.0):
    caja("robot_cuerpo", (x, y, z + 0.11 * s), (0.1 * s, 0.07 * s, 0.11 * s), BLANCO, 0.012 * s); caja("robot_cabeza", (x, y, z + 0.215 * s), (0.11 * s, 0.08 * s, 0.08 * s), BLANCO, 0.015 * s)
    caja("robot_cara", (x, y - 0.041 * s, z + 0.215 * s), (0.085 * s, 0.002, 0.05 * s), NEGRO, 0.006 * s)
    for d in (-1, 1):
        esfera("robot_ojo", (x + d * 0.02 * s, y - 0.043 * s, z + 0.218 * s), (0.009 * s, 0.003, 0.009 * s), LED)
        caja("robot_pierna", (x + d * 0.03 * s, y, z + 0.03 * s), (0.035 * s, 0.05 * s, 0.06 * s), GRAF, 0.006 * s)
        caja("robot_brazo", (x + d * 0.068 * s, y, z + 0.11 * s), (0.025 * s, 0.035 * s, 0.09 * s), GRAF, 0.008 * s)
    cil("robot_antena", (x, y, z + 0.27 * s), 0.004, 0.04 * s, METAL); esfera("robot_punta", (x, y, z + 0.292 * s), (0.01 * s,) * 3, LED2)
def tocadiscos(x, y, z):
    caja("toca", (x, y, z + 0.03), (0.34, 0.28, 0.06), MADERA_C, 0.006); cil("disco", (x - 0.03, y, z + 0.065), 0.12, 0.004, NEGRO)
    cil("disco_etq", (x - 0.03, y, z + 0.068), 0.035, 0.002, mat("etiqueta", "#00875A", rug=0.6)); cil("brazo_toca", (x + 0.13, y + 0.08, z + 0.075), 0.012, 0.02, METAL)
    curva("brazo_toca2", [(x + 0.13, y + 0.08, z + 0.085), (x + 0.09, y - 0.04, z + 0.075)], 0.004, METAL)
def portatil_juego(x, y, z, ang=0.25):
    o = [caja("handheld", (x, y, z + 0.06), (0.24, 0.022, 0.1), NEGRO, 0.02), caja("handheld_pantalla", (x, y - 0.012, z + 0.062), (0.13, 0.002, 0.075), PANT_JUEGO, 0.003)]
    for d in (-1, 1): o.append(cil("hh_palanca", (x + d * 0.09, y - 0.016, z + 0.075), 0.009, 0.01, GRAF, rot=(math.pi / 2, 0, 0)))
    caja("hh_soporte", (x, y + 0.02, z + 0.01), (0.12, 0.06, 0.02), GRAF, 0.005)
    for p in o: p.rotation_euler[0] = -ang
def parlante_cil(x, y, z, h=0.16, m=None):
    cil("parlante_c", (x, y, z + h / 2), 0.045, h, m or TELA_V); cil("parlante_tapa", (x, y, z + h + 0.003), 0.044, 0.006, GRAF); caja("parlante_led", (x, y - 0.045, z + h * 0.15), (0.02, 0.002, 0.003), LED, 0)
def reloj(x, y, z):
    cil("reloj_base", (x, y, z + 0.01), 0.035, 0.02, GRAF); caja("reloj", (x, y, z + 0.06), (0.04, 0.012, 0.048), NEGRO, 0.01); caja("reloj_pant", (x, y - 0.007, z + 0.06), (0.032, 0.001, 0.038), PANT_JUEGO, 0.006)
def tablet(x, y, z):
    caja("tablet_soporte", (x, y + 0.02, z + 0.01), (0.16, 0.08, 0.02), METAL, 0.004)
    t = caja("tablet", (x, y, z + 0.12), (0.26, 0.008, 0.19), NEGRO, 0.01); p = caja("tablet_pant", (x, y - 0.005, z + 0.12), (0.24, 0.001, 0.17), PANT_JUEGO, 0.004)  # pantalla lisa: la imagen salía girada
    for o in (t, p): o.rotation_euler[0] = -0.2
def telefono(x, y, z):
    caja("tel_soporte", (x, y + 0.015, z + 0.008), (0.06, 0.05, 0.016), GRAF, 0.004)
    t = caja("telefono", (x, y, z + 0.08), (0.075, 0.008, 0.15), NEGRO, 0.012); p = caja("tel_pant", (x, y - 0.005, z + 0.08), (0.068, 0.001, 0.14), PANT_JUEGO, 0.01)
    for o in (t, p): o.rotation_euler[0] = -0.2
def cajas_juego(x0, y, z, n=7):
    x = x0
    for i in range(n):
        caja("caja_juego", (x + 0.008, y, z + 0.085), (0.015, 0.13, 0.17), random.choice(CAJAS), 0.002); x += 0.017
def mini_monitor(x, y, z):
    caja("mini_mon", (x, y, z + 0.11), (0.24, 0.2, 0.2), BLANCO_H, 0.02); caja("mini_mon_pant", (x, y - 0.101, z + 0.12), (0.18, 0.002, 0.14), NEGRO, 0.01); plano("mini_mon_logo", (x, y - 0.103, z + 0.12), (0.17, 0.045), LOGO_P)
def router(x, y, z):
    caja("router", (x, y, z + 0.02), (0.22, 0.14, 0.035), NEGRO, 0.008)
    for i in range(5): caja("router_led", (x - 0.06 + i * 0.03, y - 0.071, z + 0.022), (0.006, 0.002, 0.004), LED2 if i % 2 else LED)
    for d in (-1, 1): cil("antena", (x + d * 0.08, y + 0.06, z + 0.11), 0.006, 0.16, NEGRO, rot=(0.15 * d, 0, 0))
def microfono(x, y, z):
    cil("mic_base", (x, y, z + 0.008), 0.05, 0.016, GRAF); cil("mic_vara", (x, y, z + 0.08), 0.006, 0.14, METAL)
    cil("mic", (x, y, z + 0.2), 0.026, 0.11, GRAF); esfera("mic_rejilla", (x, y, z + 0.255), (0.026, 0.026, 0.026), METAL)
def fpv(x, y, z):
    dron(x - 0.06, y, z + 0.03, 0.6, 0.3); caja("gafas_fpv", (x + 0.1, y - 0.02, z + 0.035), (0.12, 0.07, 0.06), GRAF, 0.015)
def controles_pila(x, y, z):
    for i, m in enumerate((NEGRO, BLANCO, mat("control_verde", "#1f6b4f", rug=0.4))): control(x + random.uniform(-0.02, 0.02), y, z + i * 0.045, random.uniform(-0.3, 0.3), m)
def lampara_escritorio(x, y, z):
    cil("le_base", (x, y, z + 0.01), 0.06, 0.02, NEGRO); curva("le_brazo", [(x, y, z + 0.02), (x + 0.02, y, z + 0.3), (x + 0.16, y - 0.02, z + 0.38)], 0.008, NEGRO)
    cil("le_cabeza", (x + 0.18, y - 0.02, z + 0.36), 0.05, 0.08, NEGRO, rot=(0, math.radians(30), 0)); esfera("le_bombillo", (x + 0.19, y - 0.02, z + 0.32), (0.03, 0.03, 0.01), CALIDA)
    bpy.ops.object.light_add(type="SPOT", location=(x + 0.19, y - 0.02, z + 0.32)); l = bpy.context.object; l.data.energy = 15; l.data.color = hexa("#FFD9A0")[:3]; l.data.spot_size = math.radians(90); l.data.shadow_soft_size = 0.03

# ---------- Estanterías: cada cubículo lleno y con su propia luz ----------
def estanteria(x0, y, cols, filas, cw, ch, prof, z0=0.0, fondo_calido=()):
    for c in range(cols + 1): caja("est_v", (x0 + c * cw, y, z0 + filas * ch / 2 + 0.0125), (0.03, prof, filas * ch + 0.025), MADERA, 0.003)
    for f in range(filas + 1): caja("est_h", (x0 + cols * cw / 2, y, z0 + 0.0125 + f * ch), (cols * cw + 0.03, prof, 0.03), MADERA, 0.003)
    caja("est_fondo", (x0 + cols * cw / 2, y + prof / 2, z0 + filas * ch / 2), (cols * cw, 0.01, filas * ch), FONDO_EST)
    for c in range(cols):
        for f in range(filas):
            cx_, cz_ = x0 + c * cw + cw / 2, z0 + (f + 1) * ch - 0.005
            calido = (c, f) in fondo_calido
            caja("led_cubiculo", (cx_, y - prof / 2 + 0.03, cz_), (cw - 0.06, 0.008, 0.004), LED_C if calido else (LED if (c + f) % 2 == 0 else LED2))
            l = luz_area((cx_, y - prof / 2 + 0.06, cz_ - 0.01), (0, 0, 0), cw - 0.06, P["cub"], "#FFD9A0" if calido else P["led"], tam_y=0.03)
    return lambda c, f: (x0 + c * cw + cw / 2, y - 0.02, z0 + 0.0275 + f * ch)

MADERA_C = mat("madera_clara", "#B8875A", rug=0.5); VIDRIO = mat("vidrio", "#0a0a12", rug=0.05)
TELA_V = mat("tela_verde", "#1f4d3c", rug=0.95); BLANCO_H = mat("blanco_hueso", "#e9e2d3", rug=0.45)
PANT_JUEGO = mat("pant_juego", "#000000", emis="#7FD1B0", fuerza=3); PANT_FOTO = mat("pant_foto", "#000000", rug=0.2, img=f"{TEX}/pantalla.png", brillo_img=1.5)
LOGO_P = mat("logo_p", "#000000", rug=0.3, img=f"{TEX}/logo.png", brillo_img=1.2); LED_C = mat("led_c", "#000000", emis="#FFD9A0", fuerza=P["fled"])
CAJAS = [mat(f"caja{i}", c, rug=0.5) for i, c in enumerate(["#1f1f1f", "#00875A", "#2F5DBA", "#C0392B", "#e6e2d8", "#E3B23C"])]
FONDO_EST = mat("fondo_est", P["fondo_est"], rug=0.85)

if not CONCEPTO:
    # Pared izquierda: 4 columnas × 6 filas (la sexta, del 17 de diciembre de 2026, sube el tablero del logo por encima de la cabeza del director)
    celda = estanteria(-2.74, 2.78, 4, FILAS, 0.42, 0.42, 0.34, fondo_calido=((1, 2), (3, 4), (0, 0), (2, 1), (0, 3), (2, 3), (1, 0), (3, 1), (1, 4), (3, 2)))
    CONT = {
        (0, 4): lambda x, y, z: (planta_colgante(x, y + 0.04, z, 0.5)),
        (1, 4): lambda x, y, z: (audifonos(x, y, z, 1.0), parlante_cil(x + 0.13, y, z, 0.14)),
        (2, 4): lambda x, y, z: dron(x, y + 0.02, z + 0.05, 1.0, 0.4),
        (3, 4): lambda x, y, z: (robot(x - 0.07, y, z, 1.1), reloj(x + 0.11, y, z)),
        (0, 3): lambda x, y, z: (libros(x - 0.18, y, z, 7, 0.2), camara_foto(x + 0.1, y - 0.02, z, NEGRO)),
        (1, 3): lambda x, y, z: (mini_monitor(x, y + 0.03, z)),
        (2, 3): lambda x, y, z: (gafas_vr(x - 0.03, y, z), telefono(x + 0.13, y + 0.02, z)),
        (3, 3): lambda x, y, z: (cajas_juego(x - 0.18, y, z, 9), portatil_juego(x + 0.08, y, z)),
        (0, 2): lambda x, y, z: (consola_torre(x - 0.06, y, z, BLANCO), control(x + 0.1, y - 0.04, z, 0.4, BLANCO)),
        (1, 2): lambda x, y, z: (lampara_globo(x - 0.06, y + 0.02, z), camara_foto(x + 0.11, y - 0.02, z, BLANCO_H)),
        (2, 2): lambda x, y, z: (libros(x - 0.18, y, z, 12, 0.36)),
        (3, 2): lambda x, y, z: (microfono(x - 0.1, y, z), router(x + 0.07, y + 0.02, z)),
        (0, 1): lambda x, y, z: (tablet(x, y + 0.02, z)),
        (1, 1): lambda x, y, z: (controles_pila(x, y, z)),
        (2, 1): lambda x, y, z: (tocadiscos(x, y + 0.02, z)),
        (3, 1): lambda x, y, z: (consola_torre(x - 0.06, y, z, NEGRO), planta(x + 0.1, y, z, 0.32, 18)),
        (0, 0): lambda x, y, z: (cajas_juego(x - 0.18, y, z, 12), parlante_cil(x + 0.12, y, z, 0.2, BLANCO_H)),
        (1, 0): lambda x, y, z: (consola_plana(x, y, z), control(x, y - 0.05, z + 0.06, 0.1)),
        (2, 0): lambda x, y, z: (fpv(x, y, z)),
        (3, 0): lambda x, y, z: (libros(x - 0.18, y, z, 12, 0.36)),
    }
    if VAR not in ("noche", "ladrillo", "dia"):  # mismos objetos en otro orden, para que cada set se vea distinto
        claves = list(CONT); valores = list(CONT.values()); random.Random(SEMILLA.get(VAR, VAR)).shuffle(valores); CONT = dict(zip(claves, valores))
    CONT.update({  # fila de arriba
        (0, 5): lambda x, y, z: (libros(x - 0.18, y, z, 8, 0.2), lampara_globo(x + 0.1, y + 0.02, z)),
        (1, 5): lambda x, y, z: (planta(x, y, z, 0.36, 18)),
        (2, 5): lambda x, y, z: (camara_foto(x - 0.08, y - 0.02, z, NEGRO), parlante_cil(x + 0.1, y, z, 0.16, BLANCO_H)),
        (3, 5): lambda x, y, z: (libros(x - 0.18, y, z, 12, 0.36)),
    })
    for k, f in CONT.items(): f(*celda(*k))
    # (El cuadro pequeño con el logo sobre la estantería salió del set: con 6 filas quedaba fuera de cuadro).

if VAR == "noche":  # panel de listones retroiluminado detrás del presentador
    NOGAL = mat("nogal", "#4a3424", rug=0.55); x = -0.93
    while x < 0.95: caja("liston", (x, 2.94, 1.4), (0.032, 0.03, 2.8), NOGAL, 0.003); x += 0.048
    caja("panel_fondo", (0, 2.962, 1.4), (1.96, 0.012, 2.8), mat("fieltro", "#0c0c0c", rug=1.0))
    for xx in (-0.99, 0.99): caja("led_panel", (xx, 2.985, 1.4), (0.01, 0.01, 2.8), LED_C)  # luz que se escapa por los lados

if VAR == "jade":  # listones verticales verde jade, retroiluminados en menta
    JADE = mat("listón_jade", "#0f4a36", rug=0.6); x = -0.93
    while x < 0.95: caja("liston", (x, 2.94, 1.4), (0.026, 0.03, 2.8), JADE, 0.003); x += 0.044
    caja("panel_fondo", (0, 2.962, 1.4), (1.96, 0.012, 2.8), mat("fieltro", "#0a0d0c", rug=1.0))
    for xx in (-0.99, 0.99): caja("led_panel", (xx, 2.985, 1.4), (0.01, 0.01, 2.8), LED)
    caja("led_panel_fondo", (0, 2.955, 2.82), (1.9, 0.004, 0.01), mat("led_menta", "#000000", emis="#7FD1B0", fuerza=8))
if VAR == "ambar":  # listones horizontales de roble con luz ámbar entre ellos
    ROBLE = mat("roble", "#7a5232", rug=0.5); z = 0.06
    while z < 2.8:
        caja("liston_h", (0, 2.94, z), (1.9, 0.03, 0.07), ROBLE, 0.004)
        if z > 0.3: caja("luz_ranura", (0, 2.958, z + 0.045), (1.86, 0.004, 0.008), mat("ambar_ranura", "#000000", emis="#FFC98A", fuerza=6))
        z += 0.09
    caja("panel_fondo", (0, 2.962, 1.4), (1.96, 0.012, 2.8), mat("fieltro", "#0c0a09", rug=1.0))
    for xx in (-0.99, 0.99): caja("led_panel", (xx, 2.985, 1.4), (0.01, 0.01, 2.8), LED_C)
if VAR == "concreto":  # paneles de concreto pulido con juntas, entre dos ranuras de luz menta
    mc = bpy.data.materials.new("concreto"); mc.use_nodes = True; nt = mc.node_tree; pr = nt.nodes["Principled BSDF"]
    co = nt.nodes.new("ShaderNodeTexCoord"); br = nt.nodes.new("ShaderNodeTexBrick"); br.inputs["Scale"].default_value = 1.0
    br.inputs["Color1"].default_value = hexa("#5a5b58"); br.inputs["Color2"].default_value = hexa("#4f504d"); br.inputs["Mortar"].default_value = hexa("#1c1c1b")
    br.inputs["Mortar Size"].default_value = 0.004; br.inputs["Brick Width"].default_value = 0.6; br.inputs["Row Height"].default_value = 0.6; br.offset = 0.0
    ru = nt.nodes.new("ShaderNodeTexNoise"); ru.inputs["Scale"].default_value = 9; ru.inputs["Detail"].default_value = 10; ru.inputs["Roughness"].default_value = 0.65
    mx = nt.nodes.new("ShaderNodeMixRGB"); mx.blend_type = "MULTIPLY"; mx.inputs["Fac"].default_value = 0.45
    nt.links.new(co.outputs["Object"], br.inputs["Vector"]); nt.links.new(co.outputs["Object"], ru.inputs["Vector"])
    nt.links.new(br.outputs["Color"], mx.inputs["Color1"]); nt.links.new(ru.outputs["Color"], mx.inputs["Color2"]); nt.links.new(mx.outputs["Color"], pr.inputs["Base Color"])
    pr.inputs["Roughness"].default_value = 0.55; bm = nt.nodes.new("ShaderNodeBump"); bm.inputs["Strength"].default_value = 0.25
    nt.links.new(br.outputs["Fac"], bm.inputs["Height"]); nt.links.new(bm.outputs["Normal"], pr.inputs["Normal"])
    o = caja("panel_concreto", (0, 2.97, 1.4), (1.8, 0.012, 2.8), mc)
    for xx in (-0.94, 0.94): caja("ranura", (xx, 2.975, 1.4), (0.05, 0.01, 2.8), mat("ranura_fondo", "#050505", rug=1.0)); caja("led_ranura", (xx, 2.966, 1.4), (0.012, 0.004, 2.76), LED)

# Propuestas del 17 de diciembre de 2026 («que sean muy profesionales»): misma estructura de estudio, otra arquitectura en el centro.
def mat_ondas(nombre, base, veta, escala=0.5, distorsion=7, direccion="X", rug=0.3, fac=0.5, ancho=0.03):  # piedra o mármol con vetas
    m = bpy.data.materials.new(nombre); m.use_nodes = True; nt = m.node_tree; pr = nt.nodes["Principled BSDF"]
    co = nt.nodes.new("ShaderNodeTexCoord"); wv = nt.nodes.new("ShaderNodeTexWave"); wv.bands_direction = direccion
    wv.inputs["Scale"].default_value = escala; wv.inputs["Distortion"].default_value = distorsion; wv.inputs["Detail"].default_value = 9; wv.inputs["Detail Scale"].default_value = 1.4
    nt.links.new(co.outputs["Object"], wv.inputs["Vector"]); cr = nt.nodes.new("ShaderNodeValToRGB"); e = cr.color_ramp.elements
    e[0].position = 0.0; e[0].color = hexa(base[0]); e[1].position = 1.0; e[1].color = hexa(base[1])
    for pos, col in ((fac - ancho, base[1]), (fac, veta), (fac + ancho, base[0])): n = e.new(pos); n.color = hexa(col)
    nt.links.new(wv.outputs["Fac"], cr.inputs["Fac"]); nt.links.new(cr.outputs["Color"], pr.inputs["Base Color"]); pr.inputs["Roughness"].default_value = rug
    return m

if VAR == "piedra":  # losas de travertino a la veta, separadas por juntas de bronce
    TRAV = mat_ondas("travertino", ("#cdbfa8", "#bfae94"), "#a8977d", 1.4, 3, "Z", 0.55, 0.5)
    BRONCE = mat("bronce", "#8a6a3e", rug=0.3, metal=1.0)
    for k in range(3): caja("losa", (-0.64 + k * 0.64, 2.965, 1.4), (0.63, 0.02, 2.8), TRAV, 0.002)
    for xx in (-0.32, 0.32): caja("junta_bronce", (xx, 2.952, 1.4), (0.008, 0.006, 2.8), BRONCE)
    for xx in (-0.99, 0.99): caja("canto", (xx, 2.955, 1.4), (0.02, 0.03, 2.8), BRONCE, 0.002)

if VAR == "blanco":  # paneles lacados blancos con dos líneas verticales de luz verde Jade
    LACA = mat("laca_blanca", "#e9e6e0", rug=0.28)
    for k in range(3): caja("panel_laca", (-0.645 + k * 0.645, 2.962, 1.4), (0.63, 0.025, 2.8), LACA, 0.004)
    for xx in (-0.3225, 0.3225): caja("linea_jade", (xx, 2.972, 1.4), (0.008, 0.004, 2.8), mat("led_jade", "#000000", emis="#19E39A", fuerza=10))
    caja("panel_fondo", (0, 2.985, 1.4), (1.96, 0.01, 2.8), mat("fondo_gris", "#bdbab3", rug=0.8))

if VAR == "led":  # pantalla LED de estudio de televisión: degradado Jade con módulos visibles
    ml = bpy.data.materials.new("pared_led"); ml.use_nodes = True; nt = ml.node_tree; nt.nodes.clear()
    co = nt.nodes.new("ShaderNodeTexCoord"); gr = nt.nodes.new("ShaderNodeTexGradient"); gr.gradient_type = "SPHERICAL"
    mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Location"].default_value = (0, 0, -0.08); mp.inputs["Scale"].default_value = (0.55, 1, 0.42)
    cr = nt.nodes.new("ShaderNodeValToRGB"); e = cr.color_ramp.elements
    e[0].position = 0.0; e[0].color = hexa("#0a2a20"); e[1].position = 0.85; e[1].color = hexa("#3fbf8f")
    n = e.new(0.45); n.color = hexa("#0d6b4c")
    br = nt.nodes.new("ShaderNodeTexBrick"); br.offset = 0.0; br.inputs["Scale"].default_value = 1.0; br.inputs["Brick Width"].default_value = 0.5; br.inputs["Row Height"].default_value = 0.5
    br.inputs["Mortar Size"].default_value = 0.004; br.inputs["Color1"].default_value = (1, 1, 1, 1); br.inputs["Color2"].default_value = (0.94, 0.94, 0.94, 1); br.inputs["Mortar"].default_value = (0.2, 0.2, 0.2, 1)
    sx = nt.nodes.new("ShaderNodeSeparateXYZ"); cb = nt.nodes.new("ShaderNodeCombineXYZ")
    nt.links.new(co.outputs["Object"], sx.inputs["Vector"]); nt.links.new(sx.outputs["X"], cb.inputs["X"]); nt.links.new(sx.outputs["Z"], cb.inputs["Y"]); nt.links.new(cb.outputs["Vector"], br.inputs["Vector"])
    nt.links.new(co.outputs["Object"], mp.inputs["Vector"]); nt.links.new(mp.outputs["Vector"], gr.inputs["Vector"]); nt.links.new(gr.outputs["Color"], cr.inputs["Fac"])
    mx = nt.nodes.new("ShaderNodeMixRGB"); mx.blend_type = "MULTIPLY"; mx.inputs["Fac"].default_value = 1.0
    nt.links.new(cr.outputs["Color"], mx.inputs["Color1"]); nt.links.new(br.outputs["Color"], mx.inputs["Color2"])
    em = nt.nodes.new("ShaderNodeEmission"); em.inputs["Strength"].default_value = 1.4; out = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(mx.outputs["Color"], em.inputs["Color"]); nt.links.new(em.outputs["Emission"], out.inputs["Surface"])
    o = caja("pantalla_led", (0, 2.965, 1.45), (1.9, 0.02, 2.7), ml)
    caja("marco_led", (0, 2.975, 1.45), (1.98, 0.02, 2.78), NEGRO, 0.004)
    caja("base_led", (0, 2.9, 0.05), (1.98, 0.14, 0.1), NEGRO, 0.004)

if VAR == "tela":  # paneles acústicos de tela gris salvia con marcos finos de latón, como un estudio de radio
    mt = bpy.data.materials.new("tela_acustica"); mt.use_nodes = True; nt = mt.node_tree; pr = nt.nodes["Principled BSDF"]
    co = nt.nodes.new("ShaderNodeTexCoord"); nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 220; nz.inputs["Detail"].default_value = 4
    nt.links.new(co.outputs["Object"], nz.inputs["Vector"]); bm = nt.nodes.new("ShaderNodeBump"); bm.inputs["Strength"].default_value = 0.25
    nt.links.new(nz.outputs["Fac"], bm.inputs["Height"]); nt.links.new(bm.outputs["Normal"], pr.inputs["Normal"])
    pr.inputs["Base Color"].default_value = hexa("#5d6d64"); pr.inputs["Roughness"].default_value = 0.95; pr.inputs["Sheen Weight"].default_value = 0.4
    LATON = mat("laton", "#a98a52", rug=0.3, metal=1.0)
    caja("panel_fondo", (0, 2.985, 1.4), (1.96, 0.01, 2.8), mat("fondo_tela", "#2a2f2c", rug=0.9))
    for k in range(3):
        xx = -0.64 + k * 0.64
        caja("panel_tela", (xx, 2.955, 1.4), (0.6, 0.05, 2.74), mt, 0.012)
        for d in (-1, 1): caja("marco_laton_v", (xx + d * 0.305, 2.95, 1.4), (0.008, 0.06, 2.75), LATON)
        for zz in (0.025, 2.775): caja("marco_laton_h", (xx, 2.95, zz), (0.618, 0.06, 0.008), LATON)

if VAR == "marmol":  # mármol verde con vetas claras, entre dos cantos de latón
    MV = mat_ondas("marmol_verde", ("#0c372a", "#0f4232"), "#5f8f7a", 1.1, 5, "X", 0.15, 0.5, 0.012)
    LATON = mat("laton", "#a98a52", rug=0.3, metal=1.0)
    for k in range(2): caja("losa_verde", (-0.4875 + k * 0.975, 2.965, 1.4), (0.97, 0.02, 2.8), MV, 0.002)
    caja("junta_latón", (0, 2.953, 1.4), (0.006, 0.006, 2.8), LATON)
    for xx in (-0.99, 0.99): caja("canto", (xx, 2.955, 1.4), (0.02, 0.03, 2.8), LATON, 0.002)

# Segunda ronda de propuestas (17 de diciembre de 2026): otros colores con la línea del set «tela».
def mat_textura(nombre, c1, c2, escala=6, rug=0.8, bump=0.15):  # estuco o piedra: dos tonos mezclados con ruido
    m = bpy.data.materials.new(nombre); m.use_nodes = True; nt = m.node_tree; pr = nt.nodes["Principled BSDF"]
    co = nt.nodes.new("ShaderNodeTexCoord"); nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = escala; nz.inputs["Detail"].default_value = 10
    nt.links.new(co.outputs["Object"], nz.inputs["Vector"]); cr = nt.nodes.new("ShaderNodeValToRGB"); e = cr.color_ramp.elements
    e[0].position = 0.3; e[0].color = hexa(c1); e[1].position = 0.7; e[1].color = hexa(c2)
    nt.links.new(nz.outputs["Fac"], cr.inputs["Fac"]); nt.links.new(cr.outputs["Color"], pr.inputs["Base Color"]); pr.inputs["Roughness"].default_value = rug
    bm = nt.nodes.new("ShaderNodeBump"); bm.inputs["Strength"].default_value = bump; nt.links.new(nz.outputs["Fac"], bm.inputs["Height"]); nt.links.new(bm.outputs["Normal"], pr.inputs["Normal"])
    return m

def paneles_con_marco(m, marco, fondo, n=3, prof=0.05):  # n paneles altos con marco metálico fino (la línea del set «tela»)
    caja("panel_fondo", (0, 2.985, 1.4), (1.96, 0.01, 2.8), fondo)
    w = 1.92 / n
    for k in range(n):
        xx = -0.96 + w / 2 + k * w
        caja("panel", (xx, 2.98 - prof / 2, 1.4), (w - 0.04, prof, 2.74), m, 0.012)
        for d in (-1, 1): caja("marco_v", (xx + d * (w / 2 - 0.015), 2.975 - prof / 2, 1.4), (0.008, prof + 0.01, 2.75), marco)
        for zz in (0.025, 2.775): caja("marco_h", (xx, 2.975 - prof / 2, zz), (w - 0.022, prof + 0.01, 0.008), marco)

if VAR == "marino":  # paneles lacados azul marino con marcos de latón
    paneles_con_marco(mat("laca_marino", "#1b2a44", rug=0.3), mat("laton", "#a98a52", rug=0.3, metal=1.0), mat("fondo_marino", "#10151f", rug=0.9))

if VAR == "terracota":  # estuco terracota en dos paneles anchos, con una ranura de luz cálida al medio
    EST = mat_textura("estuco_terracota", "#6e3522", "#7d4029", 5, 0.85, 0.12)
    for d in (-1, 1): caja("panel_estuco", (d * 0.49, 2.965, 1.4), (0.96, 0.03, 2.8), EST, 0.004)
    caja("ranura", (0, 2.975, 1.4), (0.02, 0.01, 2.8), mat("ranura_fondo", "#050505", rug=1.0))
    caja("led_ranura", (0, 2.97, 1.4), (0.008, 0.004, 2.76), mat("led_calido", "#000000", emis="#FFC98A", fuerza=14))
    for xx in (-0.99, 0.99): caja("canto", (xx, 2.955, 1.4), (0.02, 0.03, 2.8), mat("roble_canto", "#b8875a", rug=0.5), 0.002)

if VAR == "salvia":  # set claro: panel acanalado verde salvia
    SAL = mat("salvia", "#6f8a72", rug=0.6)
    caja("panel_fondo", (0, 2.985, 1.4), (1.96, 0.01, 2.8), SAL)
    x = -0.95
    while x < 0.96: cil("canal", (x, 2.97, 1.4), 0.018, 2.8, SAL, v=24); x += 0.036
    for xx in (-0.99, 0.99): caja("canto", (xx, 2.955, 1.4), (0.02, 0.04, 2.8), mat("roble_canto", "#c9a57e", rug=0.5), 0.002)

if VAR == "vino":  # tapizado color vino en canales horizontales, entre cantos de latón
    TAP = mat("tapiz_vino", "#5a1f25", rug=0.75)
    caja("panel_fondo", (0, 2.985, 1.4), (1.96, 0.01, 2.8), mat("fondo_vino", "#2a1013", rug=0.9))
    z = 0.07
    while z < 2.8: caja("canal_tapiz", (0, 2.955, z), (1.9, 0.05, 0.135), TAP, 0.035); z += 0.14
    LATON = mat("laton", "#a98a52", rug=0.3, metal=1.0)
    for xx in (-0.99, 0.99): caja("canto", (xx, 2.95, 1.4), (0.02, 0.06, 2.8), LATON, 0.002)

if VAR == "pizarra":  # losas de pizarra gris azulado con juntas de luz menta
    PIZ = mat_textura("pizarra", "#4a5058", "#3c4249", 9, 0.6, 0.3)
    for r in range(4):
        for c in range(2):
            caja("losa_pizarra", (-0.4875 + c * 0.975, 2.965, 0.35 + r * 0.7), (0.965, 0.03, 0.69), PIZ, 0.003)
    caja("junta_v", (0, 2.975, 1.4), (0.006, 0.006, 2.8), LED)
    for r in range(1, 4): caja("junta_h", (0, 2.975, r * 0.7), (1.94, 0.006, 0.006), LED)
    for xx in (-0.99, 0.99): caja("canto", (xx, 2.955, 1.4), (0.02, 0.03, 2.8), NEGRO, 0.002)

# ---------- Centro: el logo de Tecnocríticos, sobre la cabeza del presentador ----------
# Es el archivo oficial, logo.svg, tal cual (con la palabra en blanco, como va sobre fondos oscuros), convertido en imagen
# por texturas/tex.js y puesto como letrero iluminado (orden de la dirección, 17 de diciembre de 2026: «usa el logo oficial»).
# En el episodio #1 el logo se rehízo en 3D y quedó mal: las letras salieron al 68 % y el chip se veía más grande que la «t».
# Va sobre un tablero negro mate (pedido de la dirección, 12 de diciembre de 2026).
def logo_iluminado(cx, y, em, z_arriba, z_abajo, encendido=True):
    # logo.svg mide 416 × 70 y su letra es de 58: «em» es el tamaño de la letra en metros.
    ancho, alto = 416 / 58 * em, 70 / 58 * em
    m = bpy.data.materials.new("logo_oficial"); m.use_nodes = True; nt = m.node_tree; pr = nt.nodes["Principled BSDF"]
    tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = bpy.data.images.load(f"{TEX}/logo_oficial.png"); tx.interpolation = "Cubic"
    nt.links.new(tx.outputs["Color"], pr.inputs["Base Color"]); nt.links.new(tx.outputs["Alpha"], pr.inputs["Alpha"])
    pr.inputs["Roughness"].default_value = 0.6; pr.inputs["Specular IOR Level"].default_value = 0.0  # sin brillos
    if encendido:  # la palabra brilla en blanco; el chip, menos, para que sus piedras conserven el color (sin pasarse: el resplandor no debe engordar las letras)
        nt.links.new(tx.outputs["Color"], pr.inputs["Emission Color"])
        uv = nt.nodes.new("ShaderNodeTexCoord"); sep = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(uv.outputs["UV"], sep.inputs[0])
        f = nt.nodes.new("ShaderNodeMapRange"); f.inputs["From Min"].default_value = 0.1; f.inputs["From Max"].default_value = 0.1001
        f.inputs["To Min"].default_value = 0.3; f.inputs["To Max"].default_value = 0.9  # el chip ocupa el primer 8 % del ancho
        nt.links.new(sep.outputs["X"], f.inputs["Value"]); nt.links.new(f.outputs["Result"], pr.inputs["Emission Strength"])
    o = plano("logo_oficial", (cx, y, (z_arriba + z_abajo) / 2), (ancho, alto), m); o.visible_shadow = False  # que no se proyecte como sombra en el tablero
    # Tablero negro mate detrás del logo (separado de los listones), con luz que se escapa por sus bordes.
    tw, th, tz = ancho + 0.3 * em, z_arriba - z_abajo, (z_arriba + z_abajo) / 2
    tb = mat("tablero", "#030303", rug=0.8); tb.node_tree.nodes["Principled BSDF"].inputs["Specular IOR Level"].default_value = 0.15
    caja("tablero_logo", (cx, y + 0.0325, tz), (tw, 0.025, th), tb, 0.008)
    if encendido:
        caja("tablero_luz", (cx, y + 0.05, tz), (tw - 0.04, 0.004, th - 0.04), mat("tablero_luz", "#000000", emis="#9FF0CF", fuerza=5))
    return ancho

# El tablero se alinea en cámara con los entrepaños de las estanterías (pedido de la dirección, 12 de diciembre de 2026):
# su borde de arriba con el tope de la estantería y el de abajo con la parte baja del entrepaño de la fila superior.
# Como el tablero está más atrás que el frente de la estantería, las alturas se proyectan desde la cámara.
CAM_Y, CAM_Z = -1.6, 1.28
def en_linea(z, y_de, y_a): return CAM_Z + (z - CAM_Z) * (y_a - CAM_Y) / (y_de - CAM_Y)
Y_LOGO = 2.86 if VAR in ("noche", "jade", "ambar", "tela", "marino", "salvia", "vino") else 2.91  # delante de la pared central de cada set
Y_EST = 2.78 - 0.34 / 2                    # frente de las estanterías
Y_TAB = Y_LOGO + 0.02                      # cara del tablero (el logo va 0,02 m delante de ella)
Z_TOPE, Z_ENTREPANO = 0.0125 + FILAS * 0.42 + 0.015, 0.0125 + (FILAS - 1) * 0.42 - 0.015
logo_iluminado(0.0, Y_LOGO, 0.215, en_linea(Z_TOPE, Y_EST, Y_TAB), en_linea(Z_ENTREPANO, Y_EST, Y_TAB), encendido=(VAR != "dia"))


# ---------- Sets empresariales (17 de diciembre de 2026: «algo más empresarial») ----------
# juntas: oficina ejecutiva con paneles de nogal y una sala de juntas detrás de un vidrio.
# gerencia: oficina de gerencia con boiserie, ventanal a la ciudad al atardecer y biblioteca empotrada.
# lobby: lobby corporativo con pared de mármol, jardín vertical y zona de espera.
# Conservan la identidad: el tablero con el logo oficial, alineado con las líneas de los muebles, tinta, verde Jade y menta.
def mat_vidrio(nombre="vidrio_claro", rug=0.02):
    m = mat(nombre, "#ffffff", rug=rug); p = m.node_tree.nodes["Principled BSDF"]
    p.inputs["Transmission Weight"].default_value = 1.0; p.inputs["IOR"].default_value = 1.45; return m

def mat_imagen(nombre, archivo, brillo=1.6):  # pantalla encendida con una imagen
    return mat(nombre, "#000000", rug=0.25, img=f"{TEX}/{archivo}", brillo_img=brillo)

def mat_nogal(nombre="nogal_panel", color="#5a3b26"):  # nogal con veta vertical
    m = bpy.data.materials.new(nombre); m.use_nodes = True; nt = m.node_tree; pr = nt.nodes["Principled BSDF"]
    co = nt.nodes.new("ShaderNodeTexCoord"); wv = nt.nodes.new("ShaderNodeTexWave"); wv.bands_direction = "X"; wv.inputs["Scale"].default_value = 9
    wv.inputs["Distortion"].default_value = 7; wv.inputs["Detail"].default_value = 6; nt.links.new(co.outputs["Object"], wv.inputs["Vector"])
    mx = nt.nodes.new("ShaderNodeMixRGB"); mx.blend_type = "MULTIPLY"; mx.inputs["Fac"].default_value = 0.22; mx.inputs["Color1"].default_value = hexa(color)
    nt.links.new(wv.outputs["Color"], mx.inputs["Color2"]); nt.links.new(mx.outputs["Color"], pr.inputs["Base Color"]); pr.inputs["Roughness"].default_value = 0.42
    return m

def mat_marmol():  # mármol blanco con vetas grises
    m = bpy.data.materials.new("marmol"); m.use_nodes = True; nt = m.node_tree; pr = nt.nodes["Principled BSDF"]
    co = nt.nodes.new("ShaderNodeTexCoord"); wv = nt.nodes.new("ShaderNodeTexWave"); wv.inputs["Scale"].default_value = 0.55
    wv.inputs["Distortion"].default_value = 7; wv.inputs["Detail"].default_value = 9; wv.inputs["Detail Scale"].default_value = 1.6
    nt.links.new(co.outputs["Object"], wv.inputs["Vector"]); cr = nt.nodes.new("ShaderNodeValToRGB"); e = cr.color_ramp.elements
    e[0].position = 0.0; e[0].color = hexa("#EEECE8"); e[1].position = 0.46; e[1].color = hexa("#E9E6E1")
    for pos, col in ((0.5, "#8d8a86"), (0.54, "#E6E3DE")): n = e.new(pos); n.color = hexa(col)
    nt.links.new(wv.outputs["Fac"], cr.inputs["Fac"]); nt.links.new(cr.outputs["Color"], pr.inputs["Base Color"]); pr.inputs["Roughness"].default_value = 0.18
    return m

def silla(x, y, mira, m):  # silla de juntas: base de estrella, asiento y espaldar; «mira» = dirección (+1 o −1 en x)
    cil("silla_pata", (x, y, 0.22), 0.02, 0.4, METAL); cil("silla_base", (x, y, 0.03), 0.26, 0.03, GRAF)
    caja("silla_asiento", (x, y, 0.46), (0.48, 0.46, 0.08), m, 0.03); caja("silla_espaldar", (x - mira * 0.23, y, 0.75), (0.07, 0.44, 0.52), m, 0.03)

def pantalla_mural(x, y, z, ancho, alto, m):  # pantalla de marco delgado, colgada de la pared
    caja("marco_pantalla", (x, y + 0.012, z), (ancho, 0.025, alto), NEGRO, 0.004)
    plano("imagen_pantalla", (x, y - 0.0015, z), (ancho - 0.02, alto - 0.02), m)

def repisa_flotante(x0, x1, z_abajo, y_frente=2.71, y_pared=2.96, m=None):  # repisa flotante anclada a la pared (sin escuadras a la vista)
    m = m or NEGRO; caja("repisa", ((x0 + x1) / 2, (y_frente + y_pared) / 2, z_abajo + 0.02), (x1 - x0, y_pared - y_frente, 0.04), m, 0.004)
    return z_abajo + 0.04

def jarron(x, y, z, alto=0.22, m=None):
    cil("jarron", (x, y, z + alto / 2), 0.055, alto, m or mat("ceramica", "#E9E6E1", rug=0.35))

if VAR == "juntas":
    NOGAL_P = mat_nogal()
    # Centro: paneles anchos de nogal con juntas oscuras (no listones).
    caja("fondo_paneles", (0, 2.985, 1.4), (1.98, 0.01, 2.8), NEGRO)
    for k in range(4): caja("panel_nogal", (-0.735 + k * 0.49, 2.965, 1.4), (0.47, 0.025, 2.8), NOGAL_P, 0.003)
    # Izquierda: pared de vidrio con perfiles negros; la franja esmerilada va entre las líneas del logo. Detrás, la sala de juntas.
    V = mat_vidrio(); VE = mat_vidrio("vidrio_esmerilado", 0.3)
    yv = 2.62; zt, ze = Z_TOPE, Z_ENTREPANO
    caja("vidrio_bajo", (-2.13, yv, ze / 2), (2.14, 0.01, ze), V)
    caja("vidrio_franja", (-2.13, yv, (ze + zt) / 2), (2.14, 0.01, zt - ze), VE)
    caja("vidrio_alto", (-2.13, yv, (zt + 3.3) / 2), (2.14, 0.01, 3.3 - zt), V)
    for xx in (-3.18, -2.13, -1.08): caja("perfil_v", (xx, yv, 1.65), (0.035, 0.035, 3.3), NEGRO, 0.002)
    for zz in (ze + 0.0175, zt - 0.0175): caja("perfil_h", (-2.13, yv, zz), (2.14, 0.035, 0.035), NEGRO, 0.002)
    ALF = mat("alfombra", "#3b3e3d", rug=0.95); PS = mat("pared_sala", "#d9d4cb", rug=0.9)
    plano("sala_piso", (-2.13, 4.6, 0.001), (2.2, 3.4), ALF, rot=(0, 0, 0)); plano("sala_techo", (-2.13, 4.6, 3.298), (2.2, 3.4), mat("techo_sala", "#e8e5df", rug=0.9), rot=(0, 0, 0))
    plano("sala_fondo", (-2.13, 6.3, 1.65), (2.2, 3.3), PS)
    plano("sala_der", (-1.06, 4.65, 1.65), (3.3, 3.3), PS, rot=(math.pi / 2, 0, math.pi / 2)); plano("sala_izq", (-3.2, 4.65, 1.65), (3.3, 3.3), PS, rot=(math.pi / 2, 0, math.pi / 2))
    caja("mesa_juntas", (-2.13, 4.5, 0.74), (0.95, 2.6, 0.04), NOGAL_P, 0.006)
    for dy in (-0.9, 0.9): caja("mesa_pie", (-2.13, 4.5 + dy, 0.36), (0.5, 0.06, 0.72), GRAF, 0.004)
    for yy in (3.65, 4.5, 5.35):
        for d in (-1, 1): silla(-2.13 + d * 0.72, yy, -d, mat("cuero_negro", "#1c1c1c", rug=0.45))
    caja("panel_fondo_sala", (-2.13, 6.27, 1.5), (1.6, 0.03, 1.2), NOGAL_P, 0.003); pantalla_mural(-2.13, 6.24, 1.5, 1.2, 0.675, mat_imagen("sala_tv", "g2.png", 1.2))
    for yy in (3.9, 5.1): cil("cable_lampara", (-2.13, yy, 3.05), 0.003, 0.5, NEGRO)
    caja("lampara_lineal", (-2.13, 4.5, 2.78), (0.08, 1.6, 0.04), NEGRO, 0.004); caja("lampara_lineal_luz", (-2.13, 4.5, 2.758), (0.06, 1.56, 0.004), mat("luz_lineal", "#000000", emis="#FFF1DC", fuerza=25))
    luz_area((-2.13, 4.5, 2.74), (0, 0, 0), 0.5, 160, "#FFF1DC", tam_y=1.6); luz_area((-2.13, 4.6, 3.25), (0, 0, 0), 1.8, 120, "#FFF6EA", tam_y=3.0)
    planta(-2.95, 6.0, 0, 0.9, 30)
    # Derecha: credenza de nogal, pantalla en la pared entre las líneas del logo y objetos de oficina.
    caja("credenza", (1.86, 2.75, 0.4), (1.72, 0.42, 0.62), NOGAL_P, 0.006)
    for xx in (1.0 + 0.05, 2.72 - 0.05): caja("credenza_pata", (xx, 2.75, 0.045), (0.04, 0.36, 0.09), NEGRO, 0.002)
    for xx in (1.43, 1.86, 2.29): caja("credenza_junta", (xx, 2.537, 0.4), (0.006, 0.004, 0.58), NEGRO)
    zc = 0.71
    libros(1.08, 2.76, zc, 9, 0.26); jarron(1.5, 2.78, zc, 0.26, mat("jarron_jade", "#0f4a36", rug=0.4)); planta(1.75, 2.8, zc, 0.38, 16)
    cil("escultura_base", (2.15, 2.76, zc + 0.04), 0.06, 0.08, NEGRO); esfera("escultura", (2.15, 2.76, zc + 0.17), (0.09,) * 3, METAL)
    lampara_globo(2.5, 2.8, zc, 0.09)
    za, zb_ = en_linea(Z_TOPE, Y_EST, 2.955), en_linea(Z_ENTREPANO, Y_EST, 2.955); h = za - zb_
    pantalla_mural(1.86, 2.955, (za + zb_) / 2, h * 16 / 9, h, mat_imagen("tv_juntas", "pantalla.png", 1.4))
    planta(2.95, 2.6, 0, 1.0, 30)

if VAR == "gerencia":
    # Oficina de gerencia (17 de diciembre de 2026: «una oficina gerencial o digna de un CEO»).
    # Centro: boiserie clara (paneles con molduras) entre dos pilastras de nogal.
    NOGAL_P = mat_nogal(); BOIS = mat("boiserie", "#72675a", rug=0.6); BRONCE = mat("bronce", "#8a6a3e", rug=0.3, metal=1.0)
    caja("boiserie", (0, 2.97, 1.4), (1.96, 0.02, 2.8), BOIS)
    def moldura(x0, x1, z0, z1, y=2.955, g=0.028):
        for zz in (z0, z1): caja("moldura_h", ((x0 + x1) / 2, y, zz), (x1 - x0 + g, 0.018, g), BOIS, 0.006)
        for xx in (x0, x1): caja("moldura_v", (xx, y, (z0 + z1) / 2), (g, 0.018, z1 - z0 + g), BOIS, 0.006)
    moldura(-0.8, 0.8, 0.14, 0.86); moldura(-0.8, 0.8, 1.0, 2.66)
    caja("zocalo", (0, 2.952, 0.06), (1.96, 0.03, 0.12), NOGAL_P, 0.003)
    for xx in (-1.02, 1.02): caja("pilastra", (xx, 2.94, 1.4), (0.08, 0.06, 2.8), NOGAL_P, 0.004)
    # Izquierda: ventanal de piso a techo con la ciudad al atardecer; los travesaños van en las líneas del logo.
    yv = 2.62; zs, zh = 0.45, 2.75
    caja("antepecho", (-2.13, yv + 0.1, zs / 2), (2.14, 0.24, zs), NOGAL_P, 0.004)
    caja("dintel", (-2.13, yv + 0.1, (zh + 3.3) / 2), (2.14, 0.24, 3.3 - zh), MATS["pared"])
    for xx in (-3.17, -2.13, -1.09): caja("parteluz", (xx, yv + 0.1, (zs + zh) / 2), (0.04, 0.06, zh - zs), NEGRO, 0.002)
    for zz in (Z_ENTREPANO + 0.02, Z_TOPE - 0.02): caja("travesano", (-2.13, yv + 0.1, zz), (2.14, 0.06, 0.04), NEGRO, 0.002)
    caja("cortina", (-3.06, yv - 0.06, 1.65), (0.22, 0.05, 3.2), mat("cortina", "#d9d1c4", rug=0.95), 0.02)
    # Cielo y edificios (modelados aquí, sin fotos): gradiente de atardecer y ventanas encendidas al azar.
    ms = bpy.data.materials.new("cielo"); ms.use_nodes = True; nt = ms.node_tree; nt.nodes.clear()
    co = nt.nodes.new("ShaderNodeTexCoord"); sx = nt.nodes.new("ShaderNodeSeparateXYZ"); cr = nt.nodes.new("ShaderNodeValToRGB"); em = nt.nodes.new("ShaderNodeEmission")
    out = nt.nodes.new("ShaderNodeOutputMaterial"); e = cr.color_ramp.elements
    e[0].position = 0.37; e[0].color = hexa("#f2a35e"); e[1].position = 0.85; e[1].color = hexa("#1c2747")
    for pos, col in ((0.42, "#d98a6c"), (0.55, "#6a6f9a")): n = e.new(pos); n.color = hexa(col)
    nt.links.new(co.outputs["Generated"], sx.inputs["Vector"]); nt.links.new(sx.outputs["Y"], cr.inputs["Fac"]); nt.links.new(cr.outputs["Color"], em.inputs["Color"])
    em.inputs["Strength"].default_value = 1.6; nt.links.new(em.outputs["Emission"], out.inputs["Surface"])
    plano("cielo", (-1500, 3000, 230), (4400, 2000), ms)
    def mat_edificio(nombre, tono):
        m = bpy.data.materials.new(nombre); m.use_nodes = True; nt = m.node_tree; pr = nt.nodes["Principled BSDF"]
        co = nt.nodes.new("ShaderNodeTexCoord"); sx = nt.nodes.new("ShaderNodeSeparateXYZ"); cb = nt.nodes.new("ShaderNodeCombineXYZ"); su = nt.nodes.new("ShaderNodeMath")
        nt.links.new(co.outputs["Object"], sx.inputs["Vector"]); nt.links.new(sx.outputs["X"], su.inputs[0]); nt.links.new(sx.outputs["Y"], su.inputs[1])
        nt.links.new(su.outputs["Value"], cb.inputs["X"]); nt.links.new(sx.outputs["Z"], cb.inputs["Y"])
        br = nt.nodes.new("ShaderNodeTexBrick"); br.offset = 0.0; br.inputs["Scale"].default_value = 1.0
        br.inputs["Brick Width"].default_value = 1.8; br.inputs["Row Height"].default_value = 3.3; br.inputs["Mortar Size"].default_value = 0.45; br.inputs["Bias"].default_value = 0.65
        br.inputs["Color1"].default_value = hexa("#FFD39A"); br.inputs["Color2"].default_value = hexa("#0e121a"); br.inputs["Mortar"].default_value = hexa(tono)
        nt.links.new(cb.outputs["Vector"], br.inputs["Vector"]); nt.links.new(br.outputs["Color"], pr.inputs["Emission Color"])
        pr.inputs["Emission Strength"].default_value = 1.3; pr.inputs["Base Color"].default_value = hexa(tono); pr.inputs["Roughness"].default_value = 0.6
        return m
    EDIF = [mat_edificio(f"edificio{i}", t) for i, t in enumerate(("#0c0f15", "#11141a", "#15171c"))]
    rnd = random.Random(21)
    for i in range(160):  # la oficina está en un piso alto: los edificios quedan entre 150 y 700 m
        y = rnd.uniform(150, 700); esc_ = (y + 1.6) / 4.22; x = rnd.uniform(-3.7, -0.7) * esc_
        tope = 1.28 + rnd.uniform(-0.8, 0.1 if i % 6 else 0.5) * esc_; an, fo = rnd.uniform(25, 60), rnd.uniform(25, 60)
        caja("edificio", (x, y, (tope - 500) / 2), (an, fo, tope + 500), rnd.choice(EDIF))
    lv = luz_area((-2.13, 2.5, 1.6), (-math.pi / 2, 0, 0), 2.0, 70, "#a9bde0", tam_y=2.2)  # luz fría del ventanal
    lv.visible_camera = False; lv.visible_glossy = False
    # Derecha: biblioteca empotrada de nogal con marco de bronce; los entrepaños van en las líneas del logo.
    x0, x1, yb = 1.0, 2.72, Y_EST + 0.18
    caja("biblio_fondo", ((x0 + x1) / 2, 2.965, 1.65), (x1 - x0, 0.02, 3.3), NOGAL_P)
    caja("biblio_mueble", ((x0 + x1) / 2, yb, 0.39), (x1 - x0, 0.36, 0.78), NOGAL_P, 0.004)
    for xx in ((x0 + x1) / 2 - 0.573, (x0 + x1) / 2, (x0 + x1) / 2 + 0.573): caja("puerta_junta", (xx, Y_EST - 0.002, 0.42), (0.006, 0.004, 0.66), NEGRO)
    for xx in ((x0 + x1) / 2 - 0.287, (x0 + x1) / 2 + 0.287): caja("tirador", (xx, Y_EST - 0.01, 0.62), (0.16, 0.012, 0.012), BRONCE, 0.003)
    caja("biblio_zocalo", ((x0 + x1) / 2, yb + 0.02, 0.03), (x1 - x0 - 0.02, 0.3, 0.06), NEGRO)
    tablas = [0.78, 1.23, Z_ENTREPANO, Z_TOPE - 0.03, 2.55]  # cara de abajo de cada entrepaño
    for zz in tablas: caja("biblio_tabla", ((x0 + x1) / 2, yb, zz + 0.015), (x1 - x0, 0.36, 0.03), BRONCE, 0.002)
    caja("biblio_dintel", ((x0 + x1) / 2, yb, (2.98 + 3.3) / 2), (x1 - x0, 0.36, 0.32), NOGAL_P)
    for xx in (x0, (2 * x0 + x1) / 3, (x0 + 2 * x1) / 3, x1): caja("biblio_paral", (xx, yb, (0.78 + 2.98) / 2), (0.03, 0.36, 2.2), BRONCE, 0.002)
    for zz in tablas[1:] + [2.98]:
        caja("biblio_led", ((x0 + x1) / 2, Y_EST + 0.03, zz - 0.004), (x1 - x0 - 0.06, 0.006, 0.006), mat("led_calido", "#000000", emis="#FFD9A0", fuerza=18))
        luz_area(((x0 + x1) / 2, Y_EST + 0.12, zz - 0.012), (0, 0, 0), x1 - x0 - 0.1, P["cub"] * 1.6, "#FFD9A0", tam_y=0.04)
    yo = yb + 0.03; z = [t + 0.03 for t in tablas]
    libros(1.06, yo, z[0], 9, 0.42); globo_x = 2.38
    cil("globo_pie", (globo_x, yo, z[0] + 0.01), 0.06, 0.02, BRONCE); cil("globo_eje", (globo_x, yo, z[0] + 0.12), 0.006, 0.2, BRONCE)
    esfera("globo", (globo_x, yo, z[0] + 0.24), (0.12,) * 3, mat("globo", "#1f4f43", rug=0.4)); jarron(1.86, yo, z[0], 0.3, mat("jarron_jade", "#0f4a36", rug=0.4))
    camara_foto(1.2, yo, z[1], NEGRO); libros(1.68, yo, z[1], 8, 0.36); reloj(2.45, yo, z[1])
    cil("trofeo_base", (1.29, yo, z[2] + 0.03), 0.05, 0.06, NEGRO); caja("trofeo", (1.29, yo, z[2] + 0.17), (0.07, 0.025, 0.22), mat("vidrio_trofeo", "#cfe8df", rug=0.05), 0.01)
    libros(1.7, yo, z[2], 7, 0.32); esfera("escultura", (2.42, yo, z[2] + 0.08), (0.08,) * 3, METAL)
    jarron(1.28, yo, z[3], 0.26); libros(1.66, yo, z[3], 9, 0.38); planta(2.42, yo, z[3], 0.3, 14)
    libros(1.08, yo, z[4], 10, 0.42); jarron(1.86, yo, z[4], 0.18, mat("jarron_jade", "#0f4a36", rug=0.4)); libros(2.24, yo, z[4], 7, 0.4)
    # Butaca de cuero coñac y lámpara de pie, apoyadas en el piso.
    CUERO = mat("cuero_conac", "#7a4526", rug=0.42); bx, by = 2.25, 1.95
    caja("butaca_asiento", (bx, by, 0.3), (0.74, 0.7, 0.2), CUERO, 0.05); caja("butaca_cojin", (bx, by - 0.03, 0.44), (0.56, 0.6, 0.1), CUERO, 0.04)
    caja("butaca_espaldar", (bx, by + 0.3, 0.66), (0.74, 0.12, 0.54), CUERO, 0.05)
    for d in (-1, 1): caja("butaca_brazo", (bx + d * 0.32, by, 0.5), (0.1, 0.66, 0.2), CUERO, 0.04)
    for dx in (-0.3, 0.3):
        for dy in (-0.28, 0.28): cil("butaca_pata", (bx + dx, by + dy, 0.1), 0.018, 0.2, BRONCE)
    lx, ly = 2.92, 2.35
    cil("lampara_base", (lx, ly, 0.015), 0.14, 0.03, NEGRO); cil("lampara_poste", (lx, ly, 0.8), 0.012, 1.56, BRONCE)
    cil("lampara_pantalla", (lx, ly, 1.68), 0.17, 0.24, mat("pantalla_tela", "#efe6d6", rug=0.9))
    esfera("lampara_bombillo", (lx, ly, 1.565), (0.04,) * 3, CALIDA)
    luz_area((lx, ly, 1.54), (0, 0, 0), 0.2, 25, "#FFD9A0", forma="DISK")

if VAR == "lobby":
    # Centro: pared de mármol blanco.
    caja("marmol", (0, 2.97, 1.4), (1.96, 0.02, 2.8), mat_marmol(), 0.002)
    for xx in (-0.99, 0.99): caja("canto_bronce", (xx, 2.955, 1.4), (0.02, 0.03, 2.8), mat("bronce", "#8a6a3e", rug=0.3, metal=1.0), 0.002)
    NOGAL_P = mat_nogal()
    # Izquierda: jardín vertical en marco de nogal; su borde de arriba va en la línea del tope del logo.
    yj = 2.92; ztop = en_linea(Z_TOPE, Y_EST, yj); zbase = 0.5
    caja("jardin_fondo", (-1.9, 2.97, (ztop + zbase) / 2), (1.68, 0.02, ztop - zbase), mat("musgo", "#1d3a26", rug=1.0))
    caja("jardin_marco_arriba", (-1.9, 2.9, ztop + 0.02), (1.72, 0.12, 0.04), NOGAL_P, 0.003)
    caja("jardinera", (-1.9, 2.8, zbase / 2), (1.72, 0.36, zbase), NOGAL_P, 0.006)
    caja("panel_nogal_alto", (-1.9, 2.975, (ztop + 0.04 + 3.3) / 2), (1.72, 0.02, 3.3 - ztop - 0.04), NOGAL_P)
    rnd = random.Random(11)
    for i in range(1500):
        x = rnd.uniform(-2.72, -1.08); z = rnd.uniform(zbase + 0.02, ztop - 0.03); L = rnd.uniform(0.035, 0.07)
        esfera("hoja_jardin", (x, yj + rnd.uniform(-0.05, 0.03), z), (L * 0.45, 0.004, L), rnd.choice(HOJAS),
               rot=(rnd.uniform(0.2, 1.4), rnd.uniform(-0.6, 0.6), rnd.uniform(0, 6.28)))
    luz_area((-1.9, 2.75, ztop - 0.05), (math.radians(-20), 0, 0), 1.6, 40, "#FFE7C8", tam_y=0.05)
    # Derecha: pared de nogal con dos repisas flotantes en las líneas del logo, y zona de espera.
    caja("panel_nogal_der", (1.86, 2.975, 1.65), (1.72, 0.02, 3.3), NOGAL_P)
    za = en_linea(Z_TOPE, Y_EST, 2.835); zb_ = en_linea(Z_ENTREPANO, Y_EST, 2.835)
    z1 = repisa_flotante(1.06, 2.66, za - 0.04); z2 = repisa_flotante(1.06, 2.66, zb_)
    jarron(1.2, 2.84, z1, 0.24); libros(1.4, 2.84, z1, 7, 0.22); esfera("escultura", (1.95, 2.84, z1 + 0.08), (0.08,) * 3, METAL); jarron(2.4, 2.84, z1, 0.16, mat("jarron_jade", "#0f4a36", rug=0.4))
    camara_foto(1.25, 2.83, z2, NEGRO); planta(1.7, 2.86, z2, 0.3, 14); libros(2.0, 2.84, z2, 8, 0.25); reloj(2.45, 2.83, z2)
    TAP = mat("tapiz", "#0f4a36", rug=0.9)
    caja("sofa_base", (1.86, 2.55, 0.22), (1.5, 0.7, 0.3), TAP, 0.05); caja("sofa_espaldar", (1.86, 2.84, 0.55), (1.5, 0.16, 0.48), TAP, 0.06)
    for d in (-1, 1): caja("sofa_brazo", (1.86 + d * 0.7, 2.55, 0.42), (0.14, 0.7, 0.36), TAP, 0.05)
    for d in (-0.35, 0.35): caja("cojin", (1.86 + d, 2.52, 0.43), (0.64, 0.56, 0.12), TAP, 0.05)
    for dx in (-0.65, 0.65): cil("sofa_pata", (1.86 + dx, 2.55, 0.035), 0.02, 0.07, NEGRO)
    cil("mesa_centro", (1.86, 1.95, 0.4), 0.38, 0.03, mat("marmol_mesa", "#E9E6E1", rug=0.2)); cil("mesa_centro_pie", (1.86, 1.95, 0.2), 0.05, 0.38, NEGRO); cil("mesa_centro_base", (1.86, 1.95, 0.01), 0.2, 0.02, NEGRO)
    libros(1.7, 1.95, 0.415, 3, 0.1); jarron(2.0, 1.95, 0.415, 0.14, mat("jarron_jade", "#0f4a36", rug=0.4))
    planta(2.95, 2.5, 0, 1.0, 30)

# ---------- Derecha: escritorio, dos repisas flotantes llenas y estantería alta ----------
if not CONCEPTO:
    DX = 1.58
    caja("escritorio", (DX, 2.5, 0.74), (1.2, 0.66, 0.04), MADERA, 0.004)
    for dx in (-0.56, 0.56): caja("pata", (DX + dx, 2.5, 0.37), (0.04, 0.58, 0.72), NEGRO, 0.004)
    caja("monitor", (DX, 2.72, 1.1), (0.78, 0.03, 0.45), NEGRO, 0.008); plano("pantalla", (DX, 2.704, 1.1), (0.75, 0.42), PANTALLA)
    cil("monitor_pie", (DX, 2.74, 0.86), 0.015, 0.2, METAL); caja("monitor_base", (DX, 2.74, 0.765), (0.2, 0.15, 0.01), METAL, 0.003)
    caja("teclado", (DX - 0.05, 2.38, 0.775), (0.42, 0.13, 0.02), GRAF, 0.006); caja("teclado_luz", (DX - 0.05, 2.38, 0.765), (0.43, 0.14, 0.002), LED)
    for d in (-1, 1): caja("parlante", (DX + d * 0.5, 2.64, 0.88), (0.12, 0.14, 0.2), NEGRO, 0.01); cil("cono", (DX + d * 0.5, 2.569, 0.86), 0.04, 0.01, GRAF, rot=(math.pi / 2, 0, 0))
    dron(DX + 0.3, 2.32, 0.79, 1.0, -0.5); control(DX - 0.42, 2.3, 0.76, 0.6, BLANCO)
    microfono(DX - 0.3, 2.6, 0.76); lampara_escritorio(DX + 0.38, 2.7, 0.76)
    caja("led_escritorio", (DX, 2.64, 0.715), (1.1, 0.006, 0.006), LED2)
    for zz, items in ((1.72, "a"), (2.15, "b")):
        caja("repisa_flot", (DX, 2.87, zz), (1.2, 0.24, 0.03), MADERA, 0.004); caja("led_flot", (DX, 2.76, zz - 0.02), (1.1, 0.006, 0.005), LED2)
        luz_area((DX, 2.8, zz - 0.03), (0, 0, 0), 1.0, P["cub"] * 2, P["led"], tam_y=0.03)
        z = zz + 0.015
        if items == "a":
            consola_plana(DX - 0.4, 2.87, z); control(DX - 0.4, 2.82, z + 0.06, 0.2, BLANCO); audifonos(DX - 0.05, 2.87, z, 0.85, BLANCO if VAR == "dia" else NEGRO)
            parlante_cil(DX + 0.13, 2.87, z, 0.13); dron(DX + 0.38, 2.84, z + 0.03, 0.8, 0.5)
        else:
            libros(DX - 0.56, 2.87, z, 9, 0.25); robot(DX - 0.18, 2.87, z, 1.0); camara_foto(DX + 0.05, 2.85, z, NEGRO); planta_colgante(DX + 0.38, 2.88, z, 0.45)
    celda2 = estanteria(2.24, 2.78, 1, FILAS, 0.5, 0.42, 0.34, fondo_calido=((0, 3), (0, 1), (0, 5)))
    for k, f in {(0, 5): lambda x, y, z: (planta(x - 0.08, y, z, 0.34, 16), reloj(x + 0.14, y, z)), (0, 4): lambda x, y, z: (gafas_vr(x - 0.05, y, z), reloj(x + 0.15, y, z)), (0, 3): lambda x, y, z: (lampara_globo(x - 0.08, y + 0.02, z), cajas_juego(x + 0.04, y, z, 7)),
                 (0, 2): lambda x, y, z: (consola_torre(x - 0.12, y, z, BLANCO), controles_pila(x + 0.08, y, z)), (0, 1): lambda x, y, z: (libros(x - 0.22, y, z, 14, 0.44)),
                 (0, 0): lambda x, y, z: (tocadiscos(x, y + 0.02, z))}.items(): f(*celda2(*k))
caja("led_techo", (0, 2.97, 3.25), (8, 0.01, 0.01), LED)

if VAR == "ladrillo":  # tubos verticales de neón como en la referencia
    for xx, m in ((-0.9, NEON), (0.9, NEON2)):  # por fuera del logo
        cil("tubo", (xx, 2.93, 1.45), 0.014, 2.3, m); cil("tubo_base", (xx, 2.93, 0.15), 0.03, 0.3, NEGRO)

# ---------- Luces de estudio profesional ----------
if VAR != "dia":  # iluminación de set: la pared central más contrastada, con abanicos de luz y el logo como protagonista
    P["principal"] *= 0.45; P["relleno"] *= 0.6
    for xx in (-0.66, 0.66):  # dos cañones que rozan los listones desde el techo
        bpy.ops.object.light_add(type="SPOT", location=(xx, 2.78, 3.15)); sp = bpy.context.object; sp.rotation_euler = (math.radians(9), 0, 0)
        sp.data.energy = 210; sp.data.color = hexa("#FFD6A0")[:3]; sp.data.spot_size = math.radians(38); sp.data.spot_blend = 0.85; sp.data.shadow_soft_size = 0.03
    bpy.ops.object.light_add(type="SPOT", location=(0, 2.55, 3.15)); sp = bpy.context.object; sp.rotation_euler = (math.radians(20), 0, 0)
    sp.data.energy = 55; sp.data.color = hexa("#FFE7C8")[:3]; sp.data.spot_size = math.radians(30); sp.data.spot_blend = 0.9; sp.data.shadow_soft_size = 0.03  # luz sobre el logo
    caja("led_zocalo", (0, 2.9, 0.015), (1.9, 0.01, 0.01), mat("led_zocalo", "#000000", emis="#FFC98A", fuerza=12))  # luz que sube desde el piso
    luz_area((0, 2.88, 0.03), (math.radians(172), 0, 0), 1.9, 40, "#FFC98A", tam_y=0.02)
luz_area((0, -1.4, 2.7), (math.radians(62), 0, 0), 3.0, P["principal"], "#fff4e8", tam_y=1.6)  # luz principal grande y suave
luz_area((-2.4, 0.2, 2.0), (math.radians(75), 0, math.radians(-55)), 1.4, P["relleno"], "#fff1e0")  # relleno desde la izquierda
luz_area((2.4, 0.2, 2.0), (math.radians(75), 0, math.radians(55)), 1.4, P["relleno"], "#eef6f2")  # relleno desde la derecha
for xx in (-1.9, 0.0, 1.6, 2.5):  # bañadores de pared en el techo: abanicos de luz sobre el muro
    bpy.ops.object.light_add(type="SPOT", location=(xx, 2.55, 3.25)); sp = bpy.context.object; sp.rotation_euler = (math.radians(15), 0, 0)
    sp.data.energy = P["banador"] * (0.6 if xx == 0 else 1); sp.data.color = hexa("#FFE2B8")[:3]; sp.data.spot_size = math.radians(70); sp.data.spot_blend = 0.6; sp.data.shadow_soft_size = 0.05
if VAR == "dia":  # ventana fuera de cuadro a la izquierda, con persiana
    from mathutils import Vector
    bpy.ops.object.light_add(type="SUN", location=(0, 0, 5), rotation=(math.radians(50), math.radians(-30), math.radians(-40))); bpy.context.object.data.energy = 1.5
    pos = Vector((-1.6, 0.1, 3.1)); d = (Vector((-0.2, 3.0, 1.3)) - pos).normalized()
    bpy.ops.object.light_add(type="SPOT", location=pos); sp = bpy.context.object; sp.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    sp.data.energy = 3000; sp.data.color = hexa("#FFE7C2")[:3]; sp.data.spot_size = math.radians(40); sp.data.spot_blend = 0.25; sp.data.shadow_soft_size = 0.01
    q = d.to_track_quat("Y", "Z"); c0 = pos + d * 0.45
    for k in range(-9, 10):
        o = caja("persiana", (0, 0, 0), (0.9, 0.003, 0.028), BLANCO); o.rotation_euler = q.to_euler(); o.location = c0 + q @ Vector((0, 0, k * 0.04))

# ---------- Cámara: 16:9, a la altura del pecho, desenfoque como en un estudio ----------
bpy.ops.object.camera_add(location=(0, CAM_Y, CAM_Z), rotation=(math.radians(90), 0, 0)); cam = bpy.context.object; esc.camera = cam
cam.data.lens = 30; cam.data.clip_end = 6000; cam.data.dof.use_dof = True; cam.data.dof.focus_distance = float(os.environ.get("FOCO", 1.7)); cam.data.dof.aperture_fstop = float(os.environ.get("FSTOP", 3.2))
if os.environ.get("RECORTE"):  # x0,y0,x1,y1 en fracciones (y desde abajo): para pruebas de detalle
    esc.render.use_border = True; esc.render.use_crop_to_border = True
    esc.render.border_min_x, esc.render.border_min_y, esc.render.border_max_x, esc.render.border_max_y = map(float, os.environ["RECORTE"].split(","))
esc.render.filepath = SALIDA; bpy.ops.render.render(write_still=True); print("listo", SALIDA)
