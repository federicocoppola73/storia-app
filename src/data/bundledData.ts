// File generato da tools/dati/incorpora_dati.py: non modificarlo a mano.
import type { DataManifest } from '../services/downloadedData';

/** Dati inclusi nell'app per il primo avvio (caricati solo quando servono). */
export type BundledSet = { manifest: DataManifest; files: Record<string, () => unknown> };

export const BUNDLED: Record<string, BundledSet> = {
  'wikidata-libri': {
    manifest: require('../../assets/data/wikidata-libri/manifest.json') as DataManifest,
    files: {
      'autori.json': () => require('../../assets/data/wikidata-libri/autori.json'),
      'libri.json': () => require('../../assets/data/wikidata-libri/libri.json'),
      'personaggi.json': () => require('../../assets/data/wikidata-libri/personaggi.json'),
      'nomi.json': () => require('../../assets/data/wikidata-libri/nomi.json'),
    },
  },
};
