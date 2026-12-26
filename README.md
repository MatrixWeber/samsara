# Samsara – Zyklen des Wandels

Du bist ein Licht. Was du festhältst oder meidest, begegnet dir im nächsten Leben wieder. **Philosophisch inspirierte, vereinfachte Reflexions-Simulation:** keine Lehre, kein Persönlichkeitstest, keine Therapie.

## Starten

```sh
npm install
npm run build   # erzeugt dist/index.html: per Doppelklick öffnen, läuft offline
npm run dev     # Entwicklung auf http://127.0.0.1:8098
npm test        # Tagesablauf, Muster, Ausstieg, Rückblick
```

Der Stand liegt nur im Browser. „Neu beginnen“ löscht ihn.

## Aufbau

- `src/themen.js`: die sechs Begegnungen, ihre Zeichen und Namen
- `src/tag.js`: Ablauf eines Lebens, ohne Browser lauffähig
- `src/modell.js`: Muster, Ausgangslage, Ausstieg und Rückblick, ohne Browser lauffähig
- `src/bild.js`: Himmel, Licht und Begegnungen auf dem Canvas
- `src/main.js`: Bedienung, Hinweise und Ansichten

Begriffe stehen in [GLOSSARY.md](GLOSSARY.md), die wichtigste Entscheidung in [ADR 0001](docs/adr/0001-ausstieg-aus-entscheidungen.md).
