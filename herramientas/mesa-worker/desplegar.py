"""Despliega el contador de La Mesa en Cloudflare Workers (tecnocriticos.workers.dev/mesa/<debate>).

Uso: python3 herramientas/mesa-worker/desplegar.py
Necesita un token de Cloudflare con permiso de edición de Workers Scripts. En las sesiones de Claude
el proxy lo agrega solo; fuera de ellas, ponlo en la variable CLOUDFLARE_API_TOKEN.
Cada despliegue genera una sal nueva para el hash de conexión (eso reinicia el límite por conexión,
no los votos)."""
import json, os, secrets, sys, urllib.request, urllib.error
from pathlib import Path

API = "https://api.cloudflare.com/client/v4"
NOMBRE = "tecnocriticos-mesa"
TOKEN = os.environ.get("CLOUDFLARE_API_TOKEN", "proxy-injected")


def pedir(metodo, ruta, datos=None, tipo="application/json"):
    req = urllib.request.Request(API + ruta, data=datos, method=metodo,
                                 headers={"Authorization": f"Bearer {TOKEN}", "Content-Type": tipo})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        return json.load(e)


def multipart(campos):
    limite = "----mesa" + secrets.token_hex(8)
    partes = b""
    for nombre, (archivo, tipo, contenido) in campos.items():
        nom_arch = f'; filename="{archivo}"' if archivo else ""
        partes += (f"--{limite}\r\nContent-Disposition: form-data; name=\"{nombre}\"{nom_arch}\r\n"
                   f"Content-Type: {tipo}\r\n\r\n").encode() + contenido + b"\r\n"
    return partes + f"--{limite}--\r\n".encode(), f"multipart/form-data; boundary={limite}"


def main():
    cuenta = pedir("GET", "/accounts")["result"][0]["id"]
    codigo = (Path(__file__).parent / "worker.js").read_bytes()
    base = {"main_module": "worker.js", "compatibility_date": "2026-11-01",
            "bindings": [{"type": "durable_object_namespace", "name": "MESA", "class_name": "Mesa"},
                         {"type": "secret_text", "name": "SAL", "text": secrets.token_hex(16)}]}
    for meta in ({**base, "migrations": {"new_tag": "v1", "new_sqlite_classes": ["Mesa"]}}, base):
        cuerpo, tipo = multipart({"metadata": ("", "application/json", json.dumps(meta).encode()),
                                  "worker.js": ("worker.js", "application/javascript+module", codigo)})
        r = pedir("PUT", f"/accounts/{cuenta}/workers/scripts/{NOMBRE}", cuerpo, tipo)
        if r.get("success"):
            break
        if "migration" not in json.dumps(r.get("errors")).lower():
            sys.exit(f"Error al desplegar: {r.get('errors')}")
    else:
        sys.exit(f"Error al desplegar: {r.get('errors')}")
    r = pedir("POST", f"/accounts/{cuenta}/workers/scripts/{NOMBRE}/subdomain",
              json.dumps({"enabled": True, "previews_enabled": False}).encode())
    if not r.get("success"):
        sys.exit(f"Desplegado, pero no se pudo activar workers.dev: {r.get('errors')}")
    sub = pedir("GET", f"/accounts/{cuenta}/workers/subdomain")["result"]["subdomain"]
    print(f"Listo: https://{NOMBRE}.{sub}.workers.dev/mesa/<debate>")


if __name__ == "__main__":
    main()
