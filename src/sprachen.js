const SPEICHER = 'samsara-sprache';

/**
 * Alle Texte je Sprache. Listen (`l`) stehen immer im Nominativ, `n` ist ihre Länge.
 * Russisch und Spanisch sind so formuliert, dass sie das Geschlecht der Person nicht festlegen.
 */
export const SPRACHEN = {
    en: {
        sprache: 'English', wahl: 'Language', format: 'en-GB',
        name: 'Samsara', titel: 'Samsara – Cycles of Change',
        bild: 'Your light above a lake. Arrow keys move it, the space bar releases what clings to it.',
        start1: 'You are a light. Love, fear, success and loss come by and move on. Whatever you hold on to or avoid will meet you again in your next life.',
        start2: 'A life takes a little over a minute. Move your light with mouse, finger or arrow keys.',
        beginnen: 'Begin',
        kennung: 'Simplified reflection simulation. What does it mean?',
        worum: 'What this is about',
        samsara: '<strong>Samsara</strong> is the name several Indian traditions give to the cycle of birth, death and rebirth. In Buddhism, it is above all clinging that keeps it turning. You can also read the lives here as days or chapters of a life in which habits repeat.',
        folgen: 'Following something beautiful as it moves on', folgenDann: 'It clings to you, turns grey and weighs you down.',
        lassen: 'Being there and letting it go', lassenDann: 'It becomes a star and stays in the sky.',
        meiden: 'Avoiding something dark', meidenDann: 'It returns in your next life, larger and closer.',
        bleiben: 'Going there and staying', bleibenDann: 'It opens and shows what is inside.',
        regeln: 'Four patterns grow out of this. Attachment pulls your light along, restlessness shortens encounters, clarity lets you see into the dark, equanimity gives beautiful things more time. The cycle breaks when, for two lives in a row, nothing clings to you, attachment and restlessness are quiet, and clarity and equanimity are strong. Chance plays no part.',
        kennzeichnung: 'This is a philosophically inspired, simplified reflection simulation: not a teaching, not a personality test, not therapy. Its rules are invented. Your progress stays in this browser only.',
        schliessen: 'Close',
        du: 'You are the light.',
        hinweise: {
            liebe: 'Something is coming. Move your light towards it.',
            angst: 'You can keep away. Or go there and stay.',
            geht: 'It is moving on. If you follow, you bind it to you.',
            gebunden: 'Now it clings to you. Click or tap to release it.',
            offen: 'Up close, it looks different.',
        },
        nochDa: (l, n) => `${l} ${n > 1 ? 'are' : 'is'} still with you. Click or tap to release.`,
        naeher: (l) => `Closer than before: ${l}.`,
        klarer: 'The air is clearer.',
        leichter: 'It has become lighter.',
        rueckblick: 'Looking back',
        rad: 'Wheel of your lives. The latest on the outside, earlier ones inside.',
        leben: (n) => `Life ${n}`,
        weiter: 'The cycle continues.', durchbrochen: 'The cycle is broken.',
        anders: (l) => `Different from the life before: ${l}.`,
        naechstes: 'Next life', neu: 'Start over',
        wandel: { '-1': 'fading', 0: 'barely changed', 1: 'growing' },
        grund: {
            erreicht: 'For two lives you carried nothing with you, and attachment and restlessness stayed quiet. This has built up over your lives.',
            ruhig: 'For the first time, hardly anything pulls you back. The next life will show whether it holds.',
            mit: (l, n) => `${l} ${n > 1 ? 'go' : 'goes'} with you.`,
            wieder: (l, n) => `${l} ${n > 1 ? 'return' : 'returns'}, closer than before.`,
            stark: (l) => `Old habits linger: ${l}.`,
            schwach: (l) => `Not yet steady: ${l}.`,
        },
        themen: { liebe: 'Love', angst: 'Fear', erfolg: 'Success', leid: 'Others’ suffering', macht: 'Power', verlust: 'Loss' },
        muster: { anhaftung: 'Attachment', unruhe: 'Restlessness', klarheit: 'Clarity', gleichmut: 'Equanimity' },
        ausgaenge: { gelassen: 'Was there and let go', angeschaut: 'Went there and stayed', gehalten: 'Held on to', gemieden: 'Avoided', vorbei: 'Passed by' },
    },
    de: {
        sprache: 'Deutsch', wahl: 'Sprache', format: 'de',
        name: 'Samsara', titel: 'Samsara – Zyklen des Wandels',
        bild: 'Dein Licht über einem See. Pfeiltasten bewegen es, die Leertaste löst, was an ihm hängt.',
        start1: 'Du bist ein Licht. Liebe, Angst, Erfolg und Verlust kommen vorbei und ziehen weiter. Was du festhältst oder meidest, begegnet dir im nächsten Leben wieder.',
        start2: 'Ein Leben dauert gut eine Minute. Bewege dein Licht mit Maus, Finger oder Pfeiltasten.',
        beginnen: 'Beginnen',
        kennung: 'Vereinfachte Reflexions-Simulation. Was bedeutet das?',
        worum: 'Worum es geht',
        samsara: '<strong>Samsara</strong> heißt in mehreren indischen Traditionen der Kreislauf aus Geburt, Tod und Wiedergeburt. Im Buddhismus gilt vor allem das Anhaften als das, was ihn in Gang hält. Man kann die Leben hier auch als Tage oder Lebensabschnitte lesen, in denen sich Gewohnheiten wiederholen.',
        folgen: 'Schönem folgen, wenn es weiterzieht', folgenDann: 'Es hängt an dir, wird grau und macht dich schwer.',
        lassen: 'Da sein und es ziehen lassen', lassenDann: 'Es wird ein Stern und bleibt am Himmel.',
        meiden: 'Dunklem ausweichen', meidenDann: 'Es kommt im nächsten Leben größer und näher wieder.',
        bleiben: 'Hingehen und bleiben', bleibenDann: 'Es öffnet sich und zeigt, was darin ist.',
        regeln: 'Daraus entstehen vier Muster. Anhaftung zieht dein Licht mit, Unruhe verkürzt die Begegnungen, Klarheit lässt ins Dunkle sehen, Gleichmut gibt Schönem mehr Zeit. Der Kreislauf bricht, wenn zwei Leben nacheinander nichts mehr an dir hängt, Anhaftung und Unruhe leise und Klarheit und Gleichmut deutlich sind. Zufall spielt keine Rolle.',
        kennzeichnung: 'Dies ist eine philosophisch inspirierte, vereinfachte Reflexions-Simulation: keine Lehre, kein Persönlichkeitstest, keine Therapie. Die Regeln sind für sie erfunden. Dein Stand bleibt nur in diesem Browser.',
        schliessen: 'Schließen',
        du: 'Du bist das Licht.',
        hinweise: {
            liebe: 'Etwas kommt. Beweg dein Licht dorthin.',
            angst: 'Du kannst wegbleiben. Oder hingehen und dableiben.',
            geht: 'Es zieht weiter. Folgst du, bindest du es an dich.',
            gebunden: 'Jetzt hängt es an dir. Tippen löst es.',
            offen: 'Aus der Nähe sieht es anders aus.',
        },
        nochDa: (l, n) => `${l} ${n > 1 ? 'sind' : 'ist'} noch da. Tippen löst.`,
        naeher: (l) => `Näher als zuvor: ${l}.`,
        klarer: 'Die Luft ist klarer.',
        leichter: 'Es ist leichter geworden.',
        rueckblick: 'Rückblick',
        rad: 'Rad deiner Leben. Außen das letzte, innen die früheren.',
        leben: (n) => `${n}. Leben`,
        weiter: 'Der Kreislauf läuft weiter.', durchbrochen: 'Der Kreislauf ist durchbrochen.',
        anders: (l) => `Anders als im Leben davor: ${l}.`,
        naechstes: 'Nächstes Leben', neu: 'Neu beginnen',
        wandel: { '-1': 'löst sich', 0: 'kaum verändert', 1: 'verfestigt sich' },
        grund: {
            erreicht: 'Zwei Leben lang hast du nichts mitgenommen, und Anhaftung und Unruhe blieben leise. Das hat sich über deine Leben aufgebaut.',
            ruhig: 'Zum ersten Mal zieht dich kaum etwas zurück. Ob das trägt, zeigt das nächste Leben.',
            mit: (l, n) => `${l} ${n > 1 ? 'gehen' : 'geht'} mit dir.`,
            wieder: (l, n) => `${l} ${n > 1 ? 'kommen' : 'kommt'} näher zurück.`,
            stark: (l) => `Alte Gewohnheit wirkt nach: ${l}.`,
            schwach: (l, n) => `${l} ${n > 1 ? 'tragen' : 'trägt'} noch nicht weit.`,
        },
        themen: { liebe: 'Liebe', angst: 'Angst', erfolg: 'Erfolg', leid: 'Leid anderer', macht: 'Macht', verlust: 'Verlust' },
        muster: { anhaftung: 'Anhaftung', unruhe: 'Unruhe', klarheit: 'Klarheit', gleichmut: 'Gleichmut' },
        ausgaenge: { gelassen: 'Dagewesen und gehen gelassen', angeschaut: 'Hingegangen und geblieben', gehalten: 'Festgehalten', gemieden: 'Gemieden', vorbei: 'Vorbeigezogen' },
    },
    es: {
        sprache: 'Español', wahl: 'Idioma', format: 'es',
        name: 'Samsara', titel: 'Samsara – Ciclos de cambio',
        bild: 'Tu luz sobre un lago. Las flechas la mueven y la barra espaciadora suelta lo que se le ha aferrado.',
        start1: 'Eres una luz. El amor, el miedo, el éxito y la pérdida se acercan y siguen su camino. Lo que retengas o evites volverá a tu encuentro en la próxima vida.',
        start2: 'Una vida dura poco más de un minuto. Mueve tu luz con el ratón, el dedo o las flechas.',
        beginnen: 'Empezar',
        kennung: 'Simulación reflexiva simplificada. ¿Qué significa?',
        worum: 'De qué se trata',
        samsara: '<strong>Samsara</strong> es el nombre que varias tradiciones de la India dan al ciclo de nacimiento, muerte y renacimiento. En el budismo, es sobre todo el apego lo que lo mantiene en marcha. Estas vidas también pueden leerse como días o etapas en las que se repiten los hábitos.',
        folgen: 'Seguir algo bello cuando se aleja', folgenDann: 'Se aferra a ti, se vuelve gris y te pesa.',
        lassen: 'Estar ahí y dejarlo ir', lassenDann: 'Se convierte en estrella y permanece en el cielo.',
        meiden: 'Evitar algo oscuro', meidenDann: 'Vuelve en la próxima vida, más grande y más cerca.',
        bleiben: 'Acercarse y quedarse', bleibenDann: 'Se abre y muestra lo que hay dentro.',
        regeln: 'De ahí surgen cuatro patrones. El apego arrastra tu luz, la inquietud acorta los encuentros, la claridad deja ver en lo oscuro y la ecuanimidad da más tiempo a lo bello. El ciclo se rompe cuando, durante dos vidas seguidas, nada se aferra a ti, el apego y la inquietud están en calma y la claridad y la ecuanimidad son firmes. El azar no interviene.',
        kennzeichnung: 'Esta es una simulación reflexiva simplificada, de inspiración filosófica: no es una doctrina, ni un test de personalidad, ni una terapia. Sus reglas son inventadas. Tu progreso se guarda solo en este navegador.',
        schliessen: 'Cerrar',
        du: 'Tú eres la luz.',
        hinweise: {
            liebe: 'Algo se acerca. Lleva tu luz hacia allí.',
            angst: 'Puedes mantenerte lejos. O acercarte y quedarte.',
            geht: 'Sigue su camino. Si vas detrás, lo atas a ti.',
            gebunden: 'Ahora se aferra a ti. Haz clic o toca para soltarlo.',
            offen: 'De cerca se ve distinto.',
        },
        nochDa: (l, n) => `${l} ${n > 1 ? 'siguen' : 'sigue'} contigo. Haz clic o toca para soltar.`,
        naeher: (l) => `Más cerca que antes: ${l}.`,
        klarer: 'El aire está más claro.',
        leichter: 'Todo se ha vuelto más ligero.',
        rueckblick: 'Mirada atrás',
        rad: 'Rueda de tus vidas. Fuera, la última; dentro, las anteriores.',
        leben: (n) => `Vida ${n}`,
        weiter: 'El ciclo continúa.', durchbrochen: 'El ciclo se ha roto.',
        anders: (l) => `Distinto de la vida anterior: ${l}.`,
        naechstes: 'Próxima vida', neu: 'Volver a empezar',
        wandel: { '-1': 'se disuelve', 0: 'casi igual', 1: 'se afianza' },
        grund: {
            erreicht: 'Durante dos vidas no te llevaste nada, y el apego y la inquietud siguieron en calma. Esto se ha ido formando a lo largo de tus vidas.',
            ruhig: 'Por primera vez, casi nada tira de ti hacia atrás. La próxima vida mostrará si se sostiene.',
            mit: (l, n) => `${l} ${n > 1 ? 'van' : 'va'} contigo.`,
            wieder: (l, n) => `${l} ${n > 1 ? 'vuelven' : 'vuelve'} más cerca.`,
            stark: (l) => `Persiste la vieja costumbre: ${l}.`,
            schwach: (l) => `Aún sin firmeza: ${l}.`,
        },
        themen: { liebe: 'Amor', angst: 'Miedo', erfolg: 'Éxito', leid: 'Dolor ajeno', macht: 'Poder', verlust: 'Pérdida' },
        muster: { anhaftung: 'Apego', unruhe: 'Inquietud', klarheit: 'Claridad', gleichmut: 'Ecuanimidad' },
        ausgaenge: { gelassen: 'Estar ahí y dejar ir', angeschaut: 'Acercarse y quedarse', gehalten: 'Retener', gemieden: 'Evitar', vorbei: 'Ver pasar de lejos' },
    },
    ru: {
        sprache: 'Русский', wahl: 'Язык', format: 'ru',
        name: 'Сансара', titel: 'Сансара – Циклы перемен',
        bild: 'Твой свет над озером. Стрелки двигают его, пробел отпускает то, что к нему привязано.',
        start1: 'Ты – свет. Любовь, страх, успех и утрата приходят и уходят дальше. То, что ты удерживаешь или избегаешь, снова встретится тебе в следующей жизни.',
        start2: 'Одна жизнь длится чуть больше минуты. Двигай свой свет мышью, пальцем или стрелками.',
        beginnen: 'Начать',
        kennung: 'Упрощённая симуляция для размышления. Что это значит?',
        worum: 'О чём это',
        samsara: '<strong>Сансарой</strong> в нескольких индийских традициях называют круговорот рождения, смерти и перерождения. В буддизме считается, что его поддерживает прежде всего привязанность. Жизни здесь можно понимать и как дни или периоды, в которых повторяются привычки.',
        folgen: 'Следовать за прекрасным, когда оно уходит', folgenDann: 'Оно привязывается к тебе, сереет и тянет вниз.',
        lassen: 'Быть рядом и дать ему уйти', lassenDann: 'Оно становится звездой и остаётся на небе.',
        meiden: 'Избегать тёмного', meidenDann: 'В следующей жизни оно вернётся больше и ближе.',
        bleiben: 'Подойти и остаться', bleibenDann: 'Оно раскрывается и показывает, что внутри.',
        regeln: 'Из этого складываются четыре склонности. Привязанность тянет твой свет за собой, беспокойство сокращает встречи, ясность позволяет видеть в темноте, невозмутимость даёт прекрасному больше времени. Круг размыкается, когда две жизни подряд к тебе ничего не привязано, привязанность и беспокойство слабы, а ясность и невозмутимость сильны. Случайность не играет роли.',
        kennzeichnung: 'Это упрощённая симуляция для размышления, вдохновлённая философией: не учение, не тест личности и не терапия. Её правила вымышлены. Твой прогресс хранится только в этом браузере.',
        schliessen: 'Закрыть',
        du: 'Ты – этот свет.',
        hinweise: {
            liebe: 'Что-то приближается. Направь туда свой свет.',
            angst: 'Можно держаться в стороне. Или подойти и остаться.',
            geht: 'Оно уходит дальше. Если пойти следом, оно привяжется к тебе.',
            gebunden: 'Теперь оно привязано к тебе. Нажми, чтобы отпустить.',
            offen: 'Вблизи оно выглядит иначе.',
        },
        nochDa: (l) => `Всё ещё с тобой: ${l}. Нажми, чтобы отпустить.`,
        naeher: (l) => `Ближе, чем прежде: ${l}.`,
        klarer: 'Воздух стал яснее.',
        leichter: 'Стало легче.',
        rueckblick: 'Взгляд назад',
        rad: 'Колесо твоих жизней. Снаружи последняя, внутри прежние.',
        leben: (n) => `Жизнь ${n}`,
        weiter: 'Круг продолжается.', durchbrochen: 'Круг разомкнут.',
        anders: (l) => `Иначе, чем в прошлой жизни: ${l}.`,
        naechstes: 'Следующая жизнь', neu: 'Начать заново',
        wandel: { '-1': 'слабеет', 0: 'как было', 1: 'крепнет' },
        grund: {
            erreicht: 'Две жизни подряд ничего не уходило с тобой дальше, а привязанность и беспокойство оставались слабыми. Это складывалось на протяжении твоих жизней.',
            ruhig: 'Впервые тебя почти ничто не тянет назад. Надолго ли, покажет следующая жизнь.',
            mit: (l, n) => `${l} ${n > 1 ? 'идут' : 'идёт'} дальше с тобой.`,
            wieder: (l, n) => `${l} ${n > 1 ? 'вернутся' : 'вернётся'} ещё ближе.`,
            stark: (l) => `Старая привычка ещё действует: ${l}.`,
            schwach: (l) => `Пока без опоры: ${l}.`,
        },
        themen: { liebe: 'Любовь', angst: 'Страх', erfolg: 'Успех', leid: 'Чужая боль', macht: 'Власть', verlust: 'Утрата' },
        muster: { anhaftung: 'Привязанность', unruhe: 'Беспокойство', klarheit: 'Ясность', gleichmut: 'Невозмутимость' },
        ausgaenge: { gelassen: 'Быть рядом и отпустить', angeschaut: 'Подойти и остаться', gehalten: 'Удержать', gemieden: 'Избежать', vorbei: 'Пропустить мимо' },
    },
};

export const STANDARD = 'en';
/** Kürzel und Texte der gewählten Sprache. */
export let kuerzel = STANDARD;
export let T = SPRACHEN[STANDARD];

export function sprich(k) {
    kuerzel = Object.hasOwn(SPRACHEN, k) ? k : STANDARD;
    T = SPRACHEN[kuerzel];
}
/** Sprache aus ?lang= der Adresse, sonst die zuletzt gewählte. */
export function gewuenschteSprache() {
    const verlinkt = new URLSearchParams(globalThis.location?.search).get('lang');
    if (Object.hasOwn(SPRACHEN, verlinkt)) return verlinkt;
    try { return localStorage.getItem(SPEICHER); } catch { return null; /* Speicher gesperrt: Standardsprache */ }
}
export function merkeSprache() {
    // Sonst gewinnt beim Neuladen wieder das alte ?lang= der Adresse.
    globalThis.history?.replaceState(null, '', `?lang=${kuerzel}`);
    try { localStorage.setItem(SPEICHER, kuerzel); } catch { /* gilt dann nur bis zum Neuladen */ }
}

export const liste = (w) => new Intl.ListFormat(T.format).format(w);
export const themen = (ids) => liste(ids.map((id) => T.themen[id]));

/** Der Satz zur Begründung, die das Modell als Kennungen liefert. */
export function begruendung({ art, mit = [], wieder = [], muster = [] }) {
    if (art === 'erreicht' || art === 'ruhig') return T.grund[art];
    if (art === 'offen') {
        return [mit.length && T.grund.mit(themen(mit), mit.length), wieder.length && T.grund.wieder(themen(wieder), wieder.length)].filter(Boolean).join(' ');
    }
    return T.grund[art](liste(muster.map((m) => T.muster[m])), muster.length);
}
