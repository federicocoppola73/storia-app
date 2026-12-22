/**
 * Dati storici (repository storia-data): voci con chiavi corte, testi degli indizi, risposte sbagliate e giri di domande.
 * Le voci sono personaggi, battaglie/guerre ed eventi; i nomi stanno nell'ordine [en, it, es, fr, de] e un nome vuoto vale l'inglese.
 * I tre tipi usano gli identificativi interni dell'app: 'author' = personaggio storico, 'book' = battaglia o guerra, 'character' = evento
 * (sono le modalita' PERSON ID, WAR ID, EVENT ID; i nomi interni restano quelli della base LitMyst per non toccare regole e risultati).
 * Il formato dei file e' descritto in storia-data/tools/pubblica_storia.py.
 */
import type { SupportedLocale } from '../i18n/locales';
import { BOOK_BC, BOOK_CIRCA, BOOK_CLUE, BOOK_DECADE } from '../i18n/bookCopy';
import { PEOPLE_MIX, TIER_POINTS } from './fameMix';
import { rand } from './rng';
import { pickUnseen } from '../services/seenItems';

export type BookKind = 'author' | 'book' | 'character';
/** Una data di Wikidata con la sua precisione: p = 11 giorno, 10 mese, 9 anno, 8 decennio, 7 secolo; c = 1 se "circa"; anni a.C. negativi. */
export type HistDate = { y: number; p: number; m?: number; d?: number; c?: 1 };
/**
 * Voce come pubblicata in storia-data: i = codice Wikidata, l = pagine Wikipedia, lv = livello (1 facile, 2 medio, 3 difficile),
 * t = tipo interno, n = nomi, cr = 1 se la data principale e' precisa almeno all'anno (puo' andare in Cronologia).
 * Gli altri campi sono gli indizi (liste di codici, che si leggono in `names`, oppure date).
 */
export type RawBook = {
  i: string; l: number; lv: 1 | 2 | 3; t: string; n: string[]; cr: 0 | 1;
  /** Personaggi: nascita, morte, luogo di nascita e di morte, professione, cittadinanza, titolo nobiliare, conflitti, causa di morte, opere. */
  na?: HistDate; mo?: HistDate; ln?: string[]; lm?: string[]; pr?: string[]; ci?: string[]; ti?: string[]; co?: string[]; cm?: string[]; op?: string[];
  /** Battaglie ed eventi: inizio (battaglie), data (eventi), fine, luogo, paese, partecipanti, vincitore, parte di, comandanti, causa, conseguenza. */
  in?: HistDate; da?: HistDate; fi?: HistDate; lu?: string[]; pa?: string[]; pt?: string[]; vi?: string[]; pd?: string[]; cd?: string[]; ca?: string[]; cs?: string[];
  /** Coordinate [latitudine, longitudine] e immagine (file di Wikimedia Commons). */
  xy?: [number, number]; im?: string;
};
export type BookNames = Record<string, string[]>;
export type BookItem = RawBook & {
  id: string; kind: BookKind; tier: 0 | 1 | 2; points: number; clueCount: number;
  /** Anno della data principale, solo se e' precisa almeno all'anno (per la Cronologia). */
  year?: number;
};
export type BookDataset = { items: Record<BookKind, BookItem[]>; byId: Record<BookKind, Map<string, BookItem>>; names: BookNames };
export type BookClue = { icon: string; label: string; value: string };

export const ROUND_LENGTH = 10;
export const OPTIONS = 6;
const BASE_POINTS = 100;
/** Al massimo tanti indizi per domanda (ci sono moltiplicatori di punti per sei). */
const MAX_CLUES = 6;
/** Al massimo tante voci dello stesso gruppo (paese del personaggio, guerra della battaglia, paese dell'evento) in un giro. */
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

/**
 * Una data con la sua precisione: "15 marzo 44 a.C.", "marzo 1815", "1492", "anni 1450", con "circa" se e' approssimata.
 * Le date piu' vaghe di un decennio (secoli, millenni) non si usano come indizio: restituisce '' (l'indizio salta).
 */
export function formatHistDate(date: HistDate | undefined, locale: SupportedLocale): string {
  if (!date || date.p < 8) return '';
  const circa = date.c ? `${BOOK_CIRCA[locale]} ` : '';
  if (date.p === 8) {
    const decade = Math.floor(Math.abs(date.y) / 10) * 10;
    return circa + BOOK_DECADE[locale].replace('{d}', `${decade}${date.y < 0 ? ` ${BOOK_BC[locale]}` : ''}`);
  }
  if (date.p === 9 || countingClues || !date.m) return circa + fmtYear(date.y, locale);
  try {
    const day = date.p >= 11 && date.d ? date.d : undefined;
    // Un anno qualsiasi (2000) per leggere il nome del mese nella lingua dell'app; l'anno si aggiunge a mano (vale anche per quelli a.C.).
    const month = new Date(2000, date.m - 1, 1).toLocaleDateString(locale, { month: 'long' });
    const year = fmtYear(date.y, locale);
    const text = locale === 'en' ? (day ? `${month} ${day}, ${year}` : `${month} ${year}`)
      : locale === 'de' ? (day ? `${day}. ${month} ${year}` : `${month} ${year}`)
      : locale === 'es' ? (day ? `${day} de ${month} de ${year}` : `${month} de ${year}`)
      : (day ? `${day} ${month} ${year}` : `${month} ${year}`);
    return circa + text;
  } catch {
    return circa + fmtYear(date.y, locale);
  }
}

type ClueDef = { icon: string; label: string; value: string | undefined; keep: number };

/**
 * Gli indizi dal piu' difficile al piu' facile. Quelli senza dato nella voce non ci sono; se sono piu' di sei restano i sei piu' utili
 * (`keep` alto = da tenere), sempre nell'ordine originale. L'ultimo e' il piu' facile.
 */
export function getBookClues(item: BookItem, data: BookDataset, locale: SupportedLocale): BookClue[] {
  const nm = (id: string) => nameOfRef(data.names, id, locale);
  // Un indizio non deve contenere il nome della risposta (in nessuna lingua): "Miracoli di Gesu'" per Gesu' la rivelerebbe.
  const own = (item.n ?? []).map((x) => x.toLowerCase()).filter((x) => x.length >= 4);
  const spoils = (name: string) => { const low = name.toLowerCase(); return own.some((x) => low.includes(x)); };
  const list = (ids: string[] | undefined, max = 3) => (ids ?? []).map(nm).filter((x) => x && !spoils(x)).slice(0, max).join(' / ');
  const date = (d: HistDate | undefined) => formatHistDate(d, locale);
  const defs: ClueDef[] = [];
  const add = (icon: string, label: string, value: string | undefined, keep: number) => defs.push({ icon, label, value, keep });
  if (item.kind === 'author') {
    add('📜', BOOK_CLUE.works[locale], list(item.op), 6);
    add('⚔️', BOOK_CLUE.conflict[locale], list(item.co), 5);
    add('🕯️', BOOK_CLUE.deathCause[locale], list(item.cm, 2), 3);
    add('👑', BOOK_CLUE.title[locale], list(item.ti, 2), 4);
    add('🪦', BOOK_CLUE.deathPlace[locale], list(item.lm, 1), 2);
    add('📅', BOOK_CLUE.born[locale], date(item.na), 8);
    add('⌛', BOOK_CLUE.died[locale], date(item.mo), 7);
    add('📍', BOOK_CLUE.birthplace[locale], list(item.ln, 1), 2);
    add('🌍', BOOK_CLUE.nationality[locale], list(item.ci, 2), 9);
    add('💼', BOOK_CLUE.occupation[locale], list(item.pr, 2), 10);
  } else if (item.kind === 'book') {
    add('🌍', BOOK_CLUE.country[locale], list(item.pa, 2), 3);
    add('📅', BOOK_CLUE.date[locale], date(item.in), 9);
    add('⌛', BOOK_CLUE.ended[locale], date(item.fi), 2);
    add('📍', BOOK_CLUE.place[locale], list(item.lu, 2), 8);
    add('🏆', BOOK_CLUE.winner[locale], list(item.vi, 2), 6);
    add('🛡️', BOOK_CLUE.participants[locale], list(item.pt, 3), 7);
    add('🎖️', BOOK_CLUE.commanders[locale], list(item.cd, 3), 5);
    add('🔗', BOOK_CLUE.partOf[locale], list(item.pd, 1), 10);
  } else {
    add('🌍', BOOK_CLUE.country[locale], list(item.pa, 2), 3);
    add('📅', BOOK_CLUE.date[locale], date(item.da), 9);
    add('⌛', BOOK_CLUE.ended[locale], date(item.fi), 2);
    add('📍', BOOK_CLUE.place[locale], list(item.lu, 2), 8);
    add('🔥', BOOK_CLUE.cause[locale], list(item.ca, 2), 6);
    add('👥', BOOK_CLUE.participants[locale], list(item.pt, 3), 7);
    add('➡️', BOOK_CLUE.consequence[locale], list(item.cs, 2), 6);
    add('🔗', BOOK_CLUE.partOf[locale], list(item.pd, 1), 10);
  }
  let present = defs.filter((c) => c.value);
  while (present.length > MAX_CLUES) {
    // Si toglie il meno utile (a parita' il piu' vicino all'inizio); l'ultimo, il piu' facile, non si tocca mai.
    let drop = 0;
    for (let k = 1; k < present.length - 1; k += 1) if (present[k].keep < present[drop].keep) drop = k;
    present = present.filter((_, k) => k !== drop);
  }
  return present.map(({ icon, label, value }) => ({ icon, label, value: value as string }));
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

export type BookFiles = { personaggi: RawBook[]; battaglie: RawBook[]; eventi: RawBook[]; nomi: BookNames };

/** Data principale di una voce: nascita del personaggio, inizio della battaglia, data dell'evento. */
const mainDate = (raw: RawBook, kind: BookKind): HistDate | undefined => (kind === 'author' ? raw.na : kind === 'book' ? raw.in : raw.da);

/** Costruisce i dati senza ancora contare gli indizi di ogni voce (clueCount): e' la parte veloce. */
function createBookDataset(files: BookFiles): BookDataset {
  const make = (kind: BookKind, raw: RawBook[]): BookItem[] => raw.map((r) => {
    const tier = (r.lv - 1) as 0 | 1 | 2;
    const date = mainDate(r, kind);
    return {
      ...r, id: r.i, kind, tier, points: Math.round(BASE_POINTS * TIER_POINTS[tier]), clueCount: 0,
      year: r.cr === 1 && date && date.p >= 9 ? date.y : undefined,
    };
  });
  return {
    items: { author: make('author', files.personaggi), book: make('book', files.battaglie), character: make('character', files.eventi) },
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
/** Il gruppo di una voce: il paese del personaggio, la guerra di cui la battaglia fa parte, il paese dell'evento. */
const groupOf = (item: BookItem): string => (item.kind === 'author' ? item.ci?.[0] : item.kind === 'book' ? item.pd?.[0] ?? item.pa?.[0] : item.pa?.[0]) ?? '';
/** Per le risposte sbagliate: voci dello stesso tipo interno (sovrano, condottiero... / battaglia, assedio... / rivoluzione, trattato...). */
const similarKey = (item: BookItem): string => item.t;
/** Epoca approssimativa (blocchi di 250 anni dalla data principale): per scegliere risposte sbagliate dello stesso periodo. */
const eraOf = (item: BookItem): number | undefined => (item.year === undefined ? undefined : Math.floor(item.year / 250));

/**
 * Risposte sbagliate: voci dello stesso tipo di voce, prima dello stesso tipo interno e della stessa epoca e fascia di notorieta',
 * poi simili solo per tipo, poi qualsiasi della stessa fascia; mai due con lo stesso nome.
 */
export function pickBookDistractors(item: BookItem, data: BookDataset): BookItem[] {
  const pool = data.items[item.kind];
  const key = similarKey(item);
  const era = eraOf(item);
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
  if (key && era !== undefined) add(pool.filter((c) => similarKey(c) === key && eraOf(c) === era && near(c)), 2);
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
