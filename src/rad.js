import { MUSTER, THEMEN } from './leben.js';

// Jedes Leben ist ein Tuschering, das neueste liegt außen. Die Form folgt den Mustern:
// Anhaftung macht den Strich schwer, Unruhe lässt ihn zittern, Klarheit glättet den Rand, Gleichmut rundet den Kreis.

const AUSSEN = 262;
const NAMEN = 350;
const SCHRITTE = 160;
const TEIL = 360 / THEMEN.length;
const bogen = (grad) => ((grad - 90) * Math.PI) / 180;
const punkt = (r, grad) => `${(r * Math.cos(bogen(grad))).toFixed(1)} ${(r * Math.sin(bogen(grad))).toFixed(1)}`;
const kreisbogen = (r, von, bis) => `M${punkt(r, von)}A${r} ${r} 0 ${bis - von > 180 ? 1 : 0} 1 ${punkt(r, bis)}`;

const wellen = (grad, saat, ...ordnungen) => ordnungen
    .reduce((s, n, i) => s + Math.sin((n * grad * Math.PI) / 180 + saat * (i + 1.7)), 0) / ordnungen.length;

function strich(r, t, schritt, saat, massstab, offen) {
    const innen = [];
    const aussen = [];
    for (let k = 0; k <= SCHRITTE; k++) {
        const f = k / SCHRITTE;
        const grad = (t - 0.5 + f) * TEIL;
        const m = Object.fromEntries(MUSTER.map((x) => [x, schritt.vorher[x] + (schritt.nachher[x] - schritt.vorher[x]) * f]));
        const mitte = r
            + wellen(grad, saat, 2, 3) * (100 - m.gleichmut) * 0.09 * massstab
            + wellen(grad, saat, 17, 26, 41) * m.unruhe * 0.09 * massstab
            + (offen ? f ** 3 * 84 : 0);
        const druck = 0.75 + 0.25 * wellen(grad, saat + 4, 1, 4);
        const breite = (2.5 + m.anhaftung * 0.21) * druck * massstab * (offen ? 1 - 0.9 * f : 1);
        const rand = (100 - m.klarheit) * 0.022 * massstab;
        aussen.push(punkt(mitte + breite / 2 + wellen(grad, saat + 9, 58, 97, 131) * rand, grad));
        innen.push(punkt(mitte - breite / 2 + wellen(grad, saat + 2, 71, 89, 149) * rand, grad));
    }
    return `M${aussen.join('L')}L${innen.reverse().join('L')}Z`;
}

const faerbung = (schritt) => MUSTER.reduce((a, b) => (schritt.wirkung[b] > schritt.wirkung[a] ? b : a));

/**
 * Zeichnet das Rad als SVG-Text.
 * drehung: Zahl der bisher durchlaufenen Themen, frisch: der letzte Schritt wird gezogen, offen: der Kreislauf ist durchbrochen.
 */
export function rad(leben, { drehung, thema, frisch, offen }) {
    const abstand = Math.min(38, 196 / Math.max(1, leben.length - 1));
    const ringe = leben.map((l, i) => {
        const letztes = i === leben.length - 1;
        const r = AUSSEN - (leben.length - 1 - i) * abstand;
        const massstab = letztes ? 1 : Math.min(0.62, abstand / 38);
        const teile = l.schritte.map((schritt, t) => {
            const neu = letztes && frisch && t === l.schritte.length - 1;
            return `<path class="strich" data-muster="${faerbung(schritt)}" d="${strich(r, t, schritt, i * 2.3 + 1, massstab, offen && letztes && t === THEMEN.length - 1)}"${neu ? ' mask="url(#zug)"' : ''}/>`;
        }).join('');
        const rest = l.schritte.length < THEMEN.length
            ? `<path class="offen" d="${l.schritte.length ? kreisbogen(r, (l.schritte.length - 0.5) * TEIL, 359.99 - TEIL / 2) : `${kreisbogen(r, 0, 180)}${kreisbogen(r, 180, 360)}`}"/>` : '';
        const griff = l.schritte.length === THEMEN.length
            ? `<circle class="griff" r="${r}" stroke-width="${abstand}" data-leben="${i}"><title>${i + 1}. Leben: ${l.mensch.name}</title></circle>` : '';
        const zug = letztes && frisch
            ? `<mask id="zug" maskUnits="userSpaceOnUse" x="-400" y="-400" width="800" height="800"><path class="zug" pathLength="1" d="${kreisbogen(r + (offen ? 30 : 0), (l.schritte.length - 1.55) * TEIL, (l.schritte.length - 0.45) * TEIL)}"/></mask>` : '';
        return `<g class="ring${letztes ? ' jetzt' : ''}">${zug}${rest}${teile}${griff}</g>`;
    }).join('');
    const namen = THEMEN.map((name, t) => {
        const [x, y] = punkt(NAMEN, t * TEIL).split(' ');
        return `<g transform="translate(${x} ${y})"><text class="thema${t === thema ? ' jetzt' : ''}" dy="0.35em">${name}</text></g>`;
    }).join('');
    return `<g class="scheibe" style="--dreh:${-drehung * TEIL}deg">${ringe}${namen}</g>`;
}
