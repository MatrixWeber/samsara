// Wegwerf-Entwürfe zum Vergleichen, nicht Teil der eigentlichen App.
import './skizzen.css';
import welt from './welt.js';
import licht from './licht.js';
import sphaere from './sphaere.js';
import drachen from './drachen.js';

const SKIZZEN = [
    ['welt', 'Der Weg', 'Gehen, stehen bleiben, mitnehmen', welt],
    ['licht', 'Das Licht', 'Halten, fliehen, ziehen lassen', licht],
    ['sphaere', 'Die Bahn', 'Festhalten oder vorübergehen', sphaere],
    ['drachen', 'Der rote Drachen', 'Drei Augenblicke eines Lebens', drachen],
];
const $ = (id) => document.getElementById(id);
let stopp = null;
let jetzt = null;
let uhr;

$('karten').innerHTML = SKIZZEN.map(([id, name, tun], i) =>
    `<button type="button" class="karte ${id}" data-nr="${i}"><i></i><b>${name}</b><span>${tun}</span></button>`).join('');

function sage(text, sekunden = 6) {
    clearTimeout(uhr);
    $('satz').textContent = text;
    $('satz').classList.add('da');
    uhr = setTimeout(() => $('satz').classList.remove('da'), sekunden * 1000);
}
function ende(text) {
    $('satz').classList.remove('da');
    $('schluss').hidden = false;
    $('schluss').querySelector('p').textContent = text;
}
function oeffne(nr) {
    schliesse();
    jetzt = nr;
    $('wahl').hidden = true;
    $('buehne').hidden = false;
    stopp = SKIZZEN[nr][3]({ el: $('bild'), sage, ende });
}
function schliesse() {
    stopp?.();
    stopp = null;
    clearTimeout(uhr);
    $('bild').replaceChildren();
    $('satz').classList.remove('da');
    $('schluss').hidden = true;
    $('buehne').hidden = true;
    $('wahl').hidden = false;
}
$('karten').addEventListener('click', (e) => {
    const karte = e.target.closest('[data-nr]');
    if (karte) oeffne(Number(karte.dataset.nr));
});
$('zurueck').addEventListener('click', schliesse);
$('schluss').addEventListener('click', ({ target }) => {
    if (target.dataset.tat === 'nochmal') oeffne(jetzt);
    if (target.dataset.tat === 'zurueck') schliesse();
});
