#!/usr/bin/env python3
"""Disegna l'icona del calendario in alto a destra nelle icone Chrono (assets/ui/mode_chrono_*.jpg), con i colori di Chronicle Hound.

Uso:  python tools/aggiungi_calendario.py assets/ui/mode_chrono_personaggi.jpg [altri file ...]
Il file viene riscritto: se lo si rilancia sullo stesso file, il calendario si ridisegna sopra quello vecchio (stessa posizione).
Per partire da un'immagine pulita basta rigenerarla. Serve Pillow.
"""
import sys
from PIL import Image, ImageDraw, ImageFilter

BORDEAUX, ORO, AVORIO, CARBONE, SCURO = (84, 43, 56), (195, 161, 93), (241, 232, 213), (41, 39, 37), (58, 29, 39)
S = 4   # supersampling


def calendario(w=176, h=178):
    """Calendario RGBA di w x h pixel."""
    im = Image.new('RGBA', (w * S, h * S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    s = lambda v: int(v * S)
    r = s(20)
    d.rounded_rectangle([s(4), s(14), s(w - 4), s(h - 4)], r, fill=AVORIO, outline=SCURO, width=s(5))
    d.rounded_rectangle([s(4), s(14), s(w - 4), s(62)], r, fill=BORDEAUX, outline=SCURO, width=s(5))
    d.rectangle([s(7), s(44), s(w - 7), s(62)], fill=BORDEAUX)
    d.line([s(7), s(62), s(w - 7), s(62)], fill=SCURO, width=s(4))
    for x in (46, w - 46):   # anelli
        d.rounded_rectangle([s(x - 6), s(2), s(x + 6), s(34)], s(6), fill=AVORIO, outline=SCURO, width=s(4))
    for riga in range(3):
        for col in range(4):
            cx, cy = 28 + col * 40, 88 + riga * 28
            evid = (riga, col) == (1, 2)
            d.rounded_rectangle([s(cx - 9), s(cy - 8), s(cx + 9), s(cy + 8)], s(4), fill=ORO if evid else CARBONE)
    return im.resize((w, h), Image.LANCZOS)


def applica(percorso, x=552, y=34):
    base = Image.open(percorso).convert('RGB')
    k = base.width / 768
    cal = calendario()
    cal = cal.resize((int(cal.width * k), int(cal.height * k)), Image.LANCZOS)
    ombra = Image.new('RGBA', base.size, (0, 0, 0, 0))
    m = Image.new('RGBA', cal.size, (0, 0, 0, 110))
    m.putalpha(cal.getchannel('A').point(lambda a: 110 if a > 0 else 0))
    ombra.paste(m, (int(x * k) + 5, int(y * k) + 7), m)
    ombra = ombra.filter(ImageFilter.GaussianBlur(6 * k))
    out = Image.alpha_composite(base.convert('RGBA'), ombra)
    out.alpha_composite(cal, (int(x * k), int(y * k)))
    out.convert('RGB').save(percorso, quality=92)


if __name__ == '__main__':
    for p in sys.argv[1:]:
        applica(p)
        print('calendario aggiunto a', p)
