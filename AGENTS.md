# Samsara

Ruhige Browser-App über Anhaftung, Wiederkehr und Loslassen: Man ist ein Licht, sechs Begegnungen ziehen vorbei, und der Umgang mit ihnen prägt das nächste Leben. Aufbau, Befehle und Bedienung stehen in `README.de.md`.

## Was die App ausmacht

- **Nachvollziehbar:** Der Ausstieg folgt allein aus den Entscheidungen über mehrere Leben, ohne Zufall. Vor Änderungen an Wirkungen, Schwellen oder Reihenfolge der Begegnungen `docs/adr/0001-ausstieg-aus-entscheidungen.md` lesen: Sie verändern auch gespeicherte Spielstände.
- **Beobachtend:** Texte spiegeln, was geschehen ist, und lassen die Deutung offen. Keine Moral, kein Kitsch, kein Ausgang ist richtig oder falsch.
- **Gekennzeichnet:** Der Hinweis auf die philosophisch inspirierte, vereinfachte Reflexions-Simulation bleibt in jeder Ansicht erreichbar.
- **Bild vor Text:** Eine erste, textlastige Fassung gefiel dem Auftraggeber nicht. Das Licht am Himmel hat er aus vier Skizzen gewählt.

## Konventionen

- Code, Kommentare, Commits, Glossar und ADRs sind deutsch. Begriffe kommen aus `GLOSSARY.md`, auch in Bezeichnern.
- Jeder sichtbare Text steht in `src/sprachen.js`, immer in allen vier Sprachen. Modell und Spielstand kennen nur Kennungen.
- Englisch ist beim ersten Besuch bewusst Standard, unabhängig von der Browsersprache.
- Russische Namen stehen im Nominativ, spanische und russische Sätze legen das Geschlecht der Person nicht fest.
- `README.md` (englisch) und `README.de.md` gemeinsam ändern. Die Screenshots zeigen die englische Oberfläche.

## Prüfen

`npm test` deckt Regeln und Texte ab, nicht das Aussehen. Änderungen an der Oberfläche zusätzlich im Browser ansehen: alle vier Sprachen, 1200×720 und 390×844. Russisch läuft auf dem Handy zuerst über.

## Veröffentlichen

Jeder Push auf `master` geht nach bestandenen Tests sofort live. Commits laufen auf `software@alexander-weber.com`, Pushes über das GitHub-Konto `MatrixWeber`. Vorher `git config user.email` und `gh auth status` prüfen, denn auf dem Rechner kann ein anderes Konto aktiv sein.

## Offen

- Spanisch und Russisch hat noch niemand mit guten Sprachkenntnissen gegengelesen.
- Auf dem Handy ist der Rückblick höher als der Bildschirm. Beim Scrollen schiebt sich das Rad hinter Sprachauswahl und Hinweis.
