import type { SupportedLocale } from './locales';
import { badgeById, badgeGoal, badgeTier, type BadgeId, type BadgeTier } from '../data/badges';

type Copy = {
  back: string;
  title: string;
  subtitle: string;
  open: string;
  share: string;
  close: string;
  unlockedTitle: string;
  locked: string;
  unlockedBy: string;
  challenge: string;
  invite: string;
  shareMessage: string;
  error: string;
  tiers: Record<BadgeTier, string>;
  badges: Record<BadgeId, { name: string; description: string }>;
};

const it: Copy = {
  back: 'INDIETRO', title: 'I TUOI BADGE', subtitle: 'Sblocca, mostra, condividi.', open: 'I MIEI BADGE', share: 'CONDIVIDI', close: 'CONTINUA',
  unlockedTitle: 'NUOVO BADGE!', locked: 'DA SBLOCCARE', unlockedBy: '{name} ha sbloccato', challenge: 'Riesci a fare meglio?',
  invite: 'Sfida i tuoi amici su Chronicle Hound. Scarica l’app e batti il mio punteggio.',
  shareMessage: 'Ho sbloccato il badge {badge} su Chronicle Hound! {link}',
  error: 'Impossibile caricare i badge. Riprova più tardi.',
  tiers: { bronze: 'Bronzo', silver: 'Argento', gold: 'Oro' },
  badges: {
    kickoff: { name: 'Prima pagina', description: 'Completa il tuo primo quiz.' },
    streak7: { name: 'Serie di 7', description: 'Gioca 7 giorni di fila.' },
    sharpshooter: { name: 'Cecchino', description: 'Round da 10 su 10: {n}.' },
    duelist: { name: 'Duellante', description: 'Duelli head to head vinti: {n}.' },
    collector: { name: 'Collezionista', description: 'Album di figurine completati: {n}.' },
    biographer: { name: 'Biografo', description: 'Round di Author ID completati: {n}.' },
    librarian: { name: 'Bibliotecario', description: 'Round di Book ID completati: {n}.' },
    protagonist: { name: 'Protagonista', description: 'Round di Character ID completati: {n}.' },
    archivist: { name: 'Archivista', description: 'Round di Chrono Author completati: {n}.' },
    chronologist: { name: 'Cronologo', description: 'Round di Chrono Book completati: {n}.' },
    timetraveler: { name: 'Viaggiatore', description: 'Round di Chrono Character completati: {n}.' },
    weekendpodium: { name: 'Podio del weekend', description: 'Tornei del weekend chiusi nei primi 3 posti: {n}.' },
    weekpodium: { name: 'Podio della settimana', description: 'Tornei settimanali chiusi nei primi 3 posti: {n}.' },
  },
};

const en: Copy = {
  back: 'BACK', title: 'YOUR BADGES', subtitle: 'Unlock, show off, share.', open: 'MY BADGES', share: 'SHARE', close: 'CONTINUE',
  unlockedTitle: 'NEW BADGE!', locked: 'LOCKED', unlockedBy: '{name} unlocked', challenge: 'Can you beat that?',
  invite: 'Challenge your friends on Chronicle Hound. Download the app and beat my score.',
  shareMessage: 'I unlocked the {badge} badge on Chronicle Hound! {link}',
  error: 'Unable to load your badges. Try again later.',
  tiers: { bronze: 'Bronze', silver: 'Silver', gold: 'Gold' },
  badges: {
    kickoff: { name: 'First Page', description: 'Complete your first quiz.' },
    streak7: { name: '7-Day Streak', description: 'Play 7 days in a row.' },
    sharpshooter: { name: 'Sharpshooter', description: 'Perfect 10/10 rounds: {n}.' },
    duelist: { name: 'Duelist', description: 'Head-to-head duels won: {n}.' },
    collector: { name: 'Collector', description: 'Sticker albums completed: {n}.' },
    biographer: { name: 'Biographer', description: 'Author ID rounds completed: {n}.' },
    librarian: { name: 'Librarian', description: 'Book ID rounds completed: {n}.' },
    protagonist: { name: 'Protagonist', description: 'Character ID rounds completed: {n}.' },
    archivist: { name: 'Archivist', description: 'Chrono Author rounds completed: {n}.' },
    chronologist: { name: 'Chronologist', description: 'Chrono Book rounds completed: {n}.' },
    timetraveler: { name: 'Time Traveler', description: 'Chrono Character rounds completed: {n}.' },
    weekendpodium: { name: 'Weekend Podium', description: 'Weekend tournaments finished in the top 3: {n}.' },
    weekpodium: { name: 'Weekly Podium', description: 'Weekly tournaments finished in the top 3: {n}.' },
  },
};

const es: Copy = {
  back: 'VOLVER', title: 'TUS INSIGNIAS', subtitle: 'Desbloquea, presume, comparte.', open: 'MIS INSIGNIAS', share: 'COMPARTIR', close: 'CONTINUAR',
  unlockedTitle: '¡NUEVA INSIGNIA!', locked: 'BLOQUEADA', unlockedBy: '{name} ha desbloqueado', challenge: '¿Puedes superarlo?',
  invite: 'Reta a tus amigos en Chronicle Hound. Descarga la app y supera mi puntuación.',
  shareMessage: '¡He desbloqueado la insignia {badge} en Chronicle Hound! {link}',
  error: 'No se pudieron cargar las insignias. Inténtalo más tarde.',
  tiers: { bronze: 'Bronce', silver: 'Plata', gold: 'Oro' },
  badges: {
    kickoff: { name: 'Primera página', description: 'Completa tu primer quiz.' },
    streak7: { name: 'Racha de 7', description: 'Juega 7 días seguidos.' },
    sharpshooter: { name: 'Francotirador', description: 'Rondas de 10 de 10: {n}.' },
    duelist: { name: 'Duelista', description: 'Duelos cara a cara ganados: {n}.' },
    collector: { name: 'Coleccionista', description: 'Álbumes de cromos completados: {n}.' },
    biographer: { name: 'Biógrafo', description: 'Rondas de Author ID completadas: {n}.' },
    librarian: { name: 'Bibliotecario', description: 'Rondas de Book ID completadas: {n}.' },
    protagonist: { name: 'Protagonista', description: 'Rondas de Character ID completadas: {n}.' },
    archivist: { name: 'Archivista', description: 'Rondas de Chrono Author completadas: {n}.' },
    chronologist: { name: 'Cronólogo', description: 'Rondas de Chrono Book completadas: {n}.' },
    timetraveler: { name: 'Viajero del tiempo', description: 'Rondas de Chrono Character completadas: {n}.' },
    weekendpodium: { name: 'Podio del finde', description: 'Torneos de fin de semana terminados en el top 3: {n}.' },
    weekpodium: { name: 'Podio semanal', description: 'Torneos semanales terminados en el top 3: {n}.' },
  },
};

const fr: Copy = {
  back: 'RETOUR', title: 'TES BADGES', subtitle: 'Débloque, montre, partage.', open: 'MES BADGES', share: 'PARTAGER', close: 'CONTINUER',
  unlockedTitle: 'NOUVEAU BADGE !', locked: 'VERROUILLÉ', unlockedBy: '{name} a débloqué', challenge: 'Fais-tu mieux ?',
  invite: 'Défie tes amis sur Chronicle Hound. Télécharge l’app et bats mon score.',
  shareMessage: 'J’ai débloqué le badge {badge} sur Chronicle Hound ! {link}',
  error: 'Impossible de charger les badges. Réessaie plus tard.',
  tiers: { bronze: 'Bronze', silver: 'Argent', gold: 'Or' },
  badges: {
    kickoff: { name: 'Première page', description: 'Termine ton premier quiz.' },
    streak7: { name: 'Série de 7', description: 'Joue 7 jours d’affilée.' },
    sharpshooter: { name: 'Tireur d’élite', description: 'Manches à 10 sur 10 : {n}.' },
    duelist: { name: 'Duelliste', description: 'Duels en face à face gagnés : {n}.' },
    collector: { name: 'Collectionneur', description: 'Albums de vignettes complétés : {n}.' },
    biographer: { name: 'Biographe', description: 'Manches d’Author ID terminées : {n}.' },
    librarian: { name: 'Bibliothécaire', description: 'Manches de Book ID terminées : {n}.' },
    protagonist: { name: 'Protagoniste', description: 'Manches de Character ID terminées : {n}.' },
    archivist: { name: 'Archiviste', description: 'Manches de Chrono Author terminées : {n}.' },
    chronologist: { name: 'Chronologue', description: 'Manches de Chrono Book terminées : {n}.' },
    timetraveler: { name: 'Voyageur du temps', description: 'Manches de Chrono Character terminées : {n}.' },
    weekendpodium: { name: 'Podium du week-end', description: 'Tournois du week-end terminés dans le top 3 : {n}.' },
    weekpodium: { name: 'Podium de la semaine', description: 'Tournois de la semaine terminés dans le top 3 : {n}.' },
  },
};

const de: Copy = {
  back: 'ZURÜCK', title: 'DEINE ABZEICHEN', subtitle: 'Freischalten, zeigen, teilen.', open: 'MEINE ABZEICHEN', share: 'TEILEN', close: 'WEITER',
  unlockedTitle: 'NEUES ABZEICHEN!', locked: 'GESPERRT', unlockedBy: '{name} hat freigeschaltet', challenge: 'Schaffst du das besser?',
  invite: 'Fordere deine Freunde auf Chronicle Hound heraus. Lade die App herunter und schlag meinen Punktestand.',
  shareMessage: 'Ich habe das Abzeichen {badge} auf Chronicle Hound freigeschaltet! {link}',
  error: 'Abzeichen konnten nicht geladen werden. Bitte später erneut versuchen.',
  tiers: { bronze: 'Bronze', silver: 'Silber', gold: 'Gold' },
  badges: {
    kickoff: { name: 'Erste Seite', description: 'Schließe dein erstes Quiz ab.' },
    streak7: { name: '7er-Serie', description: 'Spiele 7 Tage in Folge.' },
    sharpshooter: { name: 'Scharfschütze', description: 'Runden mit 10 von 10: {n}.' },
    duelist: { name: 'Duellant', description: 'Gewonnene Direktduelle: {n}.' },
    collector: { name: 'Sammler', description: 'Vervollständigte Sammelalben: {n}.' },
    biographer: { name: 'Biograf', description: 'Abgeschlossene Author-ID-Runden: {n}.' },
    librarian: { name: 'Bibliothekar', description: 'Abgeschlossene Book-ID-Runden: {n}.' },
    protagonist: { name: 'Protagonist', description: 'Abgeschlossene Character-ID-Runden: {n}.' },
    archivist: { name: 'Archivar', description: 'Abgeschlossene Chrono-Author-Runden: {n}.' },
    chronologist: { name: 'Chronologe', description: 'Abgeschlossene Chrono-Book-Runden: {n}.' },
    timetraveler: { name: 'Zeitreisender', description: 'Abgeschlossene Chrono-Character-Runden: {n}.' },
    weekendpodium: { name: 'Wochenend-Podium', description: 'Wochenendturniere in den Top 3 beendet: {n}.' },
    weekpodium: { name: 'Wochen-Podium', description: 'Wochenturniere in den Top 3 beendet: {n}.' },
  },
};

const copies = { it, en, es, fr, de };

export const badgesCopy = (locale: SupportedLocale) => copies[locale];

/** Testo del traguardo: per i badge a livelli il {n} diventa il numero del livello indicato. */
export const badgeDescription = (locale: SupportedLocale, id: BadgeId, level: number): string => {
  const goal = badgeGoal(badgeById(id), level);
  return copies[locale].badges[id].description.replace('{n}', goal === null ? '' : String(goal));
};

/** Scritta del livello (Bronzo/Argento/Oro), oppure null per i badge singoli. */
export const badgeTierLabel = (locale: SupportedLocale, id: BadgeId, level: number): string | null => {
  const tier = badgeTier(badgeById(id), level);
  return tier ? copies[locale].tiers[tier] : null;
};
