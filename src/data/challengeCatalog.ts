import type { SupportedLocale } from '../i18n/locales';
import type { DailyChallenge, Localized, Mission, MissionIcon, MissionMetric, QuizMode } from './challenges';

/**
 * Catalogue of daily challenges and weekly missions.
 * The challenge of the day and the missions of the week are picked from this catalogue
 * by the date alone, so every player sees the same ones and nothing has to be updated by hand.
 * To add a challenge, add a line to DAILY_TEMPLATES / WEEKLY_TEMPLATES.
 * Rewards must stay between 1 and 100 XP (firestore.rules).
 */

const LOCALES: SupportedLocale[] = ['it', 'en', 'es', 'fr', 'de'];
const forEachLocale = (fn: (l: SupportedLocale) => string): Localized => Object.fromEntries(LOCALES.map((l) => [l, fn(l)])) as Localized;

// ---------------------------------------------------------------------------
// Conditions
// ---------------------------------------------------------------------------
export type ChallengeCondition = { minCorrect?: number; minPoints?: number; noHints?: boolean };
export type RoundOutcome = { correctAnswers: number; points: number; hintsUsed: number };

export function meetsCondition(c: ChallengeCondition, r: RoundOutcome): boolean {
  return (c.minCorrect == null || r.correctAnswers >= c.minCorrect)
    && (c.minPoints == null || r.points >= c.minPoints)
    && (!c.noHints || r.hintsUsed === 0);
}

const CONDITION_TEXT = {
  correct: {
    it: (n: number) => `Almeno ${n} risposte corrette`, en: (n: number) => `At least ${n} correct answers`,
    es: (n: number) => `Al menos ${n} respuestas correctas`, fr: (n: number) => `Au moins ${n} bonnes réponses`,
    de: (n: number) => `Mindestens ${n} richtige Antworten`,
  },
  perfect: { it: 'Round perfetto: 10 su 10', en: 'Perfect round: 10 out of 10', es: 'Ronda perfecta: 10 de 10', fr: 'Manche parfaite : 10 sur 10', de: 'Perfekte Runde: 10 von 10' },
  points: {
    it: (n: number) => `Almeno ${n} punti`, en: (n: number) => `At least ${n} points`, es: (n: number) => `Al menos ${n} puntos`,
    fr: (n: number) => `Au moins ${n} points`, de: (n: number) => `Mindestens ${n} Punkte`,
  },
  noHints: { it: 'Senza aiuti', en: 'No hints', es: 'Sin ayudas', fr: 'Sans aides', de: 'Ohne Hilfen' },
} as const;

export function conditionText(c: ChallengeCondition, locale: SupportedLocale): string {
  const parts: string[] = [];
  if (c.minCorrect != null) parts.push(c.minCorrect >= 10 ? CONDITION_TEXT.perfect[locale] : CONDITION_TEXT.correct[locale](c.minCorrect));
  if (c.minPoints != null) parts.push(CONDITION_TEXT.points[locale](c.minPoints));
  if (c.noHints) parts.push(CONDITION_TEXT.noHints[locale]);
  return parts.join(' · ');
}

const SHORT_TEXT = {
  correct: { it: (n: number) => `${n}+ corrette`, en: (n: number) => `${n}+ correct`, es: (n: number) => `${n}+ aciertos`, fr: (n: number) => `${n}+ bonnes`, de: (n: number) => `${n}+ richtige` },
  points: { it: (n: number) => `${n}+ punti`, en: (n: number) => `${n}+ pts`, es: (n: number) => `${n}+ pts`, fr: (n: number) => `${n}+ pts`, de: (n: number) => `${n}+ Pkt.` },
} as const;

/** Compact version of conditionText for one-line spots. */
export function conditionTextShort(c: ChallengeCondition, locale: SupportedLocale): string {
  const parts: string[] = [];
  if (c.minCorrect != null) parts.push(c.minCorrect >= 10 ? '10/10' : SHORT_TEXT.correct[locale](c.minCorrect));
  if (c.minPoints != null) parts.push(SHORT_TEXT.points[locale](c.minPoints));
  if (c.noHints) parts.push(CONDITION_TEXT.noHints[locale]);
  return parts.join(' · ');
}

// ---------------------------------------------------------------------------
// Daily challenges
// ---------------------------------------------------------------------------
export type DailyTemplate = { id: string; mode: QuizMode; condition: ChallengeCondition; rewardXp: number };

/** Premi della sfida del giorno per livello di difficolta (restano sotto il terzo posto del torneo settimanale, 50 XP). */
export const DAILY_REWARD_XP = { easy: 15, medium: 20, hard: 25 } as const;

export const DAILY_TEMPLATES: DailyTemplate[] = [
  { id: 'author-7', mode: 'author', condition: { minCorrect: 7 }, rewardXp: DAILY_REWARD_XP.easy },
  { id: 'author-5-nohints', mode: 'author', condition: { minCorrect: 5, noHints: true }, rewardXp: DAILY_REWARD_XP.medium },
  { id: 'author-9', mode: 'author', condition: { minCorrect: 9 }, rewardXp: DAILY_REWARD_XP.hard },
  { id: 'book-7', mode: 'book', condition: { minCorrect: 7 }, rewardXp: DAILY_REWARD_XP.easy },
  { id: 'book-5-nohints', mode: 'book', condition: { minCorrect: 5, noHints: true }, rewardXp: DAILY_REWARD_XP.medium },
  { id: 'book-9', mode: 'book', condition: { minCorrect: 9 }, rewardXp: DAILY_REWARD_XP.hard },
  { id: 'character-7', mode: 'character', condition: { minCorrect: 7 }, rewardXp: DAILY_REWARD_XP.easy },
  { id: 'character-5-nohints', mode: 'character', condition: { minCorrect: 5, noHints: true }, rewardXp: DAILY_REWARD_XP.medium },
  { id: 'character-9', mode: 'character', condition: { minCorrect: 9 }, rewardXp: DAILY_REWARD_XP.hard },
  { id: 'author-points', mode: 'author', condition: { minCorrect: 6, minPoints: 900 }, rewardXp: DAILY_REWARD_XP.medium },
  { id: 'book-perfect', mode: 'book', condition: { minCorrect: 10 }, rewardXp: DAILY_REWARD_XP.hard },
];

const DAILY_TITLES: Record<QuizMode, Localized> = {
  author: { it: 'Indovina il personaggio storico', en: 'Guess the historical figure', es: 'Adivina el personaje histórico', fr: 'Devine le personnage historique', de: 'Errate die historische Persönlichkeit' },
  book: { it: 'Riconosci le battaglie', en: 'Spot the battles', es: 'Reconoce las batallas', fr: 'Reconnais les batailles', de: 'Erkenne die Schlachten' },
  character: { it: 'Riconosci gli eventi', en: 'Spot the events', es: 'Reconoce los acontecimientos', fr: 'Reconnais les événements', de: 'Erkenne die Ereignisse' },
};

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function dayBefore(dayKey: string): string {
  const [y, m, d] = dayKey.split('-').map(Number);
  const date = new Date(y, m - 1, d - 1);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** The daily challenge for a day ("YYYY-MM-DD"): never the same two days in a row. */
export function pickDailyTemplate(dayKey: string): DailyTemplate {
  const n = DAILY_TEMPLATES.length;
  let index = hash(`daily:${dayKey}`) % n;
  if (index === hash(`daily:${dayBefore(dayKey)}`) % n) index = (index + 1) % n;
  return DAILY_TEMPLATES[index];
}

export function buildDailyChallenge(template: DailyTemplate, done: boolean): DailyChallenge {
  return {
    title: DAILY_TITLES[template.mode],
    subtitle: forEachLocale((l) => conditionText(template.condition, l)),
    subtitleShort: forEachLocale((l) => conditionTextShort(template.condition, l)),
    rewardXp: template.rewardXp,
    progress: { current: done ? 1 : 0, total: 1 },
    mode: template.mode,
  };
}

// ---------------------------------------------------------------------------
// Weekly missions
// ---------------------------------------------------------------------------
type WeeklyTemplate = { metric: MissionMetric; target: number; rewardXp: number; mode?: QuizMode };

/** One mission is picked from each group every week, so the three missions are always different in kind. */
const WEEKLY_GROUPS: WeeklyTemplate[][] = [
  [ // volume
    { metric: 'quizzes', target: 5, rewardXp: 30 },
    { metric: 'quizzes', target: 8, rewardXp: 50 },
    { metric: 'correctAnswers', target: 25, rewardXp: 30 },
    { metric: 'correctAnswers', target: 40, rewardXp: 50 },
  ],
  [ // one mode
    { metric: 'authorCorrect', target: 15, rewardXp: 30, mode: 'author' },
    { metric: 'bookCorrect', target: 12, rewardXp: 30, mode: 'book' },
    { metric: 'characterCorrect', target: 12, rewardXp: 30, mode: 'character' },
  ],
  [ // skill
    { metric: 'goodRounds', target: 3, rewardXp: 40 },
    { metric: 'perfectRounds', target: 1, rewardXp: 60 },
    { metric: 'distinctModes', target: 3, rewardXp: 40 },
    { metric: 'noHintRounds', target: 2, rewardXp: 40 },
  ],
];

const METRIC_INFO: Record<MissionMetric, { icon: MissionIcon; title: Localized; text: (l: SupportedLocale, n: number) => string }> = {
  quizzes: {
    icon: 'trophy', title: { it: 'Quiz Master', en: 'Quiz Master', es: 'Maestro del quiz', fr: 'Maître du quiz', de: 'Quiz-Meister' },
    text: (l, n) => ({ it: `Completa ${n} quiz`, en: `Complete ${n} quizzes`, es: `Completa ${n} quiz`, fr: `Termine ${n} quiz`, de: `Schließe ${n} Quiz ab` })[l],
  },
  correctAnswers: {
    icon: 'fire', title: { it: 'Sempre in viaggio', en: 'Always on the road', es: 'Siempre de viaje', fr: 'Toujours en voyage', de: 'Immer unterwegs' },
    text: (l, n) => ({ it: `${n} risposte corrette`, en: `${n} correct answers`, es: `${n} respuestas correctas`, fr: `${n} bonnes réponses`, de: `${n} richtige Antworten` })[l],
  },
  authorCorrect: {
    icon: 'scout', title: { it: 'Giro dei personaggi', en: 'Figures Tour', es: 'Gira de personajes', fr: 'Tour des personnages', de: 'Persönlichkeiten-Tour' },
    text: (l, n) => ({ it: `Riconosci ${n} personaggi storici`, en: `Spot ${n} historical figures`, es: `Reconoce ${n} personajes históricos`, fr: `Reconnais ${n} personnages historiques`, de: `Erkenne ${n} historische Persönlichkeiten` })[l],
  },
  bookCorrect: {
    icon: 'trophy', title: { it: 'Stratega', en: 'Strategist', es: 'Estratega', fr: 'Stratège', de: 'Stratege' },
    text: (l, n) => ({ it: `Riconosci ${n} battaglie`, en: `Spot ${n} battles`, es: `Reconoce ${n} batallas`, fr: `Reconnais ${n} batailles`, de: `Erkenne ${n} Schlachten` })[l],
  },
  characterCorrect: {
    icon: 'fire', title: { it: 'Testimone della storia', en: 'History Witness', es: 'Testigo de la historia', fr: 'Témoin de l’histoire', de: 'Zeitzeuge' },
    text: (l, n) => ({ it: `Riconosci ${n} eventi`, en: `Spot ${n} events`, es: `Reconoce ${n} acontecimientos`, fr: `Reconnais ${n} événements`, de: `Erkenne ${n} Ereignisse` })[l],
  },
  goodRounds: {
    icon: 'trophy', title: { it: 'Round solidi', en: 'Solid Rounds', es: 'Rondas sólidas', fr: 'Manches solides', de: 'Starke Runden' },
    text: (l, n) => ({ it: `${n} round da 7+ corrette`, en: `${n} rounds with 7+ correct`, es: `${n} rondas con 7+ aciertos`, fr: `${n} manches à 7+ bonnes`, de: `${n} Runden mit 7+ richtigen` })[l],
  },
  perfectRounds: {
    icon: 'fire', title: { it: 'Perfezionista', en: 'Perfectionist', es: 'Perfeccionista', fr: 'Perfectionniste', de: 'Perfektionist' },
    text: (l, n) => ({ it: `${n} round perfetto (10/10)`, en: `${n} perfect round (10/10)`, es: `${n} ronda perfecta (10/10)`, fr: `${n} manche parfaite (10/10)`, de: `${n} perfekte Runde (10/10)` })[l],
  },
  distinctModes: {
    icon: 'scout', title: { it: 'Giocatore completo', en: 'All-rounder', es: 'Jugador completo', fr: 'Joueur complet', de: 'Allrounder' },
    text: (l, n) => ({ it: `Gioca ${n} modalità diverse`, en: `Play ${n} different modes`, es: `Juega ${n} modos distintos`, fr: `Joue ${n} modes différents`, de: `Spiele ${n} Modi` })[l],
  },
  noHintRounds: {
    icon: 'trophy', title: { it: 'Senza rete', en: 'No safety net', es: 'Sin red', fr: 'Sans filet', de: 'Ohne Netz' },
    text: (l, n) => ({ it: `${n} round senza aiuti`, en: `${n} rounds, no hints`, es: `${n} rondas sin ayudas`, fr: `${n} manches sans aides`, de: `${n} Runden ohne Hilfen` })[l],
  },
};

/** Missions of the week identified by its Monday ("YYYY-MM-DD"). `current` is filled in by the caller. */
export function pickWeeklyMissions(week: string): Mission[] {
  return WEEKLY_GROUPS.map((group, g) => {
    const template = group[hash(`weekly:${week}:${g}`) % group.length];
    const info = METRIC_INFO[template.metric];
    return {
      id: `${template.metric.toLowerCase()}-${template.target}`,
      title: info.title,
      description: forEachLocale((l) => info.text(l, template.target)),
      current: 0,
      target: template.target,
      rewardXp: template.rewardXp,
      icon: info.icon,
      metric: template.metric,
      mode: template.mode,
      accent: g === 1 ? 'green' : 'yellow',
    } satisfies Mission;
  });
}
