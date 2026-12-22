/**
 * Dati di personaggi, battaglie ed eventi storici del repository storia-data (cartella generated/wikidata-storia, creata da
 * tools/pubblica_storia.py): scaricati e aggiornati come gli altri gruppi di dati, con una copia inclusa nell'app per il primo avvio.
 */
import { createDownloadedStore } from './downloadedData';
import { buildBookDatasetAsync, type BookDataset, type BookItem, type BookKind, type BookNames, type RawBook } from '../utils/bookFormat';

const store = createDownloadedStore<BookDataset>({
  folder: 'wikidata-storia',
  build: async (read) => {
    const [personaggi, battaglie, eventi, nomi] = await Promise.all([
      read<RawBook[]>('personaggi.json'), read<RawBook[]>('battaglie.json'), read<RawBook[]>('eventi.json'), read<BookNames>('nomi.json'),
    ]);
    if (!Array.isArray(personaggi) || !Array.isArray(battaglie) || !Array.isArray(eventi) || !nomi || typeof nomi !== 'object') return null;
    return buildBookDatasetAsync({ personaggi, battaglie, eventi, nomi });
  },
});

export const prepareBookData = () => store.prepare();
export const getBookData = () => store.get();

/** Carica i dati gia' sul telefono (inclusi nell'app o scaricati), senza aspettare la rete. */
export const loadBookData = () => store.load();

/** Carica e, se serve, aggiorna i dati. */
export async function refreshBookData(): Promise<void> {
  await store.load();
  if ((await store.sync()) === 'aggiornato') await store.load();
}

/** Una voce di un round di duello dal suo codice (null se non e' nei dati locali). */
export function findBookItem(kind: BookKind, id: string): BookItem | undefined {
  return store.get()?.byId[kind].get(id);
}
