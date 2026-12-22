import React, { useEffect } from 'react';
import { Image, Platform, Pressable, ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { kk, fonts, useS } from '../../theme/kk';
import { img } from './images';
import { Chevron, KText, ScreenHeaderBack, Star } from './parts';
import type { SupportedLocale } from '../../i18n/locales';
import { clearTournamentFeedback, useTournamentFeedback } from '../../services/tournaments';
import { playSound } from '../../services/sound';

export type QuizKind = 'author' | 'book' | 'character' | 'chrono-author' | 'chrono-book' | 'chrono-character';

const MODE_ART = { author: img.modeAuthor, book: img.modeBook, character: img.modeCharacter, 'chrono-author': img.modeChronoAuthor, 'chrono-book': img.modeChronoBook, 'chrono-character': img.modeChronoCharacter } as const;
const MODE_TITLE: Record<QuizKind, string> = { author: 'PERSON ID', book: 'WAR ID', character: 'EVENT ID', 'chrono-author': 'CHRONO PERSON', 'chrono-book': 'CHRONO WAR', 'chrono-character': 'CHRONO EVENT' };

/** Card with the same look as the Home / Sfide cards. */
export function KCard({ children, style, cream = false, tone }: { children: React.ReactNode; style?: object; cream?: boolean; tone?: 'wine' | 'sage' | 'gold' }) {
  const s = useS();
  const colors: [string, string] = tone === 'wine' ? [kk.wineA, kk.wineB] : tone === 'sage' ? [kk.sageA, kk.sageB] : tone === 'gold' ? [kk.yellowTop, kk.yellowBottom] : cream ? [kk.creamA, kk.creamB] : ['#481F2D', '#391924'];
  const light = cream || !!tone;
  return (
    <LinearGradient
      colors={colors}
      style={[{ borderRadius: s(20), borderWidth: 1, borderColor: tone ? kk.tileBorder : kk.creamBorder, overflow: 'hidden' }, light ? { shadowColor: '#644817', shadowOpacity: 0.2, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 3 } : null, style]}
    >
      {children}
    </LinearGradient>
  );
}

type FrameProps = {
  kind: QuizKind;
  onBack: () => void;
  points: number;
  index: number;
  total: number;
  question: string;
  /** Hides progress and question card (used by the result view). */
  hideBody?: boolean;
  /** Floating card above the Android navigation area (answer feedback). */
  footer?: React.ReactNode;
  children: React.ReactNode;
};

/** Gradient screen with header (back, mode title, points), progress bar and question card. */
export function QuizFrame({ kind, onBack, points, index, total, question, hideBody, footer, children }: FrameProps) {
  const s = useS();
  const insets = useSafeAreaInsets();
  const top = Platform.OS === 'web' ? 44 : insets.top;
  const lift = Platform.OS === 'android' ? Math.max(insets.bottom, 20) + 10 : insets.bottom;
  return (
    <View style={{ flex: 1, backgroundColor: kk.bgBottom }}>
      <StatusBar barStyle="dark-content" />
      <LinearGradient colors={[kk.bgTop, kk.bgMid, kk.bgLow, kk.bgBottom]} locations={[0, 0.3, 0.55, 1]} style={StyleSheet.absoluteFill} />
      <View style={{ flex: 1, paddingTop: top }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: (footer ? s(190) : s(28)) + lift }}>
          <View style={{ height: s(50), flexDirection: 'row', alignItems: 'center', paddingHorizontal: s(10), marginTop: s(2) }}>
            <ScreenHeaderBack onPress={onBack} label="Back" />
            <KText style={{ flex: 1, textAlign: 'center', fontFamily: fonts.condHeavyItalic, fontSize: s(29), color: kk.ink }}>{MODE_TITLE[kind]}</KText>
            <View style={{ minWidth: s(40), alignItems: 'flex-end' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', height: s(32), paddingLeft: s(8), paddingRight: s(11), borderRadius: s(16), backgroundColor: 'rgba(234,225,205,0.95)', borderWidth: 1, borderColor: kk.creamBorder }}>
                <Star size={s(19)} />
                <KText style={{ marginLeft: s(4), fontFamily: fonts.heavy, fontSize: s(16), color: kk.inkAccent }}>{points}</KText>
              </View>
            </View>
          </View>
          {hideBody ? null : (
            <>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: s(16), marginTop: s(2) }}>
            <KText style={{ minWidth: s(62), fontFamily: fonts.heavy, fontSize: s(20), color: kk.ink }}>{String(index + 1).padStart(2, '0')} / {total}</KText>
            <View style={{ flex: 1, height: s(11), borderRadius: s(6), backgroundColor: kk.creamTrack, overflow: 'hidden' }}>
              <LinearGradient colors={[kk.yellowTop, kk.yellowBottom]} style={{ width: `${((index + 1) / total) * 100}%`, height: '100%', borderRadius: s(6) }} />
            </View>
          </View>
          <KCard cream style={{ marginHorizontal: s(15), marginTop: s(12), flexDirection: 'row', alignItems: 'center', padding: s(10), minHeight: s(76) }}>
            <Image source={MODE_ART[kind]} resizeMode="cover" style={{ width: s(56), height: s(56), borderRadius: s(14), borderWidth: 2, borderColor: kk.creamBorder }} />
            <KText style={{ flex: 1, marginLeft: s(13), fontFamily: fonts.bold, fontSize: s(23), lineHeight: s(26), color: kk.ink }}>{question}</KText>
          </KCard>
            </>
          )}
          {children}
        </ScrollView>
        {footer ? <View pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, bottom: lift + s(16) }}>{footer}</View> : null}
      </View>
    </View>
  );
}

/** Small header line above the clue panel: counter on the left, available points on the right. */
/** Difficulty colours: green easy, yellow medium, red hard. */
const TIER_COLORS = ['#445D3C', '#7B632F', '#B3261E'] as const;

export function DifficultyBadge({ tier, label }: { tier: 0 | 1 | 2; label: string }) {
  const s = useS();
  const color = TIER_COLORS[tier];
  return (
    <View accessibilityLabel={label} style={{ marginLeft: s(8), flexDirection: 'row', alignItems: 'center', paddingHorizontal: s(8), paddingVertical: s(2), borderRadius: s(10), borderWidth: 1.5, borderColor: color, backgroundColor: 'rgba(234,225,205,0.9)' }}>
      <View style={{ width: s(7), height: s(7), borderRadius: s(4), backgroundColor: color, marginRight: s(5) }} />
      <KText numberOfLines={1} style={{ fontFamily: fonts.heavy, fontSize: s(11), letterSpacing: 0.8, color }}>{label}</KText>
    </View>
  );
}

export function ClueHeader({ left, points, pointsLabel, difficulty }: { left: string; points: number; pointsLabel: string; difficulty?: { tier: 0 | 1 | 2; label: string } }) {
  const s = useS();
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: s(17), marginTop: s(12), marginBottom: s(6) }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', flexShrink: 1 }}>
        <KText numberOfLines={1} style={{ flexShrink: 1, fontFamily: fonts.condHeavy, fontSize: s(18), letterSpacing: 0.8, color: kk.inkSoft }}>{left}</KText>
        {difficulty ? <DifficultyBadge tier={difficulty.tier} label={difficulty.label} /> : null}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: s(8) }}>
        <Star size={s(17)} />
        <KText style={{ marginLeft: s(4), fontFamily: fonts.heavy, fontSize: s(16), color: kk.inkAccent }}>{pointsLabel}: {points}</KText>
      </View>
    </View>
  );
}

export type ClueItem = { key: string; icon: string; label: string; value: string; revealed: boolean };

/** Values longer than this are shown on their own full-width line (role, curiosity...), so they are never cut. */
const LONG_CLUE_CHARS = 22;

/** Estimated height of a clue row once revealed: long values sit on their own line below the label. */
const CLUE_ROW_SHORT = 38;
const CLUE_ROW_STACKED = 68;

export function CluePanel({ clues }: { clues: ClueItem[] }) {
  const s = useS();
  const scroller = React.useRef<React.ComponentRef<typeof ScrollView>>(null);
  const rowLayout = React.useRef<{ y: number; h: number }[]>([]);
  // Fixed-size box sized for the fully revealed clues (their values are known from the start): revealing a clue never moves the answers
  // below it, so a tap that is already on its way does not land on the wrong answer. If something is longer than expected it scrolls inside.
  const viewport = s(4) * 2 + clues.reduce((sum, clue) => sum + s(clue.value.length > LONG_CLUE_CHARS ? CLUE_ROW_STACKED : CLUE_ROW_SHORT), 0);
  const lastRevealed = clues.reduce((last, clue, index) => (clue.revealed ? index : last), -1);

  React.useEffect(() => {
    const row = rowLayout.current[lastRevealed];
    if (!row) return;
    scroller.current?.scrollTo({ y: Math.max(0, row.y + row.h - (viewport - s(8))), animated: true });
  }, [lastRevealed, viewport]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <KCard cream style={{ marginHorizontal: s(15), paddingHorizontal: s(12), paddingVertical: s(4), height: viewport }}>
      <ScrollView ref={scroller} nestedScrollEnabled showsVerticalScrollIndicator={false}>
      {clues.map((clue, i) => {
        const stacked = clue.revealed && clue.value.length > LONG_CLUE_CHARS;
        const iconBubble = (
          <View style={{ width: s(28), height: s(28), borderRadius: s(14), backgroundColor: '#F2ECDF', borderWidth: 1, borderColor: clue.revealed ? 'rgba(133,107,51,0.75)' : 'rgba(113,78,28,0.35)', alignItems: 'center', justifyContent: 'center', opacity: clue.revealed ? 1 : 0.6 }}>
            <KText style={{ fontSize: s(14) }}>{clue.revealed ? clue.icon : '🔒'}</KText>
          </View>
        );
        const rowStyle = { minHeight: s(38), paddingVertical: s(5), borderBottomWidth: i === clues.length - 1 ? 0 : 1, borderBottomColor: 'rgba(113,78,28,0.25)' } as const;
        const onLayout = (event: { nativeEvent: { layout: { y: number; height: number } } }) => { rowLayout.current[i] = { y: event.nativeEvent.layout.y, h: event.nativeEvent.layout.height }; };
        if (stacked) {
          return (
            <View key={clue.key} onLayout={onLayout} style={rowStyle}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                {iconBubble}
                <KText numberOfLines={1} style={{ flex: 1, marginLeft: s(11), fontFamily: fonts.bold, fontSize: s(12), letterSpacing: 0.4, color: kk.inkSoft, textTransform: 'uppercase' }}>{clue.label}</KText>
              </View>
              <KText style={{ marginTop: s(4), marginLeft: s(39), fontFamily: fonts.bold, fontSize: s(15.5), lineHeight: s(20), color: kk.ink }}>{clue.value}</KText>
            </View>
          );
        }
        return (
          <View key={clue.key} onLayout={onLayout} style={[rowStyle, { flexDirection: 'row', alignItems: 'center' }]}>
            {iconBubble}
            <KText numberOfLines={2} style={{ width: s(108), marginLeft: s(11), fontFamily: fonts.bold, fontSize: s(12), letterSpacing: 0.4, color: kk.inkSoft, textTransform: 'uppercase' }}>{clue.label}</KText>
            <KText numberOfLines={2} style={{ flex: 1, textAlign: 'right', fontFamily: clue.revealed ? fonts.bold : fonts.semi, fontSize: s(17), letterSpacing: clue.revealed ? 0 : 3, color: clue.revealed ? kk.ink : '#948356' }}>{clue.revealed ? clue.value : '● ● ● ●'}</KText>
          </View>
        );
      })}
      </ScrollView>
    </KCard>
  );
}

/** Outlined yellow pill ("Svela prossimo indizio"). */
export function GhostButton({ label, onPress, disabled }: { label: string; onPress: () => void; disabled?: boolean }) {
  const s = useS();
  return (
    <Pressable disabled={disabled} onPress={onPress} accessibilityRole="button" style={({ pressed }) => ({ marginHorizontal: s(15), marginTop: s(10), height: s(40), borderRadius: s(20), borderWidth: 1.5, borderColor: 'rgba(112,90,43,0.85)', alignItems: 'center', justifyContent: 'center', opacity: disabled ? 0.4 : pressed ? 0.8 : 1 })}>
      <KText style={{ fontFamily: fonts.condHeavy, fontSize: s(19), color: kk.inkAccent }}>{label}</KText>
    </Pressable>
  );
}

export function SectionLabel({ text }: { text: string }) {
  const s = useS();
  return <KText style={{ marginHorizontal: s(17), marginTop: s(12), marginBottom: s(7), fontFamily: fonts.condHeavy, fontSize: s(17), letterSpacing: 0.8, color: kk.inkSoft, textTransform: 'uppercase' }}>{text}</KText>;
}

export type AnswerItem = { id: string; label: string };

/** Two-column grid of answers (six per question). */
export function AnswerGrid({ answers, selectedId, correctId, onSelect }: { answers: AnswerItem[]; selectedId: string | null; correctId: string; onSelect: (id: string) => void }) {
  const s = useS();
  const answered = selectedId !== null;
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: s(15), justifyContent: 'space-between' }}>
      {answers.map((answer, index) => {
        const isCorrect = answered && answer.id === correctId;
        const isWrong = answered && answer.id === selectedId && answer.id !== correctId;
        const dim = answered && !isCorrect && !isWrong;
        const border = isCorrect ? '#5B7C50' : isWrong ? '#C62828' : kk.creamBorder;
        const bg = isCorrect ? 'rgba(111,152,98,0.38)' : isWrong ? 'rgba(255,90,80,0.30)' : 'rgba(234,225,205,0.95)';
        const badgeBg = isCorrect ? '#5B7C50' : isWrong ? '#C62828' : '#3D212A';
        return (
          <Pressable
            key={answer.id}
            disabled={answered}
            onPress={() => onSelect(answer.id)}
            accessibilityRole="button"
            style={{ width: '48.6%', minHeight: s(46), marginBottom: s(8), flexDirection: 'row', alignItems: 'center', paddingVertical: s(6), paddingLeft: s(8), paddingRight: s(10), borderRadius: s(16), borderWidth: 1.5, borderColor: border, backgroundColor: bg, opacity: dim ? 0.35 : 1 }}
          >
            <View style={{ width: s(26), height: s(26), borderRadius: s(13), backgroundColor: badgeBg, alignItems: 'center', justifyContent: 'center' }}>
              <KText style={{ fontFamily: fonts.heavy, fontSize: s(15), color: isCorrect ? '#FFFFFF' : isWrong ? '#FFFFFF' : kk.yellow }}>{isCorrect ? '✓' : isWrong ? '✕' : String.fromCharCode(65 + index)}</KText>
            </View>
            <KText numberOfLines={2} style={{ flex: 1, marginLeft: s(8), fontFamily: fonts.bold, fontSize: s(16), lineHeight: s(17), color: kk.ink }}>{answer.label}</KText>
          </Pressable>
        );
      })}
    </View>
  );
}

type FeedbackProps = { correct: boolean; title: string; detail: string; buttonLabel: string; onContinue: () => void };

export function FeedbackCard({ correct, title, detail, buttonLabel, onContinue }: FeedbackProps) {
  const s = useS();
  // La carta compare una volta a ogni risposta: e' il punto giusto per il suono (quiz e Chrono la usano entrambi).
  useEffect(() => { playSound(correct ? 'correct' : 'wrong'); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <KCard cream style={{ marginHorizontal: s(15), paddingVertical: s(12), paddingHorizontal: s(14), alignItems: 'center', borderColor: correct ? 'rgba(91,124,80,0.8)' : 'rgba(198,40,40,0.8)', elevation: 8, shadowColor: '#644817', shadowOpacity: 0.35, shadowRadius: 10, shadowOffset: { width: 0, height: 4 } }}>
      <KText style={{ fontFamily: fonts.condHeavyItalic, fontSize: s(30), lineHeight: s(32), color: correct ? '#445D3C' : '#B3261E' }}>{title}</KText>
      <KText style={{ fontFamily: fonts.semi, fontSize: s(17), color: kk.inkSoft, marginTop: s(2), marginBottom: s(10), textAlign: 'center' }}>{detail}</KText>
      <YellowButton label={buttonLabel} onPress={onContinue} />
    </KCard>
  );
}

export function YellowButton({ label, onPress }: { label: string; onPress: () => void }) {
  const s = useS();
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => ({ alignSelf: 'stretch', height: s(52), opacity: pressed ? 0.85 : 1 })}>
      <LinearGradient colors={[kk.yellowTop, kk.yellowBottom]} style={{ flex: 1, borderRadius: s(26), flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(225,211,180,0.7)' }}>
        <KText style={{ fontFamily: fonts.condHeavy, fontSize: s(26), color: kk.navyText }}>{label}</KText>
        <View style={{ width: s(11) }} />
        <Chevron size={s(13)} color={kk.navyText} thickness={s(3.2)} />
      </LinearGradient>
    </Pressable>
  );
}

type ResultProps = {
  title: string; scoreLabel: string; correct: number; total: number;
  points: number; pointsLabel: string; xp: number; correctLabel: string;
  saveFailedText?: string | null;
  /** Outcome of the daily challenge, when the round was played as one. */
  bonus?: { ok: boolean; text: string } | null;
  /** Extra layer rendered above the summary (the duel result popup). */
  overlay?: React.ReactNode;
  /** Language of the tournament note (shown only when given). */
  locale?: SupportedLocale;
  playAgainLabel: string; homeLabel: string; onPlayAgain: () => void; onHome: () => void;
};

const TOURNAMENT_NOTE = {
  it: { weekend: 'Weekend', week: 'Settimana', inWeekend: (v: number, m: number) => `questa partita entra nelle tue migliori ${m} (${v}/${m}).`, inWeek: (v: number, m: number) => `questa partita entra nelle tue migliori ${m} di oggi (${v}/${m}).`, out: (b: number) => `non entra tra le tue partite valide: per entrare servono più di ${b} punti.` },
  en: { weekend: 'Weekend', week: 'Week', inWeekend: (v: number, m: number) => `this round counts among your best ${m} (${v}/${m}).`, inWeek: (v: number, m: number) => `this round counts among your best ${m} of today (${v}/${m}).`, out: (b: number) => `it does not make your valid rounds: you need more than ${b} points to get in.` },
  es: { weekend: 'Fin de semana', week: 'Semana', inWeekend: (v: number, m: number) => `esta partida entra entre tus mejores ${m} (${v}/${m}).`, inWeek: (v: number, m: number) => `esta partida entra entre tus mejores ${m} de hoy (${v}/${m}).`, out: (b: number) => `no entra entre tus partidas válidas: necesitas más de ${b} puntos para entrar.` },
  fr: { weekend: 'Week-end', week: 'Semaine', inWeekend: (v: number, m: number) => `cette partie compte parmi tes ${m} meilleures (${v}/${m}).`, inWeek: (v: number, m: number) => `cette partie compte parmi tes ${m} meilleures d’aujourd’hui (${v}/${m}).`, out: (b: number) => `elle n’entre pas dans tes parties valides : il faut plus de ${b} points pour y entrer.` },
  de: { weekend: 'Wochenende', week: 'Woche', inWeekend: (v: number, m: number) => `diese Partie zählt zu deinen besten ${m} (${v}/${m}).`, inWeek: (v: number, m: number) => `diese Partie zählt zu deinen besten ${m} von heute (${v}/${m}).`, out: (b: number) => `sie zählt nicht zu deinen gültigen Partien: du brauchst mehr als ${b} Punkte, um hineinzukommen.` },
} as const;

/** Tells whether the round just played counts for the open tournaments (registered accounts only). */
function TournamentNote({ locale }: { locale: SupportedLocale }) {
  const s = useS();
  const items = useTournamentFeedback().filter((item) => item.points > 0);
  React.useEffect(() => () => clearTournamentFeedback(), []);
  if (items.length === 0) return null;
  const t = TOURNAMENT_NOTE[locale];
  return (
    <KCard cream style={{ marginHorizontal: s(15), marginTop: s(10), paddingVertical: s(10), paddingHorizontal: s(14), borderColor: kk.creamBorder }}>
      {items.map((item) => (
        <KText key={item.kind} style={{ marginTop: item === items[0] ? 0 : s(5), fontFamily: fonts.semi, fontSize: s(14.5), lineHeight: s(20), color: item.entered ? '#445D3C' : kk.inkSoft }}>
          <KText style={{ fontFamily: fonts.heavy, color: kk.ink }}>🏆 {item.kind === 'weekend' ? t.weekend : t.week}: </KText>
          {item.entered ? (item.kind === 'weekend' ? t.inWeekend(item.valid, item.max) : t.inWeek(item.valid, item.max)) : t.out(item.toBeat)}
        </KText>
      ))}
    </KCard>
  );
}

/** End-of-round summary shared by the four modes. */
export function QuizResult(p: ResultProps) {
  const s = useS();
  return (
    <View>
      {p.overlay}
      <KText style={{ marginTop: s(18), fontFamily: fonts.condHeavyItalic, fontSize: s(40), lineHeight: s(44), color: kk.ink, textAlign: 'center', paddingHorizontal: s(20) }}>{p.title}</KText>
      <KCard cream style={{ marginHorizontal: s(15), marginTop: s(14), paddingVertical: s(14), alignItems: 'center' }}>
        <KText style={{ fontFamily: fonts.heavy, fontSize: s(14), letterSpacing: 1.2, color: kk.inkSoft }}>{p.scoreLabel}</KText>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', minWidth: s(190), paddingTop: s(4) }}>
          <KText numberOfLines={1} style={{ flexShrink: 0, fontFamily: fonts.condHeavy, fontSize: s(62), lineHeight: s(68), color: kk.inkAccent }}>{String(p.correct)}</KText>
          <KText numberOfLines={1} style={{ flexShrink: 0, marginLeft: s(8), marginBottom: s(6), fontFamily: fonts.condHeavy, fontSize: s(36), lineHeight: s(42), color: kk.ink }}>{'/'}</KText>
          <KText numberOfLines={1} style={{ flexShrink: 0, marginLeft: s(6), marginBottom: s(6), fontFamily: fonts.condHeavy, fontSize: s(36), lineHeight: s(42), color: kk.ink }}>{String(p.total)}</KText>
        </View>
      </KCard>
      {p.bonus ? (
        <KCard cream style={{ marginHorizontal: s(15), marginTop: s(10), paddingVertical: s(10), paddingHorizontal: s(14), alignItems: 'center', borderColor: p.bonus.ok ? 'rgba(80,110,70,0.8)' : 'rgba(133,107,51,0.75)' }}>
          <KText style={{ textAlign: 'center', fontFamily: fonts.bold, fontSize: s(16), lineHeight: s(21), color: p.bonus.ok ? '#445D3C' : kk.yellow }}>{p.bonus.text}</KText>
        </KCard>
      ) : null}
      {p.locale ? <TournamentNote locale={p.locale} /> : null}
      <View style={{ flexDirection: 'row', marginHorizontal: s(15), marginTop: s(10) }}>
        <KCard cream style={{ flex: 1, marginRight: s(5), paddingVertical: s(10), alignItems: 'center' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}><Star size={s(26)} /><KText style={{ marginLeft: s(6), fontFamily: fonts.condHeavy, fontSize: s(34), color: kk.inkAccent }}>{p.points}</KText></View>
          <KText style={{ fontFamily: fonts.heavy, fontSize: s(13), letterSpacing: 1, color: kk.inkSoft }}>{p.pointsLabel}</KText>
        </KCard>
        <KCard cream style={{ flex: 1, marginLeft: s(5), paddingVertical: s(10), alignItems: 'center' }}>
          <KText style={{ fontFamily: fonts.condHeavy, fontSize: s(34), color: '#445D3C' }}>+{p.xp}</KText>
          <KText style={{ fontFamily: fonts.heavy, fontSize: s(13), letterSpacing: 1, color: kk.inkSoft }}>XP</KText>
        </KCard>
      </View>
      {p.saveFailedText ? <KText style={{ textAlign: 'center', marginHorizontal: s(20), marginTop: s(12), fontFamily: fonts.bold, fontSize: s(14), lineHeight: s(18), color: '#B3261E' }}>{p.saveFailedText}</KText> : null}
      <KText style={{ textAlign: 'center', marginTop: s(12), fontFamily: fonts.semi, fontSize: s(14), color: kk.inkSoft }}>{p.correctLabel}: {p.correct} / {p.total}</KText>
      <View style={{ marginHorizontal: s(15), marginTop: s(14) }}><YellowButton label={p.playAgainLabel} onPress={p.onPlayAgain} /></View>
      <Pressable onPress={p.onHome} accessibilityRole="button" style={{ alignItems: 'center', paddingVertical: s(14) }}>
        <KText style={{ fontFamily: fonts.bold, fontSize: s(17), color: kk.inkLink, textTransform: 'uppercase' }}>{p.homeLabel}</KText>
      </Pressable>
    </View>
  );
}

export function DemoNotice({ text }: { text: string }) {
  const s = useS();
  return <KText style={{ marginHorizontal: s(24), marginTop: s(8), textAlign: 'center', fontFamily: fonts.semi, fontSize: s(11), lineHeight: s(15), color: kk.inkSoft }}>{text}</KText>;
}

export type CareerRow = { key: string; flag: string; name: string; years: string; loan: boolean; revealed: boolean; /** Small badge shown instead of the loan label (e.g. national team). */ tag?: string };

/** Vertical timeline of the clubs of a career; not yet revealed stops show a question mark. */
const TIMELINE_VISIBLE_ROWS = 6;

export function CareerTimeline({ rows, loanLabel, focusIndex = 0 }: { rows: CareerRow[]; loanLabel: string; /** Row to keep in view (the last revealed one). */ focusIndex?: number }) {
  const s = useS();
  const scroller = React.useRef<React.ComponentRef<typeof ScrollView>>(null);
  const rowLayout = React.useRef<{ y: number; h: number }[]>([]);
  // Fixed-size box: long careers scroll inside it instead of pushing the answers down.
  const viewport = s(31) * TIMELINE_VISIBLE_ROWS;

  React.useEffect(() => {
    const row = rowLayout.current[focusIndex];
    if (!row || focusIndex === 0) return;
    // Keep the newest row visible together with the next (still hidden) one.
    const target = row.y + row.h * 2 - viewport;
    scroller.current?.scrollTo({ y: Math.max(0, target), animated: true });
  }, [focusIndex, viewport]);

  return (
    <KCard style={{ marginHorizontal: s(15), paddingHorizontal: s(14), paddingVertical: s(4), height: viewport + s(8) }}>
      <ScrollView ref={scroller} nestedScrollEnabled showsVerticalScrollIndicator persistentScrollbar>
      {rows.map((row, i) => (
        <View key={row.key} onLayout={(event) => { rowLayout.current[i] = { y: event.nativeEvent.layout.y, h: event.nativeEvent.layout.height }; }} style={{ flexDirection: 'row', alignItems: 'center', minHeight: s(31) }}>
          <View style={{ width: s(38), alignItems: 'center', alignSelf: 'stretch', justifyContent: 'center' }}>
            {i > 0 ? <View style={{ position: 'absolute', top: 0, height: '50%', width: 2, backgroundColor: 'rgba(203,147,166,0.35)' }} /> : null}
            {i < rows.length - 1 ? <View style={{ position: 'absolute', bottom: 0, height: '50%', width: 2, backgroundColor: 'rgba(203,147,166,0.35)' }} /> : null}
            <View style={{ width: s(26), height: s(26), borderRadius: s(13), backgroundColor: row.revealed ? '#6F3246' : '#401C28', borderWidth: 2, borderColor: row.revealed ? '#D69EB1' : '#7D5260', alignItems: 'center', justifyContent: 'center' }}>
              <KText style={{ fontFamily: fonts.heavy, fontSize: s(row.revealed ? 13 : 16), color: row.revealed ? kk.white : '#94717D' }}>{row.revealed ? row.flag : '?'}</KText>
            </View>
          </View>
          <View style={{ flex: 1, marginLeft: s(12), flexDirection: 'row', alignItems: 'center' }}>
            <KText numberOfLines={1} style={{ flexShrink: 1, fontFamily: row.revealed ? fonts.bold : fonts.semi, fontSize: s(18), letterSpacing: row.revealed ? 0 : 2, color: row.revealed ? kk.white : '#94717D' }}>{row.revealed ? row.name : '● ● ● ● ●'}</KText>
            {row.revealed && (row.loan || row.tag) ? (
              <View style={{ marginLeft: s(6), paddingHorizontal: s(6), paddingVertical: s(1), borderRadius: s(6), backgroundColor: kk.yellow }}>
                <KText style={{ fontFamily: fonts.heavy, fontSize: s(11), letterSpacing: 0.8, color: kk.navyText, textTransform: 'uppercase' }}>{row.tag ?? loanLabel}</KText>
              </View>
            ) : null}
          </View>
          {row.revealed ? <KText style={{ fontFamily: fonts.bold, fontSize: s(15), color: '#C4A1AD' }}>{row.years}</KText> : null}
        </View>
      ))}
      </ScrollView>
    </KCard>
  );
}
