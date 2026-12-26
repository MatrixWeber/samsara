export const mische = (a, b, f) => a + (b - a) * f;
export const klemme = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const weich = (a, b, x) => { const t = klemme((x - a) / (b - a)); return t * t * (3 - 2 * t); };
/** Fester Pseudozufall: jede Skizze sieht bei jedem Start gleich aus. */
export function wuerfel(saat) {
    let z = saat;
    return () => (z = (z * 48271) % 2147483647) / 2147483647;
}
/** Bildschleife mit begrenztem Zeitschritt. */
export function schleife(bild) {
    let id;
    let zuletzt = performance.now();
    const lauf = (t) => {
        const dt = Math.min(0.05, (t - zuletzt) / 1000);
        zuletzt = t;
        id = requestAnimationFrame(lauf);
        bild(Math.max(0, dt), t / 1000);
    };
    id = requestAnimationFrame(lauf);
    return () => cancelAnimationFrame(id);
}
/** Farbverlauf über mehrere Stützfarben [r,g,b]. */
export function farbe(liste, f) {
    const x = klemme(f) * (liste.length - 1);
    const i = Math.min(liste.length - 2, Math.floor(x));
    return liste[i].map((c, k) => mische(c, liste[i + 1][k], x - i));
}
