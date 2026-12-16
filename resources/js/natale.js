// Attrazioni del tema Natale oltre agli orsetti:
// slitta dei regali, Babbo Natale che si arrampica, fuochi d'artificio, Befana.
// Caricato da motore.js solo col tema Natale e almeno una di queste accesa e col suo
// giorno di partenza arrivato. Disegni originali in SVG, animazioni a requestAnimationFrame.
//
// Un numero ogni 30-50 secondi, mai insieme agli orsetti (stage.busy condiviso). Pacchi e
// calze restano sulla pagina, in coordinate del documento, solo in posti liberi da testi e
// immagini (findSpot); al massimo MAX_LEFTOVERS, i più vecchi spariscono. Un clic li apre.

import { NATIVITY_STAGES, presepe } from './presepe.js';

const rand = (min, max) => min + Math.random() * (max - min);
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const easeOut = (t) => 1 - (1 - t) * (1 - t);
const isMobile = () => window.innerWidth < 768;

const MAX_LEFTOVERS = 12;

// Ciclo a fotogrammi: step(dt) riceve dt in "fotogrammi a 60 fps" e restituisce false per
// finire. Si ferma da solo se il bottoncino spegne gli effetti (stage.gen cambia).
function frames(stage, gen, step) {
    return new Promise((resolve) => {
        let last = 0;
        const loop = (now) => {
            const dt = last ? Math.min((now - last) / 16.67, 3) : 1;
            last = now;
            if (stage.gen !== gen || step(dt) === false) return resolve();
            requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);
    });
}

function actor(html, css) {
    const el = document.createElement('div');
    el.className = 'ts-attore';
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = css;
    el.innerHTML = html;
    const svg = el.querySelector('svg');
    if (svg) svg.style.cssText = 'width:100%;height:100%;display:block;overflow:visible';
    document.body.appendChild(el);

    return el;
}

/* ------------------------------------------------------------------ */
/* Pacchi e calze lasciati sulla pagina                                */
/* ------------------------------------------------------------------ */

const leftoverLayer = document.createElement('div');
leftoverLayer.setAttribute('aria-hidden', 'true');
leftoverLayer.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;z-index:34';
const leftovers = [];

function ensureLayer() {
    if (!leftoverLayer.isConnected) document.body.appendChild(leftoverLayer);
}

// Dove la pagina è "vuota": contenitori senza testo proprio, senza immagini di sfondo,
// fuori da header e menu. Nove punti del riquadro devono cadere tutti su un fondo così.
const BACKGROUND_TAGS = new Set(['DIV', 'SECTION', 'MAIN', 'ARTICLE', 'ASIDE', 'FOOTER', 'BODY', 'HTML']);

function isBackground(el) {
    if (!el || !BACKGROUND_TAGS.has(el.tagName)) return false;
    if (el.closest('header, nav, a, button, label, [data-no-regali]')) return false;
    if ([...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return false;
    const style = getComputedStyle(el);
    if (style.backgroundImage !== 'none' || style.position === 'fixed' || style.position === 'sticky') return false;

    return true;
}

function isFree(x, y, size) {
    for (const fx of [0.08, 0.5, 0.92]) {
        for (const fy of [0.08, 0.5, 0.92]) {
            // Si saltano i personaggi in scena, non i pacchi già lasciati (che occupano il posto).
            const top = document.elementsFromPoint(x + size * fx, y + size * fy).find((e) => !e.closest('.ts-orsetto') && !(e.closest('.ts-attore') && !e.closest('.ts-pacco')));
            if (!top || top.closest('.ts-pacco') || !isBackground(top)) return false;
        }
    }

    return true;
}

// Posto libero (coordinate della finestra) per un oggetto di lato "size", dentro l'area
// indicata in frazioni dell'altezza; null se non se ne trova uno.
function findSpot(size, fromY, toY) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < 90; i++) {
        const x = rand(16, w - size - 16);
        const y = rand(h * fromY, Math.max(h * fromY, h * toY - size));
        // Lontano dal bottoncino degli effetti, in basso a sinistra.
        if (x < 80 && y + size > h - 80) continue;
        if (isFree(x, y, size)) return { x, y };
    }

    return null;
}

function keepLeftover(el, open) {
    ensureLayer();
    el.classList.add('ts-pacco');
    el.style.pointerEvents = 'auto';
    el.style.cursor = 'pointer';
    el.addEventListener('click', () => open(el), { once: true });
    leftovers.push(el);
    while (leftovers.length > MAX_LEFTOVERS) {
        const old = leftovers.shift();
        old.animate?.([{ opacity: 1 }, { opacity: 0 }], { duration: 600 }).finished.then(() => old.remove(), () => old.remove());
    }
}

// Spariscono se cambia la larghezza: potrebbero finire sopra un testo.
let leftoverWidth = window.innerWidth;
window.addEventListener('resize', () => {
    if (Math.abs(window.innerWidth - leftoverWidth) < 40) return;
    leftoverWidth = window.innerWidth;
    leftovers.splice(0).forEach((el) => el.remove());
}, { passive: true });

// Apertura al clic: il coperchio salta, qualche stellina, e il pacco sparisce.
function burst(el) {
    const lid = el.querySelector('.x-lid');
    lid?.animate?.([{ transform: 'translate(0,0) rotate(0)' }, { transform: 'translate(8px,-30px) rotate(25deg)', opacity: 0 }], { duration: 600, easing: 'ease-out', fill: 'forwards' });
    const r = el.getBoundingClientRect();
    for (let i = 0; i < 8; i++) {
        const star = document.createElement('div');
        star.textContent = pick(['✦', '✧', '★']);
        star.style.cssText = `position:fixed;left:${r.left + r.width / 2}px;top:${r.top + r.height / 3}px;z-index:37;pointer-events:none;font-size:${rand(10, 18)}px;color:${pick(['#ffd166', '#fff', '#ff8fb1', '#8ecbff'])}`;
        document.body.appendChild(star);
        const a = rand(-Math.PI, 0);
        const d = rand(30, 70);
        star.animate?.([{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) scale(1)`, opacity: 0 }], { duration: 800, easing: 'ease-out' }).finished.then(() => star.remove(), () => star.remove());
    }
    el.animate?.([{ opacity: 1 }, { opacity: 0 }], { duration: 700, delay: 250, fill: 'forwards' }).finished.then(() => el.remove(), () => el.remove());
    const i = leftovers.indexOf(el);
    if (i >= 0) leftovers.splice(i, 1);
}

const GIFT_COLORS = [
    ['#c0392b', '#f1c40f'],
    ['#27ae60', '#f5f0e6'],
    ['#2c6fb7', '#f1c40f'],
    ['#8e44ad', '#f5f0e6'],
    ['#d3a95f', '#8b3a3a'],
    ['#f5f0e6', '#c0392b'],
    ['#16a085', '#e74c3c'],
];

function giftSvg() {
    const [box, ribbon] = pick(GIFT_COLORS);

    return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true">
  <rect x="12" y="38" width="76" height="58" rx="4" fill="${box}"/>
  <path d="M56 38h28a4 4 0 0 1 4 4v50a4 4 0 0 1-4 4H56z" fill="#000" opacity=".12"/>
  <rect x="44" y="38" width="12" height="58" fill="${ribbon}"/>
  <g class="x-lid">
    <rect x="6" y="26" width="88" height="16" rx="4" fill="${box}"/>
    <rect x="6" y="36" width="88" height="6" fill="#000" opacity=".1"/>
    <rect x="44" y="26" width="12" height="16" fill="${ribbon}"/>
    <path d="M50 27c-8-16-30-18-26-4 3 8 18 6 26 4zM50 27c8-16 30-18 26-4-3 8-18 6-26 4z" fill="${ribbon}"/>
    <circle cx="50" cy="26" r="5" fill="${ribbon}"/>
  </g>
</svg>`;
}

const SOCK_COLORS = ['#c0392b', '#27ae60', '#2c6fb7', '#8e44ad'];

function stockingSvg() {
    const sock = pick(SOCK_COLORS);

    return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true">
  <g class="x-lid">
    <path d="M38 22c-2-14 2-20 6-20s6 4 4 8" stroke="#c0392b" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M38 22c-2-14 2-20 6-20s6 4 4 8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="3 4"/>
    <line x1="58" y1="24" x2="62" y2="6" stroke="#f5f0e6" stroke-width="2.5"/>
    <circle cx="62" cy="7" r="7" fill="#ff8fb1"/>
    <path d="M58 7a4 4 0 1 0 8 0" stroke="#fff" stroke-width="1.6" fill="none"/>
    <rect x="44" y="12" width="12" height="9" rx="3" fill="#f1c40f" transform="rotate(-18 50 16)"/>
    <path d="M42 14l-5-3v8zM58 18l5-1-3 7z" fill="#f1c40f"/>
  </g>
  <path d="M34 30h34v34c0 6 4 8 12 12 8 4 9 18-4 19-10 1-20-5-30-11-8-5-12-10-12-18z" fill="${sock}"/>
  <path d="M68 76c8 2 12 8 8 15-4 4-10 3-14 1 4-4 6-10 6-16z" fill="#fff" opacity=".85"/>
  <path d="M34 55c0 6 2 10 6 12 2-6 0-10-6-12z" fill="#fff" opacity=".85"/>
  <rect x="30" y="20" width="42" height="14" rx="5" fill="#fff"/>
  <path d="M33 25h36M33 29h36" stroke="#e6eef5" stroke-width="1.2"/>
</svg>`;
}

// Un oggetto (pacco o calza) che vola da "from" (coordinate della finestra) a un posto
// libero crescendo; ci resta. path(t, from, to) dà la traiettoria del centro, 0 ≤ t ≤ 1.
function sendLeftover(stage, gen, { html, size, from, spot, duration, spin, roll }) {
    ensureLayer();
    const sx = window.scrollX;
    const sy = window.scrollY;
    const el = document.createElement('div');
    el.className = 'ts-attore';
    el.style.cssText = `position:absolute;left:0;top:0;width:${size}px;height:${size}px;pointer-events:none;will-change:transform`;
    el.innerHTML = html;
    el.querySelector('svg').style.cssText = 'width:100%;height:100%;display:block;overflow:visible;filter:drop-shadow(0 6px 8px rgba(0,0,0,.45))';
    leftoverLayer.appendChild(el);

    // Tutto in coordinate della pagina: se si scorre durante il volo, resta coerente.
    const start = { x: from.x + sx, y: from.y + sy };
    const fallsAway = !spot;
    const end = spot
        ? { x: spot.x + sx + size / 2, y: spot.y + sy + size / 2 }
        : { x: start.x + rand(-160, 160), y: sy + window.innerHeight + size * 2 };
    const tilt = rand(-8, 8);
    const peak = Math.min(start.y, end.y) - 120;
    let t = 0;

    const place = (x, y, scale, angle) => {
        el.style.transform = `translate(${x - size / 2}px, ${y - size / 2}px) rotate(${angle}deg) scale(${scale})`;
    };

    return frames(stage, gen, (dt) => {
        t = Math.min(1, t + dt / duration);
        let x;
        let y;
        let angle;
        if (roll) {
            // Pacco: cade fino al "pavimento" a 60% del tragitto, poi rotola fino al posto.
            const land = { x: start.x + (end.x - start.x) * 0.55, y: end.y };
            if (t < 0.55) {
                const u = t / 0.55;
                x = start.x + (land.x - start.x) * u;
                y = start.y + (land.y - start.y) * u * u;
                angle = spin * u * 90;
            } else {
                const u = easeOut((t - 0.55) / 0.45);
                x = land.x + (end.x - land.x) * u;
                y = end.y - Math.abs(Math.sin(u * Math.PI * 2)) * 14 * (1 - u);
                // Ruzzola di quarti di giro e si ferma dritto (o quasi).
                angle = spin * (90 + 270 * u) + tilt * u;
            }
        } else {
            // Calza: lanciata in alto ad arco.
            const u = t;
            x = start.x + (end.x - start.x) * u;
            y = (1 - u) * (1 - u) * start.y + 2 * u * (1 - u) * peak + u * u * end.y;
            angle = spin * 360 * easeOut(u) + tilt * 2 * u;
        }
        const scale = 0.2 + 0.8 * easeOut(t);
        place(x, y, scale, angle);

        if (t < 1) return true;

        if (fallsAway) {
            el.remove();
        } else {
            el.animate?.([{ transform: el.style.transform + ' scale(1.08, .9)' }, { transform: el.style.transform }], { duration: 260, easing: 'ease-out' });
            keepLeftover(el, burst);
        }

        return false;
    });
}

/* ------------------------------------------------------------------ */
/* Slitta dei regali                                                  */
/* ------------------------------------------------------------------ */

function reindeer(x, nose) {
    return `
  <g class="x-deer" transform="translate(${x} 52)">
    <path d="M-20 -2c4-9 30-10 36-2 3 4 2 9-3 11-10 3-26 3-32-1-3-2-3-5-1-8z" fill="#8d5a3b"/>
    <path d="M10 -4c2-8 6-14 10-18l6 4c-3 5-6 10-8 16z" fill="#8d5a3b"/>
    <ellipse cx="27" cy="-21" rx="9" ry="6" fill="#8d5a3b"/>
    <circle cx="36" cy="-20" r="${nose ? 3.6 : 2.4}" fill="${nose ? '#e74c3c' : '#3b2314'}"/>
    <circle cx="27" cy="-23" r="1.3" fill="#1a1210"/>
    <path d="M22 -26l-3-8m0 0l-5-3m5 3l1-6M26 -27l2-9m0 0l4-4m-4 4l-3-4" stroke="#d9b38c" stroke-width="2" stroke-linecap="round" fill="none"/>
    <path d="M-20 0l-5-3" stroke="#8d5a3b" stroke-width="3" stroke-linecap="round"/>
    <g class="x-legs-a"><path d="M-14 6l-4 14M10 6l6 13" stroke="#6b4329" stroke-width="3" stroke-linecap="round"/></g>
    <g class="x-legs-b"><path d="M-8 7l3 14M4 7l-2 14" stroke="#7a4d31" stroke-width="3" stroke-linecap="round"/></g>
    <path d="M-6 -6h14" stroke="#c0392b" stroke-width="3"/>
    <circle cx="2" cy="-6" r="2" fill="#f1c40f"/>
  </g>`;
}

function sleighSvg() {
    const gifts = [
        ['#27ae60', '#f1c40f', 22, 30, 22],
        ['#2c6fb7', '#f5f0e6', 40, 24, 26],
        ['#8e44ad', '#f1c40f', 60, 32, 18],
        ['#c0392b', '#f5f0e6', 30, 14, 16],
        ['#d3a95f', '#8b3a3a', 50, 10, 16],
    ].map(([c, r, x, y, s]) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="2" fill="${c}"/><rect x="${x + s / 2 - 2}" y="${y}" width="4" height="${s}" fill="${r}"/><rect x="${x}" y="${y + s / 2 - 2}" width="${s}" height="4" fill="${r}"/>`).join('');

    return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 110" aria-hidden="true">
  <path d="M112 62C150 58 168 48 186 48M112 66c40-4 80-14 122-14" stroke="#e8d3a4" stroke-width="1.4" fill="none"/>
  ${reindeer(190, false)}
  ${reindeer(255, true)}
  <g class="x-sleigh">
    ${gifts}
    <path d="M24 48h80c8 0 12-6 14-14l6-16c4-8 14-6 12 2l-8 30c-2 10-10 20-24 20H34c-8 0-12-6-12-12z" fill="#b22a2a"/>
    <path d="M24 52h84" stroke="#d3a95f" stroke-width="3"/>
    <path d="M30 70h70" stroke="#8b1f1f" stroke-width="2"/>
    <path d="M10 92h104c14 0 22-8 22-18" stroke="#d3a95f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M10 92c-8 0-10-10-2-10" stroke="#d3a95f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M34 80v12M96 80v12" stroke="#d3a95f" stroke-width="3"/>
    <g class="x-santa">
      <circle cx="96" cy="36" r="13" fill="#c0392b"/>
      <circle cx="98" cy="18" r="9" fill="#f6d2b8"/>
      <path d="M89 20c0 10 6 15 10 15s8-5 9-12c-4 3-14 3-19-3z" fill="#fff"/>
      <path d="M88 15c2-9 14-12 20-4l-3 3c-4-3-10-3-17 1z" fill="#c0392b"/>
      <path d="M88 13c4-10 14-10 16-14 4 4 0 10-3 12" fill="#c0392b"/>
      <circle cx="104" cy="-1" r="3" fill="#fff"/>
      <rect x="86" y="12" width="22" height="4.5" rx="2.2" fill="#fff"/>
      <circle cx="101" cy="19" r="1.2" fill="#2b1a10"/>
      <path d="M106 38l10 4" stroke="#c0392b" stroke-width="6" stroke-linecap="round"/>
      <circle cx="117" cy="42" r="3.4" fill="#2b2b2b"/>
    </g>
  </g>
</svg>`;
}

async function slitta(stage, gen) {
    const mobile = isMobile();
    const scale = mobile ? 0.62 : 1;
    const width = 300 * scale;
    const height = 110 * scale;
    const dir = Math.random() < 0.5 ? 1 : -1;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const el = actor(sleighSvg(), `position:fixed;left:0;top:0;width:${width}px;height:${height}px;z-index:37;pointer-events:none;will-change:transform`);
    const legsA = el.querySelectorAll('.x-legs-a');
    const legsB = el.querySelectorAll('.x-legs-b');
    const deer = el.querySelectorAll('.x-deer');
    const deerBase = [...deer].map((d) => d.getAttribute('transform'));

    const baseY = h * (mobile ? 0.17 : 0.15);
    let x = dir > 0 ? -width - 20 : w + 20;
    const endX = dir > 0 ? w + 20 : -width - 20;
    const speed = (mobile ? 2.1 : 3) * dir;
    let clock = 0;

    // Punti in cui cade un regalo (dalla parte posteriore della slitta).
    const count = mobile ? Math.round(rand(2, 3)) : Math.round(rand(2, 4));
    const drops = Array.from({ length: count }, () => rand(w * 0.12, w * 0.88)).sort((a, b) => (a - b) * dir);
    const flying = [];

    await frames(stage, gen, (dt) => {
        clock += dt;
        x += speed * dt;
        const y = baseY + Math.sin(clock * 0.05) * 10 * scale;
        el.style.transform = `translate(${x}px, ${y}px) scaleX(${dir})`;
        // Galoppo delle renne.
        const g = Math.sin(clock * 0.35);
        legsA.forEach((l) => l.setAttribute('transform', `rotate(${g * 18})`));
        legsB.forEach((l) => l.setAttribute('transform', `rotate(${-g * 18})`));
        deer.forEach((d, i) => d.setAttribute('transform', `${deerBase[i]} translate(0 ${Math.sin(clock * 0.35 + i) * 2})`));

        // Il retro della slitta (coordinate del disegno x≈45, y≈40).
        const rearX = dir > 0 ? x + 45 * scale : x + width - 45 * scale;
        while (drops.length && (dir > 0 ? rearX >= drops[0] : rearX <= drops[0])) {
            drops.shift();
            const big = Math.random() < 0.28;
            const size = mobile ? (big ? rand(64, 84) : rand(32, 50)) : big ? rand(90, 125) : rand(40, 66);
            flying.push(sendLeftover(stage, gen, {
                html: giftSvg(),
                size,
                from: { x: rearX, y: y + 40 * scale },
                spot: findSpot(size, 0.32, 0.95),
                duration: rand(95, 130),
                spin: dir,
                roll: true,
            }));
        }

        return dir > 0 ? x < endX : x > endX;
    });
    el.remove();
    await Promise.all(flying);
}

/* ------------------------------------------------------------------ */
/* Babbo Natale che si arrampica                                      */
/* ------------------------------------------------------------------ */

function climberSvg() {
    return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 150" aria-hidden="true">
  <g class="x-sack">
    <path d="M10 56c-8 10-8 34 2 44 8 8 24 6 30-4l-6-38c-8-6-18-8-26-2z" fill="#8a5a2b"/>
    <path d="M14 58c4-6 14-8 22-2" stroke="#6b4320" stroke-width="3" fill="none"/>
    <rect x="16" y="44" width="12" height="12" rx="2" fill="#27ae60" transform="rotate(-14 22 50)"/>
    <rect x="21" y="44" width="3" height="12" fill="#f1c40f" transform="rotate(-14 22 50)"/>
  </g>
  <g class="x-leg-l"><path d="M42 112l-8 18" stroke="#c0392b" stroke-width="11" stroke-linecap="round"/><ellipse cx="32" cy="134" rx="8" ry="5" fill="#1d1d1d"/></g>
  <g class="x-leg-r"><path d="M58 112l8 18" stroke="#c0392b" stroke-width="11" stroke-linecap="round"/><ellipse cx="68" cy="134" rx="8" ry="5" fill="#1d1d1d"/></g>
  <path d="M30 70c0-14 10-22 20-22s20 8 20 22v34c0 8-8 12-20 12s-20-4-20-12z" fill="#c0392b"/>
  <path d="M47 50h6v64h-6z" fill="#f5f0e6"/>
  <rect x="30" y="92" width="40" height="7" fill="#1d1d1d"/>
  <rect x="45" y="91" width="10" height="9" rx="1.5" fill="none" stroke="#f1c40f" stroke-width="2"/>
  <path d="M30 108c6 6 34 6 40 0v6c-6 6-34 6-40 0z" fill="#f5f0e6"/>
  <g class="x-arm-l"><path d="M34 60L44 30" stroke="#c0392b" stroke-width="10" stroke-linecap="round"/><circle cx="45" cy="27" r="6" fill="#1d1d1d"/></g>
  <g class="x-arm-r"><path d="M66 60L56 34" stroke="#c0392b" stroke-width="10" stroke-linecap="round"/><circle cx="55" cy="31" r="6" fill="#1d1d1d"/></g>
  <g class="x-head">
    <circle cx="50" cy="40" r="12" fill="#f6d2b8"/>
    <path d="M37 40c0 14 6 22 13 22s13-8 13-22c-4 5-22 5-26 0z" fill="#fff"/>
    <path d="M44 46c2-3 10-3 12 0-3 2-9 2-12 0z" fill="#e8e8e8"/>
    <circle cx="45.5" cy="38" r="1.5" fill="#2b1a10"/>
    <circle cx="54.5" cy="38" r="1.5" fill="#2b1a10"/>
    <circle cx="50" cy="42" r="2.4" fill="#e79b85"/>
    <path d="M38 33c0-12 8-18 16-18 6 0 12 4 14 10l-4 2c-2-4-5-6-8-6 2 4 3 8 3 12z" fill="#c0392b"/>
    <circle cx="66" cy="27" r="4" fill="#fff"/>
    <rect x="36" y="29" width="28" height="6" rx="3" fill="#fff"/>
  </g>
</svg>`;
}

async function babbo(stage, gen) {
    const mobile = isMobile();
    const size = mobile ? 72 : 100;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const ropeX = Math.round(rand(Math.max(110, w * 0.12), w - size));

    const rope = actor('', `position:fixed;left:${ropeX - 2}px;top:0;width:4px;height:0;z-index:36;pointer-events:none;border-radius:2px;background:repeating-linear-gradient(160deg,#d8b170 0 5px,#a47a3f 5px 9px);box-shadow:0 0 3px rgba(0,0,0,.4)`);
    const el = actor(climberSvg(), `position:fixed;left:${ropeX - size / 2}px;top:0;width:${size}px;height:${size * 1.5}px;z-index:36;pointer-events:auto;cursor:pointer;will-change:transform`);
    const part = (sel, origin) => {
        const node = el.querySelector(sel);
        node.style.transformBox = 'view-box';
        node.style.transformOrigin = origin;

        return node;
    };
    const armL = part('.x-arm-l', '34px 60px');
    const armR = part('.x-arm-r', '66px 60px');
    const legL = part('.x-leg-l', '42px 112px');
    const legR = part('.x-leg-r', '58px 112px');
    const head = part('.x-head', '50px 50px');

    const bubble = actor('Oh oh oh!', `position:fixed;left:0;top:0;z-index:37;pointer-events:none;padding:4px 10px;border-radius:12px;background:#fff;color:#8b3a3a;font:700 ${mobile ? 12 : 14}px/1.2 Inter,system-ui,sans-serif;white-space:nowrap;opacity:0;box-shadow:0 4px 12px rgba(0,0,0,.35);transition:opacity .3s`);

    // La corda scende dall'alto.
    let ropeLen = 0;
    await frames(stage, gen, (dt) => {
        ropeLen = Math.min(h, ropeLen + 26 * dt);
        rope.style.height = `${ropeLen}px`;

        return ropeLen < h;
    });

    let y = h + 10;
    const top = h * rand(0.32, 0.48);
    let clock = 0;
    let phase = 'climb';
    let v = 0;
    let quit = false;
    el.addEventListener('click', () => (quit = true), { once: true });

    const place = () => {
        el.style.transform = `translate(0, ${y}px)`;
        bubble.style.transform = `translate(${ropeX + (ropeX > w - 140 ? -size * 1.4 : size * 0.45)}px, ${y - 10}px)`;
    };

    await frames(stage, gen, (dt) => {
        clock += dt;
        if (quit && phase !== 'slide') {
            phase = 'slide';
            bubble.style.opacity = '0';
        }

        if (phase === 'climb') {
            // Mano sopra mano: sale a scatti, braccia e gambe alternate.
            const c = Math.sin(clock * 0.12);
            y -= (0.35 + 1.5 * Math.max(0, Math.abs(c))) * dt * (mobile ? 0.8 : 1);
            armL.style.transform = `translateY(${-c * 5}px)`;
            armR.style.transform = `translateY(${c * 5}px)`;
            legL.style.transform = `rotate(${c * 10}deg)`;
            legR.style.transform = `rotate(${-c * 10}deg)`;
            if (y <= top) {
                phase = 'wave';
                clock = 0;
            }
        } else if (phase === 'wave') {
            // Si tiene con una mano e saluta con l'altra.
            armL.style.transform = '';
            legL.style.transform = '';
            legR.style.transform = '';
            const waving = clock > 15 && clock < 135;
            armR.style.transform = waving ? `rotate(${55 + Math.sin(clock * 0.25) * 22}deg)` : '';
            head.style.transform = `rotate(${Math.sin(clock * 0.06) * 6}deg)`;
            bubble.style.opacity = clock > 20 && clock < 140 ? '1' : '0';
            if (clock > 165) {
                phase = 'slide';
                clock = 0;
            }
        } else {
            // Scivola giù lungo la corda.
            armR.style.transform = '';
            head.style.transform = '';
            v += 0.35 * dt;
            y += v * dt;
            if (y > h + 20) return false;
        }
        place();

        return true;
    });

    el.remove();
    bubble.remove();
    // La corda risale.
    await frames(stage, gen, (dt) => {
        ropeLen = Math.max(0, ropeLen - 30 * dt);
        rope.style.height = `${ropeLen}px`;

        return ropeLen > 0;
    });
    rope.remove();
    el.remove();
    bubble.remove();
}

/* ------------------------------------------------------------------ */
/* Fuochi d'artificio                                                 */
/* ------------------------------------------------------------------ */

const FIREWORK_COLORS = ['#ffd166', '#ff5d5d', '#ffffff', '#6ee7a1', '#ff8fb1', '#8ecbff', '#e5c896'];
// Gli stessi, più carichi, per i siti chiari.
const FIREWORK_COLORS_LIGHT = ['#d98e04', '#d62828', '#7b5ea7', '#1f9d55', '#d6336c', '#1c7ed6', '#b7862b'];

async function fuochi(stage, gen) {
    const mobile = isMobile();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    const canvas = document.createElement('canvas');
    canvas.className = 'ts-attore';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:34;pointer-events:none';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const g = 0.06;
    const total = mobile ? 6 : 9;
    const launches = Array.from({ length: total }, (_, i) => (i === 0 ? 0 : rand(0, 330))).sort((a, b) => a - b);
    const rockets = [];
    const sparks = [];
    const flashes = [];
    let clock = 0;

    function explode(r) {
        const kind = pick(['sfera', 'sfera', 'anello', 'salice']);
        const palette = stage.light ? FIREWORK_COLORS_LIGHT : FIREWORK_COLORS;
        const colors = kind === 'salice' ? [palette[0], palette[6]] : [pick(palette), pick(palette)];
        const n = Math.round((mobile ? 55 : 90) * (kind === 'anello' ? 0.7 : 1));
        for (let i = 0; i < n; i++) {
            const a = (i / n) * Math.PI * 2 + rand(-0.05, 0.05);
            const s = (kind === 'anello' ? 3.6 : rand(0.8, 4.2) * (kind === 'salice' ? 0.85 : 1)) * (mobile ? 0.75 : 1);
            const life = kind === 'salice' ? rand(110, 150) : rand(60, 95);
            sparks.push({ x: r.x, y: r.y, px: r.x, py: r.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life, max: life, color: colors[i % 2], heavy: kind === 'salice', twinkle: Math.random() < 0.3 });
        }
        flashes.push({ x: r.x, y: r.y, life: 14 });
    }

    await frames(stage, gen, (dt) => {
        clock += dt;
        while (launches.length && launches[0] <= clock) {
            launches.shift();
            const x = rand(w * 0.12, w * 0.88);
            // Scoppiano sotto l'header (che sta sopra il canvas), nella metà alta della finestra.
            const peak = rand(Math.max(130, h * 0.18), h * 0.5);
            rockets.push({ x, y: h + 4, vx: rand(-0.4, 0.4), vy: -Math.sqrt(2 * g * (h - peak)), trail: [] });
        }

        ctx.clearRect(0, 0, w, h);
        ctx.globalCompositeOperation = stage.light ? 'source-over' : 'lighter';

        for (let i = rockets.length - 1; i >= 0; i--) {
            const r = rockets[i];
            r.trail.push([r.x, r.y]);
            if (r.trail.length > 10) r.trail.shift();
            r.x += r.vx * dt;
            r.y += r.vy * dt;
            r.vy += g * dt;
            ctx.strokeStyle = 'rgba(255, 220, 160, 0.7)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(r.trail[0][0], r.trail[0][1]);
            ctx.lineTo(r.x, r.y);
            ctx.stroke();
            if (r.vy >= -0.4) {
                explode(r);
                rockets.splice(i, 1);
            }
        }

        for (let i = flashes.length - 1; i >= 0; i--) {
            const f = flashes[i];
            f.life -= dt;
            const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, 70);
            grad.addColorStop(0, `rgba(255,240,210,${0.3 * (f.life / 14)})`);
            grad.addColorStop(1, 'rgba(255,240,210,0)');
            ctx.fillStyle = grad;
            ctx.fillRect(f.x - 70, f.y - 70, 140, 140);
            if (f.life <= 0) flashes.splice(i, 1);
        }

        for (let i = sparks.length - 1; i >= 0; i--) {
            const p = sparks[i];
            p.px = p.x;
            p.py = p.y;
            const drag = Math.pow(p.heavy ? 0.975 : 0.965, dt);
            p.vx *= drag;
            p.vy = p.vy * drag + (p.heavy ? 0.045 : 0.03) * dt;
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.life -= dt;
            let alpha = Math.max(0, p.life / p.max);
            if (p.twinkle && p.life < p.max * 0.5) alpha *= Math.random() < 0.5 ? 0.2 : 1;
            ctx.globalAlpha = alpha;
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 2.4;
            ctx.lineCap = 'round';
            ctx.beginPath();
            // Scia un po' più lunga dello spostamento del fotogramma.
            ctx.moveTo(p.x - (p.x - p.px) * 2.5, p.y - (p.y - p.py) * 2.5);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
            if (p.life <= 0) sparks.splice(i, 1);
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';

        return Boolean(launches.length || rockets.length || sparks.length || flashes.length);
    });
    canvas.remove();
}

/* ------------------------------------------------------------------ */
/* Befana                                                             */
/* ------------------------------------------------------------------ */

function befanaSvg() {
    return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 150" aria-hidden="true">
  <g class="x-broom">
    <path d="M18 34L92 128" stroke="#8e5b2e" stroke-width="4" stroke-linecap="round"/>
    <path d="M6 14c6 2 16 10 20 22l-10 6C10 32 6 22 6 14z" fill="#c9a35a"/>
    <path d="M9 18l12 18M6 24l11 14M13 15l10 18" stroke="#a5813e" stroke-width="1.4"/>
    <path d="M14 34l10-6" stroke="#6b4320" stroke-width="3"/>
  </g>
  <g class="x-sack"><path d="M74 58c14-4 24 6 24 22s-8 26-20 26-14-12-14-26c0-10 2-18 10-22z" fill="#6d5a8a"/><path d="M76 60c4-6 12-6 16-2" stroke="#4e3f66" stroke-width="3" fill="none"/></g>
  <g class="x-foot-l"><ellipse cx="50" cy="146" rx="9" ry="4.5" fill="#2b1d14"/></g>
  <g class="x-foot-r"><ellipse cx="70" cy="146" rx="9" ry="4.5" fill="#2b1d14"/></g>
  <path d="M42 70c-4 26-12 52-14 74h64c-2-22-10-48-14-74z" fill="#3d4f6b"/>
  <rect x="50" y="110" width="12" height="10" fill="#8b3a3a" transform="rotate(-8 56 115)"/>
  <rect x="70" y="124" width="10" height="9" fill="#d3a95f" transform="rotate(10 75 128)"/>
  <path d="M51 111l10 8M71 125l8 7" stroke="#fff" stroke-width="1" stroke-dasharray="2 2"/>
  <path d="M38 62c6-6 38-6 44 0l6 24c-14 6-42 6-56 0z" fill="#6b3b2a"/>
  <path d="M40 64l20 22 20-22" stroke="#4f2a1d" stroke-width="2" fill="none"/>
  <g class="x-arm"><path d="M76 70c8 8 12 16 10 26" stroke="#6b3b2a" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="86" cy="98" r="5" fill="#e2b896"/></g>
  <path d="M46 70c-8 4-14 10-20 18" stroke="#6b3b2a" stroke-width="9" stroke-linecap="round"/>
  <circle cx="25" cy="90" r="5" fill="#e2b896"/>
  <g class="x-head">
    <ellipse cx="60" cy="42" rx="14" ry="15" fill="#e2b896"/>
    <path d="M64 42c10 0 14 4 13 8-4 1-9-1-12-3z" fill="#d9a47f"/>
    <circle cx="55" cy="37.5" r="1.6" fill="#2b1a10"/>
    <circle cx="64" cy="37" r="1.7" fill="#2b1a10"/>
    <path d="M52.5 33.6c1.6-1 3.4-1 5 0M61.6 33.2c1.6-1 3.6-1 5.2 .2" stroke="#9a9a9a" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <path d="M56 51c3 2 6 2 9 0" stroke="#7a4b35" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <circle cx="74" cy="47" r="1.6" fill="#7a4b35"/>
    <path d="M42 46c-4-20 10-32 22-30 12 2 18 14 14 24-2-8-8-14-16-14s-16 8-20 20z" fill="#8b3a3a"/>
    <path d="M44 42c2 8 4 14 2 20-6-4-8-12-6-20z" fill="#8b3a3a"/>
    <path d="M44 60l-8 8 10 2z" fill="#8b3a3a"/>
    <circle cx="52" cy="24" r="2" fill="#d3a95f"/><circle cx="66" cy="22" r="2" fill="#d3a95f"/>
    <path d="M48 38c-2 6-4 10-6 12" stroke="#d8d8d8" stroke-width="3" stroke-linecap="round"/>
  </g>
</svg>`;
}

async function befana(stage, gen) {
    const mobile = isMobile();
    const size = mobile ? 76 : 108;
    const height = size * 1.25;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dir = Math.random() < 0.5 ? 1 : -1;
    const el = actor(befanaSvg(), `position:fixed;left:0;top:0;width:${size}px;height:${height}px;z-index:36;pointer-events:none;will-change:transform`);
    const part = (sel, origin) => {
        const node = el.querySelector(sel);
        node.style.transformBox = 'view-box';
        node.style.transformOrigin = origin;

        return node;
    };
    const footL = part('.x-foot-l', '50px 146px');
    const footR = part('.x-foot-r', '70px 146px');
    const arm = part('.x-arm', '76px 70px');
    const head = part('.x-head', '60px 56px');

    let x = dir > 0 ? -size : w;
    const endX = dir > 0 ? w + 10 : -size - 10;
    const y = h - height + 2;
    const n = mobile ? 2 : 3;
    // Un lancio per ogni tratto della passeggiata, in un punto a caso del tratto.
    const tosses = Array.from({ length: n }, (_, i) => w * (0.18 + (0.64 * (i + rand(0.15, 0.85))) / n)).sort((a, b) => (a - b) * dir);
    let clock = 0;
    let stop = 0;
    const flying = [];

    await frames(stage, gen, (dt) => {
        clock += dt;
        const center = x + size / 2;
        let bob = 0;

        if (stop > 0) {
            // Fermata: lancia una calza.
            stop -= dt;
            const k = 1 - stop / 60;
            arm.style.transform = `rotate(${-Math.sin(Math.min(1, k * 1.6) * Math.PI) * 120}deg)`;
            head.style.transform = 'rotate(-6deg)';
            if (k > 0.45 && !el.dataset.thrown) {
                el.dataset.thrown = '1';
                const big = Math.random() < 0.25;
                const s = mobile ? (big ? rand(64, 80) : rand(38, 54)) : big ? rand(90, 115) : rand(48, 72);
                const hand = { x: center + dir * size * 0.3, y: y + height * 0.45 };
                flying.push(sendLeftover(stage, gen, {
                    html: stockingSvg(),
                    size: s,
                    from: hand,
                    spot: findSpot(s, 0.25, (h - height - 20) / h),
                    duration: rand(75, 95),
                    spin: dir,
                    roll: false,
                }));
            }
            if (stop <= 0) {
                arm.style.transform = '';
                head.style.transform = '';
                delete el.dataset.thrown;
            }
        } else {
            x += (mobile ? 0.9 : 1.15) * dir * dt;
            const step = Math.sin(clock * 0.16);
            bob = Math.abs(step) * 3;
            footL.style.transform = `translateX(${step * 6}px) translateY(${Math.min(0, step) * 3}px)`;
            footR.style.transform = `translateX(${-step * 6}px) translateY(${Math.min(0, -step) * 3}px)`;
            head.style.transform = `rotate(${step * 2}deg)`;
            if (tosses.length && (dir > 0 ? center >= tosses[0] : center <= tosses[0])) {
                tosses.shift();
                stop = 60;
            }
        }

        el.style.transform = `translate(${x}px, ${y - bob}px) scaleX(${dir})`;

        return dir > 0 ? x < endX : x > endX;
    });
    el.remove();
    await Promise.all(flying);
}

const NUMBERS = { slitta, babbo, fuochi, befana };

export function startChristmasExtras(names, stage, forced = '') {
    // Le tappe del presepe formano un numero solo, "presepe", coi personaggi di tutte le
    // tappe arrivate. L'anteprima di una tappa mostra il presepe com'è da quel giorno.
    const nativity = NATIVITY_STAGES.filter((n) => names.includes(n));
    const nativityPreview = NATIVITY_STAGES.includes(forced)
        ? nativity.filter((n) => NATIVITY_STAGES.indexOf(n) <= NATIVITY_STAGES.indexOf(forced))
        : null;
    if (nativityPreview) forced = 'presepe';
    let nativityParts = nativityPreview || nativity;
    const numbers = { ...NUMBERS };
    if (nativity.length) {
        numbers.presepe = (stage, gen) => {
            const parts = nativityParts;
            nativityParts = nativity;

            return presepe(stage, gen, parts);
        };
    }
    const available = names.filter((n) => NUMBERS[n]).concat(nativity.length ? ['presepe'] : []);
    let timer = null;
    let last = null;
    let first = true;

    function schedule() {
        clearTimeout(timer);
        if (!stage.enabled || !available.length) return;
        const delay = first ? (forced ? 2500 : rand(14000, 20000)) : rand(30000, 50000);
        timer = setTimeout(() => run(), delay);
    }

    async function run(name = null, force = false) {
        if (!force && (stage.busy || !stage.enabled || document.hidden)) {
            // Qualcun altro è in scena: si riprova fra poco.
            clearTimeout(timer);
            timer = setTimeout(() => run(), 4000);

            return;
        }

        let chosen = name;
        if (!chosen && first && forced) chosen = forced;
        if (!chosen) {
            let pool = available.length > 1 ? available.filter((n) => n !== last) : available;
            // Il presepe è il cuore del Natale: esce più spesso degli altri numeri.
            if (pool.includes('presepe')) pool = pool.concat(['presepe', 'presepe']);
            chosen = pick(pool);
        }
        first = false;
        last = chosen;
        if (!numbers[chosen]) return schedule();

        stage.busy = true;
        const gen = stage.gen;
        try {
            await numbers[chosen](stage, gen);
        } catch {
            // Un'animazione interrotta non deve bloccare le altre.
        }
        document.querySelectorAll('.ts-attore:not(.ts-pacco)').forEach((el) => {
            if (!el.closest('.ts-pacco') && el.parentElement === document.body) el.remove();
        });
        if (stage.gen === gen) stage.busy = false;
        schedule();
    }

    schedule();

    return {
        setEnabled(value) {
            leftoverLayer.style.display = value ? '' : 'none';
            if (!value) {
                clearTimeout(timer);
                document.querySelectorAll('.ts-attore').forEach((el) => {
                    if (!el.classList.contains('ts-pacco')) el.remove();
                });
            } else {
                first = true;
                schedule();
            }
        },
        // Un numero subito (vedi mostra() in motore.js); il presepe anche fino a una tappa:
        // showNow('presepe', 'stella').
        showNow: (name, upTo = '') => {
            if (name === 'presepe' && NATIVITY_STAGES.includes(upTo)) {
                nativityParts = NATIVITY_STAGES.slice(0, NATIVITY_STAGES.indexOf(upTo) + 1);
            }

            return run(name, true);
        },
        numbers: available,
        // Via anche i pacchi lasciati sulla pagina.
        destroy() {
            leftovers.splice(0).forEach((el) => el.remove());
            leftoverLayer.remove();
        },
    };
}
