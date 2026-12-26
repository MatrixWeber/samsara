import * as THREE from 'three';
import { klemme, mische, schleife, weich, wuerfel } from './hilfe.js';

const FARBEN = [0xffb36b, 0xff6f91, 0x7ad7f0, 0xc7a6ff, 0xffe08a];
const UMLAUF = 16;
const HOECHSTENS = 7;

export default function sphaere({ el, sage, ende }) {
    const r = new THREE.WebGLRenderer({ antialias: true });
    r.setPixelRatio(Math.min(2, devicePixelRatio));
    r.domElement.tabIndex = 0;
    r.domElement.setAttribute('aria-label', 'Eine Bahn um einen leuchtenden Kern. Leertaste gedrückt halten, um festzuhalten.');
    el.append(r.domElement);
    r.domElement.focus();
    const szene = new THREE.Scene();
    szene.background = new THREE.Color(0x05060f);
    const kamera = new THREE.PerspectiveCamera(50, 1, 0.1, 400);
    const mass = () => {
        r.setSize(el.clientWidth, el.clientHeight);
        kamera.aspect = el.clientWidth / el.clientHeight;
        kamera.updateProjectionMatrix();
    };
    mass();
    addEventListener('resize', mass);
    const rnd = wuerfel(4711);

    const flaeche = document.createElement('canvas');
    flaeche.width = flaeche.height = 128;
    const g = flaeche.getContext('2d');
    const v = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    v.addColorStop(0, '#fff'); v.addColorStop(0.2, 'rgba(255,255,255,.55)'); v.addColorStop(0.5, 'rgba(255,255,255,.12)'); v.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = v; g.fillRect(0, 0, 128, 128);
    const schein = new THREE.CanvasTexture(flaeche);
    const leuchte = (f, s) => {
        const x = new THREE.Sprite(new THREE.SpriteMaterial({ map: schein, color: f, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
        x.scale.setScalar(s);
        szene.add(x);
        return x;
    };
    const punkte = (n, ort, groesse, f) => {
        const p = new Float32Array(n * 3), k = new Float32Array(n * 3), c = new THREE.Color();
        for (let i = 0; i < n; i++) { ort(i).toArray(p, i * 3); f(c, i).toArray(k, i * 3); }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(k, 3));
        const o = new THREE.Points(geo, new THREE.PointsMaterial({ size: groesse, map: schein, vertexColors: true, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
        szene.add(o);
        return o;
    };
    const kugel = (radius) => new THREE.Vector3().setFromSphericalCoords(radius, Math.acos(2 * rnd() - 1), rnd() * 6.283);
    punkte(2600, () => kugel(90 + rnd() * 80), 0.9, (c) => c.setHSL(0.55 + rnd() * 0.2, 0.5, 0.35 + rnd() * 0.5));
    // Nebelband
    punkte(900, () => new THREE.Vector3((rnd() - 0.5) * 240, (rnd() + rnd() - 1) * 26, -110 - rnd() * 30).applyAxisAngle(new THREE.Vector3(0, 0, 1), 0.45), 22,
        (c) => c.setHSL(0.62 + rnd() * 0.25, 0.7, 0.028));
    const kern = punkte(5200, (i) => new THREE.Vector3().setFromSphericalCoords(2.1, Math.acos(1 - (2 * (i + 0.5)) / 5200), i * 2.39996), 0.1,
        (c, i) => c.setHSL(0.06 + 0.06 * Math.sin(i * 0.002), 0.9, 0.5));
    const urform = kern.geometry.attributes.position.array.slice();
    const herz = leuchte(0xff9a55, 9);
    const komet = leuchte(0xffffff, 1.5);
    const hof = leuchte(0xffd9a0, 4);

    // Bahnen: jede Umrundung bleibt als Faden stehen.
    const faeden = [];
    function faden() {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(2400 * 3), 3));
        geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(2400 * 3), 3));
        geo.setDrawRange(0, 0);
        const o = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.26, map: schein, vertexColors: true, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
        o.frustumCulled = false;
        szene.add(o);
        faeden.push({ o, n: 0 });
    }
    faden();

    let haelt = false;
    const an = (e) => { if (e.type === 'pointerdown' || e.key === ' ') { haelt = true; e.preventDefault(); r.domElement.focus(); } };
    const aus = () => { haelt = false; };
    r.domElement.addEventListener('pointerdown', an);
    r.domElement.addEventListener('keydown', an);
    addEventListener('pointerup', aus);
    addEventListener('pointercancel', aus);
    addEventListener('keyup', aus);

    let runde = 0, winkel = 0, radius = 7.5, bindung = 0.45, gehalten = 0, freieRunden = 0, flucht = 0, fertig = false, abdrift = 0;
    let begegnungen = [];
    const neigung = () => 0.25 + runde * 0.42;
    const ort = (w, rad) => new THREE.Vector3(Math.cos(w) * rad, 0, Math.sin(w) * rad)
        .applyAxisAngle(new THREE.Vector3(1, 0, 0), neigung()).applyAxisAngle(new THREE.Vector3(0, 1, 0), runde * 0.7);
    function decke() {
        begegnungen.forEach((b) => { szene.remove(b.s, b.k); b.s.material.dispose(); b.k.material.dispose(); });
        begegnungen = FARBEN.map((f, i) => {
            const w = 0.75 + i * 1.14, p = ort(w, 7.9);
            const s = leuchte(f, 3.6), k = leuchte(0xffffff, 0.9);
            s.position.copy(p); k.position.copy(p);
            return { w, s, k, f: new THREE.Color(f), halt: 0 };
        });
    }
    decke();
    sage('Drücken und halten hält fest, was dir begegnet. Loslassen lässt es vorüberziehen.', 9);

    const ton = new THREE.Color();
    const blick = new THREE.Vector3();
    const halt = schleife((dt, t) => {
        if (fertig) return;
        let nah = null;
        if (!flucht) {
            nah = begegnungen.find((b) => Math.abs(b.w - winkel) < 0.42);
            const greift = haelt && nah;
            const tempo = (6.283 / UMLAUF) * (greift ? 0.42 : 1);
            winkel += tempo * dt;
            if (greift) { nah.halt += dt; gehalten += dt; bindung = klemme(bindung + dt * 0.1); }
            radius = mische(radius, 8.8 - bindung * 4.7, 1 - Math.exp(-1.1 * dt));
            if (winkel >= 6.283) {
                const frei = gehalten < 0.8;
                bindung = klemme(bindung - (frei ? 0.26 : 0));
                freieRunden = frei ? freieRunden + 1 : 0;
                winkel -= 6.283; gehalten = 0; runde++;
                if (freieRunden >= 2 && bindung < 0.12 && runde >= 3) { flucht = 0.001; sage('', 0); }
                else if (runde === HOECHSTENS) { fertig = true; ende('Die Fäden sind dichter geworden. Die Bahn bleibt.'); return; }
                else {
                    sage(['', 'Die nächste Bahn beginnt, wo diese aufhört.', 'Je mehr du hältst, desto enger wird es.', 'Die alten Bahnen bleiben sichtbar.'][runde] ?? '', 5);
                    faden();
                }
                decke();
                if (flucht) begegnungen.forEach((b) => { b.s.visible = b.k.visible = false; });
            }
        } else {
            flucht += dt;
            winkel += dt * 0.38 / (1 + flucht * 0.25);
            radius += dt * (1.2 + flucht * 1.5);
            if (flucht > 10) { fertig = true; ende('Nichts zieht mehr. Die Bahn öffnet sich.'); }
        }
        const p = ort(winkel, radius);
        if (nah && haelt) p.lerp(nah.s.position, 0.35);
        const unruhig = bindung * 0.16;
        p.x += Math.sin(t * 9) * unruhig; p.y += Math.cos(t * 7.3) * unruhig;
        komet.position.lerp(p, 1 - Math.exp(-9 * dt)); hof.position.copy(komet.position);
        hof.scale.setScalar(3.6 + Math.sin(t * 3) * 0.3 + (flucht ? Math.min(5, flucht) : 0));

        const fa = faeden.at(-1), a = fa.o.geometry.attributes;
        ton.set(0xbfd8ff).lerp(nah && haelt ? nah.f : new THREE.Color(0xff7a3c), nah && haelt ? 0.9 : bindung);
        for (let i = 0; i < 2 && fa.n < 2400; i++) {
            const s = bindung * 0.35;
            a.position.setXYZ(fa.n, komet.position.x + (rnd() - 0.5) * s, komet.position.y + (rnd() - 0.5) * s, komet.position.z + (rnd() - 0.5) * s);
            a.color.setXYZ(fa.n, ton.r, ton.g, ton.b);
            fa.n++;
        }
        a.position.needsUpdate = a.color.needsUpdate = true;
        fa.o.geometry.setDrawRange(0, fa.n);
        faeden.forEach((f, i) => { if (i < faeden.length - 1) f.o.material.opacity = mische(f.o.material.opacity, 0.42, dt); });

        for (const b of begegnungen) {
            const n = b === nah ? 1 : 0;
            b.s.scale.setScalar(mische(b.s.scale.x, 3 + n * 2 + Math.min(3, b.halt), 1 - Math.exp(-4 * dt)));
            b.s.material.opacity = winkel > b.w + 0.42 && !b.halt ? Math.max(0, b.s.material.opacity - dt * 0.4) : 1;
            b.k.material.opacity = b.s.material.opacity;
        }
        const pos = kern.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
            const x = urform[i * 3], y = urform[i * 3 + 1], z = urform[i * 3 + 2];
            const f = 1 + bindung * 0.3 * Math.sin(x * 2.4 + t * 1.6) * Math.sin(y * 2.9 - t * 1.2) * Math.sin(z * 2.2 + t) + Math.sin(t * 0.8) * 0.02;
            pos.setXYZ(i, x * f, y * f, z * f);
        }
        pos.needsUpdate = true;
        kern.rotation.y = t * 0.12;
        herz.scale.setScalar(7 + bindung * 6 + Math.sin(t * 1.3) * 0.4);
        herz.material.opacity = 0.35 + bindung * 0.5;

        abdrift += dt * 0.05;
        const weit = (kamera.aspect < 1 ? 38 : 21) + weich(0, 9, flucht) * 26;
        kamera.position.set(Math.sin(abdrift) * weit, 7 + Math.sin(abdrift * 0.7) * 4, Math.cos(abdrift) * weit);
        blick.lerp(flucht ? komet.position.clone().multiplyScalar(0.55) : new THREE.Vector3(), 1 - Math.exp(-1.2 * dt));
        kamera.lookAt(blick);
        r.render(szene, kamera);
    });
    return () => {
        halt();
        removeEventListener('resize', mass); removeEventListener('pointerup', aus); removeEventListener('pointercancel', aus); removeEventListener('keyup', aus);
        r.dispose(); r.forceContextLoss();
    };
}
