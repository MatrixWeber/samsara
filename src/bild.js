import { THEMEN } from './themen.js';
import { DAUER, sternort } from './tag.js';
import { T } from './sprachen.js';

const OBEN = [[24, 22, 58], [58, 104, 150], [66, 58, 118], [6, 8, 24]];
const UNTEN = [[236, 138, 112], [250, 216, 164], [240, 104, 72], [28, 26, 62]];
const GOLD = [255, 207, 122];
const BLAU = [169, 200, 255];
const RUHE = matchMedia('(prefers-reduced-motion: reduce)');
const mische = (a, b, f) => a + (b - a) * f;
const weich = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const farbe = (l, f) => {
    const x = Math.min(1, Math.max(0, f)) * (l.length - 1), i = Math.min(l.length - 2, Math.floor(x));
    return l[i].map((c, k) => mische(c, l[i + 1][k], x - i));
};
let saat = 77;
const rnd = () => (saat = (saat * 48271) % 2147483647) / 2147483647;
const berge = [0, 1, 2].map((n) => Array.from({ length: 60 }, (_, i) =>
    Math.sin(i * 0.31 + n * 2) * 0.5 + Math.sin(i * 0.83 + n * 5) * 0.28 + Math.sin(i * 1.9 + n) * 0.12));
const himmelssterne = Array.from({ length: 170 }, () => [rnd(), rnd() * 0.68, rnd()]);
const pfade = Object.fromEntries(THEMEN.map((t) => [t.id, { bild: new Path2D(t.bild), inneres: t.inneres && new Path2D(t.inneres) }]));

export function buehne(c) {
    const g = c.getContext('2d');
    const feld = { W: 900, H: 700, E: 1 };
    let spur = [], funken = [];

    function mass() {
        const B = c.clientWidth, H = c.clientHeight, d = Math.min(2, devicePixelRatio);
        feld.E = Math.min(B, H * 1.3) / 900;
        feld.W = B / feld.E; feld.H = H / feld.E;
        c.width = B * d; c.height = H * d;
        g.setTransform(d * feld.E, 0, 0, d * feld.E, 0, 0);
    }
    const gluehe = (x, y, r, f, k) => {
        if (k <= 0 || r <= 0) return;
        const v = g.createRadialGradient(x, y, 0, x, y, r), t = f.map(Math.round).join();
        v.addColorStop(0, `rgba(${t},${k})`); v.addColorStop(0.35, `rgba(${t},${k * 0.32})`); v.addColorStop(1, `rgba(${t},0)`);
        g.fillStyle = v; g.fillRect(x - r, y - r, 2 * r, 2 * r);
    };
    const rund = (x, y, r, f, a = 1) => { g.globalAlpha = a; g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.globalAlpha = 1; };
    const zeichen = (pfad, x, y, m, f, a) => {
        g.save(); g.translate(x, y); g.scale(m, m); g.globalAlpha = Math.max(0, a); g.fillStyle = f; g.fill(pfad, 'evenodd'); g.restore();
    };
    const bogen = (x, y, r, f, anteil, breite = 2.5) => {
        g.strokeStyle = f; g.lineWidth = breite; g.beginPath(); g.arc(x, y, r, -1.57, -1.57 + 6.283 * anteil); g.stroke();
    };
    const misch = (art) => { g.globalCompositeOperation = art; };

    function stiebe(d, f) {
        for (let i = 0; i < (RUHE.matches ? 0 : 44); i++) {
            const w = rnd() * 6.28, v = 20 + rnd() * 110;
            funken.push({ x: d.x, y: d.y, vx: Math.cos(w) * v, vy: Math.sin(w) * v - 30, t: 1.5 + rnd() * 2, f });
        }
    }

    function landschaft(tag, t, sonne, nacht, unruhe, dunst) {
        const { W, H } = feld, h = H * 0.7, o = farbe(OBEN, tag), u = farbe(UNTEN, tag);
        misch('source-over');
        const v = g.createLinearGradient(0, 0, 0, h);
        v.addColorStop(0, `rgb(${o})`); v.addColorStop(1, `rgb(${u})`);
        g.fillStyle = v; g.fillRect(0, 0, W, h + 1);
        g.fillStyle = '#fff';
        for (const [x, y, s] of himmelssterne) { g.globalAlpha = nacht * (0.25 + 0.45 * Math.abs(Math.sin(t * 0.6 + s * 40))); g.fillRect(x * W, y * H, 1 + s * 1.4, 1 + s * 1.4); }
        g.globalAlpha = 1;
        g.save(); g.beginPath(); g.rect(0, 0, W, h); g.clip(); misch('lighter');
        gluehe(sonne.x, sonne.y, 420, [255, 190, 120], 0.34 * (1 - nacht * 0.7));
        // Flache Scheibe statt Glut, damit sie nicht mit dem eigenen Licht zu verwechseln ist.
        misch('source-over'); rund(sonne.x, sonne.y, 62, `rgb(${u.map((x) => Math.round(mische(x, 255, 0.35)))})`, 0.55 * (1 - nacht * 0.6));
        g.restore();
        berge.forEach((b, n) => {
            const f = 0.46 + n * 0.24;
            g.fillStyle = `rgb(${u.map((x, i) => mische(x, o[i] * 0.42, f))})`;
            g.beginPath(); g.moveTo(0, h);
            b.forEach((y, i) => g.lineTo((i / 59) * W, h - 70 + n * 15 - y * (70 - n * 14)));
            g.lineTo(W, h); g.fill();
        });
        const w = g.createLinearGradient(0, h, 0, H);
        w.addColorStop(0, `rgb(${u.map((x) => x * 0.72)})`); w.addColorStop(1, `rgb(${o.map((x) => x * 0.55)})`);
        g.fillStyle = w; g.fillRect(0, h, W, H - h);
        // Wenig Klarheit liegt als Dunst über dem See.
        const nebel = g.createLinearGradient(0, h - 230, 0, h + 110), nf = u.map((x) => Math.round(mische(x, 190, 0.3))).join();
        nebel.addColorStop(0, `rgba(${nf},0)`); nebel.addColorStop(0.65, `rgba(${nf},${dunst})`); nebel.addColorStop(1, `rgba(${nf},0)`);
        g.fillStyle = nebel; g.fillRect(0, h - 230, W, 340);
        return { h, unruhe };
    }
    function spiegel(h, t, orte, unruhe) {
        const { H } = feld;
        misch('lighter');
        for (let i = 0; i < 46; i++) {
            const y = h + ((i / 46) ** 1.6) * (H - h), b = 30 + i * 5, nah = Math.sin(i * 7.3 + t * (0.5 + unruhe * 2.4)) * b * (0.25 + unruhe * 0.6);
            for (const [x, f, k] of orte) { g.fillStyle = `rgba(${f},${k})`; g.fillRect(x + nah - b / 2, y, b, 1.7); }
        }
    }
    /** Alles, was je gelöst wurde, bleibt als Stern stehen. */
    function sterne(leben, t, k) {
        misch('lighter');
        leben.forEach((l, nr) => l.ausgaenge.forEach((a, i) => {
            if (a !== 'gelassen' && a !== 'angeschaut') return;
            const s = sternort(i, nr, feld.W, feld.H), f = a === 'gelassen' ? GOLD : BLAU;
            gluehe(s.x, s.y, 20, f, k * (0.75 + 0.25 * Math.sin(t * 1.3 + i + nr))); gluehe(s.x, s.y, 5, [255, 255, 255], k);
        }));
    }
    function name(d, a) {
        misch('source-over');
        g.globalAlpha = Math.max(0, a); g.font = `${Math.max(25, 19 / feld.E)}px Alegreya, serif`; g.textAlign = 'center';
        g.shadowColor = 'rgba(8,8,30,.9)'; g.shadowBlur = 10 * feld.E; g.fillStyle = '#fff8ea';
        g.fillText(T.themen[d.thema.id], d.x, d.y + 88 + (d.last ?? 0) * 14); g.shadowBlur = 0; g.globalAlpha = 1;
    }

    function schoen(d, t, licht) {
        const p = pfade[d.thema.id].bild;
        if (d.phase === 'gebunden') {
            const asche = d.alt ? 1 : weich(1, 7, d.t), m = mische(1, 0.62, weich(0, 2, d.t));
            const f = [mische(255, 122, asche), mische(207, 116, asche), mische(122, 132, asche)].map(Math.round);
            misch('source-over');
            g.strokeStyle = `rgba(${f},.8)`; g.lineWidth = 2 + asche * 1.6;
            g.beginPath(); g.moveTo(licht.x, licht.y); g.quadraticCurveTo((licht.x + d.x) / 2, Math.max(licht.y, d.y) + 26, d.x, d.y); g.stroke();
            rund(d.x, d.y, 44 * m, `rgb(${f.map((x) => Math.round(mische(x, x * 0.45, asche)))})`);
            zeichen(p, d.x, d.y, 0.62 * m, asche > 0.5 ? '#b9b2bd' : '#4a2a1c', 0.9);
            return;
        }
        const k = d.phase === 'fort' ? 1 - d.t : 1, klein = d.phase === 'steigt' ? 1 - weich(0.4, 3.4, d.t) : 1;
        misch('lighter');
        gluehe(d.x, d.y, mische(20, 170 + d.naehe * 50, klein), GOLD, 0.62 * k);
        if (d.folgt > 0.02) {
            misch('source-over'); g.strokeStyle = `rgba(255,207,122,${d.folgt * 0.9})`; g.lineWidth = 1 + d.folgt * 4;
            g.beginPath(); g.moveTo(licht.x, licht.y); g.lineTo(d.x, d.y); g.stroke();
        }
        misch('source-over');
        rund(d.x, d.y, mische(4, 44, klein), '#ffe9bb', k * 0.95);
        zeichen(p, d.x, d.y, 0.66 * klein, '#4a2a1c', k * klein);
        if (d.phase === 'da' && d.naehe) bogen(d.x, d.y, 54, 'rgba(255,248,230,.9)', d.naehe);
        if (d.phase !== 'steigt') name(d, Math.min(k, d.phase === 'kommt' ? weich(0.8, 2, d.t) : d.phase === 'geht' ? 1 - weich(0.5, 2, d.t) : 1));
    }
    function dunkel(d, t, klarheit) {
        const { bild, inneres } = pfade[d.thema.id], r = 62 + d.last * 17;
        const auf = d.phase === 'steigt' ? weich(0, 0.9, d.t) : 0;
        const da = (d.phase === 'kommt' ? weich(0, 1.8, d.t) : d.phase === 'sinkt' ? 1 - weich(0, 2.2, d.t) : 1) * (1 - auf);
        misch('source-over');
        for (let i = 0; i < 9 && da > 0; i++) {
            const w = i * 0.7 + t * (i % 2 ? 0.6 : -0.45);
            gluehe(d.x + Math.cos(w) * r * 0.45, d.y + Math.sin(w) * r * 0.45, r * (1.05 + 0.15 * Math.sin(t * 1.7 + i)), [10, 8, 28], 0.7 * da);
        }
        // Mit Klarheit oder Nähe scheint durch, was im Dunklen ist.
        const durch = d.phase === 'steigt' ? 0 : Math.max(d.naehe, weich(40, 80, klarheit) * 0.55);
        zeichen(bild, d.x, d.y, 0.72 + d.last * 0.14, '#c9c2e6', da * 0.9 * (1 - weich(0.2, 0.32, durch)));
        if (durch) { misch('lighter'); gluehe(d.x, d.y, 60 * durch, BLAU, 0.35 * durch * da); misch('source-over'); zeichen(inneres, d.x, d.y, 0.72, '#eaf1ff', weich(0.28, 0.4, durch) * da); }
        if (d.phase === 'da' && d.naehe) bogen(d.x, d.y, r + 8, 'rgba(201,214,255,.95)', d.naehe);
        if (d.phase === 'steigt') {
            const klein = 1 - weich(1.6, 4.4, d.t);
            misch('lighter'); gluehe(d.x, d.y, mische(20, 190, klein), BLAU, 0.6);
            misch('source-over'); rund(d.x, d.y, mische(3, 46, klein), '#e4edff', auf); zeichen(inneres, d.x, d.y, 0.7 * klein, '#2b3568', klein);
        } else name(d, da);
    }
    function einLicht(x, y, k, groesse = 1) {
        misch('lighter');
        gluehe(x, y, 200 * groesse, [255, 206, 140], 0.5 * k); gluehe(x, y, 34 * groesse, [255, 252, 238], Math.min(1, k * 1.2));
    }

    return {
        feld, mass, stiebe,
        neu() { spur = []; funken = []; },
        tag(tag, leben, muster, t, dt) {
            const { W, H } = feld, f = tag.zeit / DAUER, l = tag.licht;
            const nacht = Math.max(weich(0.7, 0.97, f), 1 - weich(0, 0.14, f));
            const sonne = { x: W * mische(0.1, 0.9, f), y: H * 0.7 - Math.sin(f * Math.PI) * H * 0.5 + 30 };
            const unruhe = muster.unruhe / 100;
            const { h } = landschaft(f, t, sonne, nacht, unruhe, 0.6 * (1 - weich(20, 62, muster.klarheit)));
            spiegel(h, t, [[sonne.x, '255,214,160', 0.16 * (1 - nacht * 0.6)], [l.x, '255,236,200', 0.16]], unruhe);
            sterne(leben, t, 0.5 + nacht * 0.5);
            // Neben Dunklem wird das eigene Licht erst kleiner, bevor es sich weitet.
            const dunkles = tag.dinge.find((d) => d.phase === 'da' && d.thema.art === 'dunkel')?.naehe ?? 0;
            const k = (1 - Math.min(0.45, tag.last() * 0.15)) * (1 - Math.sin(dunkles * Math.PI) * 0.4) * weich(0, 1.5, tag.zeit);
            spur.push([l.x, l.y]); if (spur.length > 40) spur.shift();
            misch('lighter');
            spur.forEach(([x, y], i) => gluehe(x, y, 6 + i * 0.6, [255, 220, 160], 0.007 * i * k));
            const z = RUHE.matches ? 0 : Math.max(0, unruhe - 0.35) * 6;
            einLicht(l.x + Math.sin(t * 23) * z, l.y + Math.cos(t * 19) * z, k);
            for (const d of tag.dinge) d.thema.art === 'schoen' ? schoen(d, t, l) : dunkel(d, t, muster.klarheit);
            funken = funken.filter((p) => {
                p.t -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.985; p.vy = p.vy * 0.985 - 6 * dt;
                gluehe(p.x, p.y, 11, p.f, Math.min(1, p.t) * 0.9);
                return p.t > 0;
            });
            misch('source-over');
            g.fillStyle = `rgba(4,5,16,${Math.max(weich(DAUER - 2, DAUER, tag.zeit), 1 - weich(0, 1.6, tag.zeit))})`;
            g.fillRect(0, 0, W, H);
        },
        /** Ruhiges Bild hinter Anfang und Rückblick; `offen` läuft beim Ausstieg von 0 bis 1. */
        still(leben, t, tageszeit, offen = 0) {
            const { W, H } = feld, nacht = weich(0.6, 0.9, tageszeit) * (1 - offen * 0.6), y = H * 0.33, r = Math.min(W * 0.4, H * 0.27);
            const { h } = landschaft(mische(tageszeit, 0.04, weich(0.3, 1, offen)), t, { x: W * 0.5, y: H * (0.8 - offen * 0.1) }, nacht, 0.15, 0.1);
            spiegel(h, t, [[W / 2, '255,220,170', 0.12 + offen * 0.2]], 0.15);
            sterne(leben, t, 1);
            if (offen) {
                misch('lighter'); g.strokeStyle = 'rgba(255,240,214,.85)'; g.lineWidth = 2.5;
                g.beginPath(); g.arc(W / 2, y, r, 0.5, 0.5 + 5.5 * weich(0, 0.6, offen)); g.stroke();
                // Das Licht verlässt den Ring durch die Lücke.
                const hin = weich(0.55, 1, offen);
                einLicht(W / 2 + Math.cos(0.1) * hin * W * 0.75, y + hin * hin * 40, 1, 1 + weich(0, 0.5, offen) * 1.6);
            }
            misch('source-over');
        },
    };
}
