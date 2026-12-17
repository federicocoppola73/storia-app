#!/usr/bin/env python3
"""Genera i suoni e la musica dell'app (tutto sintetizzato: nessun campione esterno, nessuna licenza da rispettare).

Uso:  python3 scripts/generate_audio.py            -> scrive assets/audio/*.wav
Serve: numpy, scipy.

Il carattere sonoro e' pensato per Chronicle Hound (libri, biblioteca, mistero): celesta e arpa pizzicata, pad caldo,
tonalita' di re minore. Per un'altra app basta cambiare il dizionario THEME (note, tempo, timbri).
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


# ---------------- effetti ----------------

def fx_correct():
    m = Mix(1.4)
    m.add(celesta(midi(81), 0.9), 0.00, 0.9)   # La5
    m.add(celesta(midi(88), 1.0), 0.11, 1.0)   # Mi6
    m.add(celesta(midi(93), 0.8, 0.6), 0.11, 0.25)  # La6 appena accennato
    return finish(reverb(m.buf, 0.9, 0.22), 0.72, fade_out=0.25, max_dur=1.05)


def fx_wrong():
    m = Mix(1.0)
    m.add(marimba_low(midi(52), 0.6), 0.00, 0.9)   # Mi3
    m.add(marimba_low(midi(47), 0.7), 0.16, 1.0)   # Si2
    y = lp(m.buf, 2500, 2)
    return finish(reverb(y, 0.5, 0.12), 0.68, fade_out=0.15, max_dur=0.75)


def fx_badge():
    m = Mix(3.0)
    notes = [62, 66, 69, 74, 78, 81]  # re maggiore che sale: re fa# la re' fa#' la'
    for i, n in enumerate(notes):
        m.add(pluck(midi(n), 1.6, 0.9985, 0.5), i * 0.11, 0.55)
        m.add(celesta(midi(n + 12), 1.4), i * 0.11 + 0.01, 0.5)
    # accordo finale
    t0 = len(notes) * 0.11 + 0.05
    for n, g in [(62, 0.5), (69, 0.45), (74, 0.45), (78, 0.4), (81, 0.35)]:
        m.add(celesta(midi(n), 1.8), t0, g)
        m.add(pad(midi(n - 12), 1.8, attack=0.12, release=1.1, cutoff=700), t0, 0.16)
    return finish(reverb(m.buf, 1.8, 0.3), 0.75, fade_out=0.5, max_dur=2.9)


def fx_card():
    # fruscio di carta (rumore filtrato che sale) + scintilla finale
    dur = 1.5
    m = Mix(dur)
    n = int(0.28 * SR)
    t = np.arange(n) / SR
    noise = rng.uniform(-1, 1, n)
    sweep = hp(lp(noise, 5200, 2), 900, 2) * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.4
    sweep *= (0.5 + 0.5 * np.sin(2 * np.pi * 38 * t)) ** 0.6  # fruscio a scatti, come una pagina
    m.add(sweep, 0.0, 0.55)
    for i, (n_, at) in enumerate([(88, 0.26), (93, 0.34), (97, 0.42), (100, 0.50)]):
        m.add(celesta(midi(n_), 0.9), at, 0.55 - i * 0.06)
    m.add(pluck(midi(74), 1.0, 0.998, 0.5), 0.26, 0.35)
    return finish(reverb(m.buf, 1.0, 0.25), 0.72, fade_out=0.3, max_dur=1.55)


# ---------------- musica ----------------

def music_loop():
    bpm = 72
    beat = 60.0 / bpm
    bar = 4 * beat
    # re minore: Dm - Sib - Fa - Do - Dm - Sib - Sol m - La (7 con il La che riporta a Dm)
    chords = [
        (50, [57, 62, 65]),  # Dm: re2 + la3 re4 fa4
        (46, [53, 58, 62]),  # Sib
        (53, [57, 60, 65]),  # Fa
        (48, [55, 60, 64]),  # Do
        (50, [57, 62, 65]),  # Dm
        (46, [53, 58, 62]),  # Sib
        (43, [55, 58, 62]),  # Sol m
        (45, [55, 61, 64]),  # La (settima di dominante, semplificata)
    ]
    n_bars = len(chords)
    total = n_bars * bar
    pad_len = total * 3  # triplicato: serve per costruire la coda del riverbero in modo circolare
    big = Mix(pad_len)
    for rep in range(3):
        for i, (bass, tones) in enumerate(chords):
            t0 = rep * total + i * bar
            # tappeto
            for n in tones:
                big.add(pad(midi(n), bar + 0.6, attack=0.9, release=0.9, cutoff=650), t0 - 0.3 if t0 > 0.3 else t0, 0.20)
            big.add(pad(midi(bass), bar + 0.4, attack=0.5, release=0.8, cutoff=320, detune=(1.0,)), t0, 0.30)
            # arpeggio di arpa: ottavi, ripetuto con leggera variazione
            order = [0, 1, 2, 1, 0, 1, 2, 1] if i % 2 == 0 else [0, 2, 1, 2, 0, 2, 1, 2]
            for k, idx in enumerate(order):
                note = tones[idx] + 12
                vel = 0.55 if k % 4 == 0 else 0.34
                big.add(pluck(midi(note), 1.6, 0.9988, 0.45), t0 + k * beat / 2, vel)
            # melodia di celesta sparsa (una frase ogni due battute)
        mel = [  # (battuta, battito, nota midi, durata battiti)
            (0, 0.0, 81, 1.5), (0, 2.0, 79, 0.5), (0, 3.0, 77, 1.0),
            (1, 0.0, 74, 2.0), (1, 2.5, 77, 1.0),
            (2, 0.0, 81, 1.5), (2, 2.0, 84, 0.5), (2, 3.0, 81, 1.0),
            (3, 0.0, 79, 2.0),
            (4, 0.0, 77, 1.0), (4, 1.5, 81, 1.0), (4, 3.0, 79, 1.0),
            (5, 0.0, 77, 1.5), (5, 2.0, 74, 1.0),
            (6, 0.0, 70, 1.0), (6, 1.5, 74, 1.0), (6, 3.0, 79, 1.0),
            (7, 0.0, 76, 2.5),
        ]
        for b, bt, note, d in mel:
            big.add(celesta(midi(note), 2.2, 0.8), rep * total + b * bar + bt * beat, 0.40)
    wet = reverb(big.buf, 2.6, 0.32, 3800)
    # prende la parte centrale: l'inizio e la fine hanno gia' la coda delle ripetizioni precedenti e successive
    x = wet[int(total * SR):int(2 * total * SR)]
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
