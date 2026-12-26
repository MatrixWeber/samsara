# Samsara – Zyklen des Wandels

*[English version](README.md)*

Du bist ein Licht am Himmel. Liebe, Angst, Erfolg, Leid anderer, Macht und Verlust kommen vorbei und ziehen weiter. Was du festhältst oder meidest, begegnet dir im nächsten Leben wieder.

Samsara ist eine ruhige, interaktive Web-App über Anhaftung, Wiederkehr und Loslassen. Sie läuft im Browser, ohne Anmeldung und ohne Installation. Verfügbar auf Englisch, Deutsch, Spanisch und Russisch.

**▶ [Jetzt ausprobieren](https://matrixweber.github.io/samsara/)**

![Das Licht links, rechts die dunkle Begegnung „Leid anderer“, am Himmel die Sterne früherer Leben](docs/bilder/begegnung.jpg)

> **Philosophisch inspirierte, vereinfachte Reflexions-Simulation.** Sie ist keine religiöse Lehre, kein Persönlichkeitstest und keine Therapie. Die Regeln sind für diese App erfunden.

## Worum es geht

In mehreren indischen Traditionen bezeichnet Samsara den Kreislauf aus Geburt, Tod und Wiedergeburt. Die App macht daraus eine Frage zum Ausprobieren: Was passiert, wenn ich Schönes festhalte und Schwerem ausweiche, und was, wenn nicht?

Ein Leben dauert gut eine Minute. Du bewegst dein Licht, und es kommt darauf an, wohin:

| Was du tust | Was geschieht |
|---|---|
| Schönem folgen, wenn es weiterzieht | Es hängt an dir, macht dich schwer und kommt ins nächste Leben mit. |
| Bei Schönem sein und es ziehen lassen | Es wird ein Stern und bleibt am Himmel. |
| Dunklem ausweichen | Es kommt im nächsten Leben größer und näher zurück. |
| Zu Dunklem hingehen und bleiben | Es öffnet sich und zeigt, was darin ist. |

![Zweites Leben: Drei festgehaltene Dinge hängen grau am Licht](docs/bilder/festgehalten.jpg)

## Muster und Ausstieg

Aus deinem Umgang mit den Begegnungen entstehen vier Muster, die das nächste Leben verändern:

- **Anhaftung** zieht dein Licht dem Schönen hinterher.
- **Unruhe** verkürzt schöne Begegnungen und lässt das Licht zittern.
- **Klarheit** lässt dich sehen, was im Dunklen ist.
- **Gleichmut** gibt Schönem mehr Zeit.

Nach jedem Leben zeigt ein Rückblick, was sich verfestigt oder gelöst hat und ob der Kreislauf weiterläuft.

![Rückblick: Rad mit sechs Begegnungen, daneben die Veränderung der vier Muster](docs/bilder/rueckblick.jpg)

Der Kreislauf bricht, wenn die Muster zwei Leben nacheinander ruhig sind und nichts mehr an dir hängt, frühestens nach dem dritten Leben. Zufall spielt keine Rolle, und Nichtstun reicht nicht.

## Bedienung

| | Bewegen | Festgehaltenes lösen |
|---|---|---|
| Maus | Zeiger bewegen | Klicken |
| Touch | Ziehen | Tippen |
| Tastatur | Pfeiltasten | Leertaste oder Enter |

Die Sprache wählst du oben links, auf der Startseite oder im Rückblick.

## Selbst bauen

Voraussetzung ist [Node.js](https://nodejs.org) ab Version 22.12.

```sh
git clone https://github.com/MatrixWeber/samsara.git
cd samsara
npm install
npm run build
```

Danach `dist/index.html` per Doppelklick öffnen. Die Datei enthält alles und braucht weder Server noch Internet.

Spielstand und Sprache bleiben in deinem Browser. Die App sendet keine Daten. „Neu beginnen“ löscht den Spielstand.

## Entwickeln

```sh
npm run dev   # http://127.0.0.1:8098
npm test      # Tagesablauf, Muster, Ausstieg, Rückblick, Sprachen
```

Gebaut mit JavaScript, Canvas und [Vite](https://vite.dev), ohne Framework.

- `src/sprachen.js`: alle Texte in allen Sprachen
- `src/themen.js`: die sechs Begegnungen und ihre Zeichen
- `src/tag.js`: Ablauf eines Lebens, ohne Browser lauffähig
- `src/modell.js`: Muster, Ausgangslage, Ausstieg und Rückblick, ohne Browser lauffähig
- `src/bild.js`: Himmel, Licht und Begegnungen auf dem Canvas
- `src/main.js`: Bedienung, Hinweise und Ansichten

Für eine weitere Sprache einen Block in `src/sprachen.js` kopieren und übersetzen. Fehlende Texte melden die Tests. Andere Alphabete als Latein und Kyrillisch brauchen zusätzlich eine passende Schrift in `src/style.css`. Korrekturen an den spanischen und russischen Texten sind willkommen.

Die Begriffe erklärt das [Glossar](GLOSSARY.md). Warum der Ausstieg nie zufällig ist, steht in [ADR 0001](docs/adr/0001-ausstieg-aus-entscheidungen.md).

Jeder Push auf `master` wird getestet, gebaut und auf GitHub Pages veröffentlicht.

## Lizenz

[MIT](LICENSE). Die eingebettete Schrift [Alegreya](https://github.com/huertatipografica/Alegreya) steht unter der SIL Open Font License 1.1.
