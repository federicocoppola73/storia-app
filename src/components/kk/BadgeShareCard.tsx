import React from 'react';
import { Image, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { kk, fonts } from '../../theme/kk';
import type { SupportedLocale } from '../../i18n/locales';
import { badgeDescription, badgeTierLabel, badgesCopy } from '../../i18n/badgesCopy';
import { SHARE_URL, TIER_COLORS, badgeById, badgeImage, badgeTier, type BadgeId } from '../../data/badges';
import { KText } from './parts';
import { kkCopy } from '../../i18n/kkCopy';

const QR_IMAGE: number = require('../../../assets/ui/qr_chroniclehound.png');

/** Dimensioni logiche della scheda (9:16, adatta alle Storie). Viene catturata a 1080 x 1920. */
export const SHARE_CARD_WIDTH = 360;
export const SHARE_CARD_HEIGHT = 640;

type Props = { badgeId: BadgeId; level: number; locale: SupportedLocale; nickname: string };

/**
 * Scheda verticale del badge, pensata per essere catturata come immagine e condivisa.
 * Usa misure fisse (non scalate): l'immagine deve uscire uguale su ogni telefono.
 */
export default function BadgeShareCard({ badgeId, level, locale, nickname }: Props) {
  const t = badgesCopy(locale);
  const badge = badgeById(badgeId);
  const text = t.badges[badgeId];
  const tier = badgeTier(badge, level);
  const tierLabel = badgeTierLabel(locale, badgeId, level);
  const headline = nickname.trim() ? t.unlockedBy.replace('{name}', nickname.trim()) : t.unlockedTitle;
  const link = SHARE_URL.replace(/^https?:\/\//, '').replace(/\/$/, '');
  return (
    <LinearGradient colors={[kk.bgTop, kk.bgLow, kk.bgBottom]} style={{ width: SHARE_CARD_WIDTH, height: SHARE_CARD_HEIGHT, paddingHorizontal: 28, paddingTop: 36, paddingBottom: 28, alignItems: 'center' }}>
      <KText style={{ fontFamily: fonts.condHeavyItalic, fontSize: 30, letterSpacing: 1, color: kk.navyText, textTransform: 'uppercase' }}>Chronicle Hound</KText>

      <KText numberOfLines={2} style={{ marginTop: 34, textAlign: 'center', fontFamily: fonts.heavy, fontSize: 16, letterSpacing: 1.5, color: kk.ink, textTransform: 'uppercase' }}>{headline}</KText>

      {/* Il badge e' l'unico elemento che si restringe se i testi sono lunghi: cosi' il riquadro con il QR in fondo non esce mai dalla scheda. */}
      <Image source={badgeImage(badge, level)} resizeMode="contain" style={{ width: 220, height: 220, minHeight: 80, flexShrink: 1, marginTop: 10 }} />

      <KText style={{ marginTop: 6, textAlign: 'center', fontFamily: fonts.condHeavyItalic, fontSize: text.name.length > 14 ? 38 : 50, lineHeight: text.name.length > 14 ? 42 : 54, color: kk.navyText, textTransform: 'uppercase' }}>{text.name}</KText>
      {/* Il livello sta in una targhetta scura: i colori bronzo, argento e oro non si leggerebbero sullo sfondo sabbia. */}
      {tier && tierLabel ? <View style={{ marginTop: 4, paddingHorizontal: 16, paddingVertical: 3, borderRadius: 12, backgroundColor: kk.card }}><KText style={{ textAlign: 'center', fontFamily: fonts.heavy, fontSize: 18, letterSpacing: 2, color: TIER_COLORS[tier], textTransform: 'uppercase' }}>{tierLabel}</KText></View> : null}
      <KText style={{ marginTop: 8, textAlign: 'center', fontFamily: fonts.semi, fontSize: 18, lineHeight: 23, color: kk.ink }}>{badgeDescription(locale, badgeId, level)}</KText>
      <KText style={{ marginTop: 6, textAlign: 'center', fontFamily: fonts.bold, fontSize: 18, color: kk.navyText }}>{t.challenge}</KText>

      <View style={{ marginTop: 'auto', alignSelf: 'stretch', alignItems: 'center', flexShrink: 0 }}>
        <KText style={{ fontFamily: fonts.condHeavyItalic, fontSize: 18, letterSpacing: 0.5, textAlign: 'center', color: kk.navyText }}>{kkCopy[locale].tagline}</KText>
        <View style={{ alignSelf: 'stretch', marginTop: 12, padding: 12, borderRadius: 14, backgroundColor: kk.card, borderWidth: 1, borderColor: 'rgba(185,126,146,0.38)', flexDirection: 'row', alignItems: 'center' }}>
          {/* Codice QR fisso verso SHARE_URL (assets/ui/qr_chroniclehound.png): va rigenerato se l'indirizzo cambia. */}
          <Image source={QR_IMAGE} style={{ width: 92, height: 92, borderRadius: 8 }} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <KText style={{ fontFamily: fonts.semi, fontSize: 14, lineHeight: 18, color: kk.white }}>{t.invite}</KText>
            <KText style={{ marginTop: 4, fontFamily: fonts.bold, fontSize: 12, color: kk.yellow }}>{link}</KText>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
}
