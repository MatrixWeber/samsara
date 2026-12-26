import { wuerfel } from './hilfe.js';

// Drei Augenblicke, ein roter Faden. Was festgehalten wird, bleibt als Faden im nächsten Leben.
const ROT = '#d8402f';
const HIMMEL = [['#3f8f9f', '#f6d9a4'], ['#2b2f5e', '#f08a5d'], ['#5b3a5e', '#f0b07a']];

const mensch = (x, y, m, f, extra = '') => `<g transform="translate(${x} ${y}) scale(${m})">
    <path d="M-15 0C-20-34-15-62-9-72C-4-80 7-80 11-72C18-60 22-32 17 0Z" fill="${f}"/>
    <circle cx="1" cy="-90" r="13.5" fill="#e9b48c"/><path d="M-13-90C-15-108 14-110 15-92C8-98-4-99-13-90Z" fill="#2c2233"/>${extra}</g>`;
const drache = (k = '') => `<g class="drache ${k}"><path d="M0-62L42 0L0 78L-42 0Z" fill="${ROT}"/><path d="M0-62L42 0H-42Z" fill="#f0684c"/><path d="M0-62V78" stroke="#8f2219" stroke-width="2.5"/>
    <path class="schweif" d="M0 78C22 112-18 134 6 172C20 196-6 210 4 232" fill="none" stroke="${ROT}" stroke-width="4"/></g>`;
const punkt = (tat, x, y, wort) => `<g class="punkt" role="button" tabindex="0" data-tat="${tat}" aria-label="${wort}" transform="translate(${x} ${y})">
    <circle r="54" fill="transparent"/><circle class="puls" r="15"/><circle r="7" fill="#fff"/><text y="48">${wort}</text></g>`;

export default function drachen({ el, sage, ende }) {
    const rnd = wuerfel(99);
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    s.classList.add('drachenbild');
    el.append(s);
    const mass = () => s.setAttribute('viewBox', el.clientWidth < el.clientHeight ? '490 0 620 900' : '0 0 1600 900');
    mass();
    addEventListener('resize', mass);
    let leben = 1, szene = 0, faeden = 0, neu = 0, frei = 0, uhr, gesperrt = false, tastatur = false;

    const himmel = ([a, b]) => `<defs><linearGradient id="h" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".78" stop-color="${b}"/></linearGradient>
        <filter id="korn"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2"/><feColorMatrix values="0 0 0 0 .1 0 0 0 0 .05 0 0 0 0 .1 0 0 0 .5 -.17"/></filter>
        <filter id="weich" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="26"/></filter></defs><rect width="1600" height="900" fill="url(#h)"/>`;
    // Alte Fäden ziehen sich durch jedes Bild.
    const geflecht = () => Array.from({ length: faeden * 3 }, (_, i) => {
        const y = 80 + ((i * 197) % 720), b = 60 + ((i * 83) % 190);
        return `<path class="alt" style="--n:${i}" d="M-20 ${y}C400 ${y - b} 620 ${y + b} 830 ${y - b * 0.3}S1300 ${y + b} 1620 ${y - b * 0.4}"/>`;
    }).join('');
    const huegel = (y, h, f, n) => `<path d="M0 900V${y}${Array.from({ length: 9 }, (_, i) => `S${i * 200 + 100} ${y + (i % 2 ? h : -h) * (0.6 + ((i * n) % 5) / 8)} ${i * 200 + 200} ${y}`).join('')}V900Z" fill="${f}"/>`;
    const vogel = (x, y, n) => `<path class="vogel" style="--n:${n}" d="M${x} ${y}q12-13 22 0q10-13 22 0" fill="none" stroke="#2c2233" stroke-width="3"/>`;

    const SZENEN = [
        () => `${himmel(HIMMEL[0])}<circle cx="1010" cy="330" r="170" fill="#fff3cf" opacity=".55" filter="url(#weich)"/><circle cx="1010" cy="330" r="74" fill="#fff6dc"/>
            <g class="wolken" fill="#fff" opacity=".6">${[[180, 190, 1], [620, 120, 0.7], [1250, 230, 1.2]].map(([x, y, m]) => `<path transform="translate(${x} ${y}) scale(${m})" d="M0 40C-6 12 34 6 46 18C56-14 116-14 122 16C150 6 176 22 168 40Z"/>`).join('')}</g>
            ${vogel(560, 260, 0)}${vogel(620, 226, 1)}${huegel(600, 60, '#7fb0a0', 3)}${huegel(690, 46, '#4d8a76', 2)}
            <path d="M0 900V800C300 780 520 690 760 690S1240 790 1600 770V900Z" fill="#2b5f55"/>
            ${Array.from({ length: 70 }, (_, i) => `<path class="gras" style="--n:${i}" d="M${i * 23 + 6} 900q${4 + (i % 5) * 3}-${40 + ((i * 37) % 60)} ${14 + (i % 4) * 5}-${70 + ((i * 53) % 70)}" stroke="#1d473f" stroke-width="5" fill="none"/>`).join('')}
            <path class="leine" d="M752 632Q800 480 850 300" fill="none" stroke="${ROT}" stroke-width="3"/>
            <g transform="translate(850 230)">${drache()}</g>${mensch(735, 704, 0.95, '#f2c14e', '<path d="M9-66L22-78" stroke="#e9b48c" stroke-width="7" stroke-linecap="round"/>')}
            <g class="wickel">${[0, 1, 2, 3].map((i) => `<ellipse cx="736" cy="${640 + i * 16}" rx="25" ry="7" fill="none" stroke="${ROT}" stroke-width="3"/>`).join('')}</g>
            ${punkt('los', 880, 440, 'loslassen')}${punkt('halt', 662, 570, 'festhalten')}`,
        () => `${himmel(HIMMEL[1])}<circle cx="560" cy="560" r="200" fill="#ffcf8a" opacity=".6" filter="url(#weich)"/>
            ${Array.from({ length: 16 }, (_, i) => `<rect x="${i * 104 - 20}" y="${430 + ((i * 71) % 130)}" width="98" height="400" fill="#3b3564"/>${[0, 1, 2].map((k) => `<rect x="${i * 104 + 6 + ((i + k) % 3) * 24}" y="${480 + ((i * 71) % 130) + k * 34}" width="9" height="13" fill="#ffd27a" opacity="${(i + k) % 2 ? 0.8 : 0.15}"/>`).join('')}`).join('')}
            <g class="zug"><path d="M-300 520Q-300 490-270 490H1540Q1640 490 1660 600V740H-300Z" fill="#232044"/><path d="M-300 700H1660" stroke="${ROT}" stroke-width="10"/>
                ${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 158 - 250}" y="540" width="112" height="96" rx="10" fill="#ffd890"/>`).join('')}
                <g transform="translate(910 636)"><path d="M-30 0C-30-32-12-40 0-40S30-32 30 0Z" fill="#5a86a8"/><circle cy="-56" r="18" fill="#e9b48c"/><path d="M-19-56C-21-82 20-82 19-54C10-66-6-68-19-56Z" fill="#6b3a2a"/></g></g>
            <rect y="740" width="1600" height="160" fill="#17152f"/><path d="M0 746H1600" stroke="#f0b07a" stroke-width="3" opacity=".5"/>
            <g class="lampe"><path d="M560 760V410q0-26 34-26" fill="none" stroke="#17152f" stroke-width="9"/><circle cx="600" cy="396" r="90" fill="#ffe2a0" opacity=".5" filter="url(#weich)"/><circle cx="600" cy="396" r="13" fill="#fff3cf"/></g>
            <path class="faden" d="M760 700Q830 660 905 632" fill="none" stroke="${ROT}" stroke-width="4"/>
            <g class="ich">${mensch(745, 830, 1.55, '#2f6f73', `<path d="M-14-76Q2-66 16-76L17-66Q2-56-14-66Z" fill="${ROT}"/><path class="schal" d="M-12-70q-22 10-34 4" stroke="${ROT}" stroke-width="9" fill="none"/>`)}</g>
            ${punkt('halt', 850, 710, 'festhalten')}${punkt('los', 930, 440, 'ansehen')}${punkt('weg', 665, 600, 'wegsehen')}`,
        () => `${himmel(HIMMEL[2])}<circle cx="1080" cy="600" r="210" fill="#ffd9a0" opacity=".8" filter="url(#weich)"/><circle cx="1080" cy="600" r="86" fill="#ffe9c4"/>
            ${huegel(650, 40, '#a8646a', 4)}${huegel(735, 26, '#6d4058', 3)}<path d="M0 900V800Q800 750 1600 800V900Z" fill="#3a2440"/>
            <path d="M560 800C590 640 560 560 588 420C560 400 500 390 470 330M588 440C640 380 700 380 740 310M580 500C540 470 500 480 450 450" stroke="#2c1a30" stroke-width="30" stroke-linecap="round" fill="none"/>
            <g class="krone">${Array.from({ length: 60 }, (_, i) => `<circle cx="${590 + Math.cos(i * 2.4) * Math.sqrt(i) * 32}" cy="${285 + Math.sin(i * 2.4) * Math.sqrt(i) * 19}" r="${30 + (i % 5) * 7}" fill="${['#d8402f', '#e96a3b', '#b9322c', '#f29a4a'][i % 4]}" opacity=".93"/>`).join('')}</g>
            ${Array.from({ length: 26 }, (_, i) => `<path class="blatt" style="--n:${i};--x:${Math.round(rnd() * 380)}px" d="M${400 + ((i * 97) % 420)} ${330 + ((i * 41) % 90)}q10-9 20 0q-10 9-20 0" fill="${['#d8402f', '#f29a4a'][i % 2]}"/>`).join('')}
            <path d="M660 772H850M676 772V812M834 772V812M660 736H850" stroke="#20122a" stroke-width="10"/>
            <g class="alter">${mensch(735, 806, 1.12, '#54607f', '<path d="M-14-94C-15-110 16-110 15-93C6-100-6-100-14-94Z" fill="#eee4dc"/>')}</g>
            <g class="gabe" transform="translate(792 716) scale(.4)">${drache('still')}</g>
            <g class="kind">${mensch(960, 812, 0.85, '#f2c14e', '<path d="M-10-60L-30-66" stroke="#e9b48c" stroke-width="7" stroke-linecap="round"/>')}</g>
            ${punkt('los', 885, 660, 'geben')}${punkt('halt', 690, 640, 'behalten')}`,
    ];

    function zeige() {
        gesperrt = false;
        s.innerHTML = `<g class="szene" data-szene="${szene}">${SZENEN[szene]()}${geflecht()}<rect class="korn" width="1600" height="900" filter="url(#korn)"/></g>`;
        // Punkte über Fäden und Korn legen, sonst sind sie nicht zu treffen.
        s.firstChild.append(...s.querySelectorAll('.punkt'));
        if (tastatur) s.querySelector('.punkt').focus();
        if (szene === 0 && leben > 1) sage(frei ? 'Der Wind ist derselbe. Der Himmel ist größer.' : 'Der Drachen ist neu. Die Fäden nicht.', 6);
    }
    function nacht() {
        if (neu === 0) { frei++; faeden = Math.max(0, faeden - 2); } else { frei = 0; faeden = Math.min(6, faeden + neu); }
        const bruch = frei === 2;
        const n = faeden + 1;
        s.innerHTML = `<g class="szene nacht">${himmel(['#070a1f', '#1c2350'])}
            ${Array.from({ length: 150 }, () => `<circle class="stern" style="--n:${Math.round(rnd() * 9)}" cx="${Math.round(rnd() * 1600)}" cy="${Math.round(rnd() * 900)}" r="${(0.8 + rnd() * 1.9).toFixed(1)}" fill="#fff"/>`).join('')}
            ${Array.from({ length: n }, (_, i) => `<circle class="kreis${bruch ? ' bruch' : ''}" style="--n:${i}" pathLength="1" cx="800" cy="440" r="${150 + i * 17}"/>`).join('')}
            <g class="${bruch ? 'fort' : 'kreist'}"><g transform="translate(800 290) scale(.42)">${drache()}</g></g></g>`;
        neu = 0;
        uhr = setTimeout(() => {
            if (bruch) return ende('Der Faden ist zu Ende. Der Drachen fliegt.');
            if (leben === 4) return ende(faeden ? 'Der Drachen hängt noch an allen Fäden.' : 'Der Kreis dreht sich weiter.');
            leben++; szene = 0;
            zeige();
        }, bruch ? 7000 : 5500);
    }
    function tu(tat) {
        if (gesperrt) return;
        gesperrt = true;
        if (tat !== 'los') neu++;
        s.firstChild.classList.add('getan', tat);
        uhr = setTimeout(() => {
            szene++;
            if (szene === 3) nacht(); else zeige();
        }, 5200);
    }
    const waehle = (e) => {
        const p = e.target.closest('.punkt');
        if (!p || (e.type === 'keydown' && ![' ', 'Enter'].includes(e.key))) return;
        e.preventDefault();
        tastatur = e.type === 'keydown';
        tu(p.dataset.tat);
    };
    s.addEventListener('click', waehle);
    s.addEventListener('keydown', waehle);
    zeige();
    return () => { clearTimeout(uhr); removeEventListener('resize', mass); };
}
