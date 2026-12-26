# Samsara – Cycles of Change

*[Deutsche Fassung](README.de.md)*

You are a light in the sky. Love, fear, success, others’ suffering, power and loss come by and move on. Whatever you hold on to or avoid will meet you again in your next life.

Samsara is a calm, interactive web app about attachment, recurrence and letting go. It runs in the browser, with no sign-up and no installation. Available in English, German, Spanish and Russian.

**▶ [Try it now](https://matrixweber.github.io/samsara/)**

![The light on the left, the dark encounter “Others’ suffering” on the right, stars from earlier lives in the sky](docs/bilder/begegnung.jpg)

> **A philosophically inspired, simplified reflection simulation.** It is not a religious teaching, not a personality test and not therapy. Its rules are invented for this app.

## What it is about

In several Indian traditions, samsara is the cycle of birth, death and rebirth. The app turns it into a question you can try out: what happens if I hold on to what is beautiful and avoid what is hard, and what if I don’t?

A life takes a little over a minute. You move your light, and what matters is where:

| What you do | What happens |
|---|---|
| Follow something beautiful as it moves on | It clings to you, weighs you down and comes along into your next life. |
| Be with something beautiful and let it go | It becomes a star and stays in the sky. |
| Avoid something dark | It returns in your next life, larger and closer. |
| Go to something dark and stay | It opens and shows what is inside. |

![Second life: three things held on to hang grey from the light](docs/bilder/festgehalten.jpg)

## Patterns and the way out

How you meet these encounters forms four patterns that change your next life:

- **Attachment** pulls your light after beautiful things.
- **Restlessness** shortens beautiful encounters and makes your light tremble.
- **Clarity** lets you see what is in the dark.
- **Equanimity** gives beautiful things more time.

After each life, a short review shows what has grown or faded and whether the cycle continues.

![Review: a wheel with six encounters, next to it the change in the four patterns](docs/bilder/rueckblick.jpg)

The cycle breaks when your patterns are calm for two lives in a row and nothing clings to you any more, after the third life at the earliest. Chance plays no part, and doing nothing is not enough.

## Controls

| | Move | Release what clings to you |
|---|---|---|
| Mouse | Move the pointer | Click |
| Touch | Drag | Tap |
| Keyboard | Arrow keys | Space or Enter |

Choose the language at the top left, on the start page or in the review.

## Build it yourself

You need [Node.js](https://nodejs.org) 22.12 or later.

```sh
git clone https://github.com/MatrixWeber/samsara.git
cd samsara
npm install
npm run build
```

Then open `dist/index.html` with a double-click. The file contains everything and needs neither a server nor the internet.

Your progress and language stay in your browser. The app sends no data. “Start over” deletes your progress.

## Development

```sh
npm run dev   # http://127.0.0.1:8098
npm test      # course of a life, patterns, way out, review, languages
```

Built with JavaScript, Canvas and [Vite](https://vite.dev), without a framework. Code comments and design documents are in German.

- `src/sprachen.js`: all texts in all languages
- `src/themen.js`: the six encounters and their symbols
- `src/tag.js`: the course of a life, runs without a browser
- `src/modell.js`: patterns, starting conditions, way out and review, runs without a browser
- `src/bild.js`: sky, light and encounters on the canvas
- `src/main.js`: controls, hints and views

To add a language, copy one block in `src/sprachen.js` and translate it. The tests report missing texts. Alphabets other than Latin and Cyrillic also need a matching font in `src/style.css`. Corrections to the Spanish and Russian texts are welcome.

Terms are explained in the [glossary](GLOSSARY.md). [ADR 0001](docs/adr/0001-ausstieg-aus-entscheidungen.md) explains why the way out is never random.

Every push to `master` is tested, built and published on GitHub Pages.

## License

[MIT](LICENSE). The embedded typeface [Alegreya](https://github.com/huertatipografica/Alegreya) is licensed under the SIL Open Font License 1.1.
