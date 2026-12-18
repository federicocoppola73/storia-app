import React, { useEffect, useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import type { User } from 'firebase/auth';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { kk } from '../theme/kk';
import { LinearGradient } from 'expo-linear-gradient';
import type { SupportedLocale } from '../i18n/locales';
import { db } from '../services/firebase';

type Props = { locale: SupportedLocale; authUser: User; onBack: () => void };
type ModeStats = { matches: number; correctAnswers: number; totalQuestions: number };

const MODES = [
  { id:'author', labels:{it:'AUTORI',en:'AUTHORS',es:'AUTORES',fr:'AUTEURS',de:'AUTOREN'} },
  { id:'book', labels:{it:'LIBRI',en:'BOOKS',es:'LIBROS',fr:'LIVRES',de:'BÜCHER'} },
  { id:'character', labels:{it:'PERSONAGGI',en:'CHARACTERS',es:'PERSONAJES',fr:'PERSONNAGES',de:'FIGUREN'} },
  { id:'chrono-author', labels:{it:'CHRONO AUTORI',en:'CHRONO AUTHORS',es:'CHRONO AUTORES',fr:'CHRONO AUTEURS',de:'CHRONO AUTOREN'} },
  { id:'chrono-book', labels:{it:'CHRONO LIBRI',en:'CHRONO BOOKS',es:'CHRONO LIBROS',fr:'CHRONO LIVRES',de:'CHRONO BÜCHER'} },
  { id:'chrono-character', labels:{it:'CHRONO PERSONAGGI',en:'CHRONO CHARACTERS',es:'CHRONO PERSONAJES',fr:'CHRONO PERSONNAGES',de:'CHRONO FIGUREN'} },
] as const;

const EMPTY_STATS = (): ModeStats => ({ matches: 0, correctAnswers: 0, totalQuestions: 0 });

export default function StatisticsScreen({ locale, authUser, onBack }: Props) {
  const labels = ({
    it:{back:'INDIETRO',title:'DETTAGLIO STATISTICHE',subtitle:'Le tue prestazioni, modalità per modalità.',matches:'PARTITE',correct:'RISPOSTE CORRETTE',accuracy:'PRECISIONE',loading:'Caricamento statistiche…',error:'Impossibile caricare le statistiche. Riprova più tardi.',empty:'Completa una partita per iniziare a vedere le tue statistiche.',footer:'SEGUI GLI INDIZI. SCOPRI IL MONDO.'},
    en:{back:'BACK',title:'STATISTICS DETAILS',subtitle:'Your performance, broken down by game mode.',matches:'MATCHES',correct:'CORRECT ANSWERS',accuracy:'ACCURACY',loading:'Loading statistics…',error:'Unable to load statistics. Please try again later.',empty:'Complete a match to start seeing your statistics.',footer:'FOLLOW THE CLUES. EXPLORE THE WORLD.'},
    es:{back:'VOLVER',title:'DETALLE DE ESTADÍSTICAS',subtitle:'Tu rendimiento desglosado por modo de juego.',matches:'PARTIDAS',correct:'RESPUESTAS CORRECTAS',accuracy:'PRECISIÓN',loading:'Cargando estadísticas…',error:'No se pudieron cargar las estadísticas. Inténtalo más tarde.',empty:'Completa una partida para empezar a ver tus estadísticas.',footer:'SIGUE LAS PISTAS. EXPLORA EL MUNDO.'},
    fr:{back:'RETOUR',title:'DÉTAIL DES STATISTIQUES',subtitle:'Vos performances, mode de jeu par mode de jeu.',matches:'MATCHS',correct:'BONNES RÉPONSES',accuracy:'PRÉCISION',loading:'Chargement des statistiques…',error:'Impossible de charger les statistiques. Réessayez plus tard.',empty:'Terminez un match pour commencer à consulter vos statistiques.',footer:'SUIVEZ LES INDICES. EXPLOREZ LE MONDE.'},
    de:{back:'ZURÜCK',title:'STATISTIKEN IM DETAIL',subtitle:'Deine Leistung nach Spielmodus aufgeschlüsselt.',matches:'SPIELE',correct:'RICHTIGE ANTWORTEN',accuracy:'TREFFERQUOTE',loading:'Statistiken werden geladen…',error:'Statistiken konnten nicht geladen werden. Bitte später erneut versuchen.',empty:'Schließe ein Spiel ab, um deine Statistiken zu sehen.',footer:'FOLGE DEN HINWEISEN. ENTDECKE DIE WELT.'}
  } as const)[locale];
  const [stats, setStats] = useState<Record<string, ModeStats>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
    const resultsQuery = query(
      collection(db, 'users', authUser.uid, 'results'),
      orderBy('completedAt', 'desc'),
    );

    return onSnapshot(resultsQuery, (snapshot) => {
      const next: Record<string, ModeStats> = {};
      MODES.forEach((mode) => { next[mode.id] = EMPTY_STATS(); });

      snapshot.docs.forEach((item) => {
        const data = item.data();
        if (typeof data.mode !== 'string' || !next[data.mode]) return;
        const current = next[data.mode];
        current.matches += 1;
        current.correctAnswers += typeof data.correctAnswers === 'number' ? data.correctAnswers : 0;
        current.totalQuestions += typeof data.totalQuestions === 'number' ? data.totalQuestions : 10;
      });

      setStats(next);
      setLoading(false);
      setError(false);
    }, (snapshotError) => {
      console.warn('Unable to load statistics from Firestore:', snapshotError);
      setLoading(false);
      setError(true);
    });
  }, [authUser.uid]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <LinearGradient colors={[kk.bgTop, kk.bgMid, kk.bgLow, kk.bgBottom]} locations={[0, 0.3, 0.55, 1]} style={StyleSheet.absoluteFill} />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Pressable onPress={onBack} style={styles.back}>
          <Text style={styles.backText}>‹  {labels.back}</Text>
        </Pressable>
        <Text style={styles.eyebrow}>CHRONICLE HOUND</Text>
        <Text style={styles.title}>{labels.title}</Text>
        <Text style={styles.subtitle}>{labels.subtitle}</Text>

        {loading ? (
          <View style={styles.infoCard}><Text style={styles.infoText}>{labels.loading}</Text></View>
        ) : error ? (
          <View style={styles.infoCard}><Text style={styles.infoText}>{labels.error}</Text></View>
        ) : (
          <>
            {MODES.map((mode) => {
              const item = stats[mode.id] ?? EMPTY_STATS();
              const accuracy = item.totalQuestions > 0
                ? Math.round((item.correctAnswers / item.totalQuestions) * 100)
                : 0;
              return (
                <View key={mode.id} style={styles.modeCard}>
                  <Text style={styles.modeTitle}>{mode.labels[locale]}</Text>
                  <View style={styles.metrics}>
                    <View style={styles.metric}>
                      <Text style={styles.metricValue}>{item.matches}</Text>
                      <Text style={styles.metricLabel}>{labels.matches}</Text>
                    </View>
                    <View style={styles.metric}>
                      <Text style={styles.metricValue}>{item.correctAnswers.toLocaleString()}</Text>
                      <Text style={styles.metricLabel}>{labels.correct}</Text>
                    </View>
                    <View style={styles.metric}>
                      <Text style={styles.metricValue}>{accuracy}%</Text>
                      <Text style={styles.metricLabel}>{labels.accuracy}</Text>
                    </View>
                  </View>
                </View>
              );
            })}
            {Object.values(stats).every((item) => item.matches === 0) && (
              <View style={styles.infoCard}><Text style={styles.infoText}>{labels.empty}</Text></View>
            )}
          </>
        )}

        <Text style={styles.footer}>{labels.footer}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: kk.bgBottom },
  container: { flexGrow: 1, padding: 22, paddingTop: (StatusBar.currentHeight ?? 0) + 12, paddingBottom: 56 },
  back: { alignSelf: 'flex-start', paddingVertical: 8, marginBottom: 24 },
  backText: { color: kk.inkLink, fontSize: 14, fontWeight: '800' },
  eyebrow: { color: kk.inkAccent, fontSize: 10, fontWeight: '900', letterSpacing: 2 },
  title: { color: kk.ink, fontSize: 26, fontWeight: '900', marginTop: 6 },
  subtitle: { color: kk.inkSoft, fontSize: 12, lineHeight: 18, marginTop: 8, marginBottom: 22 },
  modeCard: { padding: 15, borderRadius: 14, backgroundColor: '#E9DFC8', borderWidth: 1, borderColor: kk.creamBorder, marginBottom: 11 },
  modeTitle: { color: kk.inkAccent, fontSize: 12, fontWeight: '900', letterSpacing: 1, marginBottom: 15 },
  metrics: { flexDirection: 'row', gap: 8 },
  metric: { flex: 1, minWidth: 0 },
  metricValue: { color: kk.ink, fontSize: 22, fontWeight: '900' },
  metricLabel: { color: kk.inkSoft, fontSize: 9, fontWeight: '800', letterSpacing: 0.4, marginTop: 5 },
  infoCard: { padding: 15, borderRadius: 14, backgroundColor: '#E9DFC8', borderWidth: 1, borderColor: kk.creamBorder },
  infoText: { color: kk.ink, fontSize: 12, lineHeight: 18 },
  footer: { color: kk.inkLink, fontSize: 9, fontWeight: '900', letterSpacing: 1.2, textAlign: 'center', marginTop: 8, paddingTop: 20 },
});
