# Soria Moria slott

3D-flyspill for barn på 6–9 år. Alt av tekst i spillet, kommentarer og commit-meldinger er på norsk bokmål. Repoet er offentlig: skriv aldri inn navn, e-post eller andre opplysninger om familien.

## Slik henger det sammen

- `index.html` er hele spillet, uten byggesteg. Three.js r159 (UMD). Nyere versjoner har ikke UMD-filen.
- GitHub Pages publiserer `main` automatisk: https://johanhessedal85-lang.github.io/soria-moria-slott/
- En eldre utgave ligger som artifact på claude.ai (`931a01ff-a40d-41ba-864c-d2116dcc4825`, offentlig). Den finnes for å flytte framgang til den egne siden. Lag den med `tester/claude-utgave.py`. Der må siden aldri kalle `location.reload()`, og «Spill sammen» er skjult.
- Ved hver nye utgave: øk `VERSJON` i `index.html` og tallet i `versjon.txt` til det samme. Ellers virker ikke oppdateringsknappen.

## Ikke ødelegg

- Lagringen: nøkkelen `luft-under-vingene.v1`, oppdrags-id-ene og rekkefølgen på `FJAER`. Fjær lagres som indeks, så nye fjær legges bakerst. Nye felter får standardverdi i `NY()`.
- Nettstedets adresse og ikon. De ligger på Hjem-skjermen på iPad.
- Alt som kommer fra en annen spiller eller en flyttelenke, kontrolleres før bruk.

## Innhold

- Fem nivåer med fem oppdrag, så Soria Moria slott med steingåte. Tre vanskelighetsgrader. Hvert nivå gir sterkere vinger og to nye plagg.
- Figurer: Jordbærjente, Blåbærjente og Ferskenjente, laget av `lagBaerfigur` etter `OPPSKRIFT`. Spilleren kan endre hud, hår, øyne og støvler (`VALG`); valg 0 er originalen. Jordbærjente følger en barnetegning, så ikke endre uttrykket uten å spørre. Den gamle figuren «flyger» er tatt ut av valget.
- Stil: «Malt eventyr», med myke former, varmt lys og gress. Kvaliteten senkes automatisk på trege enheter (`settKvalitet`).
- Norgesboka: 15 ekte steder (`STEDER`) låses opp av oppdrag. Nye fakta skal ha kilde i `KILDER.md`.
- Styring må virke med bare touch. Man kan ikke tape, og landing skal være snill.
- Spill sammen: PeerJS sin åpne tjeneste, kode på fire bilder, to spillere. Ingen chat og ingen navn. Oppdrag og fjær er foreløpig hver for seg.

## Test

`cd tester && npm install && npm test`. Er Playwright alt installert på maskinen, holder det med `npm install peer --no-save`. `node nivaa.js <0-5> [0-2]` lar en robot spille ett nivå. `window.Spill` er åpnet for testene. Ta skjermbilder ved endringer i utseendet.

## Ikke prøvd ennå

- Fart på eldre iPad over tid. Spill sammen er bekreftet mellom to ekte iPader.

## Idéer videre

- Felles oppdrag for to, for eksempel lam og steingåter.
- Innspilte stemmer i stedet for enhetens talestemme.
