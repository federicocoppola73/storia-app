import type { SupportedLocale } from './locales';

/** Testi dei quiz su autori, libri e personaggi (le lingue sono nell'ordine it, en, es, fr, de). */
type L = Record<SupportedLocale, string>;
const l = (it: string, en: string, es: string, fr: string, de: string): L => ({ it, en, es, fr, de });

export const BOOK_QUESTION = {
  author: l('Di quale scrittore si tratta?', 'Which author is it?', '¿De qué escritor se trata?', 'De quel écrivain s’agit-il ?', 'Um welchen Autor geht es?'),
  book: l('Di quale libro si tratta?', 'Which book is it?', '¿De qué libro se trata?', 'De quel livre s’agit-il ?', 'Um welches Buch geht es?'),
  character: l('Di quale personaggio si tratta?', 'Which character is it?', '¿De qué personaje se trata?', 'De quel personnage s’agit-il ?', 'Um welche Figur geht es?'),
} as const;

export const BOOK_LOADING = l(
  'Preparo le domande…\nLa prima volta può richiedere qualche secondo.',
  'Preparing the questions…\nThe first time can take a few seconds.',
  'Preparando las preguntas…\nLa primera vez puede tardar unos segundos.',
  'Préparation des questions…\nLa première fois, cela peut prendre quelques secondes.',
  'Die Fragen werden vorbereitet …\nBeim ersten Mal kann es einige Sekunden dauern.',
);
export const BOOK_UNAVAILABLE = l(
  'I dati sui libri non sono ancora disponibili. Connettiti a internet e riprova.',
  'Book data is not available yet. Connect to the internet and try again.',
  'Los datos de libros aún no están disponibles. Conéctate a internet e inténtalo de nuevo.',
  'Les données sur les livres ne sont pas encore disponibles. Connecte-toi à internet et réessaie.',
  'Die Buchdaten sind noch nicht verfügbar. Verbinde dich mit dem Internet und versuche es erneut.',
);

export const BOOK_CLUE = {
  awards: l('Premi', 'Awards', 'Premios', 'Prix', 'Auszeichnungen'),
  movement: l('Corrente', 'Movement', 'Corriente', 'Mouvement', 'Strömung'),
  genre: l('Genere', 'Genre', 'Género', 'Genre', 'Gattung'),
  born: l('Nascita', 'Born', 'Nacimiento', 'Naissance', 'Geboren'),
  birthplace: l('Luogo di nascita', 'Birthplace', 'Lugar de nacimiento', 'Lieu de naissance', 'Geburtsort'),
  nationality: l('Nazionalità', 'Nationality', 'Nacionalidad', 'Nationalité', 'Nationalität'),
  works: l('Opere famose', 'Famous works', 'Obras famosas', 'Œuvres célèbres', 'Bekannte Werke'),
  setting: l('Ambientazione', 'Setting', 'Ambientación', 'Cadre', 'Schauplatz'),
  language: l('Lingua', 'Language', 'Idioma', 'Langue', 'Sprache'),
  year: l('Anno', 'Year', 'Año', 'Année', 'Jahr'),
  characters: l('Personaggi', 'Characters', 'Personajes', 'Personnages', 'Figuren'),
  author: l('Autore', 'Author', 'Autor', 'Auteur', 'Autor'),
  occupation: l('Mestiere', 'Occupation', 'Oficio', 'Métier', 'Beruf'),
  title: l('Libro', 'Book', 'Libro', 'Livre', 'Buch'),
} as const;

export const BOOK_BC = l('a.C.', 'BC', 'a. C.', 'av. J.-C.', 'v. Chr.');
