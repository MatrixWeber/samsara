import { MENSCHEN, MUSTER, MUSTERNAMEN, THEMEN } from './leben.js';

export const REGELN = {
    start: { anhaftung: 55, unruhe: 50, klarheit: 30, gleichmut: 25 },
    gewicht: 2, // Punkte je Wirkungsschritt einer Entscheidung
    hoechstwandel: 18, // größte Änderung eines Musters in einem Leben
    gewohnt: 45, // ab hier rückt Anhaftung oder Unruhe eine Handlung in den Vordergrund
    oeffnet: 45, // ab hier öffnen Klarheit oder Gleichmut weitere Handlungen
    merklich: 6, // ab hier gilt ein Muster im Rückblick als verändert
    niedrig: 35,
    ausgepraegt: 50,
    themen: 3,
    erblast: 2, // geerbter Hang zu Anhaftung und Unruhe je Thema
};

export const vorherrschend = (muster) => MUSTER.reduce((a, b) => (muster[b] > muster[a] ? b : a));
const klemme = (x, min, max) => Math.min(max, Math.max(min, x));
const last = (schritt) => schritt.wirkung.anhaftung + schritt.wirkung.unruhe;

function musterNach(start, schritte) {
    return Object.fromEntries(MUSTER.map((m) => {
        const summe = schritte.reduce((s, schritt) => s + schritt.wirkung[m], 0) * REGELN.gewicht;
        return [m, klemme(start[m] + klemme(summe, -REGELN.hoechstwandel, REGELN.hoechstwandel), 0, 100)];
    }));
}

/** Die wählbaren Handlungen einer Situation, die gewohnte zuerst. */
export function handlungen(situation, muster) {
    const offen = situation.handlungen
        .map(([text, folge, w, oeffner], index) => ({
            index, text, folge, neu: Boolean(oeffner), oeffner,
            wirkung: Object.fromEntries(MUSTER.map((m, i) => [m, w[i]])),
        }))
        .filter((h) => !h.oeffner || muster[h.oeffner] >= REGELN.oeffnet);
    const hang = muster.unruhe > muster.anhaftung ? 'unruhe' : 'anhaftung';
    if (muster[hang] < REGELN.gewohnt) return offen;
    const gewohnt = offen.reduce((a, b) => (b.wirkung[hang] > a.wirkung[hang] ? b : a));
    return [{ ...gewohnt, gewohnt: true }, ...offen.filter((h) => h !== gewohnt)];
}

function neuesLeben(bisher, start) {
    const zuletzt = (mensch) => bisher.findLastIndex((l) => l.mensch === mensch);
    const mensch = MENSCHEN.filter((m) => m.muster === vorherrschend(start))
        .reduce((a, b) => (zuletzt(b) < zuletzt(a) ? b : a));
    return { mensch, start, muster: start, schritte: [], zuvor: zuletzt(mensch) };
}

/** Berechnet den ganzen Kreislauf allein aus der Liste der Entscheidungen (Index je Situation). */
export function nachspielen(wahl) {
    const leben = [neuesLeben([], REGELN.start)];
    for (const index of wahl) {
        let l = leben.at(-1);
        if (l.schritte.length === THEMEN.length) {
            if (ausstieg(leben, leben.length - 1).erreicht) throw new RangeError('Der Kreislauf ist bereits durchbrochen.');
            l = neuesLeben(leben, l.muster);
            leben.push(l);
        }
        const situation = l.mensch.situationen[l.schritte.length];
        const handlung = handlungen(situation, l.muster).find((h) => h.index === index);
        if (!handlung) throw new RangeError(`Handlung ${index} ist hier nicht wählbar.`);
        const vorher = l.muster;
        l.schritte.push(handlung);
        l.muster = musterNach(l.start, l.schritte);
        handlung.vorher = vorher;
        handlung.nachher = l.muster;
    }
    return leben;
}

/** Das Leben, das auf ein abgeschlossenes folgt. */
export const naechstesLeben = (leben) => neuesLeben(leben, leben.at(-1).muster);

const ruhig = ({ muster: m }) => m.anhaftung <= REGELN.niedrig && m.unruhe <= REGELN.niedrig
    && m.klarheit >= REGELN.ausgepraegt && m.gleichmut >= REGELN.ausgepraegt;

/** Prüft die drei Bedingungen des Ausstiegs am Ende des Lebens i. */
export function ausstieg(leben, i) {
    const jetzt = ruhig(leben[i]);
    const zuvor = i > 0 && ruhig(leben[i - 1]);
    const gewandelt = THEMEN.filter((_, t) =>
        last(leben[i].schritte[t]) < Math.max(REGELN.erblast, last(leben[0].schritte[t])));
    return { jetzt, zuvor, gewandelt, erreicht: jetzt && zuvor && gewandelt.length >= REGELN.themen };
}

const liste = (woerter) => (woerter.length < 2 ? woerter.join('') : `${woerter.slice(0, -1).join(', ')} und ${woerter.at(-1)}`);

function begruendung({ jetzt, zuvor, gewandelt, erreicht }, m) {
    if (erreicht) return `Zwei Leben nacheinander hatten Anhaftung und Unruhe wenig Gewicht, Klarheit und Gleichmut dagegen viel. Bei ${liste(gewandelt)} führen deine Entscheidungen weniger in Anhaftung und Unruhe als am Anfang.`;
    if (jetzt && !zuvor) return 'Am Ende dieses Lebens haben Anhaftung und Unruhe wenig Gewicht. Ob das trägt, zeigt erst ein weiteres Leben.';
    if (jetzt) return `Die Muster sind ruhig, aber nur in ${gewandelt.length} von ${THEMEN.length} Themen entscheidest du anders als am Anfang.`;
    const stark = ['anhaftung', 'unruhe'].filter((x) => m[x] > REGELN.niedrig).map((x) => MUSTERNAMEN[x]);
    const schwach = ['klarheit', 'gleichmut'].filter((x) => m[x] < REGELN.ausgepraegt).map((x) => MUSTERNAMEN[x]);
    return [
        stark.length && `${liste(stark)} ${stark.length > 1 ? 'halten' : 'hält'} die Bewegung in Gang.`,
        schwach.length && `${liste(schwach)} ${schwach.length > 1 ? 'tragen' : 'trägt'} noch nicht weit.`,
    ].filter(Boolean).join(' ');
}

/** Was sich im abgeschlossenen Leben i verändert hat, und wodurch. */
export function rueckblick(leben, i) {
    const l = leben[i];
    const wandel = MUSTER.map((m) => {
        const differenz = l.muster[m] - l.start[m];
        const richtung = Math.abs(differenz) < REGELN.merklich ? 0 : Math.sign(differenz);
        const ursachen = richtung === 0 ? [] : l.schritte
            .map((schritt, t) => ({ thema: THEMEN[t], text: schritt.text, kraft: schritt.wirkung[m] * richtung }))
            .filter((u) => u.kraft > 0)
            .sort((a, b) => b.kraft - a.kraft)
            .slice(0, 2);
        return { muster: m, vorher: l.start[m], nachher: l.muster[m], richtung, ursachen };
    });
    let vergleich = null;
    for (let frueher = 0; frueher < i; frueher++) {
        THEMEN.forEach((thema, t) => {
            const abstand = last(l.schritte[t]) - last(leben[frueher].schritte[t]);
            if (!vergleich || Math.abs(abstand) > Math.abs(vergleich.abstand)) {
                vergleich = { thema, frueher, abstand, damals: leben[frueher].schritte[t].text, jetzt: l.schritte[t].text };
            }
        });
    }
    const ende = ausstieg(leben, i);
    return { wandel, vergleich, ausstieg: ende.erreicht, grund: begruendung(ende, l.muster) };
}
