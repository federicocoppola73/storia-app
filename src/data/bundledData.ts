// File generato da tools/dati/incorpora_dati.py: non modificarlo a mano.
import type { DataManifest } from '../services/downloadedData';

/** Dati inclusi nell'app per il primo avvio (caricati solo quando servono). */
export type BundledSet = { manifest: DataManifest; files: Record<string, () => unknown> };

// Ancora vuoto: i dati storici (storia-data/generated/wikidata-storia) si incorporano con tools/dati/incorpora_dati.py
// quando l'estrazione e' finita. Finche' e' vuoto l'app li scarica al primo avvio (serve la rete).
export const BUNDLED: Record<string, BundledSet> = {};
