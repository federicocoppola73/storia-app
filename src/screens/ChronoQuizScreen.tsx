/**
 * Cronologia: 4 carte da mettere in ordine di anno (personaggi, battaglie o eventi), 10 round per partita, 4 tentativi per round.
 * Si toccano le carte dalla piu' antica alla piu' recente; dopo "Conferma" le carte al posto giusto restano bloccate.
 * La logica (scelta delle carte, controllo, punti) e' in utils/chronology.ts.
 * A fine partita il risultato si salva come gli altri quiz (modalita' chrono-author, chrono-book, chrono-character): XP, punti, statistiche e badge.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StatusBar, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FeedbackCard, KCard, QuizFrame, QuizResult, YellowButton } from '../components/kk/quiz';
import { KText, ScreenHeaderBack } from '../components/kk/parts';
import QuizCountdown from '../components/QuizCountdown';
import QuizHelpControls from '../components/QuizHelpControls';
import { kk, fonts, useS } from '../theme/kk';
import { kkCopy } from '../i18n/kkCopy';
import { BOOK_LOADING, BOOK_UNAVAILABLE } from '../i18n/bookCopy';
import { CHRONO_LEVEL, CHRONO_QUESTION, CHRONO_TEXT } from '../i18n/chronoCopy';
import { translations } from '../i18n/translations';
import type { SupportedLocale } from '../i18n/locales';
import { useQuizExitConfirmation } from '../hooks/useQuizExitConfirmation';
import { auth } from '../services/firebase';
import { getRoundHints, resetRoundHints } from '../services/quizHints';
import { calculateQuizXp, createQuizResultId, recordCompletedQuiz } from '../services/quizResults';
import { findBookItem, getBookData, loadBookData, refreshBookData } from '../services/bookData';
import { nameOfRef, pickName, type BookDataset, type BookItem, type BookKind } from '../utils/bookFormat';
import {
  CHRONO_CARDS, CHRONO_GAME_LENGTH, CHRONO_MAX_ATTEMPTS, checkChronoGuess, chronoCountsAsCorrect, chronoPoints, createChronoGame,
  formatChronoYear, pickChronoLock, pickChronoReveal, type ChronoLevel, type ChronoRound,
} from '../utils/chronology';

export type ChronoKind = BookKind;
type Props = { kind: ChronoKind; locale: SupportedLocale; onBack: () => void };

const LEVEL_TIER: Record<ChronoLevel, 0 | 1 | 2> = { veryEasy: 0, easy: 0, medium: 1, hard: 2 };
const TIER_COLORS = ['#445D3C', '#7B632F', '#B3261E'] as const;

/** Prepara i dati (gli stessi degli altri quiz); se non sono ancora scaricati li cerca, altrimenti avvisa. */
export default function ChronoQuizScreen({ kind, locale, onBack }: Props) {
  const s = useS();
  const insets = useSafeAreaInsets();
  const [data, setData] = useState<BookDataset | null>(() => getBookData());
  const [tried, setTried] = useState(false);

  useEffect(() => {
    if (data) return;
    let alive = true;
    void loadBookData()
      .then((local) => {
        if (alive && local) setData(local);
        return refreshBookData();
      })
      .catch(() => undefined)
      .finally(() => {
        if (!alive) return;
        setData((current) => current ?? getBookData());
        setTried(true);
      });
    return () => { alive = false; };
  }, []);

  if (data) return <ChronoGame kind={kind} locale={locale} onBack={onBack} data={data} />;
  const copy = kkCopy[locale];
  return (
    <View style={{ flex: 1, backgroundColor: kk.bgBottom }}>
      <StatusBar barStyle="dark-content" />
      <LinearGradient colors={[kk.bgTop, kk.bgMid, kk.bgLow, kk.bgBottom]} locations={[0, 0.3, 0.55, 1]} style={StyleSheet.absoluteFill} />
      <View style={{ paddingTop: insets.top + s(8), paddingHorizontal: s(10) }}>
        <ScreenHeaderBack onPress={onBack} label={copy.back} />
      </View>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: s(30) }}>
        {!tried && <ActivityIndicator size="large" color={kk.ink} style={{ marginBottom: s(18) }} />}
        <KText style={{ textAlign: 'center', fontFamily: fonts.bold, fontSize: s(18), lineHeight: s(24), color: kk.ink }}>{tried ? BOOK_UNAVAILABLE[locale] : BOOK_LOADING[locale]}</KText>
      </View>
    </View>
  );
}

/** Seconda riga della carta, per riconoscerla: la professione del personaggio, il luogo della battaglia, il paese dell'evento. */
function subtitleOf(item: BookItem | undefined, data: BookDataset, locale: SupportedLocale): string {
  if (!item) return '';
  const names = (ids: string[] | undefined, max: number) => (ids ?? []).slice(0, max).map((id) => nameOfRef(data.names, id, locale)).filter(Boolean).join(' / ');
  if (item.kind === 'author') return names(item.pr, 1);
  if (item.kind === 'book') return names(item.lu?.length ? item.lu : item.pa, 1);
  return names(item.pa?.length ? item.pa : item.lu, 1);
}

const emptySlots = (): string[] => Array<string>(CHRONO_CARDS).fill('');

function ChronoGame({ kind, locale, onBack, data }: Props & { data: BookDataset }) {
  const s = useS();
  const t = translations[locale];
  const copy = kkCopy[locale];
  const text = (v: Record<SupportedLocale, string>) => v[locale];

  const [rounds, setRounds] = useState<ChronoRound[]>(() => createChronoGame(data.items[kind]));
  const [roundIndex, setRoundIndex] = useState(0);
  const [placed, setPlaced] = useState<string[]>(emptySlots);       // codice della carta in ogni posizione ('' = vuota)
  const [locked, setLocked] = useState<boolean[]>(() => Array<boolean>(CHRONO_CARDS).fill(false));
  const [attempts, setAttempts] = useState(0);
  const [lastCorrect, setLastCorrect] = useState<number | null>(null);
  const [revealed, setRevealed] = useState<string[]>([]);           // carte di cui si vede l'anno (aiuto 50/50)
  const [status, setStatus] = useState<'playing' | 'solved' | 'failed'>('playing');
  const [solvedCount, setSolvedCount] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [earned, setEarned] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [countdownKey, setCountdownKey] = useState(0);
  const [countdownActive, setCountdownActive] = useState(true);
  const [saveFailed, setSaveFailed] = useState(false);
  const [saveReason, setSaveReason] = useState('');
  const resultIdRef = useRef<string | null>(null);
  const handleBack = useQuizExitConfirmation(locale, showResult, onBack);

  useEffect(() => { resetRoundHints(); }, []);

  // Fine partita: il risultato si salva come negli altri quiz (XP, punti, statistiche, tornei, badge).
  useEffect(() => {
    if (!showResult || rounds.length !== CHRONO_GAME_LENGTH) return;
    setSaveFailed(false);
    const user = auth.currentUser;
    if (!user) {
      console.warn('Chrono result was not saved because no authenticated user is available.');
      setSaveFailed(true);
      setSaveReason('no-user');
      return;
    }
    const resultId = resultIdRef.current ?? createQuizResultId(user.uid);
    resultIdRef.current = resultId;
    void recordCompletedQuiz(user.uid, resultId, {
      mode: `chrono-${kind}`,
      points: totalPoints,
      correctAnswers: solvedCount,
      totalQuestions: CHRONO_GAME_LENGTH,
      hintsUsed: getRoundHints(),
    }).catch((error) => {
      console.warn('Unable to save completed chrono result:', error);
      setSaveFailed(true);
      setSaveReason(String((error as { code?: string; message?: string })?.code ?? (error as Error)?.message ?? error));
    });
  }, [showResult]);

  const total = rounds.length;
  const round = rounds[Math.min(roundIndex, total - 1)];
  // L'ordine in cui l'aiuto 50/50 scopre gli anni: due carte a caso per ogni round.
  const revealOrder = useMemo(() => (round ? pickChronoReveal(round, CHRONO_CARDS) : []), [round]);
  const done = status !== 'playing';
  const allPlaced = placed.every(Boolean);

  const resetRoundState = () => {
    setPlaced(emptySlots());
    setLocked(Array<boolean>(CHRONO_CARDS).fill(false));
    setAttempts(0);
    setLastCorrect(null);
    setRevealed([]);
    setStatus('playing');
    setEarned(0);
  };

  const tapCard = (id: string) => {
    if (done) return;
    const at = placed.indexOf(id);
    if (at >= 0) {
      if (locked[at]) return;
      setPlaced((p) => p.map((x, i) => (i === at ? '' : x)));
      return;
    }
    const free = placed.indexOf('');
    if (free >= 0) setPlaced((p) => p.map((x, i) => (i === free ? id : x)));
  };

  const confirm = () => {
    if (done || !allPlaced) return;
    const check = checkChronoGuess(round.solution, placed);
    const attempt = attempts + 1;
    setAttempts(attempt);
    setLastCorrect(check.correct.filter(Boolean).length);
    if (check.solved) {
      const points = chronoPoints(attempt);
      setEarned(points);
      setTotalPoints((v) => v + points);
      if (chronoCountsAsCorrect(attempt)) setSolvedCount((v) => v + 1);
      setLocked(Array<boolean>(CHRONO_CARDS).fill(true));
      setStatus('solved');
    } else if (attempt >= CHRONO_MAX_ATTEMPTS) {
      setPlaced(round.solution);
      setLocked(Array<boolean>(CHRONO_CARDS).fill(true));
      setStatus('failed');
    } else {
      // Le carte giuste restano bloccate, le altre tornano da sistemare.
      setLocked(check.correct);
      setPlaced((p) => p.map((x, i) => (check.correct[i] ? x : '')));
    }
  };

  /** Aiuto "Risposta": mette e blocca una carta al suo posto giusto. */
  const lockOne = () => {
    const pick = pickChronoLock(round, placed);
    if (!pick) return;
    setPlaced((p) => p.map((x, i) => (i === pick.position ? pick.id : x === pick.id ? '' : x)));
    setLocked((l) => l.map((x, i) => x || i === pick.position));
  };

  const next = () => {
    if (roundIndex === total - 1) { setShowResult(true); return; }
    setRoundIndex((v) => v + 1);
    resetRoundState();
  };

  const restart = () => {
    setCountdownActive(true);
    setCountdownKey((v) => v + 1);
    setRounds(createChronoGame(data.items[kind]));
    setRoundIndex(0);
    resetRoundState();
    resultIdRef.current = null;
    resetRoundHints();
    setSolvedCount(0);
    setTotalPoints(0);
    setShowResult(false);
  };

  const cards = round?.cards ?? [];
  const yearShown = (id: string) => done || revealed.includes(id);
  const footer = !showResult && done ? (
    <FeedbackCard correct={status === 'solved'} title={status === 'solved' ? text(CHRONO_TEXT.solved) : text(CHRONO_TEXT.failed)} detail={status === 'solved' ? `+${earned} ${t.pointsLabel}` : text(CHRONO_TEXT.failedDetail)} buttonLabel={roundIndex === total - 1 ? t.seeResults : t.continue} onContinue={next} />
  ) : null;

  return (
    <>
      <QuizFrame kind={`chrono-${kind}`} onBack={handleBack} points={totalPoints} index={roundIndex} total={total || CHRONO_GAME_LENGTH} question={CHRONO_QUESTION[kind][locale]} hideBody={showResult} footer={footer}>
        {!showResult && round ? (
          <>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: s(18), marginTop: s(12) }}>
              <KText style={{ fontFamily: fonts.heavy, fontSize: s(15), letterSpacing: 0.8, color: kk.inkSoft }}>{text(CHRONO_TEXT.attempt).toUpperCase()} {Math.min(attempts + (done ? 0 : 1), CHRONO_MAX_ATTEMPTS)} / {CHRONO_MAX_ATTEMPTS}</KText>
              <KText style={{ fontFamily: fonts.heavy, fontSize: s(15), letterSpacing: 0.8, color: TIER_COLORS[LEVEL_TIER[round.level]] }}>{text(CHRONO_LEVEL[round.level])}</KText>
            </View>
            <KText style={{ marginHorizontal: s(18), marginTop: s(4), fontFamily: fonts.semi, fontSize: s(14.5), color: kk.inkSoft }}>
              {status === 'playing' && lastCorrect !== null ? `${lastCorrect} / ${CHRONO_CARDS} ${text(CHRONO_TEXT.inPlace)} · ` : ''}{text(CHRONO_TEXT.hint)}
            </KText>
            <KText style={{ marginHorizontal: s(18), marginTop: s(8), fontFamily: fonts.heavy, fontSize: s(12.5), letterSpacing: 1, color: kk.inkSoft }}>↑ {text(CHRONO_TEXT.oldest)}</KText>
            <View style={{ marginTop: s(4) }}>
              {cards.map((card) => {
                const item = findBookItem(kind, card.id);
                const slot = placed.indexOf(card.id);
                const isLocked = slot >= 0 && locked[slot];
                const green = isLocked && (status !== 'failed');
                return (
                  <Pressable key={card.id} onPress={() => tapCard(card.id)} accessibilityRole="button" style={{ marginHorizontal: s(15), marginTop: s(8) }}>
                    <KCard cream style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: s(11), paddingHorizontal: s(12), borderWidth: 2, borderColor: green ? 'rgba(91,124,80,0.9)' : status === 'failed' ? 'rgba(198,40,40,0.7)' : slot >= 0 ? 'rgba(160,129,61,0.95)' : kk.creamBorder }}>
                      <View style={{ width: s(38), height: s(38), borderRadius: s(19), alignItems: 'center', justifyContent: 'center', backgroundColor: green ? '#445D3C' : slot >= 0 ? kk.inkAccent : 'rgba(113,78,28,0.12)' }}>
                        <KText style={{ fontFamily: fonts.condHeavy, fontSize: s(24), color: slot >= 0 ? '#FFFFFF' : kk.inkSoft }}>{slot >= 0 ? String(slot + 1) : ''}</KText>
                      </View>
                      <View style={{ flex: 1, marginLeft: s(12) }}>
                        <KText numberOfLines={2} style={{ fontFamily: fonts.bold, fontSize: s(18), lineHeight: s(22), color: kk.ink }}>{pickName(item?.n, locale)}</KText>
                        {subtitleOf(item, data, locale) ? <KText numberOfLines={1} style={{ fontFamily: fonts.semi, fontSize: s(14), color: kk.inkSoft }}>{subtitleOf(item, data, locale)}</KText> : null}
                      </View>
                      {yearShown(card.id) ? (
                        <View style={{ marginLeft: s(8), paddingHorizontal: s(10), paddingVertical: s(5), borderRadius: s(14), backgroundColor: 'rgba(61,36,44,0.9)' }}>
                          <KText style={{ fontFamily: fonts.heavy, fontSize: s(16), color: '#EEE6D5' }}>{formatChronoYear(card.year, locale)}</KText>
                        </View>
                      ) : null}
                    </KCard>
                  </Pressable>
                );
              })}
            </View>
            <KText style={{ marginHorizontal: s(18), marginTop: s(10), textAlign: 'right', fontFamily: fonts.heavy, fontSize: s(12.5), letterSpacing: 1, color: kk.inkSoft }}>{text(CHRONO_TEXT.newest)} ↓</KText>
            <QuizHelpControls key={roundIndex} locale={locale} optionIds={revealOrder} correctAnswerId="" disabled={done} onFiftyFifty={(ids) => setRevealed(ids)} onRevealAnswer={lockOne} />
            {!done ? (
              <View style={{ marginHorizontal: s(15), marginTop: s(14), opacity: allPlaced ? 1 : 0.4 }} pointerEvents={allPlaced ? 'auto' : 'none'}>
                <YellowButton label={text(CHRONO_TEXT.confirm)} onPress={confirm} />
              </View>
            ) : null}
          </>
        ) : (
          <QuizResult locale={locale} overlay={null} bonus={null} saveFailedText={saveFailed ? `${copy.saveFailed} (${saveReason})` : null} title={t.resultTitle} scoreLabel={t.resultScore} correct={solvedCount} total={total} points={totalPoints} pointsLabel={t.pointsLabel} xp={calculateQuizXp(solvedCount)} correctLabel={t.correctAnswers} playAgainLabel={t.playAgain} homeLabel={t.backHome} onPlayAgain={restart} onHome={handleBack} />
        )}
      </QuizFrame>
      <QuizCountdown key={countdownKey} locale={locale} onComplete={() => setCountdownActive(false)} />
    </>
  );
}
