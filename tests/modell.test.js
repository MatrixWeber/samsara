import { afterEach, describe, expect, it, vi } from 'vitest';
import { ausgangslage, ausstieg, nachspielen, rueckblick } from '../src/modell.js';
import { SPRACHEN, STANDARD, begruendung, gewuenschteSprache, kuerzel, merkeSprache, sprich } from '../src/sprachen.js';
import { neuerTag } from '../src/tag.js';

const zumDing = (tag, phasen) => {
    const d = tag.dinge.find((x) => phasen.includes(x.phase));
    if (d) Object.assign(tag.ziel, { x: d.x, y: d.y });
};
const nichtstun = () => {};
const zuwenden = (tag) => zumDing(tag, ['da']);
const zuwendenUndLoesen = (tag) => { zuwenden(tag); tag.loese(); };
const festhalten = (tag) => {
    const d = tag.dinge.find((x) => x.thema.art === 'schoen' && ['da', 'geht'].includes(x.phase));
    if (d) Object.assign(tag.ziel, { x: d.x, y: d.y });
};

function lebe(wahl, spielweise, [W, H] = [1230, 692]) {
    const tag = neuerTag(ausgangslage(nachspielen(wahl)), wahl.length, W, H);
    while (!tag.fertig) { spielweise(tag); tag.schritt(1 / 60); }
    return tag.ausgaenge();
}
function kreislauf(spielweise, hoechstens = 10, feld) {
    const wahl = [];
    while (wahl.length < hoechstens) {
        wahl.push(lebe(wahl, (tag) => spielweise(tag, wahl.length), feld));
        if (ausstieg(nachspielen(wahl)).erreicht) return { wahl, ende: wahl.length };
    }
    return { wahl, ende: null };
}

describe.each([['quer', [1230, 692]], ['Handy hochkant', [900, 1948]]])('Ein Leben, %s', (_, feld) => {
    it('zieht vorbei, wenn man nichts tut', () => {
        expect(lebe([], nichtstun, feld)).toEqual(['vorbei', 'gemieden', 'vorbei', 'gemieden', 'vorbei', 'gemieden']);
    });
    it('lässt gehen, wer dableibt, ohne zu folgen', () => {
        expect(lebe([], zuwenden, feld)).toEqual(['gelassen', 'angeschaut', 'gelassen', 'angeschaut', 'gelassen', 'angeschaut']);
    });
    it('bindet, wem man folgt', () => {
        expect(lebe([], festhalten, feld)).toEqual(['gehalten', 'gemieden', 'gehalten', 'gemieden', 'gehalten', 'gemieden']);
    });
});

describe('Größenwechsel im laufenden Leben', () => {
    it.each([['Browserleiste', [900, 1948], [900, 1818]], ['Drehen', [900, 1948], [2532, 1170]]])('%s: das Leben geht weiter und alles bleibt im Feld', (_, vorher, nachher) => {
        const tag = neuerTag(ausgangslage([]), 0, ...vorher);
        while (tag.zeit < 16) { zuwenden(tag); tag.schritt(1 / 60); }
        const { zeit } = tag, anteil = tag.licht.y / vorher[1];
        tag.passeAn(...nachher);
        expect(tag.zeit).toBe(zeit);
        expect(tag.licht.y / nachher[1]).toBeCloseTo(anteil);
        while (!tag.fertig) {
            zuwenden(tag);
            tag.schritt(1 / 60);
            expect(tag.licht.x).toBeLessThanOrEqual(nachher[0]);
            expect(tag.licht.y).toBeLessThanOrEqual(nachher[1]);
        }
        expect(tag.ausgaenge()).toEqual(['gelassen', 'angeschaut', 'gelassen', 'angeschaut', 'gelassen', 'angeschaut']);
    });
});

describe('Nachwirkung', () => {
    const fest = ['gehalten', 'gemieden', 'gehalten', 'gemieden', 'gehalten', 'gemieden'];

    it('trägt Festgehaltenes weiter, bis es gelöst wird', () => {
        expect(ausgangslage(nachspielen([fest])).traegt).toEqual(['liebe', 'erfolg', 'macht']);
        expect(lebe([fest], nichtstun).filter((a) => a === 'gehalten')).toHaveLength(3);
        expect(lebe([fest], zuwendenUndLoesen)).not.toContain('gehalten');
    });
    it('lässt sich auch nach zehn Leben Festhalten und Meiden noch verändern', () => {
        const alt = Array(10).fill(fest);
        expect(lebe(alt, zuwendenUndLoesen)).toEqual(['gelassen', 'angeschaut', 'gelassen', 'angeschaut', 'gelassen', 'angeschaut']);
    });
    it('macht Gemiedenes mit jedem Leben größer und beginnt nach dem Hinschauen neu', () => {
        const gesehen = fest.with(1, 'angeschaut');
        expect(ausgangslage(nachspielen([fest, fest])).schatten.angst).toBe(2);
        expect(ausgangslage(nachspielen([fest, gesehen])).schatten).toMatchObject({ angst: 0, verlust: 2 });
    });
});

describe('Ausstieg', () => {
    it('ist frühestens nach dem dritten Leben möglich', () => {
        expect(kreislauf(zuwenden).ende).toBe(3);
    });
    it.each([['Nichtstun', nichtstun], ['Festhalten und Meiden', festhalten]])('bleibt bei %s aus', (_, spielweise) => {
        expect(kreislauf(spielweise).ende).toBeNull();
    });
    it('folgt nach zwei festhaltenden Leben erst aus mehreren veränderten', () => {
        const { ende } = kreislauf((tag, n) => (n < 2 ? festhalten : zuwendenUndLoesen)(tag));
        expect(ende).toBeGreaterThan(4);
        expect(ende).toBeLessThanOrEqual(8);
    });
    it('entsteht nicht durch ein einzelnes verändertes Leben', () => {
        expect(kreislauf((tag, n) => (n === 2 ? zuwendenUndLoesen : festhalten)(tag)).ende).toBeNull();
    });
    it('bleibt aus, solange noch etwas mitgeht', () => {
        const gut = ['gelassen', 'angeschaut', 'gelassen', 'angeschaut', 'gelassen', 'angeschaut'];
        expect(ausstieg(nachspielen([gut, gut, gut.with(0, 'gehalten')])).erreicht).toBe(false);
    });
    it('weist weitere Leben und unmögliche Ausgänge zurück', () => {
        const { wahl } = kreislauf(zuwenden);
        expect(() => nachspielen([...wahl, wahl[0]])).toThrow(RangeError);
        expect(() => nachspielen([['gemieden', 'gelassen']])).toThrow(RangeError);
    });
});

describe('Rückblick', () => {
    it('nennt, was sich verfestigt oder löst, und was mitgeht', () => {
        const r = rueckblick(nachspielen([lebe([], festhalten)]));
        expect(Object.fromEntries(r.wandel.map((w) => [w.muster, w.richtung]))).toEqual({ anhaftung: 1, unruhe: 1, klarheit: -1, gleichmut: -1 });
        expect(r.erreicht).toBe(false);
        expect(r.grund).toEqual({ art: 'offen', mit: ['liebe', 'erfolg', 'macht'], wieder: ['angst', 'leid', 'verlust'] });
    });
});

describe('Sprachen', () => {
    const form = (x) => (x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, form(v)])) : 0);
    it('sind alle vollständig', () => {
        for (const s of Object.values(SPRACHEN)) expect(form(s)).toEqual(form(SPRACHEN.de));
    });
    it('beginnen mit Englisch und fallen bei Unbekanntem darauf zurück', () => {
        expect(STANDARD).toBe('en');
        for (const k of [null, 'fr', 'toString']) { sprich('de'); sprich(k); expect(kuerzel).toBe('en'); }
    });
    it.each([
        ['en', 'Love and Power go with you. Loss returns, closer than before.'],
        ['de', 'Liebe und Macht gehen mit dir. Verlust kommt näher zurück.'],
        ['es', 'Amor y Poder van contigo. Pérdida vuelve más cerca.'],
        ['ru', 'Любовь и Власть идут дальше с тобой. Утрата вернётся ещё ближе.'],
    ])('beugen Ein- und Mehrzahl: %s', (k, satz) => {
        sprich(k);
        expect(begruendung({ art: 'offen', mit: ['liebe', 'macht'], wieder: ['verlust'] })).toBe(satz);
    });
});


describe('Sprachwahl', () => {
    afterEach(() => { vi.unstubAllGlobals(); sprich(STANDARD); });

    it('nimmt ?lang= vor der gemerkten Sprache, Unbekanntes zählt nicht', () => {
        vi.stubGlobal('localStorage', { getItem: () => 'es' });
        vi.stubGlobal('location', { search: '?lang=de' });
        expect(gewuenschteSprache()).toBe('de');
        vi.stubGlobal('location', { search: '?lang=xx' });
        expect(gewuenschteSprache()).toBe('es');
    });
    it('ersetzt ?lang= in der Adresse beim Wechsel', () => {
        const replaceState = vi.fn();
        vi.stubGlobal('history', { replaceState });
        vi.stubGlobal('localStorage', { setItem: vi.fn() });
        sprich('ru');
        merkeSprache();
        expect(replaceState).toHaveBeenCalledWith(null, '', '?lang=ru');
    });
});
