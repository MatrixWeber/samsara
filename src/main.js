import './style.css';
import { ERBE, MUSTER, MUSTERNAMEN, STIMMEN, THEMEN } from './leben.js';
import { REGELN, ausstieg, handlungen, naechstesLeben, nachspielen, rueckblick, vorherrschend } from './modell.js';
import { rad } from './rad.js';

const SPEICHER = 'samsara-kreislauf';
const PHASEN = ['start', 'auftakt', 'situation', 'folge', 'rueckblick', 'ende'];
const $ = (id) => document.getElementById(id);
const voll = (l) => l.schritte.length === THEMEN.length;

let stand = laden();

function laden() {
    try {
        const { wahl, phase } = JSON.parse(localStorage.getItem(SPEICHER));
        const l = nachspielen(wahl).at(-1);
        const passt = { start: !wahl.length, auftakt: !wahl.length || voll(l), situation: true, folge: wahl.length > 0, rueckblick: voll(l), ende: voll(l) };
        if (PHASEN.includes(phase) && passt[phase]) return { wahl, phase };
    } catch { /* nichts oder nichts Lesbares gespeichert: neu beginnen */ }
    return { wahl: [], phase: 'start' };
}

function gehe(phase, wahl = stand.wahl) {
    stand = { wahl, phase };
    try {
        localStorage.setItem(SPEICHER, JSON.stringify(stand));
    } catch { /* Speicher gesperrt: der Kreislauf läuft ohne Fortsetzung weiter */ }
    zeichnen();
    $('blatt').scrollTop = 0;
    window.scrollTo(0, 0);
    $('blatt').querySelector('h2').focus({ preventScroll: true });
}

const ort = (i) => `${i + 1}. Leben`;
const knopf = (tat, text, art = '') => `<button type="button" class="weiter ${art}" data-tat="${tat}">${text}</button>`;

function start() {
    return `
        <h2 tabindex="-1" class="gross">Was bleibt von einer Entscheidung, wenn das Leben, in dem sie fiel, vorbei ist?</h2>
        <p>Du gehst durch mehrere Leben. In jedem begegnen dir dieselben fünf Themen, jedes Mal in anderer Gestalt. Was du tust, wirkt nach. Es prägt auch, wo das nächste Leben beginnt.</p>
        <p>Richtige Antworten gibt es nicht. Nach jedem Leben kannst du weitergehen oder innehalten. Fünf Leben dauern etwa eine Viertelstunde.</p>
        ${knopf('auftakt', 'Das erste Leben beginnen')}
        <p class="hinweis">Philosophisch inspirierte, vereinfachte Reflexions-Simulation. Sie ist keine Lehre, kein Persönlichkeitstest und keine Therapie. Sie erzählt auch von Krankheit, Trennung und Tod. Dein Stand bleibt nur in diesem Browser.</p>`;
}

function auftakt(leben, l, i) {
    return `
        <p class="ort">${ort(i)}</p>
        <h2 tabindex="-1" class="gross">${l.mensch.name}</h2>
        <p class="lage">${l.mensch.lage}</p>
        ${i ? `<p class="stimme">${ERBE[vorherrschend(l.start)]}</p>` : ''}
        ${l.zuvor >= 0 ? `<p>Hier warst du schon einmal, in deinem ${l.zuvor + 1}. Leben. Der Ort ist derselbe.</p>` : ''}
        ${knopf('situation', i ? 'In dieses Leben gehen' : 'Weiter')}`;
}

function situation(leben, l, i) {
    const t = l.schritte.length;
    const s = l.mensch.situationen[t];
    const damals = l.zuvor >= 0 ? leben[l.zuvor].schritte[t].text : null;
    return `
        <p class="ort">${ort(i)}, ${l.mensch.name}</p>
        <h2 tabindex="-1">${THEMEN[t]}</h2>
        <p class="szene">${s.text}</p>
        <p class="stimme">${STIMMEN[t][vorherrschend(l.muster)]}</p>
        ${damals ? `<p class="damals">Im ${l.zuvor + 1}. Leben: „${damals}“</p>` : ''}
        <ul class="handlungen">${handlungen(s, l.muster).map((h) => `
            <li><button type="button" data-wahl="${h.index}" class="${h.gewohnt ? 'gewohnt' : ''}">${h.text}
                ${h.gewohnt ? '<small>liegt nahe</small>' : ''}${h.neu ? '<small>erst jetzt zu sehen</small>' : ''}</button></li>`).join('')}
        </ul>`;
}

function folge(leben, l, i) {
    const t = l.schritte.length - 1;
    return `
        <p class="ort">${ort(i)}, ${l.mensch.name}</p>
        <h2 tabindex="-1">${THEMEN[t]}</h2>
        <p class="getan">${l.schritte[t].text}</p>
        <p class="szene">${l.schritte[t].folge}</p>
        ${voll(l) ? `<p class="stimme">Das Licht wird schwächer. Der Ring ist gezogen.</p>${knopf('rueckblick', 'Zurückblicken')}` : knopf('situation', 'Weiter')}`;
}

const staerke = (x) => (x < 20 ? 'kaum da' : x < 40 ? 'leise' : x < 60 ? 'deutlich' : x < 80 ? 'stark' : 'sehr stark');
const RICHTUNG = { '-1': 'löst sich', 0: 'unverändert', 1: 'verfestigt sich' };

function musterliste({ wandel }) {
    return `<ul class="muster">${wandel.map((w) => `
        <li data-muster="${w.muster}">
            <h3>${MUSTERNAMEN[w.muster]} <span>${RICHTUNG[w.richtung]}</span></h3>
            <svg viewBox="0 0 100 12" preserveAspectRatio="none" role="img" aria-label="vorher ${staerke(w.vorher)}, jetzt ${staerke(w.nachher)}">
                <path class="grund" d="M0 6H100"/>
                <path class="vorher" d="M0 1.5L${w.vorher} 2.5V9.5L0 10.5Z"/>
                <path class="nachher" d="M0 3.6L${w.nachher} 4.6V7.4L0 8.4Z"/>
            </svg>
            ${w.ursachen.length ? `<p>${w.ursachen.map((u) => `${u.thema}: „${u.text}“`).join('<br>')}</p>` : ''}
        </li>`).join('')}</ul>`;
}

function rueckblickSeite(leben, l, i) {
    const r = rueckblick(leben, i);
    const naechstes = r.ausstieg ? null : naechstesLeben(leben);
    return `
        <p class="ort">${ort(i)}, ${l.mensch.name}</p>
        <h2 tabindex="-1">Rückblick</h2>
        ${musterliste(r)}
        <p class="legende">Heller Strich: zu Beginn dieses Lebens. Dunkler Strich: jetzt.</p>
        ${r.vergleich ? `<div class="vergleich"><h3>${r.vergleich.thema}, zweimal</h3>
            <p><b>${r.vergleich.frueher + 1}. Leben</b> „${r.vergleich.damals}“</p>
            <p><b>Jetzt</b> „${r.vergleich.jetzt}“</p></div>` : ''}
        <div class="ausgang"><h3>${r.ausstieg ? 'Der Kreislauf ist durchbrochen.' : 'Der Kreislauf läuft weiter.'}</h3>
            <p>${r.grund}${naechstes ? ` Am stärksten geht ${MUSTERNAMEN[vorherrschend(naechstes.start)]} mit.` : ''}</p></div>
        <div class="knoepfe">${r.ausstieg ? knopf('ende', 'Alle Leben ansehen')
            : knopf('auftakt', 'Weitergehen') + knopf('ende', 'Hier innehalten', 'leise')}</div>`;
}

function verlauf(leben, m) {
    const werte = [leben[0].start[m], ...leben.map((l) => l.muster[m])];
    const x = (i) => 4 + (i * 192) / (werte.length - 1);
    const y = (w) => 46 - w * 0.42;
    return `<li data-muster="${m}"><h3>${MUSTERNAMEN[m]}</h3>
        <svg viewBox="0 0 200 50" role="img" aria-label="${werte.map((w, i) => `${i ? `nach dem ${ort(i - 1)}` : 'am Anfang'} ${staerke(w)}`).join(', ')}">
            <path class="grund" d="M0 48H200"/>
            <polyline points="${werte.map((w, i) => `${x(i)},${y(w)}`).join(' ')}"/>
            ${werte.map((w, i) => `<circle cx="${x(i)}" cy="${y(w)}" r="2.6"/>`).join('')}
        </svg></li>`;
}

function ende(leben, l, i) {
    const r = rueckblick(leben, i);
    return `
        <p class="ort">${leben.length === 1 ? 'Ein Leben' : `${leben.length} Leben`}</p>
        <h2 tabindex="-1" class="gross">${r.ausstieg ? 'Der Ring schließt sich nicht.' : 'Hier hältst du inne.'}</h2>
        <p>${r.ausstieg ? `${r.grund} Ob das eine Befreiung ist, ein Rückzug oder einfach ein anderer Umgang mit denselben Dingen, lässt die Simulation offen.`
            : 'Der Kreislauf ist nicht durchbrochen, und er muss es auch nicht sein. Was sich bis hierher gezeigt hat, siehst du unten.'}</p>
        <ul class="verlaeufe">${MUSTER.map((m) => verlauf(leben, m)).join('')}</ul>
        <ol class="alle">${leben.map((x, n) => `<li><button type="button" data-leben="${n}">${ort(n)}: ${x.mensch.name}</button></li>`).join('')}</ol>
        <div class="knoepfe">${r.ausstieg ? '' : knopf('auftakt', 'Doch weitergehen')}${knopf('neu', 'Neu beginnen', 'leise')}</div>`;
}

const SEITEN = { start, auftakt, situation, folge, rueckblick: rueckblickSeite, ende };

function zeichnen() {
    const { wahl, phase } = stand;
    const leben = nachspielen(wahl);
    if (['auftakt', 'situation'].includes(phase) && voll(leben.at(-1))) leben.push(naechstesLeben(leben));
    const i = leben.length - 1;
    const l = leben[i];
    const fertig = leben.filter(voll);
    const offen = voll(l) && ausstieg(leben, i).erreicht && phase !== 'folge';
    const drehung = phase === 'folge' || phase === 'rueckblick' || phase === 'ende' ? wahl.length - 1 : wahl.length;

    document.body.dataset.phase = phase;
    $('blatt').innerHTML = `<div class="inhalt">${SEITEN[phase](leben, l, i)}</div>`;

    // Die Drehung des alten Rads übernehmen, damit das neue von dort aus weiterläuft.
    const vorher = $('rad').querySelector('.scheibe')?.style.getPropertyValue('--dreh');
    $('rad').innerHTML = rad(leben, { drehung, thema: ['situation', 'folge'].includes(phase) ? drehung % THEMEN.length : -1, frisch: phase === 'folge' || (offen && phase === 'rueckblick'), offen });
    const scheibe = $('rad').querySelector('.scheibe');
    const ziel = scheibe.style.getPropertyValue('--dreh');
    if (vorher && vorher !== ziel) {
        scheibe.style.setProperty('--dreh', vorher);
        scheibe.getBoundingClientRect();
        scheibe.style.setProperty('--dreh', ziel);
    }

    $('mitte').innerHTML = phase === 'start' ? '' : `<b>${i + 1}</b>`;
    $('frueher').hidden = !fertig.length || phase === 'ende';
    $('frueher').innerHTML = `<span>Frühere Leben</span>${fertig.map((x, n) => `<button type="button" data-leben="${n}" aria-label="${ort(n)}: ${x.mensch.name}">${n + 1}</button>`).join('')}`;
    $('neu').hidden = phase === 'start';
}

function zeigeLeben(i) {
    const leben = nachspielen(stand.wahl);
    const l = leben[i];
    $('damals-inhalt').innerHTML = `
        <p class="ort">${ort(i)}</p>
        <h2>${l.mensch.name}</h2>
        <dl>${l.schritte.map((s, t) => `<dt>${THEMEN[t]}</dt><dd>${s.text} <i>${s.folge}</i></dd>`).join('')}</dl>
        ${musterliste(rueckblick(leben, i))}`;
    $('damals').showModal();
    $('damals').scrollTop = 0;
}

function neuBeginnen() {
    if (confirm('Neu beginnen? Alle bisherigen Leben werden gelöscht.')) {
        gehe('start', []);
        try {
            localStorage.removeItem(SPEICHER);
        } catch { /* Speicher gesperrt: es gibt nichts zu löschen */ }
    }
}

document.addEventListener('click', ({ target }) => {
    const ziel = target.closest('[data-wahl], [data-tat], [data-leben]');
    if (!ziel) return;
    const { wahl, tat, leben } = ziel.dataset;
    if (wahl) gehe('folge', [...stand.wahl, Number(wahl)]);
    else if (leben) zeigeLeben(Number(leben));
    else if (tat === 'neu') neuBeginnen();
    else gehe(tat);
});
$('hinweis-oeffnen').addEventListener('click', () => $('hinweis').showModal());

const s = REGELN.start;
$('regeln').innerHTML = `
    <li>Jedes Muster hat einen Wert von 0 bis 100. Das erste Leben beginnt mit einem Erbe: Anhaftung ${s.anhaftung}, Unruhe ${s.unruhe}, Klarheit ${s.klarheit}, Gleichmut ${s.gleichmut}.</li>
    <li>Jede Handlung verschiebt ein oder mehrere Muster um ${REGELN.gewicht} bis ${3 * REGELN.gewicht} Punkte. Pro Leben ändert sich ein Muster um höchstens ${REGELN.hoechstwandel} Punkte.</li>
    <li>Ab ${REGELN.gewohnt} rückt Anhaftung oder Unruhe die gewohnte Handlung nach vorn. Ab ${REGELN.oeffnet} öffnet Klarheit oder Gleichmut weitere Handlungen. Ein Weg aus der Gewohnheit steht immer offen.</li>
    <li>Das stärkste Muster bestimmt, wo das nächste Leben beginnt.</li>
    <li>Der Kreislauf wird durchbrochen, wenn am Ende von zwei Leben nacheinander Anhaftung und Unruhe höchstens ${REGELN.niedrig} und Klarheit und Gleichmut mindestens ${REGELN.ausgepraegt} erreichen. Außerdem müssen die Entscheidungen in mindestens ${REGELN.themen} von ${THEMEN.length} Themen weniger in Anhaftung und Unruhe führen als am Anfang. Das geht frühestens nach dem dritten Leben.</li>
    <li>Es gibt keinen Zufall. Gleiche Entscheidungen führen immer zum gleichen Verlauf.</li>`;
zeichnen();
