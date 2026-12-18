import type { SupportedLocale } from '../i18n/locales';
import type { Localized } from './challenges';
import { WORLD_FACTS, type WorldFact } from './todayInWorld';
import { DAILY_FACTS, type DailyFact } from './dailyFacts';
import OGGI from './oggi.json';
import { getFacts } from '../services/factsData';

/**
 * "Accadde oggi": il fatto del giorno dipende dalla data del calendario, non da un contatore.
 * Per ogni giorno si usa, in ordine: il fatto scritto a mano, poi uno dei fatti di oggi.json (generato da
 * storia-data/tools/genera_oggi.py), poi il giorno piu' vicino che ne ha uno.
 */
type Kind = 'n' | 'm' | 'b' | 'e';   // nasce, muore, inizio di guerra o battaglia, evento
export type Auto = { y: number; k: Kind; q: string; n: Partial<Record<SupportedLocale, string>> };

export type AutoFacts = Record<string, Auto[]>;
const BUNDLED_AUTO = OGGI as unknown as AutoFacts;
/** Fatti scaricati se ci sono, altrimenti quelli inclusi nell'app. */
const autoFacts = (): AutoFacts => getFacts()?.auto ?? BUNDLED_AUTO;
const handFacts = (): WorldFact[] => getFacts()?.hand ?? WORLD_FACTS;
const dailyFacts = (): DailyFact[] => getFacts()?.daily ?? DAILY_FACTS;
const LANGS: SupportedLocale[] = ['it', 'en', 'es', 'fr', 'de'];

const MONTHS: Record<SupportedLocale, string[]> = {
  it: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
};

export function yearText(y: number, l: SupportedLocale): string {
  if (y > 0) return String(y);
  const a = String(-y);
  return { it: `${a} a.C.`, en: `${a} BC`, es: `${a} a. C.`, fr: `${a} av. J.-C.`, de: `${a} v. Chr.` }[l];
}

export function dateText(y: number, m: number, d: number, l: SupportedLocale): string {
  const mese = MONTHS[l][m - 1];
  const yy = yearText(y, l);
  switch (l) {
    case 'it': return `${d === 1 ? '1°' : d} ${mese} ${yy}`;
    case 'en': return `${mese} ${d}, ${yy}`;
    case 'es': return `${d} de ${mese} de ${yy}`;
    case 'fr': return `${d === 1 ? '1er' : d} ${mese} ${yy}`;
    default: return `${d}. ${mese} ${yy}`;
  }
}

const TITLE: Record<'n' | 'm', Record<SupportedLocale, (n: string) => string>> = {
  n: { it: n => `Nasce ${n}`, en: n => `${n} is born`, es: n => `Nace ${n}`, fr: n => `Naissance de ${n}`, de: n => `${n} wird geboren` },
  m: { it: n => `Muore ${n}`, en: n => `${n} dies`, es: n => `Muere ${n}`, fr: n => `Mort de ${n}`, de: n => `${n} stirbt` },
};
const VERB: Record<'n' | 'm', Record<SupportedLocale, (n: string) => string>> = {
  n: { it: n => `nasce ${n}`, en: n => `${n} is born`, es: n => `nace ${n}`, fr: n => `naît ${n}`, de: n => `wird ${n} geboren` },
  m: { it: n => `muore ${n}`, en: n => `${n} dies`, es: n => `muere ${n}`, fr: n => `meurt ${n}`, de: n => `stirbt ${n}` },
};

function nameOf(a: Auto, l: SupportedLocale): string {
  return a.n[l] ?? a.n.en ?? a.q;
}

/** Titolo e testo di un fatto automatico, in una lingua. */
function autoText(a: Auto, m: number, d: number, l: SupportedLocale): { title: string; text: string } {
  const n = nameOf(a, l);
  const when = dateText(a.y, m, d, l);
  if (a.k === 'n' || a.k === 'm') {
    const t = TITLE[a.k][l](n);
    const sentence = l === 'en' ? `On ${when}, ${VERB[a.k][l](n)}.`
      : l === 'es' ? `El ${when}, ${VERB[a.k][l](n)}.`
      : l === 'de' ? `Am ${when} ${VERB[a.k][l](n)}.`
      : `Le ${when}, ${VERB[a.k][l](n)}.`.replace(/^Le /, l === 'it' ? (d === 8 || d === 11 ? 'L’' : 'Il ') : 'Le ');
    return { title: t, text: sentence };
  }
  return { title: n, text: `${when}: ${n}.` };
}

const keyOf = (m: number, d: number) => `${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
const dayIndex = (m: number, d: number) => Math.round((Date.UTC(2000, m - 1, d) - Date.UTC(2000, 0, 1)) / 86400000);   // 2000 e' bisestile

function mdOfEventDate(s: string): string {
  return s.slice(-5);   // AAAA-MM-GG o -AAAA-MM-GG
}

/** Giorno piu' vicino (nell'anno circolare) che ha almeno un fatto. */
function nearestKey(m: number, d: number, has: (k: string) => boolean): string | null {
  const base = dayIndex(m, d);
  for (let delta = 0; delta <= 183; delta++) {
    for (const sign of delta === 0 ? [1] : [-1, 1]) {
      const t = new Date(Date.UTC(2000, 0, 1 + ((base + sign * delta) % 366 + 366) % 366));
      const k = keyOf(t.getUTCMonth() + 1, t.getUTCDate());
      if (has(k)) return k;
    }
  }
  return null;
}

function pickAuto(k: string, year: number): { a: Auto; m: number; d: number } | null {
  const list = autoFacts()[k];
  if (!list?.length) return null;
  const [m, d] = k.split('-').map(Number);
  return { a: list[year % list.length], m, d };
}

function localizedAuto(a: Auto, m: number, d: number): WorldFact {
  const title = {} as Localized;
  const text = {} as Localized;
  for (const l of LANGS) {
    const t = autoText(a, m, d, l);
    title[l] = t.title;
    text[l] = t.text;
  }
  return { year: a.y, md: keyOf(m, d), title, text };
}

/** "Oggi nel mondo": il fatto del giorno del calendario. */
export function pickFactOfTheDay(now: Date = new Date()): WorldFact {
  const m = now.getMonth() + 1, d = now.getDate(), year = now.getFullYear();
  const hand = handFacts(), auto = autoFacts();
  const has = (k: string) => hand.some(f => f.md === k) || !!auto[k]?.length;
  const k = has(keyOf(m, d)) ? keyOf(m, d) : nearestKey(m, d, has);
  if (k) {
    const hs = hand.filter(f => f.md === k);
    if (hs.length) return hs[year % hs.length];
    const au = pickAuto(k, year);
    if (au) return localizedAuto(au.a, au.m, au.d);
  }
  return hand.find(f => f.md) ?? hand[0] ?? WORLD_FACTS[0];
}

/** Un fatto scritto a mano ("Oggi nel mondo") in forma di fatto del premio (il premio mostra solo italiano e inglese). */
function handAsDaily(f: WorldFact): DailyFact {
  const sign = f.year < 0 ? '-' : '';
  return {
    id: `mano-${f.md}-${f.year}`,
    category: 'event',
    eventDate: `${sign}${String(Math.abs(f.year)).padStart(4, '0')}-${f.md}`,
    title: f.title.it, titleEn: f.title.en, description: f.text.it, descriptionEn: f.text.en,
    sourceUrl: '',
  };
}

/**
 * Fatto del premio giornaliero per una data (mese 1-12, giorno 1-31).
 * Pesca tra i fatti del premio e quelli scritti a mano di quel giorno; l'indice e' spostato di uno rispetto alla home,
 * cosi' nello stesso giorno premio e "Oggi nel mondo" non mostrano lo stesso fatto.
 */
export function dailyFactForDate(m: number, d: number, year: number): DailyFact {
  const daily = dailyFacts(), hand = handFacts(), auto = autoFacts();
  const has = (k: string) => daily.some(f => mdOfEventDate(f.eventDate) === k) || hand.some(f => f.md === k) || !!auto[k]?.length;
  const k = has(keyOf(m, d)) ? keyOf(m, d) : nearestKey(m, d, has);
  if (k) {
    const hs = [
      ...hand.filter(f => f.md === k).map(handAsDaily),
      ...daily.filter(f => mdOfEventDate(f.eventDate) === k),
    ];
    if (hs.length) return hs[(year + 1) % hs.length];
    const au = pickAuto(k, year);
    if (au) {
      const it = autoText(au.a, au.m, au.d, 'it');
      const en = autoText(au.a, au.m, au.d, 'en');
      const sign = au.a.y < 0 ? '-' : '';
      return {
        id: `auto-${au.a.q}`,
        category: au.a.k === 'n' || au.a.k === 'm' ? 'person' : au.a.k === 'b' ? 'war' : 'event',
        eventDate: `${sign}${String(Math.abs(au.a.y)).padStart(4, '0')}-${keyOf(au.m, au.d)}`,
        title: it.title, titleEn: en.title, description: it.text, descriptionEn: en.text,
        sourceUrl: `https://www.wikidata.org/wiki/${au.a.q}`,
      };
    }
  }
  return daily[0] ?? DAILY_FACTS[0];
}

/** Data leggibile per un eventDate AAAA-MM-GG (anche con anno negativo). */
export function formatEventDate(eventDate: string, l: SupportedLocale): string {
  const neg = eventDate.startsWith('-');
  const [y, m, d] = (neg ? eventDate.slice(1) : eventDate).split('-').map(Number);
  return dateText(neg ? -y : y, m, d, l);
}
