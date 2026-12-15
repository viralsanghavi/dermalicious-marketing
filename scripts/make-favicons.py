# Builds the favicons from the logo's dot mark, traced from public/images/logo.png into a diamond lattice.
# Run: python3 scripts/make-favicons.py   (needs Pillow)
import math
from pathlib import Path
from PIL import Image, ImageDraw

PUBLIC = Path(__file__).resolve().parent.parent / 'public'
GOLD, TILE = (194, 180, 154), (48, 39, 31)  # logo champagne, site espresso (--color-ink)
SX, SY = 7.65, 7.5  # lattice step in logo pixels
# Radius by lattice position (i, j), measured from the logo; the centre five are enlarged to undo clipping.
RINGS = {(0, 0): 6.0, (1, 1): 6.4, (0, 2): 4.75, (2, 0): 4.8, (2, 2): 3.86, (1, 3): 2.5, (3, 1): 2.48, (4, 0): 1.17, (3, 3): 1.22}

def dots():
    for (i, j), r in RINGS.items():
        for si in {1, -1} if i else {1}:
            for sj in {1, -1} if j else {1}:
                yield SX * i * si, SY * j * sj, r

def svg():
    circles = ''.join(f'<circle cx="{x:.2f}" cy="{y:.2f}" r="{r:.2f}"/>' for x, y, r in dots())
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-44 -44 88 88">'
            f'<rect x="-44" y="-44" width="88" height="88" rx="18" fill="#30271F"/>'
            f'<g fill="#C2B49A">{circles}</g></svg>\n')

def png(size, rounded=True, scale=8):
    S = size * scale
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    k = S / 88  # same 88-unit box as the SVG
    d.rounded_rectangle((0, 0, S - 1, S - 1), radius=18 * k if rounded else 0, fill=TILE + (255,))
    for x, y, r in dots():
        cx, cy = (x + 44) * k, (y + 44) * k
        d.ellipse((cx - r * k, cy - r * k, cx + r * k, cy + r * k), fill=GOLD + (255,))
    return im.resize((size, size), Image.LANCZOS)

if __name__ == '__main__':
    assert len(list(dots())) == 27, 'the logo mark has 27 dots'
    (PUBLIC / 'favicon.svg').write_text(svg())
    png(180, rounded=False).convert('RGB').save(PUBLIC / 'apple-touch-icon.png')  # iOS rounds it itself
    png(48).save(PUBLIC / 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])
    print('wrote favicon.svg, favicon.ico, apple-touch-icon.png')
