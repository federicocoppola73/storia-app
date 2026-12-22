import type { SupportedLocale } from './locales';

/** Testi della modalita' Cronologia (le lingue sono nell'ordine it, en, es, fr, de). */
type L = Record<SupportedLocale, string>;
const l = (it: string, en: string, es: string, fr: string, de: string): L => ({ it, en, es, fr, de });

export const CHRONO_QUESTION = {
  author: l('Ordina i personaggi per anno di nascita', 'Sort the historical figures by birth year', 'Ordena a los personajes por año de nacimiento', 'Classe les personnages par année de naissance', 'Sortiere die Persönlichkeiten nach Geburtsjahr'),
  book: l('Ordina le battaglie per anno di inizio', 'Sort the battles by the year they began', 'Ordena las batallas por año de inicio', 'Classe les batailles par année de début', 'Sortiere die Schlachten nach Beginn'),
  character: l('Ordina gli eventi per anno', 'Sort the events by year', 'Ordena los acontecimientos por año', 'Classe les événements par année', 'Sortiere die Ereignisse nach Jahr'),
} as const;

export const CHRONO_TEXT = {
  hint: l('Tocca le carte dalla più antica alla più recente', 'Tap the cards from oldest to newest', 'Toca las cartas de la más antigua a la más reciente', 'Touche les cartes de la plus ancienne à la plus récente', 'Tippe die Karten von der ältesten zur neuesten an'),
  attempt: l('Tentativo', 'Attempt', 'Intento', 'Essai', 'Versuch'),
  confirm: l('CONFERMA', 'CONFIRM', 'CONFIRMAR', 'CONFIRMER', 'BESTÄTIGEN'),
  inPlace: l('al posto giusto', 'in the right place', 'en su sitio', 'à la bonne place', 'an der richtigen Stelle'),
  solved: l('ORDINE GIUSTO!', 'RIGHT ORDER!', '¡ORDEN CORRECTO!', 'BON ORDRE !', 'RICHTIGE REIHENFOLGE!'),
  failed: l('TENTATIVI FINITI!', 'OUT OF ATTEMPTS!', '¡SIN INTENTOS!', 'PLUS D’ESSAIS !', 'KEINE VERSUCHE MEHR!'),
  failedDetail: l('Ecco l’ordine giusto', 'Here is the right order', 'Este es el orden correcto', 'Voici le bon ordre', 'So ist es richtig'),
  oldest: l('PIÙ ANTICA', 'OLDEST', 'MÁS ANTIGUA', 'PLUS ANCIENNE', 'ÄLTESTE'),
  newest: l('PIÙ RECENTE', 'NEWEST', 'MÁS RECIENTE', 'PLUS RÉCENTE', 'NEUESTE'),
} as const;

export const CHRONO_LEVEL = {
  veryEasy: l('FACILISSIMO', 'VERY EASY', 'MUY FÁCIL', 'TRÈS FACILE', 'SEHR LEICHT'),
  easy: l('FACILE', 'EASY', 'FÁCIL', 'FACILE', 'LEICHT'),
  medium: l('MEDIO', 'MEDIUM', 'MEDIO', 'MOYEN', 'MITTEL'),
  hard: l('DIFFICILE', 'HARD', 'DIFÍCIL', 'DIFFICILE', 'SCHWER'),
} as const;
