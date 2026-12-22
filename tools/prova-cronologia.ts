// Prova la logica di Cronologia (src/utils/chronology.ts). Senza argomenti usa voci inventate (anni da 3000 a.C. a oggi);
// con la cartella dei dati veri (storia-data/generated/wikidata-storia) li usa.
// Uso (dalla cartella del progetto), in due passi:
//   1) compila:  npx tsc --target es2020 --module commonjs --skipLibCheck --outDir .prova-cronologia src/utils/chronology.ts tools/prova-cronologia.ts
//   2) esegui:  node .prova-cronologia/tools/prova-cronologia.js [../storia-data/generated/wikidata-storia]
import { readFileSync } from 'fs';
import { join } from 'path';
import {
  CHRONO_CARDS, CHRONO_GAME_LENGTH, CHRONO_MIX, createChronoGame, CHRONO_GAPS, CHRONO_LEVELS, CHRONO_MAX_ATTEMPTS, CHRONO_MAX_FAME_LEVEL, checkChronoGuess, chronoCountsAsAccurate,
  chronoCountsAsCorrect, chronoPoints, chronoPool, chronoYearOf, createChronoRound, formatChronoYear, pickChronoLock, pickChronoReveal,
  type ChronoLevel,
} from '../src/utils/chronology';
import { withSeed } from '../src/utils/rng';

type Voce = { id: string; lv: number; year?: number };
const arg = process.argv[2];
function datiVeri(dir: string): Record<string, Voce[]> {
  // data principale: nascita (na) dei personaggi, inizio (in) delle battaglie, data (da) degli eventi; vale solo se `cr` e' 1 (precisa all'anno)
  const load = (file: string, key: string): Voce[] => (JSON.parse(readFileSync(join(dir, file), 'utf8')) as Record<string, any>[])
    .map((r) => ({ id: r.i as string, lv: r.lv as number, year: r.cr === 1 && r[key] && r[key].p >= 9 ? (r[key].y as number) : undefined }));
  return { personaggi: load('personaggi.json', 'na'), battaglie: load('battaglie.json', 'in'), eventi: load('eventi.json', 'da') };
}
function datiInventati(): Record<string, Voce[]> {
  let seed = 12345;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  const make = (prefix: string, n: number): Voce[] => Array.from({ length: n }, (_, k) => ({
    id: `${prefix}${k}`, lv: 1 + Math.floor(rnd() * 3), year: Math.round(-3000 + 5020 * Math.pow(rnd(), 0.35)),
  }));
  return { personaggi: make('P', 3000), battaglie: make('B', 1800), eventi: make('E', 1500) };
}
const kinds = arg ? datiVeri(arg) : datiInventati();

let errors = 0;
const check = (ok: boolean, text: string) => { if (!ok) { errors += 1; console.error('ERRORE:', text); } };

// regole di base
check(chronoYearOf({ year: 1946 }) === 1946 && chronoYearOf({ year: -700 }) === -700 && chronoYearOf({}) === undefined, 'anno');
check(formatChronoYear(-650, 'it') === '650 a.C.' && formatChronoYear(1887, 'en') === '1887', 'formato anno');
check(chronoPoints(1) === 100 && chronoPoints(2) === 70 && chronoPoints(3) === 45 && chronoPoints(4) === 25 && chronoPoints(5) === 0 && chronoPoints(0) === 0, 'punti');
check(chronoCountsAsCorrect(4) && !chronoCountsAsCorrect(5) && !chronoCountsAsCorrect(null) && chronoCountsAsAccurate(1) && !chronoCountsAsAccurate(2), 'conteggi');
const c = checkChronoGuess(['a', 'b', 'c', 'd'], ['a', 'c', 'b', 'd']);
check(c.correct.join() === 'true,false,false,true' && !c.solved && checkChronoGuess(['a', 'b'], ['a', 'b']).solved, 'controllo tentativo');
check(createChronoRound([{ id: 'x', year: 1 }], 'easy') === null, 'pochi dati');

const ROUNDS = 2000;
for (const [kind, items] of Object.entries(kinds)) {
  console.log(`\n== ${kind} ==`);
  for (const level of CHRONO_LEVELS as ChronoLevel[]) {
    const pool = chronoPool(items, level);
    const byId = new Map(pool.map((e) => [e.id, e]));
    let failed = 0;
    let span = 0;
    const eras = [0, 0, 0, 0];
    const used = new Set<string>();
    for (let n = 0; n < ROUNDS; n += 1) {
      const round = withSeed(`${kind}-${level}-${n}`, () => createChronoRound(pool, level));
      if (!round) { failed += 1; continue; }
      const { min, max } = CHRONO_GAPS[level];
      check(round.cards.length === CHRONO_CARDS && new Set(round.cards.map((x) => x.id)).size === CHRONO_CARDS, `${kind}/${level}: 4 carte diverse`);
      const years = round.solution.map((id) => byId.get(id)?.year as number);
      check(years.every((y, i) => i === 0 || (y - years[i - 1] >= min && y - years[i - 1] <= max)), `${kind}/${level}: distanze ${years.join(',')}`);
      check(round.cards.some((card, i) => card.id !== round.solution[i]), `${kind}/${level}: non gia' in ordine`);
      check(round.solution.every((id) => items.find((x) => x.id === id && x.lv <= CHRONO_MAX_FAME_LEVEL[level])), `${kind}/${level}: notorieta'`);
      check(JSON.stringify(round) === JSON.stringify(withSeed(`${kind}-${level}-${n}`, () => createChronoRound(pool, level))), `${kind}/${level}: stesso seme, stesso round`);
      span += years[3] - years[0];
      eras[years[0] < 0 ? 0 : years[0] < 1000 ? 1 : years[0] < 1800 ? 2 : 3] += 1;
      round.solution.forEach((id) => used.add(id));
      // aiuti
      const reveal = withSeed(`r${n}`, () => pickChronoReveal(round));
      check(reveal.length === 2 && new Set(reveal).size === 2 && reveal.every((id) => round.solution.includes(id)), 'aiuto 50/50');
      const lock = withSeed(`l${n}`, () => pickChronoLock(round, round.cards.map((x) => x.id)));
      check(lock !== null && round.solution[lock.position] === lock.id, 'aiuto Risposta');
      check(pickChronoLock(round, round.solution) === null, 'aiuto Risposta con tutto a posto');
    }
    // esclusione dei codici gia' usciti
    const exclude = new Set(pool.slice(0, Math.floor(pool.length / 2)).map((e) => e.id));
    const ex = withSeed('ex', () => createChronoRound(pool, level, exclude));
    check(ex === null || ex.solution.every((id) => !exclude.has(id)), `${kind}/${level}: esclusi`);
    console.log(`  ${level.padEnd(11)} carte ${String(pool.length).padStart(4)}  riusciti ${ROUNDS - failed}/${ROUNDS}  distinte usate ${String(used.size).padStart(4)}  ` +
      `distanza media tra prima e ultima ${Math.round(span / Math.max(1, ROUNDS - failed))} anni  epoche di partenza (a.C./0-999/1000-1799/1800+) ${eras.join('/')}`);
    check(failed === 0, `${kind}/${level}: ${failed} round non riusciti`);
  }
}
// partite da 10 round
for (const [kind, items] of Object.entries(kinds)) {
  const levelCount: Record<string, number> = {};
  for (let n = 0; n < 500; n += 1) {
    const game = withSeed(`partita-${kind}-${n}`, () => createChronoGame(items));
    check(game.length === CHRONO_GAME_LENGTH, `${kind}: partita di ${game.length} round`);
    const ids = game.flatMap((r) => r.solution);
    check(new Set(ids).size === ids.length, `${kind}: carte ripetute nella partita`);
    const counts = game.reduce<Record<string, number>>((acc, r) => ({ ...acc, [r.level]: (acc[r.level] ?? 0) + 1 }), {});
    check(Object.keys(CHRONO_MIX).every((l) => counts[l] === CHRONO_MIX[l as ChronoLevel]), `${kind}: mix dei livelli ${JSON.stringify(counts)}`);
    game.forEach((r) => { levelCount[r.level] = (levelCount[r.level] ?? 0) + 1; });
  }
  console.log(`partite ${kind}: 500 ok, livelli ${JSON.stringify(levelCount)}`);
}
console.log(errors === 0 ? '\nTutto ok' : `\n${errors} errori`);
process.exit(errors === 0 ? 0 : 1);
