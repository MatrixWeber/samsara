/** Die sechs Begegnungen eines Lebens in ihrer Reihenfolge. `bild` und `inneres` sind Pfade in einem Feld von ±50. */
export const THEMEN = [
    { id: 'liebe', name: 'Liebe', art: 'schoen',
        bild: 'M-13-30a10 10 0 1 0 .1 0ZM13-26a9 9 0 1 0 .1 0ZM-33 34C-34 4-26-7-13-7Q-4-7 0 2Q5-5 13-5C26-5 32 6 32 34Z' },
    { id: 'angst', name: 'Angst', art: 'dunkel',
        bild: 'M-38 0Q0-36 38 0Q0 36-38 0ZM0-13a13 13 0 1 1-.1 0Z',
        inneres: 'M-36-8Q-14-26 0 2Q14-26 36-8Q15-12 0 18Q-15-12-36-8Z' },
    { id: 'erfolg', name: 'Erfolg', art: 'schoen',
        bild: 'M-38 32L-8-12L4 6L12-4L38 32ZM-10-10V-40H-7L15-31L-6-22V-10Z' },
    { id: 'leid', name: 'Leid anderer', art: 'dunkel',
        bild: 'M12-28a10 10 0 1 0 .1 0ZM-26 34C-30 4-12-12 4-7C16-3 14 8 3 11L22 16V34Z',
        inneres: 'M-13-19a8 8 0 1 0 .1 0ZM13-19a8 8 0 1 0 .1 0ZM-42 30C-45 7-31-5-19-1C-10 2-11 10-20 12L-5 16V30ZM42 30C45 7 31-5 19-1C10 2 11 10 20 12L5 16V30Z' },
    { id: 'macht', name: 'Macht', art: 'schoen',
        bild: 'M-30 26L-37-16L-16 3L0-29L16 3L37-16L30 26Z' },
    { id: 'verlust', name: 'Verlust', art: 'dunkel',
        bild: 'M-19-40H19V2H26L30 12H25L29 40H22L18 12H-18L-22 40H-29L-25 12H-30L-26 2H-19ZM-12-33V-24H12V-33ZM-12-17V-8H12V-17ZM-12-2V2H12V-2Z',
        inneres: 'M-3 38V6C-28 6-32-14-32-22C-10-22-2-10 0-2C0-20 12-34 32-34C32-12 18 0 3 4V38Z' },
];
export const MUSTER = { anhaftung: 'Anhaftung', unruhe: 'Unruhe', klarheit: 'Klarheit', gleichmut: 'Gleichmut' };
export const AUSGAENGE = {
    gelassen: 'Dagewesen und gehen gelassen',
    angeschaut: 'Hingegangen und geblieben',
    gehalten: 'Festgehalten',
    gemieden: 'Gemieden',
    vorbei: 'Vorbeigezogen',
};
