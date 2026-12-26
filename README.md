# Samsara – Zyklen des Wandels

Interaktives Rad, in dem Entscheidungen über mehrere Leben nachwirken. **Philosophisch inspirierte, vereinfachte Reflexions-Simulation:** keine Lehre, kein Persönlichkeitstest, keine Therapie.

## Starten

```sh
npm install
npm run build   # erzeugt dist/index.html: per Doppelklick öffnen, läuft offline
npm run dev     # Entwicklung auf http://127.0.0.1:8098
npm test        # Ausstieg, Wiederkehr, Situationen, Rückblick
```

Der Stand liegt nur im Browser. „Neu beginnen“ löscht ihn.

## Skizzen

`npm run skizzen` erzeugt `dist-skizzen/index.html`: vier spielbare Entwürfe für eine neue Richtung, nicht Teil der App. Quellen in `skizzen/`.

## Aufbau

- `src/leben.js`: alle Menschen, Situationen, Handlungen und ihre Wirkungen. Texte hier ändern, danach `npm test`.
- `src/modell.js`: Regeln, Verlauf, Ausstieg und Rückblick, ohne Browser lauffähig
- `src/rad.js`: Tuscheringe, deren Form den Mustern folgt
- `src/main.js`: Ansichten und Bedienung

Begriffe stehen in [GLOSSARY.md](GLOSSARY.md), die wichtigste Entscheidung in [ADR 0001](docs/adr/0001-ausstieg-aus-entscheidungen.md).
