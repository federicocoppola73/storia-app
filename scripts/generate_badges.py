#!/usr/bin/env python3
"""Genera i PNG 360x360 dei badge a livelli di Chronicle Hound (modalità e podi dei tornei) (bronzo, argento, oro) in stile "mix":
scudo dritto, contorno blu scuro sottile, ombra netta, icona a tratto. Serve rsvg-convert.
Uso: python3 scripts/generate_badges.py   (scrive in assets/ui/badges/)"""
import math, subprocess, sys
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / 'assets' / 'ui' / 'badges'
TIERS = {'bronze': '#C98A4B', 'silver': '#C7CED6', 'gold': '#FFD21F'}
NAVY, BG = '#011630', '#012047'
OUTER = 'M60 6 L108 30 V74 C108 96 84 112 60 118 C36 112 12 96 12 74 V30 Z'
INNER = 'M60 16 L99 36 V73 C99 90 80 103 60 109 C40 103 21 90 21 73 V36 Z'


def star(cx, cy, r, inner=0.45):
    pts = []
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5
        rad = r if i % 2 == 0 else r * inner
        pts.append(f'{cx + rad * math.cos(a):.1f} {cy + rad * math.sin(a):.1f}')
    return 'M' + ' L'.join(pts) + ' Z'


PODIUM = 'M38 84 V64 H53 V52 H67 V68 H82 V84 Z M53 64 V84 M67 68 V84'
ICONS = {
    # Author ID: pennino
    'biographer': '<path d="M60 38 L74 60 L60 84 L46 60 Z"/><path d="M60 62 V80"/><circle cx="60" cy="58" r="2"/>',
    # Book ID: libri in fila
    'librarian': '<path d="M40 46 H50 V78 H40 Z M52 40 H62 V78 H52 Z M64 48 L73 46 L80 76 L71 78 Z"/><path d="M36 84 H84"/>',
    # Character ID: busto di persona
    'protagonist': '<circle cx="60" cy="49" r="9"/><path d="M42 83 C42 69 50 63 60 63 C70 63 78 69 78 83 Z"/>',
    # Chrono Author: calendario
    'archivist': '<rect x="40" y="46" width="40" height="38" rx="5"/><path d="M40 58 H80 M51 40 V50 M69 40 V50"/><path d="M50 69 H52 M59 69 H61 M68 69 H70"/>',
    # Chrono Book: tre barre in ordine crescente (ordinare)
    'chronologist': '<path d="M42 48 H56 M42 62 H68 M42 76 H80"/>',
    # Chrono Character: clessidra
    'timetraveler': '<path d="M46 40 H74 M46 84 H74"/><path d="M50 40 V46 C50 54 60 58 60 62 C60 66 50 70 50 78 V84 M70 40 V46 C70 54 60 58 60 62 C60 66 70 70 70 78 V84"/>',
    # Tornei: podio, con il cerchio (weekend) o la stella (settimana)
    'weekendpodium': f'<path d="{PODIUM}"/><circle cx="60" cy="39" r="5"/>',
    'weekpodium': f'<path d="{PODIUM}"/><path d="{star(60, 39, 7.5)}"/>',
}

# Badge singoli: solo oro, file senza suffisso del livello.
SINGLE = {
    # Prima pagina: libro aperto
    'kickoff': '<path d="M60 48 V80 M60 48 C52 44 44 44 38 46 V78 C44 76 52 76 60 80 C68 76 76 76 82 78 V46 C76 44 68 44 60 48 Z"/>',
}


def svg(icon: str, color: str) -> str:
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360" viewBox="-8 -8 136 136">
<path d="{OUTER}" transform="translate(4 4)" fill="{NAVY}"/>
<path d="{OUTER}" stroke="{NAVY}" stroke-width="3" stroke-linejoin="round" fill="{color}"/>
<path d="{INNER}" fill="{BG}"/>
<g fill="none" stroke="{color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">{icon}</g>
</svg>'''


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for badge, icon in ICONS.items():
        for tier, color in TIERS.items():
            target = OUT / f'badge_{badge}_{tier}.png'
            subprocess.run(['rsvg-convert', '-w', '360', '-h', '360', '-o', str(target)], input=svg(icon, color).encode(), check=True)
            print('ok', target.name)
    for badge, icon in SINGLE.items():
        target = OUT / f'badge_{badge}.png'
        subprocess.run(['rsvg-convert', '-w', '360', '-h', '360', '-o', str(target)], input=svg(icon, TIERS['gold']).encode(), check=True)
        print('ok', target.name)


if __name__ == '__main__':
    sys.exit(main())
