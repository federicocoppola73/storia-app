import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { kk, fonts, useS } from '../theme/kk';
import KKScreen from '../components/kk/KKScreen';
import CardModal from '../components/kk/CardModal';
import CollectionCard, { CARD_RATIO } from '../components/kk/CollectionCard';
import { KCard } from '../components/kk/quiz';
import { KText, ScreenHeaderBack } from '../components/kk/parts';
import type { TabKey } from '../components/kk/TabBar';
import type { SupportedLocale } from '../i18n/locales';
import { collectionsCopy } from '../i18n/collectionsCopy';
import { ALBUMS, type AlbumId, type Card } from '../data/collections';
import { ownedCount, subscribeAlbums, type AlbumCounts } from '../services/collections';

type Props = { locale: SupportedLocale; uid: string; onBack: () => void; onTabPress: (tab: TabKey) => void };

export default function CollectionsScreen({ locale, uid, onBack, onTabPress }: Props) {
  const s = useS();
  const t = collectionsCopy(locale);
  const [counts, setCounts] = useState<AlbumCounts | null>(null);
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState<Card | null>(null);
  const [albumId, setAlbumId] = useState<AlbumId>(ALBUMS[0].id);

  useEffect(() => subscribeAlbums(uid, (value) => { setCounts(value); setFailed(false); }, (error) => {
    console.warn('Unable to load cards:', error);
    setFailed(true);
  }), [uid]);

  return (
    <KKScreen locale={locale} activeTab="profile" onTabPress={onTabPress}>
      <View style={{ height: s(50), flexDirection: 'row', alignItems: 'center', paddingHorizontal: s(10), marginTop: s(2) }}>
        <ScreenHeaderBack onPress={onBack} label={t.back} />
        <KText style={{ flex: 1, textAlign: 'center', fontFamily: fonts.condHeavyItalic, fontSize: s(29), color: kk.ink }}>{t.title}</KText>
        <View style={{ width: s(40) }} />
      </View>

      <KText style={{ marginHorizontal: s(18), marginTop: s(6), fontFamily: fonts.semi, fontSize: s(14), lineHeight: s(19), color: kk.inkSoft }}>{t.info}</KText>

      {failed ? <KText style={{ margin: s(20), textAlign: 'center', fontFamily: fonts.bold, color: '#B3261E' }}>{t.error}</KText> : null}
      {!counts && !failed ? <ActivityIndicator style={{ marginTop: s(30) }} color={kk.inkAccent} /> : null}

      {counts ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, marginTop: s(12) }} contentContainerStyle={{ paddingHorizontal: s(15), gap: s(8) }}>
          {ALBUMS.map((tab) => {
            const active = tab.id === albumId;
            return (
              <Pressable key={tab.id} onPress={() => setAlbumId(tab.id)} accessibilityRole="tab" accessibilityState={{ selected: active }} style={{ paddingHorizontal: s(14), paddingVertical: s(8), borderRadius: s(18), borderWidth: 1, borderColor: active ? kk.yellow : kk.creamBorder, backgroundColor: active ? kk.yellow : '#FDEBB4' }}>
                <KText style={{ fontFamily: fonts.condHeavy, fontSize: s(17), color: active ? '#0B1E3A' : kk.ink }}>{t.albums[tab.id]}  {ownedCount(counts[tab.id] ?? {}, tab)}/{tab.cards.length}</KText>
              </Pressable>
            );
          })}
        </ScrollView>
      ) : null}

      {counts ? [ALBUMS.find((item) => item.id === albumId) ?? ALBUMS[0]].map((album) => {
        const albumCounts = counts[album.id] ?? {};
        const owned = ownedCount(albumCounts, album);
        return (
          <View key={album.id} style={{ marginTop: s(14) }}>
            <KCard cream style={{ marginHorizontal: s(15), padding: s(14) }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <KText style={{ fontFamily: fonts.condHeavyItalic, fontSize: s(24), color: kk.ink }}>{t.albums[album.id]}</KText>
                <KText style={{ fontFamily: fonts.condHeavy, fontSize: s(24), color: kk.inkAccent }}>{owned}/{album.cards.length}</KText>
              </View>
              <View style={{ height: s(9), borderRadius: s(5), backgroundColor: kk.creamTrack, overflow: 'hidden', marginTop: s(8) }}>
                <LinearGradient colors={[kk.yellowTop, kk.yellowBottom]} style={{ width: `${(owned / album.cards.length) * 100}%`, height: '100%' }} />
              </View>
              <KText style={{ marginTop: s(8), fontFamily: fonts.semi, fontSize: s(14), lineHeight: s(19), color: kk.inkSoft }}>{owned === album.cards.length ? t.done : t.prize}</KText>
            </KCard>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: s(11), marginTop: s(8) }}>
              {album.cards.map((card) => {
                const copies = albumCounts[card.id] ?? 0;
                return (
                  <View key={card.id} style={{ width: '33.333%', padding: s(4) }}>
                    <Pressable disabled={copies === 0} onPress={() => setSelected(card)} accessibilityRole="button" accessibilityLabel={copies > 0 ? card.name : `${card.number} ?`}>
                      <View style={{ width: '100%', aspectRatio: CARD_RATIO, borderRadius: s(9), overflow: 'hidden', backgroundColor: copies > 0 ? 'transparent' : '#FDEBB4', borderWidth: copies > 0 ? 0 : 1, borderColor: kk.creamBorder, alignItems: 'center', justifyContent: 'center' }}>
                        {copies > 0 ? <CollectionCard card={card} locale={locale} /> : (
                          <>
                            <KText style={{ fontFamily: fonts.condHeavy, fontSize: s(44), color: '#B59A5E' }}>?</KText>
                            <KText style={{ fontFamily: fonts.heavy, fontSize: s(13), color: '#B59A5E' }}>N. {card.number}</KText>
                          </>
                        )}
                      </View>
                    </Pressable>
                    {copies > 1 ? <KText style={{ textAlign: 'center', fontFamily: fonts.heavy, fontSize: s(12), color: kk.inkSoft }}>x{copies}</KText> : null}
                  </View>
                );
              })}
            </View>
          </View>
        );
      }) : null}

      {selected ? <CardModal card={selected} locale={locale} closeLabel={t.close} onClose={() => setSelected(null)} /> : null}
    </KKScreen>
  );
}
