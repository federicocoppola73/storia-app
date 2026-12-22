import type { SupportedLocale } from './locales';

/** Testi dei quiz su personaggi, battaglie ed eventi storici (le lingue sono nell'ordine it, en, es, fr, de). */
type L = Record<SupportedLocale, string>;
const l = (it: string, en: string, es: string, fr: string, de: string): L => ({ it, en, es, fr, de });

export const BOOK_QUESTION = {
  author: l('Di quale personaggio storico si tratta?', 'Which historical figure is it?', '¿De qué personaje histórico se trata?', 'De quel personnage historique s’agit-il ?', 'Um welche historische Persönlichkeit geht es?'),
  book: l('Di quale battaglia o guerra si tratta?', 'Which battle or war is it?', '¿De qué batalla o guerra se trata?', 'De quelle bataille ou guerre s’agit-il ?', 'Um welche Schlacht oder welchen Krieg geht es?'),
  character: l('Di quale evento si tratta?', 'Which event is it?', '¿De qué acontecimiento se trata?', 'De quel événement s’agit-il ?', 'Um welches Ereignis geht es?'),
} as const;

export const BOOK_LOADING = l(
  'Preparo le domande…\nLa prima volta può richiedere qualche secondo.',
  'Preparing the questions…\nThe first time can take a few seconds.',
  'Preparando las preguntas…\nLa primera vez puede tardar unos segundos.',
  'Préparation des questions…\nLa première fois, cela peut prendre quelques secondes.',
  'Die Fragen werden vorbereitet …\nBeim ersten Mal kann es einige Sekunden dauern.',
);
export const BOOK_UNAVAILABLE = l(
  'I dati storici non sono ancora disponibili. Connettiti a internet e riprova.',
  'Historical data is not available yet. Connect to the internet and try again.',
  'Los datos históricos aún no están disponibles. Conéctate a internet e inténtalo de nuevo.',
  'Les données historiques ne sont pas encore disponibles. Connecte-toi à internet et réessaie.',
  'Die historischen Daten sind noch nicht verfügbar. Verbinde dich mit dem Internet und versuche es erneut.',
);

export const BOOK_CLUE = {
  // personaggi
  works: l('Opere', 'Works', 'Obras', 'Œuvres', 'Werke'),
  conflict: l('Conflitto', 'Conflict', 'Conflicto', 'Conflit', 'Konflikt'),
  deathCause: l('Causa della morte', 'Cause of death', 'Causa de la muerte', 'Cause du décès', 'Todesursache'),
  title: l('Titolo', 'Title', 'Título', 'Titre', 'Titel'),
  deathPlace: l('Luogo di morte', 'Place of death', 'Lugar de fallecimiento', 'Lieu de décès', 'Sterbeort'),
  born: l('Nascita', 'Born', 'Nacimiento', 'Naissance', 'Geboren'),
  died: l('Morte', 'Died', 'Muerte', 'Décès', 'Gestorben'),
  birthplace: l('Luogo di nascita', 'Birthplace', 'Lugar de nacimiento', 'Lieu de naissance', 'Geburtsort'),
  nationality: l('Paese', 'Country', 'País', 'Pays', 'Land'),
  occupation: l('Professione', 'Occupation', 'Profesión', 'Profession', 'Beruf'),
  // battaglie ed eventi
  country: l('Paese', 'Country', 'País', 'Pays', 'Land'),
  date: l('Data', 'Date', 'Fecha', 'Date', 'Datum'),
  ended: l('Fine', 'Ended', 'Fin', 'Fin', 'Ende'),
  place: l('Luogo', 'Place', 'Lugar', 'Lieu', 'Ort'),
  winner: l('Vincitore', 'Winner', 'Vencedor', 'Vainqueur', 'Sieger'),
  participants: l('Partecipanti', 'Participants', 'Participantes', 'Participants', 'Beteiligte'),
  commanders: l('Comandanti', 'Commanders', 'Comandantes', 'Commandants', 'Befehlshaber'),
  partOf: l('Parte di', 'Part of', 'Parte de', 'Fait partie de', 'Teil von'),
  cause: l('Causa', 'Cause', 'Causa', 'Cause', 'Ursache'),
  consequence: l('Conseguenza', 'Consequence', 'Consecuencia', 'Conséquence', 'Folge'),
} as const;

/** "circa" davanti a una data approssimata e testo di un decennio ({d} = anno iniziale: "anni 1450", "1450s"). */
export const BOOK_CIRCA = l('circa', 'c.', 'h.', 'vers', 'um');
export const BOOK_DECADE = l('anni {d}', '{d}s', 'década de {d}', 'années {d}', '{d}er Jahre');

export const BOOK_BC = l('a.C.', 'BC', 'a. C.', 'av. J.-C.', 'v. Chr.');
