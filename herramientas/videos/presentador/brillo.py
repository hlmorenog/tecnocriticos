"""Resplandor suave para los neones del estudio 3D (como lo vería una cámara real).
Uso: python3 brillo.py entrada.png salida.png [fuerza]"""
import sys
import numpy as np
from PIL import Image, ImageFilter

ent, sal = sys.argv[1], sys.argv[2]
fuerza = float(sys.argv[3]) if len(sys.argv) > 3 else 0.9
im = Image.open(ent).convert("RGB")
a = np.asarray(im).astype(np.float32) / 255
lum = a.max(axis=2, keepdims=True)
exceso = np.clip((lum - 0.72) / 0.28, 0, 1) * a
ex = Image.fromarray((exceso * 255).astype(np.uint8))
w = im.width
halo = sum(np.asarray(ex.filter(ImageFilter.GaussianBlur(w * f))).astype(np.float32) / 255 * p
           for f, p in ((0.004, 0.6), (0.012, 0.5), (0.03, 0.4)))
res = 1 - (1 - a) * (1 - np.clip(halo * fuerza, 0, 1))  # mezcla en pantalla
Image.fromarray((np.clip(res, 0, 1) * 255).astype(np.uint8)).save(sal)
