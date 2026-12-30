import './style.css';
import { buehne } from './bild.js';
import { ausgangslage, ausstieg, nachspielen, rueckblick } from './modell.js';
import { SPRACHEN, T, begruendung, gewuenschteSprache, kuerzel, merkeSprache, sprich, themen } from './sprachen.js';
import { neuerTag } from './tag.js';
import { THEMEN } from './themen.js';

const SPEICHER = 'samsara-licht';
const AUSSTIEGSDAUER = 11;
const $ = (id) => document.getElementById(id);
const bild = buehne($('bild'));
const tasten = new Set();
let wahl = laden();
let leben = nachspielen(wahl);
let phase = 'start';
let tag = null;
let lage = null;
let beginn = 0; // Beginn des Ausstiegs in Sekunden
let satzuhr;

function laden() {
    try {
        const w = JSON.parse(localStorage.getItem(SPEICHER));
        nachspielen(w);
        return w;
    } catch { return []; /* nichts oder nichts Lesbares gespeichert: neu beginnen */ }
}
function merke(w) {
    wahl = w;
    leben = nachspielen(w);
    try { localStorage.setItem(SPEICHER, JSON.stringify(w)); } catch { /* Speicher gesperrt: läuft ohne Fortsetzung weiter */ }
}

function sage(text, sekunden = 6) {
    clearTimeout(satzuhr);
    $('satz').textContent = text;
    $('satz').classList.add('da');
    satzuhr = setTimeout(() => $('satz').classList.remove('da'), sekunden * 1000);
}

// Kurze Hinweise beim ersten Vorkommen, danach spricht nur noch das Bild.
const gehoert = new Set();
function hinweis(k) {
    if (gehoert.has(k)) return;
    gehoert.add(k);
    sage(T.hinweise[k]);
}
function auftakt() {
    const { traegt, schatten, muster } = lage;
    const dunkles = THEMEN.filter((x) => schatten[x.id]).map((x) => x.id);
    if (traegt.length) return T.nochDa(themen(traegt), traegt.length);
    if (dunkles.length) return T.naeher(themen(dunkles));
    if (muster.klarheit >= 50) return T.klarer;
    return T.leichter;
}

function zeige(p) {
    phase = p;
    document.body.dataset.phase = p;
    $('start').hidden = p !== 'start';
    $('rueckblick').hidden = p !== 'rueckblick';
    $('satz').classList.remove('da');
    tasten.clear();
}
function lebe() {
    zeige('tag');
    lage = ausgangslage(leben);
    bild.neu();
    tag = neuerTag(lage, leben.length, bild.feld.W, bild.feld.H);
    $('bild').focus();
    if (leben.length) sage(auftakt(), 7);
    else if (!gehoert.size) sage(T.du, 4);
}
function lebensende() {
    merke([...wahl, tag.ausgaenge()]);
    tag = null;
    if (ausstieg(leben).erreicht) { zeige('ausstieg'); beginn = performance.now() / 1000; } else zeigeRueckblick();
}

/** Das Rad: außen dieses Leben, innen die früheren. */
function rad() {
    const ort = (t, r) => { const w = (t / 6) * 2 * Math.PI - Math.PI / 2; return `${(Math.cos(w) * r).toFixed(1)} ${(Math.sin(w) * r).toFixed(1)}`; };
    const { erreicht } = ausstieg(leben);
    const frueher = leben.slice(0, -1).slice(-4).reverse();
    return `<svg viewBox="-205 -205 410 410" role="img" aria-label="${T.rad}">
        <circle class="ring${erreicht ? ' offen' : ''}" r="152" pathLength="100"/>
        ${frueher.map((l, n) => l.ausgaenge.map((a, t) => `<circle class="punkt ${a}" r="${6.5 - n}" transform="translate(${ort(t, 92 - n * 19)})"/>`).join('')).join('')}
        ${THEMEN.map((x, t) => {
            const a = leben.at(-1).ausgaenge[t];
            return `<g class="${a}" transform="translate(${ort(t, 152)})">${a === 'gehalten' ? `<path class="faden" d="M0 0L${ort(t, -36)}"/>` : ''}
                <circle r="39"/><path class="zeichen" fill-rule="evenodd" transform="scale(.56)" d="${a === 'angeschaut' ? x.inneres : x.bild}"/></g>`;
        }).join('')}</svg>`;
}
function schreibeRueckblick() {
    const r = rueckblick(leben);
    $('rueckblick').innerHTML = `
        <div id="rad">${rad()}</div>
        <div id="worte">
            <p class="ort">${T.leben(leben.length)}</p>
            <h2 tabindex="-1">${r.erreicht ? T.durchbrochen : T.weiter}</h2>
            <p>${begruendung(r.grund)}</p>
            <ul class="gruppen">${r.gruppen.map((x) => `<li class="${x.ausgang}"><span>${T.ausgaenge[x.ausgang]}</span> ${themen(x.themen)}</li>`).join('')}</ul>
            ${r.anders.length ? `<p class="anders">${T.anders(themen(r.anders))}</p>` : ''}
            <dl>${r.wandel.map((w) => `<div><dt>${T.muster[w.muster]}</dt><dd>${T.wandel[w.richtung]}</dd>
                <i style="--vorher:${w.vorher}%;--jetzt:${w.nachher}%"></i></div>`).join('')}</dl>
            <div class="knoepfe">${r.erreicht ? '' : `<button type="button" class="haupt" data-tat="lebe">${T.naechstes}</button>`}
                <button type="button" class="${r.erreicht ? 'haupt' : ''}" data-tat="neu">${T.neu}</button></div>
        </div>`;
}
function zeigeRueckblick() {
    schreibeRueckblick();
    zeige('rueckblick');
    $('rueckblick').scrollTop = 0;
    $('rueckblick').querySelector('h2').focus({ preventScroll: true });
}

function beschrifte() {
    document.documentElement.lang = kuerzel;
    document.title = T.titel;
    for (const e of document.querySelectorAll('[data-t]')) e.innerHTML = T[e.dataset.t];
    $('bild').ariaLabel = T.bild;
    $('rueckblick').ariaLabel = T.rueckblick;
    $('sprache').ariaLabel = T.wahl;
    if (phase === 'rueckblick') schreibeRueckblick();
}
$('sprache').innerHTML = Object.entries(SPRACHEN).map(([k, s]) => `<option value="${k}" lang="${k}">${s.sprache}</option>`).join('');
$('sprache').addEventListener('change', (e) => { sprich(e.target.value); merkeSprache(); beschrifte(); });

document.addEventListener('click', ({ target }) => {
    const tat = target.closest('[data-tat]')?.dataset.tat;
    if (tat === 'lebe') lebe();
    if (tat === 'neu') { merke([]); zeige('start'); $('start').querySelector('button').focus(); }
    if (tat === 'hinweis') $('hinweis').showModal();
});

let druck = null;
const zeiger = (e) => {
    if (!tag) return;
    const { E } = bild.feld;
    // Unter dem Finger wäre das Licht nicht zu sehen.
    Object.assign(tag.ziel, { x: e.clientX / E, y: (e.clientY - (e.pointerType === 'touch' ? 60 : 0)) / E });
};
$('bild').addEventListener('pointerdown', (e) => { druck = { x: e.clientX, y: e.clientY, t: e.timeStamp }; if (e.pointerType !== 'touch') zeiger(e); });
$('bild').addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch' || (druck && Math.hypot(e.clientX - druck.x, e.clientY - druck.y) > 8)) zeiger(e); });
$('bild').addEventListener('pointerup', (e) => {
    if (druck && e.timeStamp - druck.t < 300 && Math.hypot(e.clientX - druck.x, e.clientY - druck.y) < 10) {
        if (tag?.last()) tag.loese(); else zeiger(e);
    }
    druck = null;
});
$('bild').addEventListener('keydown', (e) => {
    if (e.key.startsWith('Arrow')) { tasten.add(e.key); e.preventDefault(); }
    if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { tag?.loese(); e.preventDefault(); }
});
addEventListener('keyup', (e) => tasten.delete(e.key));
addEventListener('blur', () => tasten.clear());
// Auch eine ein- oder ausfahrende Browserleiste ändert die Größe. Das laufende Leben geht weiter.
addEventListener('resize', () => {
    if (!$('bild').clientWidth || !$('bild').clientHeight) return;
    bild.mass();
    bild.neu();
    tag?.passeAn(bild.feld.W, bild.feld.H);
});

let zuletzt = performance.now();
function lauf(ms) {
    requestAnimationFrame(lauf);
    const dt = Math.min(0.05, Math.max(0, (ms - zuletzt) / 1000)), t = ms / 1000;
    zuletzt = ms;
    if ($('hinweis').open) return;
    if (phase === 'tag') {
        const v = 460 * dt;
        tag.ziel.x += (tasten.has('ArrowRight') - tasten.has('ArrowLeft')) * v;
        tag.ziel.y += (tasten.has('ArrowDown') - tasten.has('ArrowUp')) * v;
        tag.schritt(dt);
        for (const { art, thema } of tag.meldungen()) {
            if (art === 'kommt') { $('ansage').textContent = T.themen[thema.id]; if (T.hinweise[thema.id]) hinweis(thema.id); }
            if (T.hinweise[art]) hinweis(art);
            if (art === 'offen' || art === 'geloest') bild.stiebe(tag.dinge.findLast((d) => d.thema === thema && d.phase === 'steigt'), art === 'offen' ? [169, 200, 255] : [255, 207, 122]);
        }
        bild.tag(tag, leben, lage.muster, t, dt);
        if (tag.fertig) lebensende();
    } else if (phase === 'ausstieg') {
        const f = (t - beginn) / AUSSTIEGSDAUER;
        bild.still(leben, t, 0.95, Math.min(1, Math.max(0.001, f)));
        if (f >= 1) zeigeRueckblick();
    } else bild.still(leben, t, phase === 'start' ? 0.08 : 0.93);
}

sprich(gewuenschteSprache());
if (new URLSearchParams(location.search).has('lang')) merkeSprache();
$('sprache').value = kuerzel;
beschrifte();
bild.mass();
if (leben.length) zeigeRueckblick(); else zeige('start');
requestAnimationFrame(lauf);
