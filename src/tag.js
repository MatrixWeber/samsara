import { THEMEN } from './themen.js';

// Ein Leben als Tag, ohne Bild und ohne Zufall. Längen in Einheiten, das Feld ist mindestens 900 breit.
export const TAKT = 10.5;
export const DAUER = TAKT * THEMEN.length + 4;
export const NAH = 125;
const ANKUNFT = 2.2;
const klemme = (x, a, b) => Math.min(b, Math.max(a, x));
const abstand = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

/** Der Platz am Himmel, an dem eine gelöste Begegnung zum Stern wird. */
export const sternort = (t, nr, W, H) => {
    const w = (t / THEMEN.length) * 2 * Math.PI + nr * 0.23 - 1.4;
    const r = Math.min(W * 0.4, H * 0.27);
    return { x: W / 2 + Math.cos(w) * r, y: H * 0.33 + Math.sin(w) * r };
};

export function neuerTag({ muster, traegt, schatten }, nr, W, H) {
    const licht = { x: W / 2, y: H * 0.6 };
    const ziel = { ...licht };
    const getroffen = new Set();
    const gemeldet = [];
    const melde = (art, thema) => gemeldet.push({ art, thema });
    const neu = (t, mehr) => ({ thema: THEMEN[t], t: 0, naehe: 0, folgt: 0, gang: 0, ...mehr });
    let dinge = traegt.map((id) => neu(THEMEN.findIndex((x) => x.id === id), { phase: 'gebunden', alt: true, x: licht.x, y: licht.y }));
    let zeit = 0;
    let naechstes = 0;

    // Unruhe verkürzt, Gleichmut verlängert die Zeit, die Schönes bleibt.
    const bleibt = 6 * (1 + muster.gleichmut * 0.004) * (1 - muster.unruhe * 0.003);
    const sog = Math.max(0, muster.anhaftung - 45) / 55 * 0.35;
    const gebunden = () => dinge.filter((d) => d.phase === 'gebunden');
    const phase = (d, p) => { d.phase = p; d.t = 0; };

    function komme(t) {
        const thema = THEMEN[t];
        const platz = (seite) => ({ x: W * (seite ? 0.76 : 0.24), y: H * (0.37 + (t % 3) * 0.05) });
        const links = (t + nr) % 2;
        // Nie dort auftauchen, wo das Licht schon ist: Nähe soll eine Entscheidung sein.
        const ort = abstand(platz(links), licht) > 270 ? platz(links) : platz(!links);
        const von = thema.art === 'schoen' ? { x: ort.x < W / 2 ? -90 : W + 90, y: ort.y - 60 } : { x: ort.x, y: H * 0.78 };
        dinge.push(neu(t, { phase: 'kommt', ...von, von, ort, last: Math.min(3, schatten[thema.id]) }));
        melde('kommt', thema);
    }

    function bewege(d, dt) {
        const nah = abstand(d, licht) < NAH + (d.last ?? 0) * 12;
        d.t += dt;
        d.gang += dt;
        if (d.phase === 'kommt') {
            const f = klemme(d.t / ANKUNFT, 0, 1), g = f * f * (3 - 2 * f);
            d.x = d.von.x + (d.ort.x - d.von.x) * g;
            d.y = d.von.y + (d.ort.y - d.von.y) * g;
            if (f === 1) phase(d, 'da');
        } else if (d.phase === 'da' && d.thema.art === 'schoen') {
            if (nah) d.naehe = Math.min(1, d.naehe + dt / 1.2);
            if (d.naehe === 1 && !getroffen.has(d.thema.id)) { getroffen.add(d.thema.id); melde('nah', d.thema); }
            if (d.t > bleibt || (d.naehe === 1 && d.t > 3.6)) { phase(d, 'geht'); if (d.naehe === 1) melde('geht', d.thema); }
        } else if (d.phase === 'da') {
            d.naehe = klemme(d.naehe + (nah ? dt / (2.2 + d.last * 0.5) : -dt * 0.25), 0, 1);
            // Gemiedenes rückt nach, bleibt aber außerhalb der Nähe stehen.
            const ab = abstand(d, licht);
            if (d.last && !nah && ab > NAH + 90) { d.x += ((licht.x - d.x) / ab) * 45 * dt; d.y += ((licht.y - d.y) / ab) * 45 * dt; }
            if (d.naehe === 1) { getroffen.add(d.thema.id); phase(d, 'steigt'); melde('offen', d.thema); }
            else if (d.t > 7.5 && !nah) phase(d, 'sinkt');
        } else if (d.phase === 'geht') {
            const v = 40 + 50 * d.t;
            d.x += (d.ort.x < W / 2 ? 0.76 : -0.76) * v * dt;
            d.y -= 0.65 * v * dt;
            const los = abstand(d, d.ort) > 130;
            d.folgt = klemme(d.folgt + (los && abstand(d, licht) < 115 ? dt / 1.1 : -dt), 0, 1);
            const schonDa = gebunden().some((x) => x.thema === d.thema);
            if (d.folgt === 1 && !schonDa) { phase(d, 'gebunden'); melde('gebunden', d.thema); }
            else if (d.t > 3.8) phase(d, getroffen.has(d.thema.id) ? 'steigt' : 'fort');
        } else if (d.phase === 'gebunden') {
            const n = gebunden().indexOf(d), w = zeit * 0.6 + n * 2.1, r = 64 + n * 10, g = 1 - Math.exp(-4 * dt);
            d.x += (licht.x + Math.cos(w) * r - d.x) * g;
            d.y += (licht.y + Math.sin(w) * r * 0.6 + 34 - d.y) * g;
        } else if (d.phase === 'steigt') {
            const s = sternort(THEMEN.indexOf(d.thema), nr, W, H), g = 1 - Math.exp(-1.1 * Math.max(0, d.t - 0.7) * dt);
            d.x += (s.x - d.x) * g;
            d.y += (s.y - d.y) * g;
        } else if (d.phase === 'sinkt') d.y += (30 + 60 * d.t) * dt;
        else { d.y -= 90 * dt; }
    }

    return {
        licht, ziel, nr,
        get zeit() { return zeit; },
        get dinge() { return dinge; },
        get fertig() { return zeit >= DAUER; },
        last: () => gebunden().length,
        meldungen: () => gemeldet.splice(0),
        schritt(dt) {
            zeit += dt;
            if (naechstes < THEMEN.length && zeit > 1 + naechstes * TAKT) komme(naechstes++);
            ziel.x = klemme(ziel.x, 0, W);
            ziel.y = klemme(ziel.y, 0, H);
            const lockt = dinge.find((d) => d.phase === 'geht' && d.naehe === 1 && abstand(d, licht) < 230);
            const s = lockt ? sog : 0;
            const g = 1 - Math.exp((-5 / (1 + gebunden().length * 0.6)) * dt);
            licht.x += (ziel.x + ((lockt?.x ?? 0) - ziel.x) * s - licht.x) * g;
            licht.y += (ziel.y + ((lockt?.y ?? 0) - ziel.y) * s - licht.y) * g;
            for (const d of dinge) bewege(d, dt);
            dinge = dinge.filter((d) => !((d.phase === 'sinkt' || d.phase === 'fort') && d.t > 4));
        },
        /** Neue Bildschirmgröße: Alles behält seinen Platz im Verhältnis zum Feld, das Leben läuft weiter. */
        passeAn(w, h) {
            const fx = w / W, fy = h / H;
            W = w;
            H = h;
            const orte = new Set([licht, ziel, ...dinge.flatMap((d) => [d, d.von, d.ort])]);
            for (const o of orte) if (o) { o.x *= fx; o.y *= fy; }
        },
        /** Löst, was am längsten am Licht hängt. */
        loese() {
            const d = gebunden()[0];
            if (!d) return;
            getroffen.add(d.thema.id);
            phase(d, 'steigt');
            melde('geloest', d.thema);
        },
        ausgaenge: () => THEMEN.map(({ id, art }) => {
            if (art === 'dunkel') return getroffen.has(id) ? 'angeschaut' : 'gemieden';
            if (gebunden().some((d) => d.thema.id === id)) return 'gehalten';
            return getroffen.has(id) ? 'gelassen' : 'vorbei';
        }),
    };
}
