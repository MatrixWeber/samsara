import { AUSGAENGE, MUSTER, THEMEN } from './themen.js';

export const REGELN = {
    start: { anhaftung: 55, unruhe: 50, klarheit: 30, gleichmut: 25 },
    wirkung: {
        gelassen: { anhaftung: -6, gleichmut: 6 },
        gehalten: { anhaftung: 7, gleichmut: -4 },
        vorbei: { unruhe: 3, gleichmut: -2 },
        angeschaut: { unruhe: -6, klarheit: 6 },
        gemieden: { unruhe: 6, klarheit: -4 },
    },
    merklich: 6, // ab hier gilt ein Muster im Rückblick als verändert
    niedrig: 35,
    ausgepraegt: 50,
};
const namen = Object.keys(MUSTER);
const moeglich = { schoen: ['gelassen', 'gehalten', 'vorbei'], dunkel: ['angeschaut', 'gemieden'] };

/** Was ein Leben aus den vorigen mitbekommt. */
export function ausgangslage(leben) {
    const letztes = leben.at(-1);
    const schatten = {};
    THEMEN.forEach(({ id }, t) => {
        let n = 0;
        while (leben.at(-1 - n)?.ausgaenge[t] === 'gemieden') n++;
        schatten[id] = n;
    });
    return {
        muster: letztes?.muster ?? REGELN.start,
        traegt: THEMEN.filter((_, t) => letztes?.ausgaenge[t] === 'gehalten').map((x) => x.id),
        schatten,
    };
}

/** Berechnet den ganzen Kreislauf allein aus den Ausgängen der Begegnungen je Leben. */
export function nachspielen(wahl) {
    const leben = [];
    for (const ausgaenge of wahl) {
        if (leben.length && ausstieg(leben).erreicht) throw new RangeError('Der Kreislauf ist bereits durchbrochen.');
        if (ausgaenge.length !== THEMEN.length || !THEMEN.every((x, t) => moeglich[x.art].includes(ausgaenge[t]))) {
            throw new RangeError('Unbekannter Ausgang einer Begegnung.');
        }
        const { muster: start } = ausgangslage(leben);
        const muster = Object.fromEntries(namen.map((m) => {
            const summe = ausgaenge.reduce((s, a) => s + (REGELN.wirkung[a][m] ?? 0), 0);
            return [m, Math.min(100, Math.max(0, start[m] + summe))];
        }));
        leben.push({ start, muster, ausgaenge });
    }
    return leben;
}

const ruhig = (l) => Boolean(l) && !l.ausgaenge.includes('gehalten')
    && l.muster.anhaftung <= REGELN.niedrig && l.muster.unruhe <= REGELN.niedrig
    && l.muster.klarheit >= REGELN.ausgepraegt && l.muster.gleichmut >= REGELN.ausgepraegt;

/** Der Kreislauf bricht, wenn die Muster zwei Leben nacheinander ruhig sind. */
export function ausstieg(leben) {
    const jetzt = ruhig(leben.at(-1));
    return { jetzt, erreicht: jetzt && ruhig(leben.at(-2)) };
}

export const liste = (w) => (w.length < 2 ? w.join('') : `${w.slice(0, -1).join(', ')} und ${w.at(-1)}`);

function begruendung(leben) {
    const { jetzt, erreicht } = ausstieg(leben);
    if (erreicht) return 'Zwei Leben lang hast du nichts mitgenommen, und Anhaftung und Unruhe blieben leise. Das hat sich über deine Leben aufgebaut.';
    if (jetzt) return 'Zum ersten Mal zieht dich kaum etwas zurück. Ob das trägt, zeigt das nächste Leben.';
    const { muster: m, ausgaenge } = leben.at(-1);
    const mit = THEMEN.filter((_, t) => ausgaenge[t] === 'gehalten').map((x) => x.name);
    const wieder = THEMEN.filter((_, t) => ausgaenge[t] === 'gemieden').map((x) => x.name);
    const saetze = [
        mit.length && `${liste(mit)} ${mit.length > 1 ? 'gehen' : 'geht'} mit dir.`,
        wieder.length && `${liste(wieder)} ${wieder.length > 1 ? 'kommen' : 'kommt'} näher zurück.`,
    ].filter(Boolean);
    if (saetze.length) return saetze.join(' ');
    const stark = ['anhaftung', 'unruhe'].filter((x) => m[x] > REGELN.niedrig);
    const schwach = ['klarheit', 'gleichmut'].filter((x) => m[x] < REGELN.ausgepraegt);
    return stark.length
        ? `Alte Gewohnheit wirkt nach: ${liste(stark.map((x) => MUSTER[x]))}.`
        : `${liste(schwach.map((x) => MUSTER[x]))} ${schwach.length > 1 ? 'tragen' : 'trägt'} noch nicht weit.`;
}

/** Was sich im letzten Leben verändert hat, und ob der Kreislauf weiterläuft. */
export function rueckblick(leben) {
    const l = leben.at(-1);
    const zuvor = leben.at(-2);
    return {
        wandel: namen.map((m) => {
            const d = l.muster[m] - l.start[m];
            return { muster: m, vorher: l.start[m], nachher: l.muster[m], richtung: Math.abs(d) < REGELN.merklich ? 0 : Math.sign(d) };
        }),
        gruppen: Object.keys(AUSGAENGE)
            .map((a) => ({ ausgang: a, themen: THEMEN.filter((_, t) => l.ausgaenge[t] === a).map((x) => x.name) }))
            .filter((g) => g.themen.length),
        anders: zuvor ? THEMEN.filter((_, t) => l.ausgaenge[t] !== zuvor.ausgaenge[t]).map((x) => x.name) : [],
        erreicht: ausstieg(leben).erreicht,
        grund: begruendung(leben),
    };
}
