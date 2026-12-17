/**
 * Dati dei libri (repository storia-data): voci con chiavi corte, testi degli indizi, risposte sbagliate e giri di domande.
 * Le voci sono autori, libri e personaggi; i nomi stanno nell'ordine [en, it, es, fr, de] e un nome vuoto vale l'inglese.
 */
import type { SupportedLocale } from '../i18n/locales';
import { BOOK_BC, BOOK_CLUE } from '../i18n/bookCopy';
import { PEOPLE_MIX, TIER_POINTS } from './fameMix';
import { rand } from './rng';
import { pickUnseen } from '../services/seenItems';

export type BookKind = 'author' | 'book' | 'character';
/** Voce come pubblicata in storia-data: i = codice Wikidata, l = pagine Wikipedia, lv = livello (1 facile, 2 medio, 3 difficile). */
export type RawBook = {
  i: string; l: number; lv: 1 | 2 | 3; n: string[];
  /** Autori: nazionalita', nascita (anno o AAAA-MM-GG), luogo di nascita, generi, opere famose, premi, corrente. */
  naz?: string[]; nas?: number | string; luo?: string[]; ope?: string[]; pre?: string[]; cor?: string[];
  /** Libri e personaggi: autore, anno, generi. Libri: personaggi, lingua, ambientazione, incipit. Personaggi: titolo, mestiere. */
  aut?: string[]; a?: number; gen?: string[]; per?: string[]; lin?: string[]; amb?: string[]; inc?: Record<string, string>; tit?: string[]; mes?: string[];
};
export type BookNames = Record<string, string[]>;
export type BookItem = RawBook & { id: string; kind: BookKind; tier: 0 | 1 | 2; points: number; clueCount: number };
export type BookDataset = { items: Record<BookKind, BookItem[]>; byId: Record<BookKind, Map<string, BookItem>>; names: BookNames };
export type BookClue = { icon: string; label: string; value: string };

export const ROUND_LENGTH = 10;
export const OPTIONS = 6;
const BASE_POINTS = 100;
/** Al massimo tante voci dello stesso gruppo (nazionalita' dell'autore, autore del libro) in un giro. */
const MAX_PER_GROUP: Record<BookKind, number> = { author: 3, book: 2, character: 2 };
/** Indizi minimi perche' una voce possa uscire. */
const MIN_CLUES: Record<BookKind, number> = { author: 4, book: 3, character: 3 };
const LANG_INDEX: Record<SupportedLocale, number> = { en: 0, it: 1, es: 2, fr: 3, de: 4 };

const shuffle = <T,>(items: T[]): T[] => {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

export const pickName = (names: string[] | undefined, locale: SupportedLocale): string => (names ? names[LANG_INDEX[locale]] || names[0] || '' : '');
export const nameOfRef = (names: BookNames, id: string, locale: SupportedLocale): string => pickName(names[id], locale);

/** Mentre si contano gli indizi il testo non serve: formattare le date, ripetuto migliaia di volte, sui telefoni e' lento. */
let countingClues = false;

const fmtYear = (year: number, locale: SupportedLocale): string => (year < 0 ? `${-year} ${BOOK_BC[locale]}` : String(year));
const fmtBorn = (value: number | string, locale: SupportedLocale): string => {
  if (typeof value === 'number') return fmtYear(value, locale);
  if (countingClues) return value;
  const [y, m, d] = value.split('-').map(Number);
  try { return new Date(y, m - 1, d).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' }); } catch { return value; }
};

/** Gli indizi dal piu' difficile al piu' facile; quelli senza dato nella voce non ci sono (l'ultimo e' il piu' facile). */
export function getBookClues(item: BookItem, data: BookDataset, locale: SupportedLocale): BookClue[] {
  const nm = (id: string) => nameOfRef(data.names, id, locale);
  const list = (ids: string[] | undefined, max = 3) => (ids ?? []).slice(0, max).map(nm).filter(Boolean).join(' / ');
  const clues: BookClue[] = [];
  const add = (icon: string, label: string, value: string | undefined) => { if (value) clues.push({ icon, label, value }); };
  if (item.kind === 'author') {
    if (item.pre?.length) add('🏅', BOOK_CLUE.awards[locale], list(item.pre));
    else add('🎭', BOOK_CLUE.movement[locale], list(item.cor));
    add('🏷️', BOOK_CLUE.genre[locale], list(item.gen));
    if (item.nas !== undefined) add('📅', BOOK_CLUE.born[locale], fmtBorn(item.nas, locale));
    add('📍', BOOK_CLUE.birthplace[locale], list(item.luo, 1));
    add('🌍', BOOK_CLUE.nationality[locale], list(item.naz, 2));
    add('📚', BOOK_CLUE.works[locale], list(item.ope));
  } else if (item.kind === 'book') {
    add('🗺️', BOOK_CLUE.setting[locale], list(item.amb, 2));
    add('🗣️', BOOK_CLUE.language[locale], list(item.lin, 2));
    add('🏷️', BOOK_CLUE.genre[locale], list(item.gen));
    if (item.a !== undefined) add('📅', BOOK_CLUE.year[locale], fmtYear(item.a, locale));
    add('👥', BOOK_CLUE.characters[locale], list(item.per));
    add('✍️', BOOK_CLUE.author[locale], list(item.aut, 2));
  } else {
    add('💼', BOOK_CLUE.occupation[locale], list(item.mes, 2));
    add('🏷️', BOOK_CLUE.genre[locale], list(item.gen));
    if (item.a !== undefined) add('📅', BOOK_CLUE.year[locale], fmtYear(item.a, locale));
    add('📖', BOOK_CLUE.title[locale], list(item.tit, 1));
    add('✍️', BOOK_CLUE.author[locale], list(item.aut, 2));
  }
  return clues;
}

/** Quanti indizi ha una voce, senza formattare le date. */
function countBookClues(item: BookItem, data: BookDataset): number {
  countingClues = true;
  try { return getBookClues(item, data, 'en').length; } finally { countingClues = false; }
}

/** Moltiplicatori dei punti per numero di indizio svelato (sempre un valore per ogni indizio, al massimo 6). */
export function clueMultipliers(count: number): number[] {
  if (count >= 6) return [1, 0.8, 0.6, 0.45, 0.3, 0.2];
  if (count === 5) return [1, 0.8, 0.6, 0.4, 0.2];
  if (count === 4) return [1, 0.75, 0.5, 0.25];
  return [1, 0.6, 0.3];
}

export type BookFiles = { autori: RawBook[]; libri: RawBook[]; personaggi: RawBook[]; nomi: BookNames };

/** Costruisce i dati senza ancora contare gli indizi di ogni voce (clueCount): e' la parte veloce. */
function createBookDataset(files: BookFiles): BookDataset {
  const make = (kind: BookKind, raw: RawBook[]): BookItem[] => raw.map((r) => {
    const tier = (r.lv - 1) as 0 | 1 | 2;
    return { ...r, id: r.i, kind, tier, points: Math.round(BASE_POINTS * TIER_POINTS[tier]), clueCount: 0 };
  });
  return {
    items: { author: make('author', files.autori), book: make('book', files.libri), character: make('character', files.personaggi) },
    byId: { author: new Map(), book: new Map(), character: new Map() },
    names: files.nomi,
  };
}

/**
 * Costruisce i dati a piccoli pezzi: dopo circa 12 ms di lavoro cede il controllo, cosi' sul telefono i pulsanti
 * e le schermate restano utilizzabili mentre i dati si preparano.
 */
export async function buildBookDatasetAsync(files: BookFiles): Promise<BookDataset> {
  const pause = () => new Promise<void>((resolve) => setTimeout(resolve, 0));
  await pause();
  const data = createBookDataset(files);
  await pause();
  let sliceStart = Date.now();
  for (const kind of Object.keys(data.items) as BookKind[]) {
    for (const item of data.items[kind]) {
      data.byId[kind].set(item.id, item);
      item.clueCount = countBookClues(item, data);
      if (Date.now() - sliceStart > 12) { await pause(); sliceStart = Date.now(); }
    }
  }
  return data;
}

const normalName = (item: BookItem): string => (item.n[0] ?? '').trim().toLowerCase();
const nameKeys = (item: BookItem): string[] => item.n.filter(Boolean).map((n) => n.trim().toLowerCase());
/** Il gruppo di una voce: la nazionalita' dell'autore, l'autore di un libro o di un personaggio. */
const groupOf = (item: BookItem): string => (item.kind === 'author' ? item.naz?.[0] : item.aut?.[0]) ?? '';
/** Per le risposte sbagliate: autori della stessa nazionalita', libri e personaggi dello stesso genere. */
const similarKey = (item: BookItem): string => (item.kind === 'author' ? item.naz?.[0] : item.gen?.[0]) ?? '';

/** Risposte sbagliate: voci dello stesso tipo, prima simili (stessa nazionalita' o genere) e della stessa fascia; mai due con lo stesso nome. */
export function pickBookDistractors(item: BookItem, data: BookDataset): BookItem[] {
  const pool = data.items[item.kind];
  const key = similarKey(item);
  const chosen: BookItem[] = [];
  const used = new Set<string>(nameKeys(item));
  const add = (candidates: BookItem[], max: number) => {
    let added = 0;
    for (const candidate of shuffle(candidates)) {
      if (chosen.length >= OPTIONS - 1 || added >= max) return;
      if (candidate.id === item.id || nameKeys(candidate).some((k) => used.has(k))) continue;
      nameKeys(candidate).forEach((k) => used.add(k));
      chosen.push(candidate);
      added += 1;
    }
  };
  const near = (c: BookItem) => Math.abs(c.tier - item.tier) <= 1;
  if (key) add(pool.filter((c) => similarKey(c) === key && near(c)), 3);
  add(pool.filter(near), OPTIONS);
  add(pool, OPTIONS);
  return chosen;
}

export type BookQuestion = { item: BookItem; options: BookItem[] };

/** Un giro di 10 domande: fasce dosate, al massimo 2-3 voci per gruppo, mai due voci con lo stesso nome. */
export function createBookRound(kind: BookKind, data: BookDataset): BookQuestion[] {
  const usable = data.items[kind].filter((item) => item.clueCount >= MIN_CLUES[kind]);
  const quotas = PEOPLE_MIX.flatMap((share, tier) => Array<number>(Math.round(share * ROUND_LENGTH)).fill(tier)).slice(0, ROUND_LENGTH);
  while (quotas.length < ROUND_LENGTH) quotas.push(0);
  const perGroup = new Map<string, number>();
  const names = new Set<string>();
  const round: BookItem[] = [];
  for (const tier of shuffle(quotas)) {
    const free = (item: BookItem) => (perGroup.get(groupOf(item)) ?? 0) < MAX_PER_GROUP[kind] && !names.has(normalName(item));
    let pool = usable.filter((item) => item.tier === tier && free(item));
    if (pool.length === 0) pool = usable.filter(free);
    if (pool.length === 0) pool = usable.filter((item) => !names.has(normalName(item)) && !round.includes(item));
    const [pick] = pickUnseen(kind, pool, 1, shuffle);
    if (!pick) continue;
    perGroup.set(groupOf(pick), (perGroup.get(groupOf(pick)) ?? 0) + 1);
    names.add(normalName(pick));
    round.push(pick);
  }
  return round.map((item) => ({ item, options: shuffle([item, ...pickBookDistractors(item, data)]) }));
}
