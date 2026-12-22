#!/usr/bin/env python3
"""Genera le immagini delle figurine di un album con l'API di Gemini (immagini 720x960, stile illustrato come le altre carte).

Preparazione (una volta):
    py -m pip install pillow
    $env:GEMINI_API_KEY = "la-tua-chiave"        # PowerShell; la chiave si crea su https://aistudio.google.com/apikey

Uso (dalla cartella storia-app):
    py tools/genera_figurine.py --prova                  stampa i prompt senza generare nulla
    py tools/genera_figurine.py --solo leonardo          una sola figurina, per controllare lo stile
    py tools/genera_figurine.py                          tutte quelle che mancano (le gia' fatte si saltano)
    py tools/genera_figurine.py --forza --solo newton    rifa' una figurina
    py tools/genera_figurine.py --installa               copia le immagini in assets/cards (m01.jpg ... m10.jpg)

Le immagini escono in tools/figurine/<album>/ cosi' le guardi prima di installarle. Ogni figurina e' un file: se una non ti piace
la rifai (--forza --solo nome) o cambi il suo prompt qui sotto. L'album "mondo" ha id m01..m10 (ordine della lista = numero della carta).
"""
import argparse, base64, io, json, os, shutil, sys, time, urllib.error, urllib.request

MODELLO = 'gemini-2.5-flash-image'
LARGHEZZA, ALTEZZA = 720, 960

# Stile comune a tutte le carte: lo stesso per tutto l'album, cosi' le figurine stanno bene insieme.
STILE = ("Richly detailed painterly storybook illustration, warm golden light, vertical trading-card portrait (3:4). "
         "Half-length portrait of the person, facing the viewer, expressive face, historically accurate clothing, "
         "with an atmospheric background of their world and one or two objects that tell what they are famous for. "
         "No text, no letters, no captions, no frame, no border, no watermark. Dignified, respectful, slightly stylised, not photographic.")

ALBUM = {
    'mondo': {
        'titolo': 'Menti geniali',
        'prefisso': 'm',
        'carte': [   # (chiave, nome, rarita', descrizione della scena)
            ('leonardo', 'Leonardo da Vinci', 'legendary',
             "Leonardo da Vinci as an older man with a long flowing beard and a red cap, in his Renaissance workshop, holding a compass over "
             "an open notebook of anatomical sketches and flying-machine drawings; a model of a flying machine and an easel behind him."),
            ('einstein', 'Albert Einstein', 'legendary',
             "Albert Einstein as an older man with untamed white hair and a thoughtful gentle gaze, in a study with a blackboard full of "
             "equations and a gentle glow of stars and curved spacetime behind him, a pipe in his hand."),
            ('galileo', 'Galileo Galilei', 'rare',
             "Galileo Galilei with a pointed beard in 17th-century scholar's dress, holding a long brass telescope, behind him a night sky "
             "with the Moon and the four moons of Jupiter, an Italian renaissance window."),
            ('newton', 'Isaac Newton', 'rare',
             "Isaac Newton with long wavy hair and a dark velvet coat, in a candle-lit study, a glass prism splitting light into a rainbow "
             "on his desk, a falling apple, and a window with an apple tree outside."),
            ('curie', 'Marie Curie', 'rare',
             "Marie Curie as a woman in her forties with hair gathered in a bun and a simple dark dress, in her laboratory with glass flasks "
             "glowing with a soft blue-green light, a microscope and notebooks on the bench."),
            ('archimede', 'Archimede', 'common',
             "Archimedes of Syracuse as a bald-headed older ancient Greek scholar in a tunic, drawing geometric figures in the sand with a "
             "stick, a bathtub, a lever and a screw behind him, the Mediterranean sea and Syracuse in the background."),
            ('darwin', 'Charles Darwin', 'common',
             "Charles Darwin as an older man with a high forehead and a long white beard in a dark Victorian coat, holding a small notebook, "
             "with finches, a tortoise and tropical leaves, the ship HMS Beagle on the sea in the background."),
            ('tesla', 'Nikola Tesla', 'common',
             "Nikola Tesla as a tall slim man with dark slicked-back hair and a thin moustache in a 1890s suit, in a laboratory with a Tesla "
             "coil throwing electric arcs of blue light, glass bulbs glowing in the dark."),
            ('pasteur', 'Louis Pasteur', 'common',
             "Louis Pasteur as an older man with a rounded beard and a dark cap in a 19th-century French laboratory, holding a swan-neck glass "
             "flask, microscope and glass flasks on the bench, soft light from a window."),
            ('copernico', 'Niccolo Copernico', 'common',
             "Nicolaus Copernicus as a middle-aged man with a high forehead and shoulder-length hair in a 16th-century scholar's dark robe, "
             "holding an armillary sphere; behind him a model of the solar system with the Sun at the centre, a stone tower and a starry night."),
        ],
    },
}

CARTELLA = os.path.join('tools', 'figurine')
DESTINAZIONE = os.path.join('assets', 'cards')


def prompt(carta):
    return f"{carta[3]} {STILE}"


def genera(testo, chiave_api, modello):
    url = f'https://generativelanguage.googleapis.com/v1beta/models/{modello}:generateContent?key={chiave_api}'
    corpo = json.dumps({'contents': [{'parts': [{'text': testo}]}],
                        'generationConfig': {'responseModalities': ['IMAGE'], 'imageConfig': {'aspectRatio': '3:4'}}}).encode()
    for prova in range(6):
        try:
            r = json.load(urllib.request.urlopen(urllib.request.Request(url, corpo, {'Content-Type': 'application/json'}), timeout=180))
            for cand in r.get('candidates', []):
                for parte in (cand.get('content') or {}).get('parts', []):
                    dati = parte.get('inlineData') or parte.get('inline_data')
                    if dati and dati.get('data'):
                        return base64.b64decode(dati['data'])
            motivo = (r.get('promptFeedback') or {}).get('blockReason') or 'nessuna immagine nella risposta'
            print(f'    nessuna immagine ({motivo}); riprovo', flush=True)
        except urllib.error.HTTPError as e:
            msg = e.read().decode(errors='replace')[:300]
            if e.code in (400, 401, 403):
                raise SystemExit(f'Errore {e.code}: {msg}\nControlla la chiave GEMINI_API_KEY e il nome del modello (--modello).')
            attesa = min(120, 15 * 2 ** prova)
            print(f'    errore {e.code}; riprovo tra {attesa}s', flush=True)
            time.sleep(attesa)
        except Exception as e:
            print(f'    errore di rete ({e}); riprovo tra 20s', flush=True)
            time.sleep(20)
    return None


def salva_jpeg(dati, percorso):
    from PIL import Image
    img = Image.open(io.BytesIO(dati)).convert('RGB')
    # taglia al rapporto 3:4 (al centro) e porta a 720x960
    w, h = img.size
    voluto = LARGHEZZA / ALTEZZA
    if w / h > voluto:
        nw = int(h * voluto)
        img = img.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = int(w / voluto)
        img = img.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    img.resize((LARGHEZZA, ALTEZZA), Image.LANCZOS).save(percorso, 'JPEG', quality=90)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--album', default='mondo', choices=list(ALBUM))
    ap.add_argument('--solo', help='chiave di una figurina (es. leonardo)')
    ap.add_argument('--forza', action='store_true', help='rifai anche quelle gia\' generate')
    ap.add_argument('--prova', action='store_true', help='stampa i prompt e basta')
    ap.add_argument('--installa', action='store_true', help='copia le immagini generate in assets/cards')
    ap.add_argument('--modello', default=MODELLO)
    a = ap.parse_args()
    album = ALBUM[a.album]
    cartella = os.path.join(CARTELLA, a.album)
    nome_file = lambda n, chiave: f"{album['prefisso']}{n:02d}.jpg"
    carte = [(n + 1, c) for n, c in enumerate(album['carte']) if not a.solo or c[0] == a.solo]
    if not carte:
        sys.exit('Figurina non trovata: ' + ', '.join(c[0] for c in album['carte']))
    if a.installa:
        mancano = [nome_file(n, c[0]) for n, c in enumerate(album['carte'], 1) if not os.path.exists(os.path.join(cartella, nome_file(n, c[0])))]
        if mancano:
            sys.exit('Mancano ancora: ' + ', '.join(mancano))
        for n, c in enumerate(album['carte'], 1):
            shutil.copy(os.path.join(cartella, nome_file(n, c[0])), os.path.join(DESTINAZIONE, nome_file(n, c[0])))
        print(f"Copiate {len(album['carte'])} immagini in {DESTINAZIONE}. Ora aggiorna src/data/collections.ts e i testi delle figurine.")
        return
    os.makedirs(cartella, exist_ok=True)
    chiave_api = os.environ.get('GEMINI_API_KEY')
    if not a.prova and not chiave_api:
        sys.exit('Manca la chiave: in PowerShell scrivi   $env:GEMINI_API_KEY = "la-tua-chiave"')
    for n, c in carte:
        percorso = os.path.join(cartella, nome_file(n, c[0]))
        print(f'{n:2d}. {c[1]} ({c[2]})', flush=True)
        if a.prova:
            print('   ', prompt(c))
            continue
        if os.path.exists(percorso) and not a.forza:
            print('    gia\' fatta, salto')
            continue
        dati = genera(prompt(c), chiave_api, a.modello)
        if not dati:
            print('    NON RIUSCITA: rilancia lo script')
            continue
        salva_jpeg(dati, percorso)
        print('    salvata', percorso, flush=True)
        time.sleep(3)
    if not a.prova:
        print(f'\nGuarda le immagini in {cartella}; se vanno bene: py tools/genera_figurine.py --installa')


if __name__ == '__main__':
    main()
