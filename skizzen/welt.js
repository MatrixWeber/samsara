import * as THREE from 'three';
import { farbe, klemme, mische, schleife, weich, wuerfel } from './hilfe.js';

const LANG = 250;
const HIMMEL = [[44, 48, 96], [92, 150, 196], [104, 84, 140], [8, 11, 32]];
const SAUM = [[244, 168, 136], [250, 224, 184], [246, 126, 82], [40, 44, 84]];
const SONNE = [[255, 176, 130], [255, 240, 214], [255, 128, 70], [120, 140, 210]];
const pfad = (z) => Math.sin(z * 0.032) * 9 + Math.sin(z * 0.013 + 1) * 8;
const huegel = (x, z) => {
    const ab = Math.abs(x - pfad(z));
    const roh = Math.sin(x * 0.07 + 1) * Math.cos(z * 0.05) * 4 + Math.sin(x * 0.19 + z * 0.13) * 1.3 + Math.max(0, ab - 26) * 0.34;
    return roh * weich(3, 26, ab) + Math.sin(z * 0.05) * 0.8;
};

export default function welt({ el, sage, ende }) {
    const r = new THREE.WebGLRenderer({ antialias: true });
    r.setPixelRatio(Math.min(1.75, devicePixelRatio));
    r.domElement.tabIndex = 0;
    r.domElement.setAttribute('aria-label', 'Ein Weg durch eine Landschaft. Pfeil nach oben geht, Leertaste nimmt oder lässt ein Licht.');
    el.append(r.domElement);
    r.domElement.focus();
    const s = new THREE.Scene();
    s.fog = new THREE.FogExp2(0xffffff, 0.016);
    const kamera = new THREE.PerspectiveCamera(62, 1, 0.1, 600);
    const mass = () => {
        r.setSize(el.clientWidth, el.clientHeight);
        kamera.aspect = el.clientWidth / el.clientHeight;
        kamera.updateProjectionMatrix();
    };
    mass();
    addEventListener('resize', mass);
    const rnd = wuerfel(2024);
    const sonne = new THREE.DirectionalLight(0xffffff, 2.4);
    const himmelslicht = new THREE.HemisphereLight(0xffffff, 0x3a4a38, 1.5);
    s.add(sonne, sonne.target, himmelslicht);

    const kuppel = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 20), new THREE.ShaderMaterial({
        side: THREE.BackSide, depthWrite: false, fog: false,
        uniforms: { oben: { value: new THREE.Color() }, unten: { value: new THREE.Color() } },
        vertexShader: 'varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
        fragmentShader: 'varying vec3 p; uniform vec3 oben,unten; void main(){ gl_FragColor=vec4(mix(unten,oben,pow(clamp(p.y*1.7,0.,1.),.65)),1.); \n#include <colorspace_fragment>\n}',
    }));
    s.add(kuppel);

    const flaeche = document.createElement('canvas');
    flaeche.width = flaeche.height = 128;
    const g = flaeche.getContext('2d');
    const v = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    v.addColorStop(0, '#fff'); v.addColorStop(0.18, 'rgba(255,255,255,.7)'); v.addColorStop(0.45, 'rgba(255,255,255,.16)'); v.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = v; g.fillRect(0, 0, 128, 128);
    const schein = new THREE.CanvasTexture(flaeche);
    const leuchte = (f, m, nebel = true) => {
        const x = new THREE.Sprite(new THREE.SpriteMaterial({ map: schein, color: f, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: nebel }));
        x.scale.setScalar(m);
        s.add(x);
        return x;
    };
    const scheibe = leuchte(0xffffff, 120, false);
    const wolke = (n, ort, groesse, f, art = THREE.AdditiveBlending) => {
        const p = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) p.set(ort(i), i * 3);
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
        const o = new THREE.Points(geo, new THREE.PointsMaterial({ size: groesse, map: schein, color: f, blending: art, depthWrite: false, transparent: true, fog: false }));
        o.frustumCulled = false;
        s.add(o);
        return o;
    };
    const sterne = wolke(1400, () => new THREE.Vector3().setFromSphericalCoords(360, Math.acos(rnd()), rnd() * 6.283).toArray(), 3.4, 0xffffff);

    // Boden
    const boden = new THREE.PlaneGeometry(190, LANG + 190, 120, 230).rotateX(-Math.PI / 2).translate(0, 0, -LANG / 2);
    const bp = boden.attributes.position, bf = new Float32Array(bp.count * 3), c = new THREE.Color();
    for (let i = 0; i < bp.count; i++) {
        const x = bp.getX(i), z = bp.getZ(i), ab = Math.abs(x - pfad(z));
        bp.setY(i, huegel(x, z));
        c.set(0x6f8a4e).lerp(new THREE.Color(0x3f6b4c), rnd() * 0.7).lerp(new THREE.Color(0xcaa878), 1 - weich(1.3, 3, ab));
        c.toArray(bf, i * 3);
    }
    boden.setAttribute('color', new THREE.BufferAttribute(bf, 3));
    boden.computeVertexNormals();
    s.add(new THREE.Mesh(boden, new THREE.MeshLambertMaterial({ vertexColors: true })));

    // Halme und Blüten
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), eu = new THREE.Euler();
    const setze = (netz, i, x, z, dreh, sx, sy, dy = 0) => {
        q.setFromEuler(eu.set((rnd() - 0.5) * 0.5, dreh, (rnd() - 0.5) * 0.5));
        netz.setMatrixAt(i, m4.compose(new THREE.Vector3(x, huegel(x, z) + dy, z), q, new THREE.Vector3(sx, sy, sx)));
    };
    const halme = new THREE.InstancedMesh(new THREE.ConeGeometry(0.035, 0.8, 3).translate(0, 0.35, 0), new THREE.MeshLambertMaterial({ color: 0xffffff }), 15000);
    for (let i = 0; i < 15000; i++) {
        const z = 12 - rnd() * (LANG + 50), x = pfad(z) + (rnd() < 0.5 ? -1 : 1) * (1.7 + rnd() ** 1.6 * 22);
        setze(halme, i, x, z, rnd() * 6, 1, 0.5 + rnd() * 1.1);
        halme.setColorAt(i, c.setHSL(0.2 + rnd() * 0.12, 0.42, 0.3 + rnd() * 0.22));
    }
    const blueten = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.09, 0), new THREE.MeshLambertMaterial({ color: 0xffffff }), 1300);
    for (let i = 0; i < 1300; i++) {
        const z = 12 - rnd() * (LANG + 50), x = pfad(z) + (rnd() < 0.5 ? -1 : 1) * (1.9 + rnd() * 15);
        setze(blueten, i, x, z, 0, 1, 1, 0.55 + rnd() * 0.35);
        blueten.setColorAt(i, c.set([0xffffff, 0xf7c4d4, 0xffd469, 0xc6a6f0][Math.floor(rnd() * 4)]));
    }
    s.add(halme, blueten);

    // Wald: ein lichter Bestand und einer, der nur nach festgehaltenen Dingen wächst.
    const krone = new THREE.MeshLambertMaterial({ flatShading: true });
    const rinde = new THREE.MeshLambertMaterial({ color: 0x4b3a33 });
    function wald(n, innen, aussen, ton) {
        const gruppe = new THREE.Group();
        const stamm = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.3, 3, 6).translate(0, 1.5, 0), rinde, n);
        const laub = [0, 1, 2].map((k) => new THREE.InstancedMesh(new THREE.ConeGeometry(2.1 - k * 0.5, 3, 8).translate(0, 3.2 + k * 1.6, 0), krone, n));
        for (let i = 0; i < n; i++) {
            const z = 16 - rnd() * (LANG + 90), x = pfad(z) + (rnd() < 0.5 ? -1 : 1) * (innen + rnd() * (aussen - innen)), m = 0.7 + rnd() * 1.1;
            q.setFromEuler(eu.set(0, rnd() * 6, 0));
            m4.compose(new THREE.Vector3(x, huegel(x, z) - 0.2, z), q, new THREE.Vector3(m, m, m));
            stamm.setMatrixAt(i, m4);
            c.setHSL(ton + rnd() * 0.07, 0.34, 0.2 + rnd() * 0.12);
            laub.forEach((l) => { l.setMatrixAt(i, m4); l.setColorAt(i, c); });
        }
        gruppe.add(stamm, ...laub);
        s.add(gruppe);
        return gruppe;
    }
    wald(420, 13, 70, 0.36);
    const dickicht = wald(520, 3.4, 13, 0.42);
    dickicht.scale.y = 0.001;
    dickicht.visible = false;

    // Vier Begegnungen am Weg
    const Z = { baum: -42, mensch: -100, blueten: -158, ufer: -226 };
    function baum(z, seite, f) {
        const gr = new THREE.Group();
        const st = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.6, 5, 8).translate(0, 2.5, 0), rinde);
        gr.add(st);
        for (let i = 0; i < 13; i++) {
            const k = new THREE.Mesh(new THREE.IcosahedronGeometry(1.3 + rnd() * 0.8, 1), new THREE.MeshLambertMaterial({ color: f, flatShading: true }));
            k.position.set((rnd() - 0.5) * 5, 5.2 + rnd() * 2.6, (rnd() - 0.5) * 5);
            gr.add(k);
        }
        const x = pfad(z) + seite * 5;
        gr.position.set(x, huegel(x, z), z);
        s.add(gr);
        return gr;
    }
    const goldbaum = baum(Z.baum, 1, 0xb5652f);
    const weissbaum = baum(Z.blueten, -1, 0xf5d3dc);
    const mensch = new THREE.Group();
    const stoff = new THREE.MeshLambertMaterial({ color: 0x3c4660 });
    const rumpf = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.35, 10).translate(0, 0.65, 0), stoff);
    const kopf = new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 12).translate(0.06, 1.45, 0.08), new THREE.MeshLambertMaterial({ color: 0xc99776 }));
    mensch.add(rumpf, kopf);
    const mx = pfad(Z.mensch) - 2.9;
    mensch.position.set(mx, huegel(mx, Z.mensch), Z.mensch);
    s.add(mensch);
    const laterne = leuchte(0xffb765, 0.01);
    laterne.position.set(mx + 0.7, mensch.position.y + 0.7, Z.mensch + 0.4);
    const blaetter = wolke(700, () => [weissbaum.position.x + (rnd() - 0.5) * 8, weissbaum.position.y + 3 + rnd() * 6, Z.blueten + (rnd() - 0.5) * 8], 0.3, 0xffdfe8, THREE.NormalBlending);
    blaetter.visible = false;
    const uferlicht = leuchte(0xfff1cf, 40, false);
    uferlicht.position.set(pfad(-LANG - 14), 6, -LANG - 14);

    const regen = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xbcd0ea, transparent: true, opacity: 0.35, fog: false }));
    const tropfen = Array.from({ length: 900 }, () => [(rnd() - 0.5) * 34, rnd() * 16, -rnd() * 30]);
    regen.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(900 * 6), 3));
    regen.frustumCulled = false;
    s.add(regen);

    let lichter = [];
    const neuesLicht = (i) => {
        const o = leuchte(0xffc45e, 1.7);
        o.userData = { zustand: 'baum', i, basis: new THREE.Vector3(goldbaum.position.x - 2.2 - i * 0.5, goldbaum.position.y + 2.3 + i * 0.75, Z.baum + 1.8 - i * 1.6) };
        o.position.copy(o.userData.basis);
        lichter.push(o);
    };
    [0, 1, 2].forEach(neuesLicht);
    const tragend = () => lichter.filter((o) => o.userData.zustand === 'hand');

    let weg = 0, gehen = false, leben = 1, wuchs = 0, sturm = 0, zielWuchs = 0, zielSturm = 0, verweilt = [0, 0], frei = 0, blende = 1, zu = false, fertig = false, hinaus = 0, gang = 0, zeigerX = 0, zeigerY = 0, offen = 0;
    const gesagt = new Set();
    const einmal = (k, text, d) => { if (!gesagt.has(k)) { gesagt.add(k); sage(text, d); } };
    sage('Gedrückt halten: gehen. Loslassen: stehen bleiben.', 7);

    function nimm(o) {
        if (o.userData.zustand === 'baum') o.userData.zustand = 'hand';
        else if (o.userData.zustand === 'hand') { o.userData.zustand = 'los'; o.userData.t = 0; }
    }
    const strahl = new THREE.Raycaster();
    const zeiger = (e) => { zeigerX = (e.clientX / el.clientWidth) * 2 - 1; zeigerY = 1 - (e.clientY / el.clientHeight) * 2; };
    const runter = (e) => {
        zeiger(e);
        strahl.setFromCamera(new THREE.Vector2(zeigerX, zeigerY), kamera);
        const t = strahl.intersectObjects(lichter.filter((o) => o.userData.zustand !== 'los'))[0];
        if (t && t.distance < 24) nimm(t.object); else gehen = true;
    };
    const hoch = () => { gehen = false; };
    const taste = (e) => {
        if (e.key === 'ArrowUp' || e.key === 'w') { gehen = true; e.preventDefault(); }
        if (e.key === ' ' && !e.repeat) {
            e.preventDefault();
            const o = lichter.find((x) => x.userData.zustand === 'baum' && x.position.distanceTo(kamera.position) < 24) ?? tragend()[0];
            if (o) nimm(o);
        }
    };
    r.domElement.addEventListener('pointermove', zeiger);
    r.domElement.addEventListener('pointerdown', runter);
    r.domElement.addEventListener('keydown', taste);
    addEventListener('pointerup', hoch); addEventListener('pointercancel', hoch); addEventListener('keyup', hoch);

    function wechsel() {
        const n = tragend().length;
        const eilig = verweilt.filter((x) => x < 1.5).length;
        frei = n === 0 && eilig === 0 ? frei + 1 : 0;
        if (frei === 2) { hinaus = 0.001; zu = false; sage('', 0); return; }
        if (leben === 4) { fertig = true; ende('Derselbe Weg. Wieder.'); return; }
        leben++;
        zielWuchs = klemme(zielWuchs * 0.4 + n / 3); zielSturm = klemme(zielSturm * 0.3 + eilig * 0.45);
        offen = frei;
        wuchs = zielWuchs; sturm = zielSturm;
        lichter.filter((o) => o.userData.zustand !== 'hand').forEach((o) => { s.remove(o); o.material.dispose(); });
        lichter = tragend();
        [0, 1, 2].forEach(neuesLicht);
        weg = 0; verweilt = [0, 0]; zu = false; gehen = false;
        laterne.scale.setScalar(0.01); mensch.rotation.x = 0;
        weissbaum.children.forEach((k) => k.scale.setScalar(1)); blaetter.visible = false;
        sage(n && eilig ? 'Es ist enger geworden. Und lauter.' : n ? 'Der Wald ist näher gerückt.' : eilig ? 'Es ist Wind aufgekommen.' : 'Es ist weit hier.', 7);
    }

    const blick = new THREE.Vector3();
    const halt = schleife((dt, t) => {
        if (fertig) return;
        const last = tragend().length;
        if (gehen && !zu && !hinaus) { weg += (8.2 - last * 1.1) * dt; gang += dt * 7; }
        const z = 8 - weg, tag = klemme(weg / (LANG - 4));
        if (z < Z.baum + 24) einmal('baum', 'Antippen nimmt ein Licht mit.', 5);
        if (last) einmal('los', 'Nochmals antippen lässt es ziehen.', 5);
        const amMensch = Math.abs(z - Z.mensch - 5) < 8, amBaum = Math.abs(z - Z.blueten - 6) < 9;
        if (!gehen && amMensch) verweilt[0] += dt;
        if (!gehen && amBaum) verweilt[1] += dt;

        // Himmel und Licht folgen der Strecke: ein Leben ist ein Tag.
        const grau = sturm * 0.6;
        const mix = (l) => { const f = farbe(l, tag), h = (f[0] + f[1] + f[2]) / 3 * 0.62; return c.setRGB(...f.map((x) => mische(x, h, grau) / 255), THREE.SRGBColorSpace); };
        kuppel.material.uniforms.oben.value.copy(mix(HIMMEL));
        kuppel.material.uniforms.unten.value.copy(mix(SAUM));
        s.fog.color.copy(c);
        s.fog.density = 0.011 + wuchs * 0.017 + sturm * 0.01 - offen * 0.004;
        sonne.color.copy(mix(SONNE)); scheibe.material.color.copy(c);
        const nacht = weich(0.72, 1, tag);
        sonne.intensity = mische(2.8, 0.7, nacht) * (1 - sturm * 0.5); himmelslicht.intensity = mische(1.5, 0.55, nacht);
        const wo = new THREE.Vector3(mische(-150, 150, tag), Math.sin(mische(0.12, 0.98, tag) * Math.PI) * 130 - 4, -260);
        scheibe.position.set(kamera.position.x + wo.x, wo.y, z + wo.z); scheibe.material.opacity = (1 - nacht * 0.8) * (1 - sturm * 0.7);
        sonne.position.set(wo.x, Math.max(30, wo.y), z - 60); sonne.target.position.set(0, 0, z);
        sterne.material.opacity = nacht * (1 - sturm * 0.7); sterne.position.z = kuppel.position.z = z;

        dickicht.visible = wuchs > 0.02; dickicht.scale.y = Math.max(0.001, wuchs);
        const boe = 1 + sturm * 5;
        s.children.forEach((o) => { if (o === goldbaum || o === weissbaum) o.rotation.z = Math.sin(t * 1.3 * (1 + sturm)) * 0.008 * boe; });

        // Mensch am Weg: wer stehen bleibt, sieht das Licht angehen.
        const da = weich(0.4, 3, verweilt[0]);
        laterne.scale.setScalar(0.01 + da * (4.4 + Math.sin(t * 5) * 0.15));
        rumpf.rotation.x = (1 - da) * 0.35; kopf.rotation.x = (1 - da) * 0.35;
        // Baum, der seine Blüten verliert, sobald man näher kommt.
        const fall = weich(Z.blueten + 26, Z.blueten + 6, z);
        const faellt = klemme((Z.blueten + 26 - z) / 20);
        weissbaum.children.forEach((k, i) => { if (i) k.scale.setScalar(Math.max(0.12, 1 - faellt * 0.88)); });
        blaetter.visible = faellt > 0.02;
        if (blaetter.visible) {
            const p = blaetter.geometry.attributes.position;
            for (let i = 0; i < p.count; i++) {
                let y = p.getY(i) - dt * (0.8 + (i % 7) * 0.16);
                if (y < weissbaum.position.y) y += faellt < 0.99 || amBaum ? 9 : 0;
                p.setXYZ(i, p.getX(i) + Math.sin(t + i) * dt * 0.6 + dt * sturm * 3, y, p.getZ(i));
                if (p.getX(i) > weissbaum.position.x + 9) p.setX(i, p.getX(i) - 15);
            }
            p.needsUpdate = true; blaetter.material.opacity = mische(1, 0.85, fall);
        }

        lichter.forEach((o) => {
            const u = o.userData;
            if (u.zustand === 'baum') { o.position.copy(u.basis); o.position.y += Math.sin(t * 1.4 + u.i * 2) * 0.14; }
            if (u.zustand === 'hand') {
                const n = tragend().indexOf(o);
                const ziel = new THREE.Vector3((n % 2 ? 1 : -1) * (0.9 + n * 0.28), -0.75 - (n % 3) * 0.12 + Math.sin(t * 2 + n) * 0.05, -3.2).applyMatrix4(kamera.matrixWorld);
                o.position.lerp(ziel, 1 - Math.exp(-8 * dt)); o.scale.setScalar(1.15);
            }
            if (u.zustand === 'los') { u.t += dt; o.position.y += dt * (1.5 + u.t); o.position.x += Math.sin(t + u.i) * dt; o.scale.setScalar(1.8 + u.t * 0.4); o.material.opacity = klemme(3 - u.t * 0.35); }
        });

        regen.visible = sturm > 0.05;
        if (regen.visible) {
            const p = regen.geometry.attributes.position;
            tropfen.forEach((d, i) => {
                d[1] -= dt * 26; if (d[1] < -3) d[1] += 18;
                const x = kamera.position.x + d[0] - d[1] * 0.25, y = kamera.position.y - 5 + d[1], zz = z + d[2];
                p.setXYZ(i * 2, x, y, zz); p.setXYZ(i * 2 + 1, x - 0.16, y + 0.62, zz);
            });
            p.needsUpdate = true; regen.material.opacity = sturm * 0.45;
        }

        const x = pfad(z), beben = sturm * 0.05;
        kamera.position.set(x + Math.sin(t * 3.1) * beben, huegel(x, z) + 1.9 + Math.sin(gang) * 0.055 + Math.sin(t * 4.3) * beben - last * 0.09, z);
        const vor = z - 12;
        blick.set(pfad(vor) + zeigerX * 7, huegel(pfad(vor), vor) + 2.5 + zeigerY * 2.5, vor);
        // Beim Stehenbleiben wendet sich der Blick dem zu, was am Weg ist.
        const an = !gehen && amMensch ? mensch.position : !gehen && amBaum ? weissbaum.position : null;
        einblick = mische(einblick, an ? 0.6 : 0, 1 - Math.exp(-1.6 * dt));
        if (an) merk.set(an.x, an.y + (amBaum ? 4 : 1.2), an.z);
        blick.lerp(merk, einblick);
        // Ausstieg: der Blick löst sich vom Weg und steigt über das Land.
        if (hinaus) {
            hinaus += dt;
            const auf = weich(0, 16, hinaus);
            kamera.position.y += auf * 60;
            blick.y += auf * 57;
            if (hinaus > 13) { fertig = true; ende('Der Weg endet nicht mehr am Anfang.'); }
        }
        kamera.lookAt(blick);

        if (weg > LANG && !hinaus) zu = true;
        blende = zu ? blende + dt * 0.5 : Math.max(0, blende - dt * 0.5);
        r.domElement.style.opacity = 1 - klemme(blende);
        if (zu && blende >= 1.1) { blende = 1; wechsel(); }
        r.render(s, kamera);
    });
    let einblick = 0;
    const merk = new THREE.Vector3();
    return () => {
        halt();
        removeEventListener('resize', mass); removeEventListener('pointerup', hoch); removeEventListener('pointercancel', hoch); removeEventListener('keyup', hoch);
        r.dispose(); r.forceContextLoss();
    };
}
