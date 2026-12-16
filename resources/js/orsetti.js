// Orsetti di Natale: ogni tanto un orsetto col cappello sbuca dal bordo in basso della
// finestra, fa una piccola scenetta e torna giù. Caricato da motore.js solo col tema
// Natale e l'attrazione "orsetti" accesa e arrivata al suo giorno.
// Disegno originale in SVG, animazioni con la Web Animations API.
//
// Il primo arriva dopo qualche secondo, poi uno ogni ~20 secondi: quasi sempre lo spalatore,
// se c'è un bordo con abbastanza neve; le scenette dal fondo al massimo una ogni 45 secondi
// (70 su telefono). Solo a scheda visibile, mai in basso a sinistra (lì c'è il bottoncino che
// spegne gli effetti, che spegne anche gli orsetti).

import { misuraPalco, salePalco } from './palco.js';

const rand = (min, max) => min + Math.random() * (max - min);
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const FUR = '#9c6531';
const FUR_DARK = '#7d4f24';
const FUR_LIGHT = '#e8c39e';

function bearSvg() {
    return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 130" overflow="visible" aria-hidden="true">
  <g class="b-heart" opacity="0">
    <path d="M60 20c-3-6-12-6-12 1 0 6 12 12 12 12s12-6 12-12c0-7-9-7-12-1z" fill="#e74c3c"/>
  </g>
  <g class="b-snowball" opacity="0">
    <circle cx="96" cy="70" r="7" fill="#fff"/>
    <circle cx="94" cy="68" r="2.4" fill="#e6eef5"/>
  </g>
  <ellipse cx="60" cy="128" rx="44" ry="34" fill="${FUR}"/>
  <ellipse cx="60" cy="130" rx="26" ry="20" fill="${FUR_LIGHT}" opacity=".55"/>
  <path d="M30 96c10 9 50 9 60 0l3 10c-14 10-52 10-66 0z" fill="#c0392b"/>
  <path d="M74 100l8 22-9 2-5-21z" fill="#c0392b"/>
  <path d="M75 108l6-2m-4 9 6-2" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
  <path d="M36 101h6m8 2h6m8-1h6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="33" cy="38" r="11" fill="${FUR}"/>
  <circle cx="33" cy="38" r="6" fill="${FUR_LIGHT}"/>
  <circle cx="87" cy="38" r="11" fill="${FUR}"/>
  <circle cx="87" cy="38" r="6" fill="${FUR_LIGHT}"/>
  <circle cx="60" cy="64" r="32" fill="${FUR}"/>
  <g class="b-hat">
    <path d="M31 46C36 22 60 8 84 12c10 2 18 10 20 22l-8 3c-2-8-6-13-12-14 4 8 6 16 6 22z" fill="#c0392b"/>
    <path d="M84 23c4 8 6 16 6 22l-8 1c0-7-1-14-4-20z" fill="#a93226"/>
    <rect x="26" y="40" width="68" height="12" rx="6" fill="#fff" transform="rotate(-6 60 46)"/>
    <circle cx="101" cy="37" r="7" fill="#fff"/>
  </g>
  <ellipse cx="41" cy="73" rx="6" ry="3.6" fill="#f3a6a6" opacity=".65"/>
  <ellipse cx="79" cy="73" rx="6" ry="3.6" fill="#f3a6a6" opacity=".65"/>
  <g class="b-eyes">
    <circle cx="48" cy="61" r="3.6" fill="#2b1a10"/>
    <circle cx="72" cy="61" r="3.6" fill="#2b1a10"/>
    <circle cx="49.3" cy="59.7" r="1.2" fill="#fff"/>
    <circle cx="73.3" cy="59.7" r="1.2" fill="#fff"/>
  </g>
  <ellipse cx="60" cy="76" rx="15" ry="11" fill="${FUR_LIGHT}"/>
  <ellipse cx="60" cy="71" rx="5.2" ry="3.8" fill="#3b2314"/>
  <path class="b-mouth" d="M60 74.5c-1 4-6 5.5-8 2.5M60 74.5c1 4 6 5.5 8 2.5" stroke="#3b2314" stroke-width="1.7" fill="none" stroke-linecap="round"/>
  <g class="b-gift" opacity="0">
    <rect x="44" y="88" width="32" height="24" rx="3" fill="#27ae60"/>
    <rect x="57" y="88" width="6" height="24" fill="#f1c40f"/>
    <rect x="44" y="96" width="32" height="6" fill="#f1c40f"/>
    <path d="M60 88c-6-9-15-5-10 0zM60 88c6-9 15-5 10 0z" fill="#f1c40f"/>
  </g>
  <ellipse cx="25" cy="110" rx="10" ry="8.5" fill="${FUR_DARK}"/>
  <g class="b-arm">
    <path d="M86 112c6-6 9-14 10-22" stroke="${FUR}" stroke-width="15" stroke-linecap="round" fill="none"/>
    <ellipse cx="97" cy="86" rx="9.5" ry="10.5" fill="${FUR_DARK}"/>
  </g>
</svg>`;
}

function createBear(size) {
    const el = document.createElement('div');
    el.className = 'ts-orsetto';
    el.style.cssText = `position:fixed;bottom:0;width:${size}px;height:${size * 1.08}px;z-index:36;pointer-events:none;transform:translateY(105%)`;
    el.innerHTML = bearSvg();

    const svg = el.querySelector('svg');
    svg.style.cssText = 'width:100%;height:100%;display:block;pointer-events:auto;cursor:pointer;overflow:visible';

    // Rotazioni e scale nelle coordinate del disegno (viewBox 120×130).
    const part = (selector, origin) => {
        const node = svg.querySelector(selector);
        node.style.transformBox = 'view-box';
        node.style.transformOrigin = origin;

        return node;
    };

    return {
        el,
        svg,
        arm: part('.b-arm', '86px 112px'),
        eyes: part('.b-eyes', '60px 61px'),
        hat: part('.b-hat', '60px 46px'),
        gift: part('.b-gift', '60px 100px'),
        heart: part('.b-heart', '60px 26px'),
        snowball: part('.b-snowball', '96px 70px'),
    };
}

// Promessa che si risolve a fine animazione (o subito, se il browser non la supporta).
function play(node, keyframes, options) {
    if (typeof node.animate !== 'function') return Promise.resolve();

    return node.animate(keyframes, { fill: 'forwards', easing: 'ease-in-out', ...options }).finished.catch(() => {});
}

const rise = (bear, to = '18%', duration = 900) =>
    play(bear.el, [{ transform: 'translateY(105%)' }, { transform: `translateY(${to})` }], { duration, easing: 'cubic-bezier(.34,1.4,.64,1)' });

const sink = (bear, from = '18%', duration = 650) =>
    play(bear.el, [{ transform: `translateY(${from})` }, { transform: 'translateY(105%)' }], { duration, easing: 'ease-in' });

const blink = (bear) =>
    play(bear.eyes, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.1)' }, { transform: 'scaleY(1)' }], { duration: 220 });

const wave = (bear, times = 3) =>
    play(
        bear.arm,
        [{ transform: 'rotate(0deg)' }, ...Array.from({ length: times }, () => [{ transform: 'rotate(-28deg)' }, { transform: 'rotate(6deg)' }]).flat(), { transform: 'rotate(0deg)' }],
        { duration: 380 * times },
    );

const SCENES = {
    // Sbuca, saluta con la zampa, sbatte gli occhi e torna giù.
    async saluto(bear) {
        await rise(bear);
        await wait(250);
        await Promise.all([wave(bear, 3), wait(500).then(() => blink(bear))]);
        await wait(400);
        await blink(bear);
        await wait(300);
        await sink(bear);
    },

    // Sbuca con un regalo in mano; un cuoricino sale verso l'alto.
    async regalo(bear) {
        bear.gift.setAttribute('opacity', '1');
        await rise(bear, '14%');
        await play(bear.gift, [{ transform: 'translateY(0)' }, { transform: 'translateY(-6px)' }, { transform: 'translateY(0)' }], { duration: 500 });
        bear.heart.setAttribute('opacity', '1');
        await Promise.all([
            play(bear.heart, [
                { transform: 'translateY(0) scale(.4)', opacity: 0 },
                { transform: 'translateY(-14px) scale(1)', opacity: 1, offset: 0.3 },
                { transform: 'translateY(-46px) scale(1.1)', opacity: 0 },
            ], { duration: 1800, easing: 'ease-out' }),
            wait(700).then(() => blink(bear)),
        ]);
        await wait(300);
        await sink(bear, '14%');
    },

    // Cucù: spuntano solo orecchie e occhi, si guarda intorno, si abbassa di colpo,
    // poi risale tutto e saluta.
    async cucu(bear) {
        await rise(bear, '52%', 1100);
        await play(bear.el, [
            { transform: 'translateY(52%) rotate(0deg)' },
            { transform: 'translateY(52%) rotate(-8deg)' },
            { transform: 'translateY(52%) rotate(8deg)' },
            { transform: 'translateY(52%) rotate(0deg)' },
        ], { duration: 1600 });
        await play(bear.el, [{ transform: 'translateY(52%)' }, { transform: 'translateY(105%)' }], { duration: 180, easing: 'ease-in' });
        await wait(900);
        await rise(bear, '18%', 700);
        await wave(bear, 2);
        await blink(bear);
        await sink(bear);
    },

    // Lancia in alto una palla di neve, che ricade sul cappello.
    async pallaDiNeve(bear) {
        await rise(bear);
        bear.snowball.setAttribute('opacity', '1');
        await Promise.all([
            play(bear.arm, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(18deg)' }, { transform: 'rotate(-40deg)' }, { transform: 'rotate(0deg)' }], { duration: 700 }),
            play(bear.snowball, [
                { transform: 'translate(0,0)' },
                { transform: 'translate(-4px,-120px)', offset: 0.5, easing: 'ease-in' },
                { transform: 'translate(-30px,-34px)' },
            ], { duration: 1500, easing: 'ease-out' }),
        ]);
        // Colpito! Il cappello sobbalza e la palla si sbriciola.
        await Promise.all([
            play(bear.hat, [{ transform: 'rotate(0)' }, { transform: 'rotate(-10deg) translateY(-3px)' }, { transform: 'rotate(4deg)' }, { transform: 'rotate(0)' }], { duration: 500 }),
            play(bear.snowball, [{ transform: 'translate(-30px,-34px) scale(1)', opacity: 1 }, { transform: 'translate(-30px,-30px) scale(1.8)', opacity: 0 }], { duration: 400 }),
            blink(bear),
        ]);
        await wait(500);
        await blink(bear);
        await wait(300);
        await sink(bear);
    },
};

// Orsetto spalatore, a figura intera e piccolo, rivolto a destra (si specchia per andare
// a sinistra). I piedi poggiano sul fondo del disegno (y = 64).
function shovelerSvg() {
    return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" overflow="visible" aria-hidden="true">
  <g class="s-leg-back"><ellipse cx="24" cy="60" rx="6" ry="4" fill="${FUR_DARK}"/></g>
  <ellipse cx="27" cy="45" rx="13" ry="14" fill="${FUR}"/>
  <ellipse cx="29" cy="48" rx="7" ry="8" fill="${FUR_LIGHT}" opacity=".6"/>
  <g class="s-leg-front"><ellipse cx="33" cy="60" rx="6" ry="4" fill="${FUR_DARK}"/></g>
  <path d="M16 35c6 4 16 4 22 0l1 5c-8 4-16 4-24 0z" fill="#c0392b"/>
  <path d="M18 38l-5 9 4 2 4-9z" fill="#c0392b"/>
  <circle cx="18" cy="13" r="5" fill="${FUR}"/>
  <circle cx="37" cy="12" r="5" fill="${FUR}"/>
  <circle cx="27" cy="22" r="13" fill="${FUR}"/>
  <path d="M15 14c3-10 13-14 22-9 3 2 6 6 7 10l-4 1c-1-3-3-5-5-6 1 3 2 6 2 8z" fill="#c0392b"/>
  <rect x="13" y="12" width="26" height="5" rx="2.5" fill="#fff" transform="rotate(-6 26 14)"/>
  <circle cx="44" cy="16" r="3.2" fill="#fff"/>
  <g class="s-eyes"><circle cx="30" cy="21" r="1.7" fill="#2b1a10"/><circle cx="37" cy="21" r="1.7" fill="#2b1a10"/></g>
  <ellipse cx="36" cy="27" rx="6" ry="4.5" fill="${FUR_LIGHT}"/>
  <ellipse cx="38" cy="25.5" rx="2.2" ry="1.6" fill="#3b2314"/>
  <ellipse cx="25" cy="27" rx="2.6" ry="1.6" fill="#f3a6a6" opacity=".7"/>
  <g class="s-shovel">
    <path d="M30 40L52 58" stroke="#8e5b2e" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M47 54l12 4 3 6-14 0-4-7z" fill="#95a5a6" stroke="#7f8c8d" stroke-width="1"/>
    <ellipse cx="33" cy="42" rx="4.6" ry="4" fill="${FUR_DARK}"/>
    <ellipse cx="42" cy="50" rx="4.4" ry="3.8" fill="${FUR_DARK}"/>
  </g>
</svg>`;
}

// Spala la neve di una mensola (vedi createSnowLedges in motore.js): sale da un capo,
// cammina fino all'altro spingendo la neve, lascia il mucchio e se ne va.
function runShoveler(snow, ledge) {
    return new Promise((resolve) => {
        const size = window.innerWidth < 768 ? 46 : 56;
        const el = document.createElement('div');
        el.className = 'ts-orsetto';
        // In coordinate della pagina, come la neve posata: scorre insieme al contenuto.
        el.style.cssText = `position:absolute;left:0;top:0;width:${size}px;height:${size}px;z-index:36;pointer-events:none;opacity:0`;
        el.innerHTML = shovelerSvg();
        const svg = el.querySelector('svg');
        svg.style.cssText = 'width:100%;height:100%;display:block;overflow:visible';
        const legBack = svg.querySelector('.s-leg-back');
        const legFront = svg.querySelector('.s-leg-front');
        const shovelPart = svg.querySelector('.s-shovel');
        const eyes = svg.querySelector('.s-eyes');
        eyes.style.transformBox = 'view-box';
        eyes.style.transformOrigin = '33px 21px';
        document.body.appendChild(el);

        const dir = Math.random() < 0.5 ? 1 : -1;
        const scale = size / 64;
        const bladeAhead = 30 * scale; // la punta della pala, dal centro dell'orsetto
        const margin = 6;
        let x = dir > 0 ? margin : ledge.width - margin; // centro dell'orsetto, px dal bordo sinistro
        const end = dir > 0 ? ledge.width - margin - bladeAhead : margin + bladeAhead;
        const pusher = snow.push(ledge, dir);
        let phase = 'arrive';
        let clock = 0;
        let lost = 0;
        let last = 0;

        function place(lift = 0, opacity = 1) {
            const left = ledge.docLeft + x - size / 2;
            const top = ledge.docTop - size + 2 - lift;
            el.style.opacity = String(opacity);
            el.style.transform = `translate(${left}px, ${top}px) scaleX(${dir})`;
        }

        function frame(now) {
            const dt = last ? Math.min((now - last) / 16.67, 3) : 1;
            last = now;
            clock += dt;

            // Mensola sparita (slide cambiata, pagina ridimensionata): l'orsetto se ne va.
            lost = snow.isVisible(ledge) ? 0 : lost + dt;
            if (lost > 20 && phase !== 'leave') {
                phase = 'leave';
                clock = 0;
            }

            if (phase === 'arrive') {
                // Atterra con un piccolo salto.
                const t = Math.min(1, clock / 30);
                place((1 - t) * 26 + Math.sin(t * Math.PI) * 6, t);
                if (t >= 1) { phase = 'walk'; clock = 0; }
            } else if (phase === 'walk') {
                x += dir * 0.55 * dt;
                const step = Math.sin(clock * 0.25);
                legFront.setAttribute('transform', `translate(0 ${Math.min(0, step * 2.2)})`);
                legBack.setAttribute('transform', `translate(0 ${Math.min(0, -step * 2.2)})`);
                shovelPart.setAttribute('transform', `translate(${Math.abs(step) * 0.8} 0)`);
                const atEdge = pusher.advance(x + dir * bladeAhead);
                place(Math.abs(step) * 0.8);
                // Si ferma appena il mucchio comincia a cadere: resta sempre dietro di lui.
                if (atEdge || (dir > 0 && x >= end) || (dir < 0 && x <= end)) {
                    pusher.finish();
                    phase = 'rest';
                    clock = 0;
                }
            } else if (phase === 'rest') {
                // Fatto! Si gira verso chi guarda, sbatte gli occhi e salta via.
                legFront.removeAttribute('transform');
                legBack.removeAttribute('transform');
                const blinkOn = clock > 25 && clock < 31;
                eyes.style.transform = blinkOn ? 'scaleY(.15)' : '';
                place(clock > 40 ? Math.sin(((clock - 40) / 16) * Math.PI) * 8 : 0);
                if (clock > 56) { phase = 'leave'; clock = 0; }
            } else {
                const t = Math.min(1, clock / 35);
                place(t * 30, 1 - t);
                if (t >= 1) {
                    if (ledge.pile) pusher.finish(false);
                    el.remove();
                    resolve();

                    return;
                }
            }

            requestAnimationFrame(frame);
        }

        requestAnimationFrame(frame);
    });
}

// stage = { busy, enabled, gen } condiviso con le altre attrazioni di Natale
// (natale.js): un solo numero alla volta in scena.
export function startBears(snow = null, stage = { busy: false, enabled: true, gen: 0 }, preview = false) {
    let enabled = true;
    let timer = null;
    let lastBottom = 0;

    function position(bear, size) {
        const { w } = misuraPalco();
        // Mai nei primi 90px a sinistra (bottoncino degli effetti).
        const min = 90;
        const max = Math.max(min, w - size - 12);
        bear.el.style.left = `${Math.round(rand(min, max))}px`;
    }

    async function show(sceneName, force = false) {
        if (!force && (stage.busy || !enabled || document.hidden)) return schedule();
        const gen = stage.gen;
        const done = () => {
            if (stage.gen === gen) stage.busy = false;
        };

        // Se c'è un bordo con abbastanza neve arriva quasi sempre lo spalatore.
        const ledges = snow ? snow.candidates(window.innerWidth, window.innerHeight) : [];
        if (sceneName === 'spalatore' || (!sceneName && ledges.length && Math.random() < 0.85)) {
            if (ledges.length) {
                stage.busy = true;
                await runShoveler(snow, ledges[Math.floor(Math.random() * ledges.length)]);
                done();

                return schedule();
            }
            if (sceneName === 'spalatore') return schedule();
        }

        // Le scenette dal fondo restano rare, anche se lo spalatore passa spesso.
        const mobile = window.innerWidth < 768;
        if (!sceneName && Date.now() - lastBottom < (mobile ? 70000 : 45000)) return schedule();
        lastBottom = Date.now();

        stage.busy = true;
        const size = window.innerWidth < 768 ? 92 : 128;
        const bear = createBear(size);
        position(bear, size);
        salePalco(bear.el);

        // Un clic sull'orsetto: saltello e torna giù subito.
        let dismissed = false;
        bear.svg.addEventListener('click', () => {
            dismissed = true;
            bear.el.getAnimations().forEach((a) => a.cancel());
            play(bear.el, [{ transform: 'translateY(18%)' }, { transform: 'translateY(4%)' }, { transform: 'translateY(105%)' }], { duration: 600 }).then(() => bear.el.remove());
        }, { once: true });

        const names = Object.keys(SCENES);
        const scene = SCENES[sceneName] ?? SCENES[names[Math.floor(Math.random() * names.length)]];
        try {
            await scene(bear);
        } catch {
            // Un'animazione interrotta non deve lasciare nulla a metà.
        }

        if (!dismissed) bear.el.remove();
        done();
        schedule();
    }

    function schedule(first = false) {
        clearTimeout(timer);
        if (!enabled) return;

        // Circa 20 secondi di pausa dopo ogni orsetto (lo spalatore lavora più o meno altrettanto).
        const delay = first ? (preview ? 2500 : rand(6000, 10000)) : rand(17000, 23000);
        timer = setTimeout(show, delay);
    }

    schedule(true);

    return {
        setEnabled(value) {
            enabled = value;
            if (!enabled) {
                clearTimeout(timer);
                document.querySelectorAll('.ts-orsetto').forEach((el) => el.remove());
            } else {
                schedule(true);
            }
        },
        // Per l'anteprima e le prove: una scenetta precisa subito.
        showNow: (scene) => show(scene, true),
        scenes: [...Object.keys(SCENES), 'spalatore'],
    };
}
