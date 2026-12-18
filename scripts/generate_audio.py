#!/usr/bin/env python3
"""Genera i suoni e la musica dell'app (tutto sintetizzato: nessun campione esterno, nessuna licenza da rispettare).

Uso:  python3 scripts/generate_audio.py            -> scrive assets/audio/*.wav
Serve: numpy, scipy.

Il carattere sonoro e' pensato per Chronicle Hound (storia, epoche, cronache): liuto pizzicato, flauto, corni, tamburo a cornice,
campane e un bordone caldo, in modo dorico di re (suono medievale/rinascimentale). Per un'altra app basta cambiare le funzioni
degli strumenti e le note (tempo, accordi, melodia) in fondo al file.
"""
import os, wave
import numpy as np
from scipy.signal import lfilter, butter, fftconvolve, resample_poly

SR = 44100
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'audio')
rng = np.random.default_rng(7)  # seme fisso: stesso risultato a ogni esecuzione


def midi(n):
    return 440.0 * 2 ** ((n - 69) / 12)


def t_arr(dur):
    return np.arange(int(dur * SR)) / SR


def lp(x, fc, order=2):
    b, a = butter(order, fc / (SR / 2), 'low')
    return lfilter(b, a, x)


def hp(x, fc, order=2):
    b, a = butter(order, fc / (SR / 2), 'high')
    return lfilter(b, a, x)


def adsr(n, a, d, s, r):
    e = np.ones(n)
    na, nd, nr = int(a * SR), int(d * SR), int(r * SR)
    na = max(na, 1)
    e[:na] = np.linspace(0, 1, na)
    if nd > 0:
        e[na:na + nd] = np.linspace(1, s, nd)
        e[na + nd:] = s
    if nr > 0:
        e[-nr:] *= np.linspace(1, 0, nr)
    return e


def pluck(freq, dur, decay=0.997, bright=0.55):
    """Corda pizzicata (Karplus-Strong): suono d'arpa."""
    n = int(dur * SR)
    period = SR / freq
    N = int(period)
    x = np.zeros(n)
    burst = np.random.default_rng(int(freq * 10)).uniform(-1, 1, N + 2)  # stessa nota = stesso colpo: il loop resta identico a ogni giro
    burst = lp(burst, 2000 + 9000 * bright, 1)
    x[:N + 2] = burst
    a = np.zeros(N + 2)
    a[0] = 1.0
    a[N] = -decay * 0.5
    a[N + 1] = -decay * 0.5
    y = lfilter([1.0], a, x)
    y *= adsr(n, 0.001, 0, 1, min(0.06, dur / 3))
    return y / (np.max(np.abs(y)) + 1e-9)


def celesta(freq, dur, bright=1.0):
    """Campanello dolce (celesta): parziali armonici + una nota alta che svanisce subito."""
    t = t_arr(dur)
    parts = [(1, 1.0, 3.2), (2, 0.38 * bright, 5.0), (3, 0.14 * bright, 7.5), (4.01, 0.10 * bright, 9.0), (5.9, 0.05 * bright, 14.0)]
    y = sum(a * np.sin(2 * np.pi * freq * m * t) * np.exp(-t * d) for m, a, d in parts)
    y *= 1 - np.exp(-t * 900)  # attacco morbido ma netto
    return y / (np.max(np.abs(y)) + 1e-9)


def marimba_low(freq, dur):
    """Colpo sordo di legno: suono 'sbagliato' morbido, non fastidioso."""
    t = t_arr(dur)
    y = np.sin(2 * np.pi * freq * t) * np.exp(-t * 9) + 0.45 * np.sin(2 * np.pi * freq * 3.9 * t) * np.exp(-t * 22)
    y += 0.25 * lp(rng.uniform(-1, 1, len(t)), 1200, 1) * np.exp(-t * 60)
    y *= 1 - np.exp(-t * 1500)
    return y / (np.max(np.abs(y)) + 1e-9)


def pad(freq, dur, detune=(0.994, 1.0, 1.006), cutoff=900, attack=1.2, release=1.5):
    """Tappeto caldo: tre onde a dente di sega leggermente scordate, filtrate."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    y = np.zeros(n)
    for d in detune:
        f = freq * d
        for h in range(1, 14):
            if f * h > 5000:
                break
            y += np.sin(2 * np.pi * f * h * t + h) / h
    y = lp(y, cutoff, 2)
    y *= adsr(n, attack, 0, 1, release)
    return y / (np.max(np.abs(y)) + 1e-9)


def impulse(rt, tone=4500, length=None):
    length = length or rt * 1.2
    t = t_arr(length)
    ir = rng.uniform(-1, 1, len(t)) * np.exp(-t * (6.9 / rt))
    ir = lp(ir, tone, 1)
    ir[:int(0.012 * SR)] *= np.linspace(0, 1, int(0.012 * SR))
    return ir / np.sqrt(np.sum(ir ** 2))


def reverb(x, rt=1.6, wet=0.25, tone=4500):
    ir = impulse(rt, tone)
    w = fftconvolve(x, ir)[:len(x) + len(ir) - 1]
    out = np.zeros(len(w))
    out[:len(x)] += x * (1 - wet)
    out += w * wet * 2.2
    return out


class Mix:
    def __init__(self, dur):
        self.buf = np.zeros(int(dur * SR))

    def add(self, sig, at, gain=1.0):
        i = int(at * SR)
        if i >= len(self.buf):
            return
        j = min(len(self.buf), i + len(sig))
        self.buf[i:j] += sig[:j - i] * gain


def finish(x, peak=0.7, fade_in=0.002, fade_out=0.05, tail_trim=True, max_dur=None):
    x = x - np.mean(x)
    if tail_trim:
        # taglia il silenzio in coda
        thr = 0.02 * np.max(np.abs(x))
        idx = np.where(np.abs(x) > thr)[0]
        if len(idx):
            x = x[:idx[-1] + int(0.05 * SR)]
    if max_dur:
        x = x[:int(max_dur * SR)]
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    n = len(x)
    fi, fo = int(fade_in * SR), int(fade_out * SR)
    x[:fi] *= np.linspace(0, 1, fi)
    x[-fo:] *= np.linspace(1, 0, fo)
    return x


def write_wav(name, x, sr=SR):
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, name)
    pcm = np.clip(x, -1, 1)
    pcm = (pcm * 32767).astype('<i2')
    with wave.open(path, 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())
    print(f'{name}: {len(x) / sr:.2f} s, {os.path.getsize(path) / 1024:.0f} KB')


# ---------------- strumenti storici ----------------

def lute(freq, dur, bright=0.45):
    """Liuto: corda pizzicata con un po' di corpo di legno."""
    y = pluck(freq, dur, 0.9985, bright)
    body = lp(hp(y, 180, 1), 1800, 1)
    return y * 0.8 + body * 0.35


def flute(freq, dur, vib=0.0045):
    """Flauto dolce: sinusoide con soffio d'aria e vibrato lento."""
    t = t_arr(dur)
    ph = 2 * np.pi * np.cumsum(freq * (1 + vib * np.sin(2 * np.pi * 5.0 * t) * np.minimum(t / 0.35, 1))) / SR
    y = np.sin(ph) + 0.18 * np.sin(2 * ph) + 0.05 * np.sin(3 * ph)
    breath = hp(lp(rng.uniform(-1, 1, len(t)), 4200, 1), 1500, 1) * 0.08
    y = (y + breath) * adsr(len(t), 0.07, 0.05, 0.85, min(0.22, dur / 2))
    return y / (np.max(np.abs(y)) + 1e-9)


def horn(freq, dur, open_=1.0):
    """Corno / ottone morbido: dente di sega filtrato che si apre dopo l'attacco."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    y = np.zeros(n)
    for d in (0.998, 1.002):
        f = freq * d
        for h in range(1, 20):
            if f * h > 6000:
                break
            y += np.sin(2 * np.pi * f * h * t + h * 0.7) / h
    lo = lp(y, 700, 2)
    hi = lp(y, 2600 * open_, 2)
    mix = np.minimum(t / 0.22, 1)  # all'inizio scuro, poi si apre
    y = lo * (1 - mix) + hi * mix
    y *= adsr(n, 0.09, 0.06, 0.85, min(0.25, dur / 2))
    return y / (np.max(np.abs(y)) + 1e-9)


def drum(freq, dur, snap=0.5):
    """Tamburo a cornice / timpano: sinusoide che scende di tono + colpo di pelle."""
    t = t_arr(dur)
    f = freq * (1 + 1.1 * np.exp(-t * 22))
    ph = 2 * np.pi * np.cumsum(f) / SR
    y = np.sin(ph) * np.exp(-t * 7.5)
    y += snap * lp(rng.uniform(-1, 1, len(t)), 2200, 1) * np.exp(-t * 55)
    y *= 1 - np.exp(-t * 2500)
    return y / (np.max(np.abs(y)) + 1e-9)


def bell(freq, dur, bright=1.0):
    """Campana: parziali non armonici, coda lunga."""
    t = t_arr(dur)
    parts = [(0.5, 0.55, 1.6), (1.0, 1.0, 2.2), (1.19, 0.55 * bright, 2.8), (1.56, 0.4 * bright, 3.4),
             (2.0, 0.45 * bright, 4.0), (2.51, 0.22 * bright, 5.5), (3.2, 0.12 * bright, 7.5)]
    y = sum(a * np.sin(2 * np.pi * freq * m * t) * np.exp(-t * d) for m, a, d in parts)
    y *= 1 - np.exp(-t * 1200)
    return y / (np.max(np.abs(y)) + 1e-9)


def stamp(dur=0.25):
    """Sigillo di ceralacca / timbro: colpo sordo e secco."""
    t = t_arr(dur)
    y = np.sin(2 * np.pi * 95 * t) * np.exp(-t * 30) + 0.5 * lp(rng.uniform(-1, 1, len(t)), 1400, 1) * np.exp(-t * 90)
    y *= 1 - np.exp(-t * 3000)
    return y / (np.max(np.abs(y)) + 1e-9)


# ---------------- effetti ----------------

def fx_correct():
    m = Mix(1.4)
    m.add(bell(midi(86), 1.0, 0.8), 0.00, 0.8)   # Re6
    m.add(bell(midi(93), 1.1, 0.8), 0.12, 0.9)   # La6
    m.add(lute(midi(74), 0.8), 0.00, 0.35)       # Re5 di liuto sotto
    return finish(reverb(m.buf, 0.9, 0.22), 0.72, fade_out=0.25, max_dur=1.05)


def fx_wrong():
    m = Mix(1.0)
    m.add(drum(midi(38), 0.6, 0.35), 0.00, 1.0)     # Re2: colpo sordo di timpano
    m.add(lute(midi(45), 0.6, 0.2), 0.10, 0.45)     # La2 spento
    y = lp(m.buf, 2200, 2)
    return finish(reverb(y, 0.5, 0.1), 0.68, fade_out=0.15, max_dur=0.7)


def fx_badge():
    m = Mix(3.2)
    notes = [(62, 0.00, 0.55), (69, 0.17, 0.55), (74, 0.34, 0.6), (78, 0.51, 0.62)]  # fanfara: re la re' fa#'
    for n, at, d in notes:
        m.add(horn(midi(n), d + 0.3), at, 0.55)
    m.add(drum(midi(38), 0.7), 0.0, 0.8)
    m.add(drum(midi(38), 0.7), 0.34, 0.6)
    t0 = 0.72
    for n, g in [(50, 0.45), (62, 0.55), (66, 0.5), (69, 0.5), (74, 0.5)]:   # accordo di re maggiore, finale
        m.add(horn(midi(n), 1.8, 0.8), t0, g * 0.8)
    m.add(drum(midi(38), 1.0), t0, 0.9)
    m.add(bell(midi(86), 2.0), t0 + 0.02, 0.5)
    m.add(bell(midi(93), 2.0, 0.8), t0 + 0.12, 0.35)
    return finish(reverb(m.buf, 1.8, 0.3), 0.75, fade_out=0.5, max_dur=2.9)


def fx_card():
    # pergamena che si srotola, sigillo e un breve motivo di flauto
    dur = 1.6
    m = Mix(dur)
    n = int(0.34 * SR)
    t = np.arange(n) / SR
    noise = rng.uniform(-1, 1, n)
    sweep = hp(lp(noise, 4200, 2), 700, 2) * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.3
    sweep *= (0.55 + 0.45 * np.sin(2 * np.pi * 26 * t)) ** 0.7
    m.add(sweep, 0.0, 0.5)
    m.add(stamp(), 0.36, 0.9)
    for i, (nn, at) in enumerate([(81, 0.46), (86, 0.58), (90, 0.70)]):    # la5 re6 fa#6 (re maggiore)
        m.add(flute(midi(nn), 0.7), at, 0.40 - i * 0.04)
    m.add(bell(midi(93), 1.0, 0.7), 0.72, 0.3)
    return finish(reverb(m.buf, 1.0, 0.25), 0.72, fade_out=0.3, max_dur=1.6)


# ---------------- musica ----------------

def music_loop():
    bpm = 80
    beat = 60.0 / bpm
    bar = 4 * beat
    # re dorico: Dm - C - Dm - Am | Dm - C - G - Dm  (basso, accordo)
    chords = [
        (38, [57, 62, 65]),  # Dm: re1 + la3 re4 fa4
        (36, [55, 60, 64]),  # C
        (38, [57, 62, 65]),  # Dm
        (33, [57, 60, 64]),  # Am
        (38, [57, 62, 65]),  # Dm
        (36, [55, 60, 64]),  # C
        (31, [55, 59, 62]),  # G
        (38, [57, 62, 65]),  # Dm
    ]
    n_bars = len(chords)
    total = n_bars * bar
    big = Mix(total * 3)
    mel = [  # (battuta, battito, nota midi, durata battiti): frase modale di flauto
        (0, 0.0, 74, 1.5), (0, 1.5, 76, 0.5), (0, 2.0, 77, 1.0), (0, 3.0, 81, 1.0),
        (1, 0.0, 79, 2.0), (1, 2.0, 76, 1.0), (1, 3.0, 72, 1.0),
        (2, 0.0, 74, 1.5), (2, 1.5, 77, 0.5), (2, 2.0, 81, 1.0), (2, 3.0, 79, 1.0),
        (3, 0.0, 76, 2.0), (3, 2.0, 72, 1.0), (3, 3.0, 76, 1.0),
        (4, 0.0, 77, 1.5), (4, 1.5, 76, 0.5), (4, 2.0, 74, 1.0), (4, 3.0, 69, 1.0),
        (5, 0.0, 72, 1.0), (5, 1.0, 76, 1.0), (5, 2.0, 79, 2.0),
        (6, 0.0, 71, 1.0), (6, 1.0, 74, 1.0), (6, 2.0, 79, 2.0),
        (7, 0.0, 81, 1.0), (7, 1.0, 77, 1.0), (7, 2.0, 74, 2.0),
    ]
    for rep in range(3):
        for i, (bass, tones) in enumerate(chords):
            t0 = rep * total + i * bar
            # bordone e tappeto di archi/organo
            for n in tones:
                big.add(pad(midi(n), bar + 0.6, attack=1.0, release=1.0, cutoff=620), t0 - 0.3 if t0 > 0.3 else t0, 0.15)
            big.add(pad(midi(bass + 12), bar + 0.4, attack=0.5, release=0.8, cutoff=300, detune=(1.0,)), t0, 0.28)
            # arpeggio di liuto (ottavi)
            order = [0, 1, 2, 1, 0, 1, 2, 1] if i % 2 == 0 else [0, 2, 1, 2, 0, 2, 1, 2]
            for k, idx in enumerate(order):
                note = tones[idx] + 12
                vel = 0.5 if k % 4 == 0 else 0.30
                big.add(lute(midi(note), 1.5), t0 + k * beat / 2, vel)
            # tamburo a cornice: colpo profondo sul 1 e sul 3, tocco leggero sul 2 e 4
            for k, v in enumerate([0.34, 0.10, 0.24, 0.10]):
                big.add(drum(midi(38) if k % 2 == 0 else midi(50), 0.5, 0.4), t0 + k * beat, v)
            # campana ogni quattro battute
            if i % 4 == 0:
                big.add(bell(midi(86), 2.5, 0.7), t0, 0.11)
        for b, bt, note, d in mel:
            big.add(flute(midi(note), max(0.35, d * beat * 0.98)), rep * total + b * bar + bt * beat, 0.42)
    wet = reverb(big.buf, 2.4, 0.30, 3800)
    x = wet[int(total * SR):int(2 * total * SR)]   # parte centrale: ha gia' le code di prima e dopo, il loop e' senza stacco
    x = x - np.mean(x)
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.62
    return x


def main():
    write_wav('correct.wav', fx_correct())
    write_wav('wrong.wav', fx_wrong())
    write_wav('badge.wav', fx_badge())
    write_wav('card.wav', fx_card())
    m = music_loop()
    m22 = resample_poly(lp(m, 9500, 4), 1, 2)  # 22,05 kHz: basta per un tappeto morbido e dimezza il peso
    write_wav('music.wav', m22, SR // 2)


if __name__ == '__main__':
    main()
