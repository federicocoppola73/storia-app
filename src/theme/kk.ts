import { useWindowDimensions } from 'react-native';

/** Palette "Chronicle Hound" (bordeaux storico #542B38, oro antico #C3A15D, avorio pergamena #F1E8D5, carbone #292725, verde salvia #879184); struttura della UI (Home, Sfide, Gioca). Sampled from the approved mockup. */
export const kk = {
  bgTop: '#F7F1E3',
  bgMid: '#F1E8D5',
  bgLow: '#E7DBC0',
  bgBottom: '#D9C9A3',
  card: '#542B38',
  cardDark: '#3F1F2A',
  cardBorder: 'rgba(195,161,93,0.45)',
  /** Blu notte (bottoni su sfondo chiaro). */
  navy: '#542B38',
  /** Barra in basso color crema. */
  tabBar: '#EDE2C8',
  tabBorder: 'rgba(84,43,56,0.28)',
  tabLabelOff: '#5C524B',
  /** Box color crema (scritte scure al loro interno). */
  creamA: '#F8F2E4',
  creamB: '#EBDFC3',
  creamBorder: 'rgba(84,43,56,0.26)',
  creamTrack: '#D8C8A2',
  yellow: '#C3A15D',
  yellowTop: '#D3B676',
  yellowBottom: '#B08F4B',
  navyText: '#3A1D27',
  white: '#FFFFFF',
  /** Testo scuro per scritte direttamente sullo sfondo sabbia. */
  ink: '#292725',
  inkSoft: '#4D443B',
  inkAccent: '#8A6A2E',
  inkLink: '#542B38',
  muted: '#B7ADA0',
  soft: '#E4D9C3',
  green: '#9FB39B',
  greenBadgeA: '#879184',
  greenBadgeB: '#5E695B',
  track: '#3A1D27',
  /** Bordeaux piu' chiaro (riquadri), verde salvia scuro (riquadri) e bordo oro per i riquadri colorati. */
  wineA: '#8E4C61',
  wineB: '#703548',
  sageA: '#7F8D7B',
  sageB: '#5D6B5A',
  tileBorder: 'rgba(195,161,93,0.6)',
  onTile: '#FBF4E6',
  onTileSoft: '#EBDDC8',
} as const;

/** Font families loaded in App.tsx (Barlow family, closest match to the mockup lettering). */
export const fonts = {
  semi: 'BarlowSemiCondensed_600SemiBold',
  semiItalic: 'BarlowSemiCondensed_600SemiBold_Italic',
  bold: 'BarlowSemiCondensed_700Bold',
  boldItalic: 'BarlowSemiCondensed_700Bold_Italic',
  heavy: 'BarlowSemiCondensed_800ExtraBold',
  heavyItalic: 'BarlowSemiCondensed_800ExtraBold_Italic',
  condBold: 'BarlowCondensed_700Bold',
  condHeavy: 'BarlowCondensed_800ExtraBold',
  condHeavyItalic: 'BarlowCondensed_800ExtraBold_Italic',
  condBlackItalic: 'BarlowCondensed_900Black_Italic',
} as const;

/** The mockup is designed on a 393 pt wide screen: everything scales proportionally from there. */
const DESIGN_WIDTH = 393;
export function useS(): (n: number) => number {
  const { width } = useWindowDimensions();
  const factor = Math.min(Math.max(width / DESIGN_WIDTH, 0.8), 1.3);
  return (n: number) => Math.round(n * factor * 100) / 100;
}
