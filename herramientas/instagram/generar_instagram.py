#!/usr/bin/env python3
"""Genera las piezas de Instagram de Tecnocríticos.

Lee herramientas/instagram/carruseles.json y escribe, para cada carrusel, las láminas en
redes/instagram/<id>/NN.jpg (1080 × 1350, 4:5) y el texto de la publicación en
redes/instagram/<id>/publicacion.txt. También genera el kit del perfil en redes/instagram/perfil/.

Uso:  python3 herramientas/instagram/generar_instagram.py [id ...]
Requiere Node con Playwright (ya instalado en las sesiones) y conexión a Google Fonts.
"""
import html, json, os, subprocess, sys, tempfile

RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
AQUI = os.path.join(RAIZ, "herramientas", "instagram")
SALIDA = os.path.join(RAIZ, "redes", "instagram")
W, H = 1080, 1350

PIEDRAS = ["#C8553D", "#E3B23C", "#8E1B2C", "#1E9E5A", "#2F5DBA", "#E9EEF2",
           "#E07B2A", "#9A8878", "#8A4FB5", "#6FC3C9", "#2A2A2A", "#A0522D"]


def chip(borde="#00875A", clase="logo__simbolo"):
    """El chip de piedras del logo nuevo (sin brillos), como en la cabecera del sitio."""
    c = "".join(
        f'<circle cx="{33 + 17 * (i % 3)}" cy="{24.5 + 17 * (i // 3)}" r="5.9" fill="{p}" stroke="#C9A227" stroke-width="1.7"/>'
        for i, p in enumerate(PIEDRAS))
    return (f'<svg class="{clase}" viewBox="14.25 5.75 71.5 88.5" aria-hidden="true">'
            f'<rect x="16.75" y="8.25" width="66.50" height="83.50" rx="16.25" fill="none" stroke="{borde}" stroke-width="5"/>{c}</svg>')


def logo(color="#111111", borde="#00875A"):
    return f'<div class="logo" style="color:{color}">{chip(borde)}<span>tecnocríticos</span></div>'


CSS = """
:root { --tinta:#111111; --tinta2:#3a3a3a; --gris:#737373; --linea:#E4E4E0; --suave:#F4F4F1; --jade:#00875A; --menta:#7FD1B0; }
* { box-sizing:border-box; margin:0; padding:0; }
html, body { width:1080px; height:1350px; }
body { font-family:Inter, sans-serif; color:var(--tinta); background:#fff; overflow:hidden; }
.lam { position:relative; width:1080px; height:1350px; padding:84px 88px 0; display:flex; flex-direction:column; }
.lam--tinta { background:var(--tinta); color:#fff; }
.lam--jade { background:var(--jade); color:#fff; }
.top { display:flex; justify-content:space-between; align-items:center; }
.logo { font:900 38px 'Inter Tight'; letter-spacing:-.02em; display:flex; align-items:baseline; gap:.308em; }
.logo__simbolo { height:.686em; width:.554em; flex:none; display:block; overflow:visible; align-self:baseline; transform:translateY(.015em); }
.pag { font:700 24px 'JetBrains Mono'; letter-spacing:.06em; color:var(--gris); }
.lam--tinta .pag { color:#9a9a9a; } .lam--jade .pag { color:rgba(255,255,255,.75); }
.kicker { font:700 26px 'JetBrains Mono'; letter-spacing:.14em; text-transform:uppercase; color:var(--jade); }
.lam--tinta .kicker { color:var(--menta); } .lam--jade .kicker { color:#fff; opacity:.85; }
.cuerpo { flex:1; display:flex; flex-direction:column; justify-content:center; }
h1 { font:900 112px/0.98 'Inter Tight'; letter-spacing:-.045em; margin-top:34px; }
h1 em { font-style:normal; color:var(--menta); }
.sub { font:500 38px/1.3 Inter; color:#d6d6d2; margin-top:34px; max-width:860px; }
.desliza { position:absolute; right:88px; bottom:76px; font:700 28px 'JetBrains Mono'; letter-spacing:.08em; color:var(--menta); }
.cifra { font:900 210px/0.92 'Inter Tight'; letter-spacing:-.05em; color:var(--jade); }
.cifra.m { font-size:150px; } .cifra.s { font-size:116px; }
.frase { font:800 60px/1.14 'Inter Tight'; letter-spacing:-.025em; margin-top:40px; max-width:900px; }
.nota { font:400 26px/1.4 Inter; color:var(--gris); margin-top:36px; max-width:880px; }
.raya { width:120px; height:10px; background:var(--jade); border-radius:5px; margin-bottom:46px; }
.titlista { font:900 70px/1.02 'Inter Tight'; letter-spacing:-.035em; margin:26px 0 40px; }
.fila { display:grid; grid-template-columns:1fr auto; gap:24px; align-items:baseline; padding:22px 0; border-bottom:2px solid var(--linea); }
.fila b { font:800 44px/1.1 'Inter Tight'; letter-spacing:-.02em; }
.fila span { font:900 50px 'Inter Tight'; color:var(--jade); white-space:nowrap; }
.fila small { display:block; font:500 28px/1.3 Inter; color:var(--tinta2); margin-top:6px; }
.fila.tx { grid-template-columns:1fr; }
.mirlab { font:700 30px 'JetBrains Mono'; letter-spacing:.16em; text-transform:uppercase; color:var(--menta); }
.mirtxt { font:800 76px/1.12 'Inter Tight'; letter-spacing:-.03em; margin-top:40px; }
.ctatit { font:900 100px/1 'Inter Tight'; letter-spacing:-.045em; }
.ctatxt { font:500 40px/1.3 Inter; margin-top:36px; max-width:880px; }
.url { display:inline-block; margin-top:56px; font:700 40px 'JetBrains Mono'; background:#fff; color:var(--jade); padding:22px 30px; border-radius:16px; }
.bio { margin-top:30px; font:700 30px 'JetBrains Mono'; letter-spacing:.06em; }
.pie { display:flex; justify-content:space-between; align-items:center; padding:30px 0 56px; border-top:2px solid var(--linea); font:700 24px 'JetBrains Mono'; color:var(--gris); }
.lam--tinta .pie { border-color:#2c2c2c; color:#8c8c8c; } .lam--jade .pie { border-color:rgba(255,255,255,.3); color:#fff; }
"""


def esc(t):
    return html.escape(str(t), quote=False)


def enfasis(t):
    """*texto* → <em>texto</em> (la segunda parte del título va en verde)."""
    partes = esc(t).split("*")
    return "".join(f"<em>{p}</em>" if i % 2 else p for i, p in enumerate(partes))


def lamina(s, n, total, pie):
    tipo = s["tipo"]
    pag = f'<div class="pag">{n}/{total}</div>'
    if tipo == "portada":
        return ("lam--tinta", f'<div class="top">{logo("#fff")}{pag}</div><div class="cuerpo">'
                f'<div class="kicker">{esc(s["kicker"])}</div><h1>{enfasis(s["titulo"])}</h1>'
                + (f'<p class="sub">{esc(s["sub"])}</p>' if s.get("sub") else "") +
                '</div><div class="desliza">Desliza →</div><div style="height:150px"></div>')
    if tipo == "dato":
        tam = {"m": " m", "s": " s"}.get(s.get("tam", ""), "")
        cuerpo = (f'<div class="raya"></div><div class="cifra{tam}">{esc(s["cifra"])}</div>'
                  f'<p class="frase">{esc(s["frase"])}</p>' + (f'<p class="nota">{esc(s["nota"])}</p>' if s.get("nota") else ""))
    elif tipo == "lista":
        filas = "".join(
            (f'<div class="fila"><div><b>{esc(f[0])}</b>' + (f'<small>{esc(f[2])}</small>' if len(f) > 2 and f[2] else "") +
             f'</div><span>{esc(f[1])}</span></div>') if f[1] else
            f'<div class="fila tx"><div><b>{esc(f[0])}</b>' + (f'<small>{esc(f[2])}</small>' if len(f) > 2 and f[2] else "") + '</div></div>'
            for f in s["filas"])
        cuerpo = (f'<div class="kicker">{esc(s.get("kicker", ""))}</div><div class="titlista">{esc(s["titulo"])}</div>{filas}'
                  + (f'<p class="nota">{esc(s["nota"])}</p>' if s.get("nota") else ""))
    elif tipo == "mirada":
        return ("lam--tinta", f'<div class="top">{logo("#fff")}{pag}</div><div class="cuerpo">'
                f'<div class="mirlab">La mirada crítica</div><p class="mirtxt">{esc(s["texto"])}</p></div>'
                f'<div class="pie"><span>La tecnología, sin fanatismo.</span><span>tecnocriticos.com</span></div>')
    elif tipo == "cta":
        return ("lam--jade", f'<div class="top">{logo("#fff", "#fff")}{pag}</div><div class="cuerpo">'
                f'<div class="ctatit">{esc(s["titulo"])}</div><p class="ctatxt">{esc(s["texto"])}</p>'
                f'<div><span class="url">{esc(s["url"])}</span></div><div class="bio">↗ Enlace en la bio</div></div>'
                f'<div class="pie"><span>{esc(s.get("pie", "Gratis y sin muro de pago"))}</span><span>@tecnocriticos.co</span></div>')
    else:
        raise ValueError(tipo)
    return ("", f'<div class="top">{logo()}{pag}</div><div class="cuerpo">{cuerpo}</div>'
                f'<div class="pie"><span>{esc(pie)}</span><span>tecnocriticos.com</span></div>')


def pagina(clase, interior):
    return ("<!doctype html><html lang=\"es\"><head><meta charset=\"utf-8\">"
            "<link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Inter+Tight:wght@700;800;900"
            "&family=JetBrains+Mono:wght@500;700&display=swap\" rel=\"stylesheet\">"
            f"<style>{CSS}</style></head><body><div class=\"lam {clase}\">{interior}</div></body></html>")


def publicacion(c):
    t = [c["texto"].strip(), "", "Texto alternativo (para cada lámina, en «Configuración avanzada → Accesibilidad»):"]
    t += [f"{i + 1}. {a}" for i, a in enumerate(c["alt"])]
    return "\n".join(t) + "\n"


def perfil(trabajos, tmp):
    os.makedirs(os.path.join(SALIDA, "perfil"), exist_ok=True)
    grande = chip("#00875A", "chip")
    css = ("*{margin:0;padding:0}body{width:1080px;height:1080px;display:flex;align-items:center;justify-content:center;background:%s}"
           ".chip{width:470px;height:582px;overflow:visible}")
    for nombre, fondo in (("foto-perfil-tinta", "#111111"), ("foto-perfil-blanco", "#ffffff")):
        p = os.path.join(tmp, nombre + ".html")
        open(p, "w").write(f"<!doctype html><html><head><meta charset='utf-8'><style>{css % fondo}</style></head><body>{grande}</body></html>")
        trabajos.append({"html": p, "png": os.path.join(SALIDA, "perfil", nombre + ".png"), "w": 1080, "h": 1080})
    # Portadas de historias destacadas (1080 × 1920; Instagram muestra el círculo del centro).
    iconos = {
        "noticias": '<rect x="18" y="22" width="64" height="56" rx="6" fill="none" stroke="#7FD1B0" stroke-width="6"/><path d="M30 38h40M30 50h40M30 62h24" stroke="#7FD1B0" stroke-width="6" stroke-linecap="round"/>',
        "videos": '<path d="M36 24 L76 50 L36 76 Z" fill="#7FD1B0"/>',
        "infografias": '<rect x="20" y="20" width="26" height="26" rx="4" fill="#7FD1B0"/><rect x="54" y="20" width="26" height="26" rx="4" fill="#7FD1B0"/><rect x="20" y="54" width="26" height="26" rx="4" fill="#7FD1B0"/><rect x="54" y="54" width="26" height="26" rx="4" fill="none" stroke="#7FD1B0" stroke-width="6"/>',
        "hype-ometro": '<path d="M18 66 A32 32 0 0 1 82 66" fill="none" stroke="#7FD1B0" stroke-width="7" stroke-linecap="round"/><path d="M50 66 L68 38" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="66" r="6" fill="#fff"/>',
        "la-mesa": '<circle cx="34" cy="44" r="16" fill="none" stroke="#7FD1B0" stroke-width="6"/><circle cx="66" cy="44" r="16" fill="#7FD1B0"/><path d="M20 76h60" stroke="#7FD1B0" stroke-width="6" stroke-linecap="round"/>',
    }
    css2 = ("*{margin:0;padding:0}body{width:1080px;height:1920px;background:#111111;display:flex;align-items:center;justify-content:center}"
            "svg{width:420px;height:420px}")
    for n, ic in iconos.items():
        p = os.path.join(tmp, f"destacada-{n}.html")
        open(p, "w").write(f"<!doctype html><html><head><meta charset='utf-8'><style>{css2}</style></head><body><svg viewBox='0 0 100 100'>{ic}</svg></body></html>")
        trabajos.append({"html": p, "png": os.path.join(SALIDA, "perfil", f"destacada-{n}.png"), "w": 1080, "h": 1920})


def main():
    datos = json.load(open(os.path.join(AQUI, "carruseles.json"), encoding="utf-8"))
    pedidos = set(sys.argv[1:])
    tmp = tempfile.mkdtemp(prefix="ig-")
    trabajos = []
    for c in datos["carruseles"]:
        if pedidos and c["id"] not in pedidos:
            continue
        carpeta = os.path.join(SALIDA, c["id"])
        os.makedirs(carpeta, exist_ok=True)
        for f in os.listdir(carpeta):
            if f.endswith(".jpg"):
                os.remove(os.path.join(carpeta, f))
        total = len(c["laminas"])
        assert total == len(c["alt"]), f"{c['id']}: falta texto alternativo"
        for i, s in enumerate(c["laminas"], 1):
            clase, interior = lamina(s, i, total, c["pie"])
            p = os.path.join(tmp, f"{c['id']}-{i:02d}.html")
            open(p, "w", encoding="utf-8").write(pagina(clase, interior))
            trabajos.append({"html": p, "jpg": os.path.join(carpeta, f"{i:02d}.jpg"), "w": W, "h": H})
        open(os.path.join(carpeta, "publicacion.txt"), "w", encoding="utf-8").write(publicacion(c))
    if not pedidos or "perfil" in pedidos:
        perfil(trabajos, tmp)
    lista = os.path.join(tmp, "trabajos.json")
    json.dump(trabajos, open(lista, "w"))
    subprocess.run(["node", os.path.join(AQUI, "capturar.js"), lista], check=True)
    print(f"{len(trabajos)} imágenes en {SALIDA}")


if __name__ == "__main__":
    main()
