// Prova i round del quiz con i dati veri: npx tsc ... src/utils/bookFormat.ts tools/prova-quiz.ts ; node .prova-quiz/tools/prova-quiz.js ../storia-data/generated/wikidata-storia
import { readFileSync } from 'fs';
import { join } from 'path';
import { buildBookDatasetAsync, createBookRound, getBookClues, pickName, type BookKind } from '../src/utils/bookFormat';
const dir = process.argv[2];
const rd = (f: string) => JSON.parse(readFileSync(join(dir, f), 'utf8'));
(async () => {
  const data = await buildBookDatasetAsync({ personaggi: rd('personaggi.json'), battaglie: rd('battaglie.json'), eventi: rd('eventi.json'), nomi: rd('nomi.json') });
  for (const kind of ['author', 'book', 'character'] as BookKind[]) {
    let rounds = 0, qs = 0, noName = 0, fewClues = 0, dupOpt = 0, noCorrect = 0, nClues = 0;
    for (let r = 0; r < 300; r++) {
      const round = createBookRound(kind, data); rounds++;
      for (const q of round) {
        qs++;
        const names = q.options.map((o) => pickName(o.n, 'it'));
        if (names.some((n) => !n)) noName++;
        if (new Set(names).size !== names.length) dupOpt++;
        if (!q.options.some((o) => o.id === q.item.id)) noCorrect++;
        const c = getBookClues(q.item, data, 'it'); nClues += c.length; if (c.length < 3) fewClues++;
        if (c.some((x) => names.some((nm) => nm.length > 3 && x.value.toLowerCase().includes(nm.toLowerCase())))) { /* indizio che rivela la risposta */ (globalThis as any).leak = ((globalThis as any).leak || 0) + 1; }
      }
    }
    console.log(kind, { rounds, domande: qs, senzaNome: noName, opzioniDuplicate: dupOpt, senzaRispostaGiusta: noCorrect, pochiIndizi: fewClues, indiziMedi: (nClues / qs).toFixed(2) });
  }
  const L: Record<string, number> = {}; const ex: string[] = [];
  for (const kind of ['author', 'book', 'character'] as BookKind[]) { let leak = 0, tot = 0;
    for (const it of data.items[kind]) { tot++; const nm = pickName(it.n, 'it').toLowerCase(); if (nm.length < 4) continue;
      const hit = getBookClues(it, data, 'it').find((x) => x.value.toLowerCase().includes(nm));
      if (hit) { leak++; if (ex.length < 12) ex.push(`${kind}: ${nm} -> [${hit.label}] ${hit.value}`); } }
    L[kind] = leak; L[kind + '_su'] = tot; }
  console.log('risposta giusta nominata in un suo indizio:', L); console.log(ex.join('\n'));
  console.log('indizi che contengono il nome di una opzione:', (globalThis as any).leak || 0);
  const s = data.items.author.find((x) => pickName(x.n, 'it') === 'Napoleone Bonaparte') || data.items.author[0];
  console.log(pickName(s.n, 'it'), getBookClues(s, data, 'it'));
  const b = data.items.book[5]; console.log(pickName(b.n, 'it'), getBookClues(b, data, 'it'));
  const e = data.items.character[5]; console.log(pickName(e.n, 'it'), getBookClues(e, data, 'it'));
})();
