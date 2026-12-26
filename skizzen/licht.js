import { farbe, klemme, mische, schleife, weich, wuerfel } from './hilfe.js';

const OBEN = [[24, 22, 58], [58, 104, 150], [66, 58, 118], [6, 8, 24]];
const UNTEN = [[236, 138, 112], [250, 216, 164], [240, 104, 72], [28, 26, 62]];
const DAUER = 42;
const FOLGE = [[2, 's'], [6, 'd'], [10, 's'], [14, 's'], [18, 'd'], [23, 's'], [27, 'd'], [31, 's']];

export default function licht({ el, sage, ende }) {
    const c = document.createElement('canvas');
    c.tabIndex = 0;
    c.setAttribute('aria-label', 'Ein Licht. Pfeiltasten bewegen, Leertaste hält fest oder lässt los.');
    el.append(c);
    c.focus();
    const g = c.getContext('2d');
    let B, H, E;
    const mass = () => {
        const d = Math.min(2, devicePixelRatio);
        B = el.clientWidth; H = el.clientHeight; E = Math.min(B, H * 1.3) / 900;
        c.width = B * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    };
    mass();
    addEventListener('resize', mass);

    const rnd = wuerfel(77);
    const berge = [0, 1, 2].map((n) => Array.from({ length: 60 }, (_, i) =>
        Math.sin(i * 0.31 + n * 2) * 0.5 + Math.sin(i * 0.83 + n * 5) * 0.28 + Math.sin(i * 1.9 + n) * 0.12));
    const sterne = Array.from({ length: 160 }, () => [rnd(), rnd() * 0.66, rnd()]);
    const l = { x: B / 2, y: H * 0.5, vx: 0, vy: 0 };
    const ziel = { x: B / 2, y: H * 0.45 };
    const tasten = new Set();
    let dinge = [];
    let funken = [];
    let spur = [];
    let zeit = 0, naechstes = 0, leben = 1, flucht = 0, ruhigeLeben = 0, glanz = 0, erbe = 0, frei = 0, fertig = false;
    sage('Beweg das Licht. Tippe an, was du behalten möchtest.', 7);

    const gluehe = (x, y, r, [a, b, d], k) => {
        const v = g.createRadialGradient(x, y, 0, x, y, r);
        v.addColorStop(0, `rgba(${a},${b},${d},${k})`);
        v.addColorStop(0.35, `rgba(${a},${b},${d},${k * 0.32})`);
        v.addColorStop(1, `rgba(${a},${b},${d},0)`);
        g.fillStyle = v;
        g.fillRect(x - r, y - r, 2 * r, 2 * r);
    };
    const stiebe = (x, y, n, f) => {
        for (let i = 0; i < n; i++) {
            const w = rnd() * 6.28, s = (20 + rnd() * 110) * E;
            funken.push({ x, y, vx: Math.cos(w) * s, vy: Math.sin(w) * s - 30 * E, t: 1.5 + rnd() * 2, f });
        }
    };
    function greife(x, y) {
        const d = dinge.filter((o) => o.art === 's' && Math.hypot(o.x - x, o.y - y) < 75 * E)
            .sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0];
        if (!d) return;
        d.halt = !d.halt;
        if (d.halt) d.seit = 0;
        else { stiebe(d.x, d.y, 34, [255, 214, 140]); d.los = true; glanz += 0.5; }
    }
    const zeige = (e) => { ziel.x = e.clientX; ziel.y = e.clientY; };
    c.addEventListener('pointermove', zeige);
    c.addEventListener('pointerdown', (e) => { zeige(e); greife(e.clientX, e.clientY); });
    c.addEventListener('keydown', (e) => {
        if (e.key === ' ') { greife(l.x, l.y); e.preventDefault(); }
        if (e.key.startsWith('Arrow')) { tasten.add(e.key); e.preventDefault(); }
    });
    c.addEventListener('keyup', (e) => tasten.delete(e.key));

    function neuesLeben() {
        const mit = dinge.filter((d) => d.halt);
        const ruhig = mit.length === 0 && flucht < 2;
        ruhigeLeben = ruhig ? ruhigeLeben + 1 : 0;
        if (ruhigeLeben === 2) { frei = 0.001; dinge = []; return; }
        if (leben === 4) {
            fertig = true;
            ende(mit.length ? `Du trägst ${mit.length === 1 ? 'ein Ding' : `${mit.length} Dinge`} weiter. Der Kreis dreht sich.` : 'Der Kreis dreht sich weiter.');
            return;
        }
        leben++;
        erbe = Math.min(1, flucht / 5);
        sage(mit.length ? 'Was du gehalten hast, ist noch da.' : flucht >= 2 ? 'Was du geflohen bist, kennt dich schon.' : 'Es ist leicht hier.', 6);
        dinge = mit.map((d) => ({ ...d, alt: true }));
        zeit = 0; naechstes = 0; flucht = 0; spur = [];
    }

    const halt = schleife((dt, t) => {
        if (fertig) return;
        if (!frei) zeit += dt;
        const tag = zeit / DAUER;
        while (!frei && naechstes < FOLGE.length && zeit > FOLGE[naechstes][0]) {
            const [, art] = FOLGE[naechstes];
            const seite = (naechstes + leben) % 2 ? 1 : -1;
            dinge.push({
                art, x: seite > 0 ? B + 60 : -60, y: H * (0.22 + rnd() * 0.4), seite, w: rnd() * 6, seit: 0,
                r: (art === 's' ? 15 + rnd() * 9 : 46 + erbe * 40) * E,
            });
            naechstes++;
        }
        if (zeit > 4.5 && zeit < 4.6 && leben === 1) sage('Nochmals antippen lässt los.', 4);
        if (zeit > 9 && zeit < 9.1 && leben === 1) sage('Dem Dunklen kannst du ausweichen. Oder stillhalten.', 5);

        for (const k of tasten) {
            if (k === 'ArrowLeft') ziel.x -= 420 * dt;
            if (k === 'ArrowRight') ziel.x += 420 * dt;
            if (k === 'ArrowUp') ziel.y -= 420 * dt;
            if (k === 'ArrowDown') ziel.y += 420 * dt;
        }
        ziel.x = klemme(ziel.x, 0, B); ziel.y = klemme(ziel.y, 0, H);
        const last = dinge.filter((d) => d.halt).length;
        const zug = 5 / (1 + last * 0.75);
        l.vx = (ziel.x - l.x) * zug;
        l.vy = (ziel.y + last * 34 * E - l.y) * zug;
        l.x += l.vx * dt; l.y += l.vy * dt;
        const tempo = Math.hypot(l.vx, l.vy) / E;

        dinge = dinge.filter((d) => {
            d.seit += dt;
            const ab = Math.hypot(d.x - l.x, d.y - l.y);
            if (d.halt) {
                const n = dinge.filter((x) => x.halt).indexOf(d);
                const w = t * 0.7 + n * 2.4, r = (62 + n * 15) * E;
                d.x = mische(d.x, l.x + Math.cos(w) * r, 1 - Math.exp(-4 * dt));
                d.y = mische(d.y, l.y + Math.sin(w) * r * 0.7 + 16 * E, 1 - Math.exp(-4 * dt));
                return true;
            }
            if (d.los) { d.y -= (50 + d.seit * 20) * E * dt; d.x += Math.sin(t + d.w) * 20 * E * dt; return d.y > -80; }
            if (d.art === 's') {
                d.x -= d.seite * 72 * E * dt;
                d.y += Math.sin(t * 0.9 + d.w) * 26 * E * dt;
                if (ab < 130 * E) glanz += dt * 0.12;
                return d.x > -120 && d.x < B + 120;
            }
            const v = (78 + erbe * 60) * E;
            d.x += ((l.x - d.x) / (ab || 1)) * v * dt; d.y += ((l.y - d.y) / (ab || 1)) * v * dt;
            if (ab < 330 * E && tempo > 170) { flucht += dt; d.r = Math.min(150 * E, d.r + 26 * E * dt); }
            if (ab < 34 * E && tempo < 170) { stiebe(d.x, d.y, 46, [150, 190, 255]); glanz += 0.6; return false; }
            return true;
        });
        if (zeit > DAUER) neuesLeben();
        if (frei) {
            frei += dt;
            if (frei > 8) { fertig = true; ende('Nichts hält dich. Der Kreis bleibt offen.'); }
        }

        // Himmel, Sterne, Berge, Wasser
        const h = H * 0.7;
        const o = farbe(OBEN, tag), u = farbe(UNTEN, tag);
        const v = g.createLinearGradient(0, 0, 0, h);
        v.addColorStop(0, `rgb(${o})`); v.addColorStop(1, `rgb(${u})`);
        g.globalCompositeOperation = 'source-over';
        g.fillStyle = v; g.fillRect(0, 0, B, h + 1);
        const nacht = Math.max(weich(0.66, 0.95, tag), 1 - weich(0, 0.16, tag));
        g.fillStyle = '#fff';
        for (const [x, y, s] of sterne) { g.globalAlpha = nacht * (0.3 + 0.5 * Math.abs(Math.sin(t * 0.6 + s * 40))); g.fillRect(x * B, y * H, 1 + s * 1.6, 1 + s * 1.6); }
        g.globalAlpha = 1;
        const sx = B * mische(0.12, 0.88, tag), sy = h - Math.sin(tag * Math.PI) * H * 0.48 + 30 * E;
        g.save(); g.beginPath(); g.rect(0, 0, B, h); g.clip(); g.globalCompositeOperation = 'lighter';
        gluehe(sx, sy, 420 * E, [255, 190, 120], 0.5 * (1 - nacht * 0.7)); gluehe(sx, sy, 60 * E, [255, 240, 210], 1 - nacht * 0.5);
        g.restore();
        berge.forEach((b, n) => {
            const f = 0.28 + n * 0.24;
            g.fillStyle = `rgb(${u.map((x, i) => mische(x, o[i] * 0.42, f + 0.18))})`;
            g.beginPath(); g.moveTo(0, h);
            b.forEach((y, i) => g.lineTo((i / 59) * B, h - (54 - n * 15 + y * (70 - n * 14)) * E - 16));
            g.lineTo(B, h); g.fill();
        });
        const w = g.createLinearGradient(0, h, 0, H);
        w.addColorStop(0, `rgb(${u.map((x) => x * 0.72)})`); w.addColorStop(1, `rgb(${o.map((x) => x * 0.55)})`);
        g.fillStyle = w; g.fillRect(0, h, B, H - h);
        g.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 46; i++) {
            const y = h + ((i / 46) ** 1.6) * (H - h), br = (30 + i * 5) * E;
            const nah = Math.sin(i * 7.3 + t * (0.8 + erbe * 2)) * br * 0.5;
            g.fillStyle = `rgba(255,214,160,${0.12 * (1 - nacht * 0.6)})`; g.fillRect(sx + nah - br, y, br * 2, 1.6);
            g.fillStyle = 'rgba(255,236,200,0.09)'; g.fillRect(l.x - nah * 0.7 - br * 0.5, y, br, 1.6);
        }

        spur.push([l.x, l.y]); if (spur.length > 46) spur.shift();
        const leucht = (1 + Math.min(1.4, glanz * 0.16)) * (1 - 0.1 * Math.min(6, last)) * (frei ? 1 + frei * 1.3 : 1 - weich(0.93, 1, tag) * 0.9) * weich(0, 0.04, tag || 1);
        spur.forEach(([x, y], i) => gluehe(x, y, (6 + i * 0.6) * E, [255, 220, 160], 0.007 * i * leucht));

        for (const d of dinge) {
            if (d.art === 's') {
                const asche = d.halt ? weich(2, 14, d.seit + (d.alt ? 20 : 0)) : 0;
                const f = [mische(255, 96, asche), mische(190, 88, asche), mische(96, 112, asche)];
                if (d.halt) {
                    g.globalCompositeOperation = 'source-over'; g.strokeStyle = `rgba(${f},0.55)`; g.lineWidth = 1.5 + asche * 2;
                    g.beginPath(); g.moveTo(l.x, l.y); g.quadraticCurveTo((l.x + d.x) / 2, Math.max(l.y, d.y) + 26 * E, d.x, d.y); g.stroke();
                    g.fillStyle = `rgba(38,34,52,${asche})`; g.beginPath(); g.arc(d.x, d.y, d.r * (1 + asche * 0.5), 0, 7); g.fill();
                    g.globalCompositeOperation = 'lighter';
                }
                gluehe(d.x, d.y, d.r * 4.5, f, 0.75 - asche * 0.55); gluehe(d.x, d.y, d.r * 1.4, [255, 246, 220], 1 - asche);
                for (let i = 0; i < 6 && !d.halt; i++) { const a = t * 0.5 + i * 1.047 + d.w; gluehe(d.x + Math.cos(a) * d.r * 1.5, d.y + Math.sin(a) * d.r * 1.5, d.r * 0.9, [255, 150, 130], 0.5); }
            } else {
                g.globalCompositeOperation = 'source-over';
                for (let i = 0; i < 9; i++) {
                    const a = i * 0.7 + t * (i % 2 ? 0.7 : -0.5), x = d.x + Math.cos(a) * d.r * 0.42, y = d.y + Math.sin(a) * d.r * 0.42;
                    gluehe(x, y, d.r * (0.9 + 0.2 * Math.sin(t * 2 + i)), [10, 8, 28], 0.62);
                }
                g.globalCompositeOperation = 'lighter';
            }
        }
        const zittern = erbe * 5 * E;
        const x = l.x + Math.sin(t * 31) * zittern, y = l.y + Math.cos(t * 27) * zittern;
        gluehe(x, y, 210 * E * leucht, [255, 206, 140], 0.5 * Math.min(1, leucht)); gluehe(x, y, 34 * E * leucht, [255, 252, 238], Math.min(1, leucht));
        if (frei) { g.strokeStyle = `rgba(255,240,210,${0.8 * weich(0, 2, frei)})`; g.lineWidth = 2; g.beginPath(); g.arc(x, y, (70 + frei * 34) * E, 0.4, 0.4 + 5.4 * weich(0, 3, frei)); g.stroke(); }
        funken = funken.filter((p) => {
            p.t -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.985; p.vy = p.vy * 0.985 - 6 * E * dt;
            gluehe(p.x, p.y, 11 * E, p.f, klemme(p.t) * 0.9);
            return p.t > 0;
        });
        g.globalCompositeOperation = 'source-over';
        const dunkel = frei ? 0 : Math.max(weich(0.95, 1, tag), 1 - weich(0, 0.05, tag));
        g.fillStyle = `rgba(4,5,16,${dunkel})`; g.fillRect(0, 0, B, H);
    });
    return () => { halt(); removeEventListener('resize', mass); };
}
