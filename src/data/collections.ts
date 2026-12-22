/** Raccolte di figurine di Chronicle Hound: menti geniali (mondo); usa = donne nella storia; natura = esploratori e scoperte.
 *  Gli id interni (mondo / usa / natura) restano quelli di prima perche' sono scritti anche in firestore.rules:
 *  mondo = menti geniali, usa = donne nella storia, natura = esploratori. */
export type Rarity = 'common' | 'rare' | 'legendary';
export type AlbumId = 'mondo' | 'usa' | 'natura';
export type Card = { id: string; number: number; name: string; rarity: Rarity; image: number; albumId: AlbumId };
export type Album = { id: AlbumId; cards: Card[] };

export const DUPLICATE_XP: Record<Rarity, number> = { common: 5, rare: 10, legendary: 25 };
export const DROP_WEIGHT: Record<Rarity, number> = { common: 10, rare: 6, legendary: 3 };
/** Dopo questo numero di doppioni di fila, la figurina successiva è sicuramente nuova. */
export const MAX_DUPLICATES_IN_A_ROW = 3;

const make = (albumId: AlbumId, prefix: string, rows: [string, Rarity, number][]): Card[] =>
  rows.map(([name, rarity, image], index) => ({ id: `${prefix}${String(index + 1).padStart(2, '0')}`, number: index + 1, name, rarity, image, albumId }));

const mondo = make('mondo', 'm', [
  ["Leonardo da Vinci", 'legendary', require('../../assets/cards/m01.jpg')],
  ["Albert Einstein", 'legendary', require('../../assets/cards/m02.jpg')],
  ["Galileo Galilei", 'rare', require('../../assets/cards/m03.jpg')],
  ["Isaac Newton", 'rare', require('../../assets/cards/m04.jpg')],
  ["Marie Curie", 'rare', require('../../assets/cards/m05.jpg')],
  ["Archimede", 'common', require('../../assets/cards/m06.jpg')],
  ["Charles Darwin", 'common', require('../../assets/cards/m07.jpg')],
  ["Nikola Tesla", 'common', require('../../assets/cards/m08.jpg')],
  ["Louis Pasteur", 'common', require('../../assets/cards/m09.jpg')],
  ["Niccolò Copernico", 'common', require('../../assets/cards/m10.jpg')],
]);

const usa = make('usa', 'u', [
  ["Cleopatra", 'legendary', require('../../assets/cards/u01.jpg')],
  ["Giovanna d’Arco", 'legendary', require('../../assets/cards/u02.jpg')],
  ["Elisabetta I", 'rare', require('../../assets/cards/u03.jpg')],
  ["Caterina la Grande", 'rare', require('../../assets/cards/u04.jpg')],
  ["Rosa Parks", 'rare', require('../../assets/cards/u05.jpg')],
  ["Maria Teresa d’Austria", 'common', require('../../assets/cards/u06.jpg')],
  ["Frida Kahlo", 'common', require('../../assets/cards/u07.jpg')],
  ["Florence Nightingale", 'common', require('../../assets/cards/u08.jpg')],
  ["Amelia Earhart", 'common', require('../../assets/cards/u09.jpg')],
  ["Maria Montessori", 'common', require('../../assets/cards/u10.jpg')],
]);

const natura = make('natura', 'n', [
  ["Marco Polo", 'legendary', require('../../assets/cards/n01.jpg')],
  ["Cristoforo Colombo", 'legendary', require('../../assets/cards/n02.jpg')],
  ["Ferdinando Magellano", 'rare', require('../../assets/cards/n03.jpg')],
  ["James Cook", 'rare', require('../../assets/cards/n04.jpg')],
  ["Neil Armstrong", 'rare', require('../../assets/cards/n05.jpg')],
  ["Vasco da Gama", 'common', require('../../assets/cards/n06.jpg')],
  ["Amerigo Vespucci", 'common', require('../../assets/cards/n07.jpg')],
  ["Roald Amundsen", 'common', require('../../assets/cards/n08.jpg')],
  ["Ernest Shackleton", 'common', require('../../assets/cards/n09.jpg')],
  ["Edmund Hillary", 'common', require('../../assets/cards/n10.jpg')],
]);

/** Gli album entrano nell'estrazione giornaliera solo se elencati qui. */
export const ALBUMS: Album[] = [
  { id: 'mondo', cards: mondo },
  { id: 'usa', cards: usa },
  { id: 'natura', cards: natura },
];
export const TOTAL_CARDS = ALBUMS.reduce((sum, album) => sum + album.cards.length, 0);
export const getAlbum = (id: AlbumId): Album => ALBUMS.find((album) => album.id === id) ?? ALBUMS[0];

/** Avatar del profilo: uno per ogni album completato. 'none' = iniziale del nickname. */
export type AvatarChoice = 'none' | AlbumId;
export const AVATAR_IMAGES: Record<AlbumId, number> = {
  mondo: require('../../assets/cards/avatar-mondo.png'),
  usa: require('../../assets/cards/avatar-usa.png'),
  natura: require('../../assets/cards/avatar-natura.png'),
};
