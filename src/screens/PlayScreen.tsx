import React from 'react';
import { Image, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { kk, fonts, useS } from '../theme/kk';
import type { SupportedLocale } from '../i18n/locales';
import { kkCopy } from '../i18n/kkCopy';
import type { QuizMode } from '../data/challenges';

/** Le tre modalita' Cronologia (ordinare 4 carte per anno); la schermata di gioco arriva dopo. */
export type ChronoMode = 'chrono-author' | 'chrono-book' | 'chrono-character';
export type PlayMode = QuizMode | ChronoMode;
/** Mostra le tessere Cronologia nella schermata Gioca: da tenere a false finche' la schermata di gioco non e' pronta. */
export const SHOW_CHRONO = true;
import KKScreen from '../components/kk/KKScreen';
import { img } from '../components/kk/images';
import { Art, KText, ScreenHeaderBack } from '../components/kk/parts';
import type { TabKey } from '../components/kk/TabBar';
import type { HintCounts } from './HomeScreen';

type Props = {
  locale: SupportedLocale;
  hints: HintCounts;
  onStartMode: (mode: PlayMode) => void;
  onBack: () => void;
  onTabPress: (tab: TabKey) => void;
};

const modes: { mode: PlayMode; lines: [string, string]; art: number; border: string; ratio: number }[] = [
  { mode: 'author', lines: ['AUTHOR', 'ID'], art: img.modeAuthor, border: 'rgba(197,167,102,0.9)', ratio: 1.03 },
  { mode: 'book', lines: ['BOOK', 'ID'], art: img.modeBook, border: 'rgba(205,150,255,0.9)', ratio: 1.03 },
  { mode: 'character', lines: ['CHARACTER', 'ID'], art: img.modeCharacter, border: 'rgba(169,195,160,0.9)', ratio: 1.03 },
  { mode: 'chrono-author', lines: ['CHRONO', 'AUTHOR'], art: img.modeChronoAuthor, border: 'rgba(197,167,102,0.9)', ratio: 1.03 },
  { mode: 'chrono-book', lines: ['CHRONO', 'BOOK'], art: img.modeChronoBook, border: 'rgba(205,150,255,0.9)', ratio: 1.03 },
  { mode: 'chrono-character', lines: ['CHRONO', 'CHARACTER'], art: img.modeChronoCharacter, border: 'rgba(169,195,160,0.9)', ratio: 1.03 },
];

export default function PlayScreen({ locale, hints, onStartMode, onBack, onTabPress }: Props) {
  const s = useS();
  const { width: screenWidth } = useWindowDimensions();
  // Compact grid: three rows of two tiles fit together with the title, the tagline and the hints pill; an odd last tile is centred with the same width.
  const tileWidth = Math.min(s(146), (screenWidth - 2 * s(17) - s(12)) / 2);
  const t = kkCopy[locale];
  const backdrop = (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Image source={img.bgGiocaTop} resizeMode="cover" style={{ position: 'absolute', left: 0, top: s(-6), width: '100%', height: s(252) }} />
      <LinearGradient colors={[kk.bgTop, 'rgba(232,223,200,0)']} style={{ position: 'absolute', left: 0, right: 0, top: s(-10), height: s(46) }} />
      <LinearGradient colors={['rgba(223,186,108,0)', kk.bgLow]} style={{ position: 'absolute', left: 0, right: 0, top: s(206), height: s(44) }} />
    </View>
  );
  const rows: (typeof modes)[number][][] = [];
  const shown = SHOW_CHRONO ? modes : modes.filter((m) => !m.mode.startsWith('chrono-'));
  for (let i = 0; i < shown.length; i += 2) rows.push(shown.slice(i, i + 2));

  return (
    <KKScreen locale={locale} activeTab="play" onTabPress={onTabPress} backdrop={backdrop}>
      <View style={{ height: s(50), marginTop: s(2), flexDirection: 'row', alignItems: 'center', paddingHorizontal: s(10) }}>
        <ScreenHeaderBack onPress={onBack} label={t.back} />
        <KText numberOfLines={1} style={{ flex: 1, textAlign: 'center', fontFamily: fonts.condHeavy, fontSize: s(27), color: kk.ink, letterSpacing: 0.3 }}>{t.playTitle}</KText>
        <View style={{ width: s(40) }} />
      </View>

      {/* big title */}
      <View style={{ height: s(108), alignItems: 'center', justifyContent: 'center', marginTop: s(-2) }}>
        <View style={{ transform: [{ rotate: '-4deg' }], alignItems: 'center' }}>
            <KText style={{ fontFamily: fonts.condBlackItalic, fontSize: s(30), color: kk.ink }}>{t.momentTop}</KText>
            <KText style={{ fontFamily: fonts.condBlackItalic, fontSize: s(50), lineHeight: s(52), color: kk.inkAccent }}>{t.momentBottom}</KText>
        </View>
      </View>

      <View style={{ marginTop: s(4), gap: s(12), alignItems: 'center' }}>
        {rows.map((row) => (
          <View key={row.map((m) => m.mode).join('-')} style={{ flexDirection: 'row', gap: s(12) }}>
            {row.map((item) => <ModeTile key={item.mode} s={s} item={item} width={tileWidth} onPress={() => onStartMode(item.mode)} />)}
          </View>
        ))}
      </View>

      {/* tagline */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: s(12) }}>
        <Image source={img.boltLeft} resizeMode="contain" style={{ width: s(46), height: s(18) }} />
        <KText numberOfLines={1} style={{ flexShrink: 1, fontFamily: fonts.semiItalic, fontSize: s(20), color: kk.inkSoft, marginHorizontal: s(8) }}>{t.tagline}</KText>
        <Image source={img.boltRight} resizeMode="contain" style={{ width: s(46), height: s(18) }} />
      </View>

      {/* hints pill */}
      <LinearGradient colors={[kk.creamA, kk.creamB]} style={{ marginHorizontal: s(30), marginTop: s(9), height: s(44), borderRadius: s(22), borderWidth: 1, borderColor: kk.creamBorder, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
        <KText numberOfLines={1} style={{ fontFamily: fonts.bold, fontSize: s(16), color: kk.ink }}>{t.hintsLabel}</KText>
        <Image source={img.iconScissors} resizeMode="contain" style={{ width: s(24), height: s(24), marginLeft: s(9) }} />
        <KText style={{ fontFamily: fonts.bold, fontSize: s(16), color: kk.ink, marginLeft: s(4) }}>50/50 × {hints.fiftyFifty}</KText>
        <View style={{ width: 1.5, height: s(22), backgroundColor: 'rgba(113,78,28,0.45)', marginHorizontal: s(10) }} />
        <Image source={img.iconBulb} resizeMode="contain" style={{ width: s(24), height: s(24) }} />
        <KText style={{ fontFamily: fonts.bold, fontSize: s(16), color: kk.ink, marginLeft: s(4) }}>{t.hintAnswer.charAt(0) + t.hintAnswer.slice(1).toLowerCase()} × {hints.revealAnswer}</KText>
      </LinearGradient>
    </KKScreen>
  );
}

function ModeTile({ s, item, onPress, width }: { s: (n: number) => number; item: (typeof modes)[number]; onPress: () => void; width: number }) {
  const k = width / s(172.5);   // the tile was designed 172.5 pt wide: texts and margins follow its size
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={item.lines.join(' ')} style={({ pressed }) => [{ width, aspectRatio: item.ratio }, { opacity: pressed ? 0.88 : 1 }]}>
      <View style={{ flex: 1, borderRadius: s(26 * k), borderWidth: 2, borderColor: item.border, overflow: 'hidden', shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 8, shadowOffset: { width: 0, height: 5 } }}>
        <View style={{ flex: 1 }}>
          <Art source={item.art} resizeMode="stretch" />
          <View style={{ position: 'absolute', left: s(10), right: s(10), top: '58%', bottom: s(6 * k), alignItems: 'center', justifyContent: 'center' }}>
            {item.lines.map((line) => (
              <KText key={line} style={{ fontFamily: fonts.condHeavyItalic, fontSize: s(29 * k), lineHeight: s(32 * k), color: kk.white, textShadowColor: 'rgba(0,0,0,0.55)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 3 }}>{line}</KText>
            ))}
          </View>
        </View>
      </View>
    </Pressable>
  );
}
