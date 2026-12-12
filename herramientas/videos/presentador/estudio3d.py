# Estudio 3D propio de Tecnocríticos para los videos con presentador (Hype-ómetro).
# Todo se modela aquí (sin fotos de terceros ni imágenes generadas por IA) y se renderiza con Cycles.
# Uso: python3 estudio3d.py <variante> <salida.png> [ancho alto muestras] [texturas]
#   variante: noche | ladrillo | dia
import bpy, math, random, sys, os

VAR = sys.argv[1] if len(sys.argv) > 1 else "noche"
SALIDA = sys.argv[2] if len(sys.argv) > 2 else "/tmp/estudio.png"
ANCHO, ALTO, MUESTRAS = (int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5])) if len(sys.argv) > 5 else (1920, 1080, 128)
TEX = sys.argv[6] if len(sys.argv) > 6 else os.path.dirname(SALIDA) + "/tex"
random.seed(4)

bpy.ops.wm.read_factory_settings(use_empty=True)
esc = bpy.context.scene
esc.render.engine = "CYCLES"; esc.cycles.device = "CPU"; esc.cycles.samples = MUESTRAS; esc.cycles.use_denoising = True
esc.render.resolution_x, esc.render.resolution_y = ANCHO, ALTO
esc.view_settings.view_transform = "AgX"; esc.view_settings.look = "AgX - Medium High Contrast"
esc.cycles.max_bounces = 8
esc.view_settings.exposure = {"noche": 0.9, "ladrillo": 0.9, "dia": -0.45}.get(VAR, 0)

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
    "dia": dict(pared="#ECE9E3", piso="#A9835F", repisa="#C9A57E", fondo_est="#E2DBCF", led="#7FD1B0", led2="#00875A", fled=4, ambiente=0.6, lampara=25, cub=2.5, principal=300, relleno=90, banador=90),
}[VAR]
LED = mat("led", "#000000", emis=P["led"], fuerza=P["fled"]); LED2 = mat("led2", "#000000", emis=P["led2"], fuerza=P["fled"])
NEON = mat("neon", "#000000", emis=P["led"], fuerza=P["fled"] * 0.3); NEON2 = mat("neon2", "#000000", emis=P["led2"], fuerza=P["fled"] * 0.3)

# ---------- Sala ----------
mundo = bpy.data.worlds.new("mundo"); esc.world = mundo; mundo.use_nodes = True
mundo.node_tree.nodes["Background"].inputs["Color"].default_value = hexa("#dfe9f2" if VAR == "dia" else "#0b0d0c"); mundo.node_tree.nodes["Background"].inputs["Strength"].default_value = P["ambiente"]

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
pared = plano("pared", (0, 3.0, 1.6), (9, 3.6), MATS["pared"])
bpy.ops.object.select_all(action="DESELECT"); pared.select_set(True); bpy.context.view_layer.objects.active = pared
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)  # textura en metros reales
plano("pared_izq", (-3.2, 1.0, 1.6), (6, 3.6), MATS["pared"], rot=(math.pi / 2, 0, math.pi / 2))
plano("techo", (0, 1.0, 3.3), (9, 6), mat("techo", "#1a1a1a" if VAR != "dia" else "#f2f0ec", rug=0.9), rot=(0, 0, 0))

# Piso de madera (tablas con la textura de ladrillo estirada).
mf = bpy.data.materials.new("piso"); mf.use_nodes = True; nt = mf.node_tree; pr = nt.nodes["Principled BSDF"]
co = nt.nodes.new("ShaderNodeTexCoord"); tb = nt.nodes.new("ShaderNodeTexBrick"); tb.inputs["Scale"].default_value = 1.6
tb.inputs["Color1"].default_value = hexa(P["piso"]); tb.inputs["Color2"].default_value = hexa("#4a3a2c" if VAR != "dia" else "#B08C66"); tb.inputs["Mortar"].default_value = hexa("#1a1410")
tb.inputs["Mortar Size"].default_value = 0.0015; tb.inputs["Brick Width"].default_value = 1.4; tb.inputs["Row Height"].default_value = 0.12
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
    cil("soporte_base", (x, y, z + 0.006), 0.07 * s, 0.012, METAL); cil("soporte", (x, y, z + 0.14 * s), 0.008, 0.28 * s, METAL)
    top = z + 0.29 * s; pts = [(x + 0.09 * s * math.cos(a), y, top - 0.02 + 0.07 * s * math.sin(a)) for a in [i * math.pi / 16 for i in range(17)]]
    curva("diadema", pts, 0.012 * s, color)
    for d in (-1, 1): cil("copa", (x + d * 0.095 * s, y, top - 0.06 * s), 0.05 * s, 0.035 * s, color, rot=(0, math.pi / 2, 0)); cil("almohadilla", (x + d * 0.078 * s, y, top - 0.06 * s), 0.048 * s, 0.015 * s, TELA, rot=(0, math.pi / 2, 0))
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
    t = caja("tablet", (x, y, z + 0.12), (0.26, 0.008, 0.19), NEGRO, 0.01); p = caja("tablet_pant", (x, y - 0.005, z + 0.12), (0.24, 0.001, 0.17), PANT_FOTO, 0.004)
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
    caja("mini_mon", (x, y, z + 0.11), (0.24, 0.2, 0.2), BLANCO_H, 0.02); caja("mini_mon_pant", (x, y - 0.101, z + 0.12), (0.18, 0.002, 0.14), LOGO_P, 0.01)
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

# Pared izquierda: 4 columnas × 5 filas
celda = estanteria(-2.74, 2.78, 4, 5, 0.42, 0.42, 0.34, fondo_calido=((1, 2), (3, 4), (0, 0), (2, 1), (0, 3), (2, 3), (1, 0), (3, 1), (1, 4), (3, 2)))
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
for k, f in CONT.items(): f(*celda(*k))
# Cuadro con el logo sobre la estantería
caja("marco_logo", (-1.9, 2.9, 2.48), (0.32, 0.02, 0.42), NEGRO, 0.004); plano("logo", (-1.9, 2.885, 2.48), (0.27, 0.36), LOGO)

if VAR == "noche":  # panel de listones retroiluminado detrás del presentador
    NOGAL = mat("nogal", "#4a3424", rug=0.55); x = -0.93
    while x < 0.95: caja("liston", (x, 2.94, 1.4), (0.032, 0.03, 2.8), NOGAL, 0.003); x += 0.048
    caja("panel_fondo", (0, 2.962, 1.4), (1.96, 0.012, 2.8), mat("fieltro", "#0c0c0c", rug=1.0))
    for xx in (-0.99, 0.99): caja("led_panel", (xx, 2.985, 1.4), (0.01, 0.01, 2.8), LED_C)  # luz que se escapa por los lados

# ---------- Centro: el logo de Tecnocríticos en letras iluminadas, sobre la cabeza del presentador ----------
# Logo nuevo: chip de 12 piedras en marco verde + «tecnocríticos» en Inter Tight 900, con las proporciones del sitio
# (chip de .554 × .686 em, separado .308 em, apoyado en la línea base y bajado .015 em). Piedras sin brillos.
# Va sobre un tablero negro mate (pedido de la dirección, 12 de diciembre de 2026).
def logo_iluminado(cx, y, em, z_arriba, z_abajo, encendido=True):
    base_z = (z_arriba + z_abajo) / 2 - 0.33 * em  # el logo queda centrado en el tablero
    fuente = bpy.data.fonts.load(f"{TEX}/InterTight-Black.ttf")
    cu = bpy.data.curves.new("palabra", "FONT"); cu.font = fuente; cu.body = "tecnocríticos"; cu.size = em
    cu.space_character = 0.965  # ≈ −0,02 em entre letras
    cu.extrude = 0.011; cu.bevel_depth = 0.0015; cu.bevel_resolution = 2
    o = bpy.data.objects.new("palabra", cu); bpy.context.collection.objects.link(o); o.rotation_euler = (math.pi / 2, 0, 0)
    bpy.context.view_layer.update(); ancho_txt = o.dimensions.x
    u = 0.554 * em / 71.5; ancho = 0.554 * em + 0.308 * em + ancho_txt; x0 = cx - ancho / 2
    o.location = (x0 + 0.862 * em, y, base_z)
    cara = (mat("letra_luz", "#000000", emis="#F2FFF8", fuerza=2.4) if encendido else mat("letra_tinta", "#111111", rug=0.6))
    o.data.materials.append(cara)
    zb = base_z - 0.015 * em
    def pt(sx, sy): return (x0 + (sx - 14.25) * u, y, zb + (94.25 - sy) * u)
    # Marco del chip: tubo verde redondeado (como un neón).
    x1, y1, w, h, rr = 16.75, 8.25, 66.5, 83.5, 16.25; puntos = []
    for (ccx, ccy, a_ini) in ((x1 + w - rr, y1 + rr, -90), (x1 + w - rr, y1 + h - rr, 0), (x1 + rr, y1 + h - rr, 90), (x1 + rr, y1 + rr, 180)):
        for i in range(13):
            a = math.radians(a_ini + 90 * i / 12); puntos.append(pt(ccx + rr * math.cos(a), ccy + rr * math.sin(a)))
    marco = mat("chip_luz", "#00875A", rug=0.6, emis="#00875A", fuerza=1.2) if encendido else mat("chip_verde", "#00875A", rug=0.5)
    curva("chip_marco", puntos, 2.5 * u, marco, cerrada=True)
    colores = ["#C8553D", "#E3B23C", "#8E1B2C", "#1E9E5A", "#2F5DBA", "#E9EEF2", "#E07B2A", "#9A8878", "#8A4FB5", "#6FC3C9", "#2A2A2A", "#A0522D"]
    oro = mat("piedra_oro", "#C9A227", rug=1.0, emis="#C9A227" if encendido else None, fuerza=0.5 if encendido else 0)
    for k, (sx, sy) in enumerate([(sx, sy) for sy in (24.5, 41.5, 58.5, 75.5) for sx in (33, 50, 67)]):
        px, py, pz = pt(sx, sy)
        cil("piedra_borde", (px, py + 0.002, pz), 6.75 * u, 0.006, oro, rot=(math.pi / 2, 0, 0), v=32)
        c = colores[k]; m = mat(f"piedra{k}", c, rug=1.0, emis=c if encendido else None, fuerza=0.45 if encendido else 0)
        m.node_tree.nodes["Principled BSDF"].inputs["Specular IOR Level"].default_value = 0.0  # sin brillos
        cil("piedra", (px, py - 0.002, pz), 5.9 * u, 0.008, m, rot=(math.pi / 2, 0, 0), v=32)
    oro.node_tree.nodes["Principled BSDF"].inputs["Specular IOR Level"].default_value = 0.0
    if encendido:  # halo con la forma de las letras: una copia luminosa escondida detrás, que ilumina los listones
        ch = bpy.data.curves.new("halo", "FONT"); ch.font = fuente; ch.body = cu.body; ch.size = em; ch.space_character = cu.space_character
        ch.extrude = 0.001
        oh = bpy.data.objects.new("halo", ch); bpy.context.collection.objects.link(oh); oh.rotation_euler = (math.pi / 2, 0, 0)
        oh.location = (o.location.x, y + 0.017, base_z); oh.data.materials.append(mat("halo_luz", "#000000", emis="#9FF0CF", fuerza=22))
    # Tablero negro mate detrás del logo (separado de los listones), con luz que se escapa por sus bordes.
    tw, th, tz = ancho + 0.42 * em, z_arriba - z_abajo, (z_arriba + z_abajo) / 2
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
Y_LOGO = 2.86 if VAR == "noche" else 2.91
Y_EST = 2.78 - 0.34 / 2                    # frente de las estanterías
Y_TAB = Y_LOGO + 0.02                      # cara del tablero
Z_TOPE, Z_ENTREPANO = 0.0125 + 5 * 0.42 + 0.015, 0.0125 + 4 * 0.42 - 0.015
logo_iluminado(0.0, Y_LOGO, 0.30, en_linea(Z_TOPE, Y_EST, Y_TAB), en_linea(Z_ENTREPANO, Y_EST, Y_TAB), encendido=(VAR != "dia"))

# ---------- Derecha: escritorio, dos repisas flotantes llenas y estantería alta ----------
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
for zz, items in ((1.55, "a"), (1.98, "b")):
    caja("repisa_flot", (DX, 2.87, zz), (1.2, 0.24, 0.03), MADERA, 0.004); caja("led_flot", (DX, 2.76, zz - 0.02), (1.1, 0.006, 0.005), LED2)
    luz_area((DX, 2.8, zz - 0.03), (0, 0, 0), 1.0, P["cub"] * 2, P["led"], tam_y=0.03)
    z = zz + 0.015
    if items == "a":
        consola_plana(DX - 0.4, 2.87, z); control(DX - 0.4, 2.82, z + 0.06, 0.2, BLANCO); audifonos(DX - 0.05, 2.87, z, 0.85, BLANCO if VAR == "dia" else NEGRO)
        parlante_cil(DX + 0.13, 2.87, z, 0.13); dron(DX + 0.38, 2.84, z + 0.03, 0.8, 0.5)
    else:
        libros(DX - 0.56, 2.87, z, 9, 0.25); robot(DX - 0.18, 2.87, z, 1.0); camara_foto(DX + 0.05, 2.85, z, NEGRO); planta_colgante(DX + 0.38, 2.88, z, 0.45)
celda2 = estanteria(2.24, 2.78, 1, 5, 0.5, 0.42, 0.34, fondo_calido=((0, 3), (0, 1)))
for k, f in {(0, 4): lambda x, y, z: (gafas_vr(x - 0.05, y, z), reloj(x + 0.15, y, z)), (0, 3): lambda x, y, z: (lampara_globo(x - 0.08, y + 0.02, z), cajas_juego(x + 0.04, y, z, 7)),
             (0, 2): lambda x, y, z: (consola_torre(x - 0.12, y, z, BLANCO), controles_pila(x + 0.08, y, z)), (0, 1): lambda x, y, z: (libros(x - 0.22, y, z, 14, 0.44)),
             (0, 0): lambda x, y, z: (tocadiscos(x, y + 0.02, z))}.items(): f(*celda2(*k))
caja("led_techo", (0, 2.97, 3.25), (8, 0.01, 0.01), LED)

if VAR == "ladrillo":  # tubos verticales de neón como en la referencia
    for xx, m in ((-0.75, NEON), (0.75, NEON2)):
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
cam.data.lens = 30; cam.data.dof.use_dof = True; cam.data.dof.focus_distance = float(os.environ.get("FOCO", 1.7)); cam.data.dof.aperture_fstop = float(os.environ.get("FSTOP", 3.2))
if os.environ.get("RECORTE"):  # x0,y0,x1,y1 en fracciones (y desde abajo): para pruebas de detalle
    esc.render.use_border = True; esc.render.use_crop_to_border = True
    esc.render.border_min_x, esc.render.border_min_y, esc.render.border_max_x, esc.render.border_max_y = map(float, os.environ["RECORTE"].split(","))
esc.render.filepath = SALIDA; bpy.ops.render.render(write_still=True); print("listo", SALIDA)
