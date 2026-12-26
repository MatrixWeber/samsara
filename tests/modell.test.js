import { describe, expect, it } from 'vitest';
import { MENSCHEN, MUSTER, THEMEN } from '../src/leben.js';
import { ausstieg, handlungen, nachspielen, rueckblick } from '../src/modell.js';

const last = (h) => h.wirkung.anhaftung + h.wirkung.unruhe;
const nach = (wert) => (hs) => hs.reduce((a, b) => (wert(b) > wert(a) ? b : a));
const haftend = nach((h) => h.wirkung.anhaftung);
const ausweichend = nach((h) => h.wirkung.unruhe);
const gewohnt = (hs) => hs.find((h) => h.gewohnt) ?? hs[0];
const loesend = nach((h) => -last(h));
const loesendOhneNeue = (hs) => loesend(hs.filter((h) => !h.neu));

/** Spielt mit einer Strategie bis zum Ausstieg oder zur Höchstzahl an Leben. */
function spiele(strategie, hoechstens = 12) {
    const wahl = [];
    for (;;) {
        const leben = nachspielen(wahl);
        const l = leben.at(-1);
        const fertig = l.schritte.length === THEMEN.length;
        if (fertig && ausstieg(leben, leben.length - 1).erreicht) return { leben, wahl, ausstieg: leben.length };
        if (fertig && leben.length === hoechstens) return { leben, wahl, ausstieg: null };
        const neu = fertig ? nachspielbar(wahl) : l;
        wahl.push(strategie(handlungen(neu.mensch.situationen[neu.schritte.length], neu.muster), wahl.length).index);
    }
}
// Eine Handlung ohne Öffner ist immer wählbar; so lässt sich das nächste Leben ansehen.
function nachspielbar(wahl) {
    const l = nachspielen([...wahl, 0]).at(-1);
    return { ...l, muster: l.start, schritte: [] };
}

describe('Ausstieg', () => {
    it('ist frühestens nach dem dritten Leben möglich, auch bei durchgehend lösenden Entscheidungen', () => {
        expect(spiele(loesend).ausstieg).toBe(3);
        expect(spiele(loesendOhneNeue).ausstieg).toBeGreaterThanOrEqual(3);
        expect(spiele(loesendOhneNeue).ausstieg).toBeLessThanOrEqual(5);
    });

    it.each([['haftend', haftend], ['ausweichend', ausweichend], ['gewohnt', gewohnt]])(
        'bleibt aus, wenn alle Entscheidungen %s sind', (_, strategie) => {
            expect(spiele(strategie, 30).ausstieg).toBeNull();
        });

    it.each([['haftend', haftend], ['ausweichend', ausweichend]])(
        'folgt, wenn auf zwei %se Leben veränderte Entscheidungen folgen', (_, anfang) => {
            const ende = spiele((hs, n) => (n < 10 ? anfang : loesend)(hs)).ausstieg;
            expect(ende).toBeGreaterThan(4);
            expect(ende).toBeLessThanOrEqual(8);
        });

    it('entsteht nicht durch ein einzelnes verändertes Leben', () => {
        const { ausstieg: ende } = spiele((hs, n) => (n >= 10 && n < 15 ? loesend : haftend)(hs));
        expect(ende).toBeNull();
    });

    it('ist durch wahlloses Klicken kaum zu erreichen', () => {
        let zahl = 7;
        const zufall = () => (zahl = (zahl * 48271) % 2147483647) / 2147483647;
        const treffer = Array.from({ length: 300 }, () => spiele((hs) => hs[Math.floor(zufall() * hs.length)], 6).ausstieg)
            .filter(Boolean).length;
        expect(treffer / 300).toBeLessThan(0.02);
    });
});

describe('Kreislauf', () => {
    it('verläuft bei gleichen Entscheidungen gleich', () => {
        const { wahl } = spiele(gewohnt, 5);
        expect(nachspielen(wahl)).toEqual(nachspielen(wahl));
    });

    it('beginnt je nach Mustern in einer anderen Ausgangslage', () => {
        const zweites = (strategie) => spiele(strategie, 2).leben[1].mensch.id;
        expect(new Set([zweites(haftend), zweites(ausweichend), zweites(loesend)]).size).toBe(3);
    });

    it('lässt das am längsten zurückliegende Leben wiederkehren', () => {
        const { leben } = spiele(haftend, 4);
        expect(leben.map((l) => l.mensch.id)).toEqual(['marlene', 'ines', 'marlene', 'ines']);
        expect(leben.map((l) => l.zuvor)).toEqual([-1, -1, 0, 1]);
    });

    it('weist nicht wählbare Handlungen und Entscheidungen nach dem Ausstieg zurück', () => {
        expect(() => nachspielen([3])).toThrow(RangeError);
        expect(() => nachspielen([...spiele(loesend).wahl, 0])).toThrow(RangeError);
    });
});

describe('Situationen', () => {
    const alle = MENSCHEN.flatMap((m) => m.situationen.map((s, t) => [`${m.name}, ${THEMEN[t]}`, s]));

    it('sind acht Ausgangslagen mit je fünf Situationen, zwei je Muster', () => {
        expect(alle).toHaveLength(40);
        for (const m of MUSTER) expect(MENSCHEN.filter((x) => x.muster === m)).toHaveLength(2);
    });

    it.each(alle)('%s: führt auch bei stärkster Gewohnheit heraus und öffnet eine weitere Handlung', (_, s) => {
        const starr = handlungen(s, { anhaftung: 100, unruhe: 100, klarheit: 0, gleichmut: 0 });
        expect(starr).toHaveLength(3);
        expect(starr[0].gewohnt).toBe(true);
        expect(Math.min(...starr.map(last))).toBeLessThan(0);
        expect(handlungen(s, { anhaftung: 0, unruhe: 0, klarheit: 100, gleichmut: 100 })).toHaveLength(4);
    });
});

describe('Rückblick', () => {
    it('führt jede deutliche Veränderung auf Entscheidungen dieses Lebens zurück', () => {
        for (const strategie of [haftend, ausweichend, loesend, gewohnt]) {
            const { leben } = spiele(strategie, 4);
            leben.forEach((l, i) => {
                const texte = l.schritte.map((s) => s.text);
                for (const w of rueckblick(leben, i).wandel.filter((x) => x.richtung)) {
                    expect(w.ursachen.length).toBeGreaterThan(0);
                    for (const u of w.ursachen) expect(texte).toContain(u.text);
                }
            });
        }
    });
});
