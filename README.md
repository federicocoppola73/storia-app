# Chronicle Hound — App

> **STATO: copia di LitMyst appena fatta (17/12/2026).** Rinominata "Chronicle Hound", ma il contenuto e' ancora quello dei libri.
> Il testo qui sotto e il codice descrivono ancora LitMyst finche' non vengono adattati.
>
> **Valori segnaposto da sostituire** (non puntano all'infrastruttura di LitMyst):
> - progetto Firebase: `.firebaserc`, `tools/prova-regole.js` (`chronicle-hound-firebase-project`); serve un progetto nuovo, `google-services.json`, `.env`;
> - `bundleIdentifier` e `package` in `app.json` (`com.chroniclehound.app`), nome e icona negli store;
> - `SHARE_URL` in `src/data/badges.ts` e `web/index.html` (`https://fcdeveloperapps.github.io/chroniclehound/`; il QR `assets/ui/qr_chroniclehound.png` e' gia' rigenerato per questo indirizzo);
> - icona, splash, copertine e colori in `assets/brand/` e `assets/ui/` sono ancora quelli di LitMyst;
> - endpoint e chiave delle segnalazioni in `.env.example`; link degli store in `src/services/updateCheck.ts`.
>
> **Da adattare al tema storico** (in ordine): dati (`storia-data`) -> `src/services/bookData.ts` e `src/utils/bookFormat.ts` (indizi e domande per
> personaggi, battaglie, eventi) -> schermate di gioco e Chrono (`ChronoQuizScreen`, `src/utils/chronology.ts`: anni a.C. e date con precisione)
> -> testi (`src/i18n/translations.ts`, slogan, categorie) -> figurine/album (`src/data/collections.ts`, `src/i18n/cardsCopy.ts`) -> badge
> (`scripts/generate_badges.py`, `src/data/badges.ts`) -> titoli dei livelli (`src/utils/levelTitle.ts`) -> regole Firestore (nuove modalita').

Quiz a indizi a tema storico: **personaggi** (defunti, scrittori esclusi), **battaglie e guerre**, **eventi storici**, e giochi di ordinamento cronologico. Schermate: login, profilo, sfide del giorno, missioni, duelli, tornei, classifiche, figurine.

Dati: repository `storia-data` (Wikidata, CC0). L'app ne tiene una copia inclusa (`assets/data/`) e si aggiorna da sola da `https://raw.githubusercontent.com/federicocoppola73/storia-data/main/generated/`.

## Come funzionano i quiz
- `src/utils/bookFormat.ts`: indizi (dal più difficile al più facile), risposte sbagliate, giri di 10 domande.
- `src/services/bookData.ts`: scarica e prepara i dati (autori, libri, personaggi, nomi in 5 lingue).
- `src/screens/BookQuizScreen.tsx`: la schermata del quiz.
- Livelli (facile/medio/difficile) già nei dati, dalle pagine Wikipedia di ogni voce.

## Prima di provarla
1. Creare il progetto Firebase di Chronicle Hound (Authentication con email, Google e Apple; Firestore; Functions) e compilare `.env` (vedi `.env.example`).
2. Aggiungere `google-services.json` del nuovo progetto e sostituire `iosUrlScheme` in `app.json` (`DA-SOSTITUIRE`).
3. Pubblicare `firestore.rules` e le funzioni in `functions/` sul nuovo progetto; aggiornare `tools/prova-regole.js` (`PROJECT`).
4. Progetto EAS (`eas init`).

## Ancora da fare
- Testi residui di calcio in `src/i18n/kkCopy.ts`.
- Gioco degli incipit (rimandato): i dati sono già in `libri.json` (campo `inc`).
- Quarta raccolta "Oggetti dello scrittore" (serve un nuovo album nelle regole Firestore).

## Segnalazioni
L'app invia le segnalazioni all'indirizzo `EXPO_PUBLIC_REPORTS_URL` con la chiave `EXPO_PUBLIC_REPORTS_SHARED_KEY` (vedi `.env.example`); ogni segnalazione porta `app: "Chronicle Hound"`.

## Dati inclusi
```
python tools/dati/incorpora_dati.py ../storia-data/generated
```
Da rifare prima di ogni build di rilascio.

## Badge e condivisione
- 13 badge (`src/data/badges.ts`). **Singoli** (oro): Prima pagina (primo quiz), Serie di 7 (7 giorni di fila). **A livelli** (bronzo/argento/oro): Cecchino (round 10/10: 1/5/15), Duellante (duelli vinti: 5/15/30), Collezionista (album completati: 1/2/3), uno per modalità, round completati 5/20/50 (Biografo = Author ID, Bibliotecario = Book ID, Protagonista = Character ID, Archivista = Chrono Author, Cronologo = Chrono Book, Viaggiatore = Chrono Character), Podio del weekend e Podio della settimana (tornei chiusi nei primi 3 posti: 5/10/20, dai bonus `prize_*` scritti dalla Cloud Function dei premi).
- Cronologia: 4 carte, 4 tentativi per round (100/70/45/25 punti), 10 round a partita. Il risultato si salva come gli altri quiz con modalità `chrono-author`, `chrono-book`, `chrono-character` (XP, punti, statistiche; esclusa dai tornei weekend e settimanale, da valutare in futuro); le regole Firestore le ammettono.
- `checkBadges()` (`src/services/badges.ts`) controlla i traguardi dopo ogni cambio di XP/punti, dopo il premio giornaliero e a ogni cambio schermata, mai durante un quiz. Documento `users/{uid}/badges/{id}` = `{ level, unlockedAt }`; il livello può solo salire. Controllo lato app, non a prova di barare.
- Il contatore dei badge (Profilo e schermata "I miei badge") conta i traguardi, non i badge: uno singolo vale 1, uno a livelli vale 3 (bronzo, argento, oro). Totale in `TOTAL_BADGE_LEVELS`, ottenuti con `badgeLevelsDone()` (`src/data/badges.ts`).
- Schermata "I miei badge" dal Profilo; popup di sblocco; "Condividi" crea una scheda 1080x1920 (`BadgeShareCard`, `react-native-view-shot` + `expo-sharing`) con QR e link.
- Link: `SHARE_URL` (`https://fcdeveloperapps.github.io/chroniclehound/`) è una pagina di reindirizzamento (sorgente in `web/`). In `web/index.html` va sostituito `IOS_URL` con il link diretto dell'App Store. Se cambia l'indirizzo, rigenera `assets/ui/qr_chroniclehound.png`.
- Icone: `python scripts/generate_badges.py` (serve `rsvg-convert`).
- **Regole Firestore da ripubblicare** (sezione `badges`) e **nuova build** (due librerie native nuove).
- Lingue iOS: `locales/` + plugin `expo-localization` in `app.json`.

## Suoni e musica

- Effetti (`assets/audio/correct.wav`, `wrong.wav`, `badge.wav`, `card.wav`): risposta giusta/sbagliata (carta di esito di quiz e Chrono), badge appena sbloccato, figurina del giorno. Musica (`music.wav`, loop di circa 27 s): in tutte le schermate tranne i quiz (autori, libri, personaggi e Chrono), con dissolvenza in entrata e in uscita; l'elenco delle schermate senza musica e' `QUIZ_SCREENS` in `App.tsx`.
- Servizio: `src/services/sound.ts` (expo-audio). Con il telefono in silenzioso non suona; ogni errore audio viene ignorato. Interruttori "Effetti sonori" e "Musica" nelle Impostazioni (testi in `src/i18n/soundCopy.ts`), salvati in `@chroniclehound/sound-settings`.
- I file sono sintetizzati da `scripts/generate_audio.py` (numpy e scipy): nessun campione esterno, quindi nessuna licenza da rispettare. Per cambiare carattere o tempo si modificano le note e i timbri nello script e si rilancia.

## Titoli di livello
- Ogni fascia di livelli ha un titolo (1-5, 6-10, 11-30, 31-50, 51-70, 71-90, oltre 90) in `src/utils/levelTitle.ts`, nelle cinque lingue. Si calcola dal livello, non si salva su Firestore. Si vede nella Home (sopra gli XP) e nel Profilo (sopra la riga del livello). Toccando la scheda degli XP nella Home si apre il riepilogo `LevelsModal` con le fasce e gli XP totali per raggiungerle (calcolati da `levelStartXp`).
