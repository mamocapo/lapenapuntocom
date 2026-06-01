"""
Rende trasparente lo sfondo bianco di foto/centrale.png.
Toglie SOLO il bianco collegato ai bordi (lo sfondo), non quello
interno alla figura (mascherina, jeans chiari, ecc.).
"""
from collections import deque
from PIL import Image
import numpy as np

SOGLIA = 230   # quanto "bianco" deve essere un pixel per contare come sfondo (0-255)

img = Image.open("foto/centrale.png").convert("RGBA")
arr = np.array(img)
h, w = arr.shape[:2]

# maschera dei pixel chiari (candidati a essere sfondo)
r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
chiaro = (r >= SOGLIA) & (g >= SOGLIA) & (b >= SOGLIA)

# flood fill dai bordi: parto da tutti i pixel chiari sul bordo
sfondo = np.zeros((h, w), dtype=bool)
coda = deque()

for x in range(w):
    for y in (0, h - 1):
        if chiaro[y, x] and not sfondo[y, x]:
            sfondo[y, x] = True
            coda.append((y, x))
for y in range(h):
    for x in (0, w - 1):
        if chiaro[y, x] and not sfondo[y, x]:
            sfondo[y, x] = True
            coda.append((y, x))

# espando verso i vicini finche' resto nel bianco
while coda:
    y, x = coda.popleft()
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        ny, nx = y + dy, x + dx
        if 0 <= ny < h and 0 <= nx < w and chiaro[ny, nx] and not sfondo[ny, nx]:
            sfondo[ny, nx] = True
            coda.append((ny, nx))

# rendo trasparenti i pixel di sfondo
arr[sfondo, 3] = 0

Image.fromarray(arr).save("foto/centrale.png")
print(f"Sfondo rimosso. Pixel resi trasparenti: {sfondo.sum()} su {h*w}")
