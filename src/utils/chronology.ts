/**
 * Logica della modalita' Cronologia: 4 carte (libri, autori o personaggi) da mettere in ordine di anno, dal piu' antico al piu' recente.
 * Qui c'e' solo la parte senza schermate: scelta delle carte per difficolta', controllo dei tentativi, punti e aiuti.
 *
 * La difficolta' e' la distanza in anni tra una carta e la successiva, in ordine di anno (mai 0: due carte con lo stesso anno
 * non si possono ordinare, quindi la soluzione e' sempre una sola).
 */
import type { SupportedLocale } from '../i18n/locales';
import { BOOK_BC } from '../i18n/bookCopy';
import { rand } from './rng';

export type ChronoLevel = 'veryEasy' | 'easy' | 'medium' | 'hard';
export const CHRONO_LEVELS: ChronoLevel[] = ['veryEasy', 'easy', 'medium', 'hard'];

export const CHRONO_CARDS = 4;
export const CHRONO_MAX_ATTEMPTS = 4;
/** Punti di un round risolto al primo, secondo, terzo, quarto tentativo. */
export const CHRONO_POINTS = [100, 70, 45, 25];

/** Anni tra una carta e la successiva (minimo e massimo). */
export const CHRONO_GAPS: Record<ChronoLevel, { min: number; max: number }> = {
  veryEasy: { min: 10, max: 120 },
  easy: { min: 5, max: 9 },
  medium: { min: 3, max: 4 },
  hard: { min: 1, max: 2 },
};
/** Livello di notorieta' piu' alto ammesso (1 = molto noti, 2 = noti, 3 = anche i meno noti). */
export const CHRONO_MAX_FAME_LEVEL: Record<ChronoLevel, 1 | 2 | 3> = { veryEasy: 1, easy: 2, medium: 3, hard: 3 };
/** Le epoche da cui si parte (una a caso, poi si va avanti nel tempo): cosi' non escono quasi solo libri moderni. */
const ERA_STARTS = [-Infinity, 1800, 1900, 2000];
const ATTEMPTS_PER_ROUND = 80;

/** Una carta: un codice e l'anno (nascita dell'autore, anno del libro, prima apparizione del personaggio). */
export type ChronoEntry = { id: string; year: number };
export type ChronoRound = {
  level: ChronoLevel;
  /** Le carte nell'ordine in cui si mostrano (mai gia' quello giusto). */
  cards: ChronoEntry[];
  /** I codici nell'ordine giusto, dal piu' antico. */
  solution: string[];
};

/** Anno di una voce dei dati: `a` per libri e personaggi, `nas` (numero o AAAA-MM-GG) per gli autori. */
export function chronoYearOf(raw: { a?: number; nas?: number | string }): number | undefined {
  if (typeof raw.a === 'number') return raw.a;
  if (typeof raw.nas === 'number') return raw.nas;
  if (typeof raw.nas === 'string') {
    const year = parseInt(raw.nas.split('-')[0], 10);
    return Number.isFinite(year) ? year : undefined;
  }
  return undefined;
}

/** Le carte possibili per un livello: voci con l'anno e abbastanza note per quel livello. Un codice una sola volta. */
export function chronoPool<T extends { id: string; lv: number; a?: number; nas?: number | string }>(items: T[], level: ChronoLevel): ChronoEntry[] {
  const maxLevel = CHRONO_MAX_FAME_LEVEL[level];
  const out: ChronoEntry[] = [];
  const seen = new Set<string>();
  for (const item of items) {
    const year = chronoYearOf(item);
    if (year === undefined || item.lv > maxLevel || seen.has(item.id)) continue;
    seen.add(item.id);
    out.push({ id: item.id, year });
  }
  return out;
}

const shuffle = <T,>(items: T[]): T[] => {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

/** Primo indice con anno >= `year` in un elenco ordinato per anno. */
function lowerBound(sorted: ChronoEntry[], year: number): number {
  let lo = 0;
  let hi = sorted.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (sorted[mid].year < year) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/**
 * Un round: 4 carte con distanze tra un anno e il successivo nella fascia del livello. `exclude` sono codici da non usare
 * (gia' usciti). Restituisce null solo se con quei dati non si riesce a comporne nessuno.
 */
export function createChronoRound(pool: ChronoEntry[], level: ChronoLevel, exclude?: ReadonlySet<string>): ChronoRound | null {
  const usable = pool.filter((entry) => !exclude?.has(entry.id)).sort((a, b) => a.year - b.year || (a.id < b.id ? -1 : 1));
  if (usable.length < CHRONO_CARDS) return null;
  const { min, max } = CHRONO_GAPS[level];
  const eras = ERA_STARTS.map((from, i) => usable.filter((e) => e.year >= from && e.year < (ERA_STARTS[i + 1] ?? Infinity))).filter((list) => list.length > 0);

  for (let attempt = 0; attempt < ATTEMPTS_PER_ROUND; attempt += 1) {
    // Nei primi tentativi si sceglie prima l'epoca; negli ultimi si parte da una carta qualsiasi.
    const startPool = attempt < ATTEMPTS_PER_ROUND * 0.75 ? eras[Math.floor(rand() * eras.length)] : usable;
    const chain = [startPool[Math.floor(rand() * startPool.length)]];
    while (chain.length < CHRONO_CARDS) {
      const last = chain[chain.length - 1];
      const from = lowerBound(usable, last.year + min);
      const to = lowerBound(usable, last.year + max + 1);
      if (to <= from) break;
      chain.push(usable[from + Math.floor(rand() * (to - from))]);
    }
    if (chain.length < CHRONO_CARDS) continue;
    const solution = chain.map((entry) => entry.id);
    let cards = shuffle(chain);
    while (cards.every((card, i) => card.id === solution[i])) cards = shuffle(chain);
    return { level, cards, solution };
  }
  return null;
}

/** Quante domande ha una partita e quante di ogni livello: mai tutte facili o tutte difficili. */
export const CHRONO_GAME_LENGTH = 10;
export const CHRONO_MIX: Record<ChronoLevel, number> = { veryEasy: 2, easy: 3, medium: 3, hard: 2 };

/**
 * Una partita di 10 round per un tipo (libri, autori o personaggi): livelli mescolati secondo CHRONO_MIX, in ordine casuale,
 * senza mai ripetere una carta nella stessa partita. `items` sono le voci dei dati di quel tipo (con `id`, `lv` e `a` o `nas`);
 * `exclude` sono codici da evitare (per esempio quelli visti di recente).
 * Se un livello non riesce a comporre un round se ne prova un altro, cosi' la partita ha sempre 10 round se i dati bastano.
 */
export function createChronoGame<T extends { id: string; lv: number; a?: number; nas?: number | string }>(
  items: T[], exclude?: ReadonlySet<string>,
): ChronoRound[] {
  const levels = shuffle(CHRONO_LEVELS.flatMap((level) => Array<ChronoLevel>(CHRONO_MIX[level]).fill(level)));
  const pools = new Map<ChronoLevel, ChronoEntry[]>(CHRONO_LEVELS.map((level) => [level, chronoPool(items, level)]));
  const used = new Set<string>(exclude ?? []);
  const rounds: ChronoRound[] = [];
  for (const wanted of levels) {
    // Prima il livello voluto, poi gli altri dal piu' vicino.
    const order = [wanted, ...CHRONO_LEVELS.filter((l) => l !== wanted).sort((a, b) => Math.abs(CHRONO_LEVELS.indexOf(a) - CHRONO_LEVELS.indexOf(wanted)) - Math.abs(CHRONO_LEVELS.indexOf(b) - CHRONO_LEVELS.indexOf(wanted)))];
    for (const level of order) {
      const round = createChronoRound(pools.get(level) ?? [], level, used);
      if (!round) continue;
      round.solution.forEach((id) => used.add(id));
      rounds.push(round);
      break;
    }
  }
  return rounds;
}

export type ChronoCheck = {
  /** Per ogni posizione del tentativo: la carta e' quella giusta per quel posto. */
  correct: boolean[];
  /** Tutte e 4 al posto giusto. */
  solved: boolean;
};

/** Confronta un ordine (codici, dal piu' antico) con la soluzione: le carte al posto giusto restano bloccate. */
export function checkChronoGuess(solution: string[], guess: string[]): ChronoCheck {
  const correct = solution.map((id, i) => guess[i] === id);
  return { correct, solved: guess.length === solution.length && correct.every(Boolean) };
}

/** Punti di un round risolto al tentativo `attempt` (da 1 a 4); 0 se non risolto o oltre i tentativi. */
export function chronoPoints(attempt: number): number {
  return Number.isInteger(attempt) && attempt >= 1 && attempt <= CHRONO_MAX_ATTEMPTS ? CHRONO_POINTS[attempt - 1] : 0;
}

/** Un round conta come "corretto" per missioni e sfida del giorno se risolto entro i tentativi; per la precisione solo al primo. */
export const chronoCountsAsCorrect = (solvedAtAttempt: number | null): boolean => solvedAtAttempt !== null && solvedAtAttempt >= 1 && solvedAtAttempt <= CHRONO_MAX_ATTEMPTS;
export const chronoCountsAsAccurate = (solvedAtAttempt: number | null): boolean => solvedAtAttempt === 1;

/** Aiuto 50/50: due carte (a caso) di cui mostrare l'anno. */
export function pickChronoReveal(round: ChronoRound, count = 2): string[] {
  return shuffle(round.cards).slice(0, count).map((card) => card.id);
}

/** Aiuto Risposta: una carta non ancora al posto giusto, con la sua posizione, da bloccare. Null se sono tutte a posto. */
export function pickChronoLock(round: ChronoRound, current: string[]): { position: number; id: string } | null {
  const wrong = round.solution.map((id, position) => ({ id, position })).filter(({ id, position }) => current[position] !== id);
  return wrong.length ? wrong[Math.floor(rand() * wrong.length)] : null;
}

/** L'anno come testo: gli anni prima di Cristo con a.C. nella lingua dell'app. */
export const formatChronoYear = (year: number, locale: SupportedLocale): string => (year < 0 ? `${-year} ${BOOK_BC[locale]}` : String(year));
