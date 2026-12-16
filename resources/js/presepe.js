// Presepe del tema Natale (attrazioni pecore, stella, pastori, gesu, magi): un numero
// solo che si costruisce a tappe. Le tappe accese e col loro giorno arrivato si sommano:
//  - pecore: pecorelle che camminano qua e là sul fondo e si fermano a mangiare la neve;
//  - stella: la stella cometa attraversa il cielo e si ferma sopra la capanna (in basso a
//    destra) con l'asino e il bue;
//  - pastori: nella capanna Giuseppe e Maria, i pastori camminano verso la capanna e si fermano;
//  - gesu: Gesù Bambino nella mangiatoia;
//  - magi: dopo i pastori arrivano i Re Magi coi doni.
// Disegni originali in SVG; una sola scena a requestAnimationFrame, in coordinate della
// finestra (position: fixed). Caricato da natale.js, condivide "stage".

export const NATIVITY_STAGES = ['pecore', 'stella', 'pastori', 'gesu', 'magi'];

const rand = (min, max) => min + Math.random() * (max - min);
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

const SKIN = ['#e8bf98', '#d9a77c', '#a8714a', '#7a4b2c'];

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

function layer(html, css) {
    const el = document.createElement('div');
    el.className = 'ts-attore ts-presepe';
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = `position:fixed;left:0;top:0;pointer-events:none;${css}`;
    el.innerHTML = html;
    const svg = el.querySelector('svg');
    if (svg) svg.style.cssText = 'width:100%;height:100%;display:block;overflow:visible';
    document.body.appendChild(el);

    return el;
}

// Una gamba (o un piede) che oscilla camminando: p = fase 0/1, perno in alto.
const leg = (x, y1, y2, color, p, width = 3.2) =>
    `<path class="x-leg" data-p="${p}" style="transform-origin:${x}px ${y1}px" d="M${x} ${y1}V${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;

/* ------------------------------------------------------------------ */
/* Disegni                                                            */
/* ------------------------------------------------------------------ */

function sheepSvg() {
    const wool = '#f3efe6';
    const shade = '#ddd5c6';

    return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 52">
  <ellipse cx="37" cy="50" rx="24" ry="2.4" fill="#000" opacity=".28"/>
  ${leg(27, 36, 49, '#2f2622', 1)}${leg(52, 36, 49, '#2f2622', 0)}
  <g fill="${wool}">
    <circle cx="12" cy="27" r="4" fill="${shade}"/>
    <circle cx="20" cy="27" r="9"/><circle cx="30" cy="20" r="10"/><circle cx="42" cy="19" r="10"/>
    <circle cx="52" cy="25" r="9"/><circle cx="21" cy="34" r="7" fill="${shade}"/>
    <circle cx="32" cy="33" r="10" fill="${shade}"/><circle cx="46" cy="33" r="9" fill="${shade}"/>
    <circle cx="30" cy="27" r="9"/><circle cx="43" cy="27" r="9"/>
  </g>
  ${leg(22, 36, 49, '#3b302a', 0)}${leg(47, 36, 49, '#3b302a', 1)}
  <g class="x-head" style="transform-origin:54px 22px">
    <ellipse cx="62" cy="27" rx="7.5" ry="10.5" transform="rotate(-28 62 27)" fill="#3b302a"/>
    <ellipse cx="54" cy="21" rx="5.5" ry="2.6" transform="rotate(-25 54 21)" fill="#2f2622"/>
    <circle cx="58" cy="17" r="4.5" fill="${wool}"/><circle cx="63" cy="15.5" r="3.6" fill="${wool}"/>
    <circle cx="63.5" cy="24" r="1.5" fill="#fff"/><circle cx="64" cy="24" r=".75" fill="#111"/>
    <path d="M66 34.5q2 1 3.5-.5" stroke="#1d1714" stroke-width="1" fill="none" stroke-linecap="round"/>
  </g>
</svg>`;
}

const SHEPHERDS = [
    { tunic: '#8a6a45', cloak: '#5f7a4a', cloth: '#d9c7a3', band: '#8b3a3a', beard: '#5b4636', skin: SKIN[1], staff: true },
    { tunic: '#6f7f8f', cloak: '#a0623a', cloth: '#efe4cc', band: '#3f5e8c', beard: '#8f8a84', skin: SKIN[0], lamb: true },
    { tunic: '#b0874a', cloak: '#7b4a3a', cloth: '#c9b48c', band: '#2e7d4f', beard: null, skin: SKIN[2], staff: true, small: true },
];

function shepherdSvg(o) {
    const lamb = o.lamb
        ? `<g>
      <circle cx="13" cy="35" r="5" fill="#ece7dc"/><circle cx="19" cy="31.5" r="5.5" fill="#f3efe6"/>
      <circle cx="31" cy="31.5" r="5.5" fill="#f3efe6"/><circle cx="37" cy="35" r="5" fill="#ece7dc"/>
      <ellipse cx="42" cy="35" rx="3.6" ry="4.4" fill="#3b302a"/><circle cx="43" cy="34" r=".8" fill="#fff"/>
      <path d="M11 39v6M15 39v6M36 39v6" stroke="#3b302a" stroke-width="1.8" stroke-linecap="round"/>
    </g>`
        : '';
    const arm = o.lamb
        ? `<path d="M33 41q4-2 3-6" stroke="${o.tunic}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="36" cy="35.5" r="2.6" fill="${o.skin}"/>`
        : `<path d="M31 42q5 6 9 9" stroke="${o.tunic}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="40.5" cy="51" r="2.6" fill="${o.skin}"/>`;
    const staff = o.staff
        ? `<g class="x-staff" style="transform-origin:41px 88px"><path d="M41 88V24q0-8-6-8t-5.5 6" stroke="#8a6236" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`
        : '';

    return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 92">
  <ellipse cx="26" cy="90" rx="14" ry="2.4" fill="#000" opacity=".28"/>
  ${leg(22, 70, 87, '#5b3d29', 0, 4)}${leg(29, 70, 87, '#6b4a33', 1, 4)}
  <g class="x-body" style="transform-origin:26px 88px">
    <path d="M15 38Q12 58 12 74h26q0-16-3-36z" fill="${o.tunic}"/>
    <path d="M14 36q-6 20-1 36h7q-3-20 4-34z" fill="${o.cloak}"/>
    <rect x="13" y="54" width="24" height="3" fill="#4a3220"/>
    <circle cx="26" cy="27" r="8" fill="${o.skin}"/>
    ${o.beard ? `<path d="M19 28q7 14 14 0q-7 5-14 0z" fill="${o.beard}"/>` : ''}
    <path d="M17 27q-1-13 9-14q10 1 9 14l1 8q-3-11-10-12q-7 1-10 12z" fill="${o.cloth}"/>
    <path d="M18 20q8-5 16 0" stroke="${o.band}" stroke-width="2.2" fill="none"/>
    <circle cx="30.5" cy="27" r="1.1" fill="#2a1a10"/>
    ${lamb}
    ${arm}
  </g>
  ${staff}
</svg>`;
}

const KINGS = [
    { robe: '#b8323a', cape: '#6f1f2a', skin: SKIN[0], beard: '#f1ede4', gift: 'chest' },
    { robe: '#2e7d4f', cape: '#d3a95f', skin: SKIN[1], beard: null, gift: 'jar' },
    { robe: '#6c3f9e', cape: '#e8a33d', skin: SKIN[3], beard: '#2a1d16', gift: 'censer' },
];

function giftSvg(kind) {
    if (kind === 'chest') {
        return '<rect x="40" y="47" width="13" height="9" rx="1.5" fill="#d4a017" stroke="#8a6410" stroke-width="1"/><path d="M40 47q6.5-6 13 0z" fill="#f1c40f" stroke="#8a6410" stroke-width="1"/><circle cx="46.5" cy="51" r="1.4" fill="#c0392b"/>';
    }
    if (kind === 'jar') {
        return '<path d="M43 44h7l-1 3q4 3 3 7t-5.5 4.5q-4.5-.5-5.5-4.5t3-7z" fill="#e5c896" stroke="#9a7a3c" stroke-width="1"/><rect x="43" y="42" width="7" height="2.5" rx="1" fill="#9a7a3c"/>';
    }

    return '<path d="M46.5 40v5" stroke="#9a7a3c" stroke-width="1"/><circle cx="46.5" cy="50" r="5.5" fill="#d9b25a" stroke="#8a6410" stroke-width="1"/><path d="M41 50h11" stroke="#8a6410" stroke-width="1"/><path d="M45 43q2-3 0-5M48 42q2-3 0-5" stroke="#cfd6dd" stroke-width="1" fill="none" opacity=".8"/>';
}

function kingSvg(o) {
    return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 98">
  <ellipse cx="28" cy="96" rx="16" ry="2.4" fill="#000" opacity=".28"/>
  <ellipse class="x-leg" data-p="0" cx="23" cy="94" rx="5" ry="2.4" fill="#3a2414"/>
  <ellipse class="x-leg" data-p="1" cx="33" cy="94" rx="5" ry="2.4" fill="#4a2c1a"/>
  <g class="x-body" style="transform-origin:28px 94px">
    <path d="M15 34Q6 68 8 93h40q-2-28-9-59z" fill="${o.cape}"/>
    <path d="M19 36q-4 30-4 57h26q0-30-4-57z" fill="${o.robe}"/>
    <path d="M28 40v53M15.5 90h25" stroke="#e5c896" stroke-width="2"/>
    <circle cx="27" cy="26" r="8" fill="${o.skin}"/>
    ${o.beard ? `<path d="M20 28q7 15 14 0q-7 5-14 0z" fill="${o.beard}"/>` : ''}
    <path d="M19 21v-10l3.5 5 4.5-7 4.5 7 3.5-5v10z" fill="#f1c40f" stroke="#b8860b" stroke-width=".8"/>
    <rect x="18.5" y="19.5" width="17" height="3" rx="1" fill="#e0a800"/>
    <circle cx="23" cy="21" r="1" fill="#c0392b"/><circle cx="27" cy="21" r="1" fill="#2c6fb7"/><circle cx="31" cy="21" r="1" fill="#27ae60"/>
    <circle cx="31" cy="26.5" r="1.1" fill="#1a100a"/>
    <path d="M32 43q6 7 10 9" stroke="${o.robe}" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${giftSvg(o.gift)}
    <circle cx="42" cy="53" r="2.6" fill="${o.skin}"/>
  </g>
</svg>`;
}

// Capanna vista di fronte: tetto di paglia con la neve, asino e bue sul fondo, mangiatoia;
// la famiglia e Gesù Bambino ci sono solo dalle loro tappe.
function hutSvg(family, baby) {
    const mary = `
    <g>
      <path d="M66 121q-11 19-14 61h42q-3-22-10-32q-2-18-6-29z" fill="#3d6bb3"/>
      <path d="M66 123q7-6 13 0l1 9q-7-4-14 0z" fill="#f4f0e6"/>
      <circle cx="73" cy="131" r="6.5" fill="${SKIN[0]}"/>
      <path d="M65 128q1-12 9-12q8 0 9 12l1 8q-2-11-10-11q-8 0-10 11z" fill="#f4f0e6"/>
      <path d="M64 130q2-17 10-17q9 0 10 17q-3-12-10-12q-7 0-10 12z" fill="#2f5796"/>
      <path d="M79 148q5-6 6-11" stroke="#3d6bb3" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="85" cy="137" r="2.4" fill="${SKIN[0]}"/>
      <circle cx="76.5" cy="131" r=".9" fill="#2a1a10"/>
    </g>`;
    const joseph = `
    <g>
      <path d="M192 98v84" stroke="#8a6236" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M168 124q-5 30-6 58h30q-1-30-6-58z" fill="#7b5a3a"/>
      <path d="M166 122q-6 30-4 60h8q-1-30 6-56z" fill="#c4964a"/>
      <circle cx="177" cy="114" r="7.5" fill="${SKIN[1]}"/>
      <path d="M170 115q7 15 14 0q-7 5-14 0z" fill="#6b5544"/>
      <path d="M168 115q-1-12 9-13q10 1 9 13l1 8q-3-11-10-11q-7 1-10 11z" fill="#a8925f"/>
      <path d="M184 133q5 3 8 1" stroke="#7b5a3a" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="191.5" cy="134" r="2.4" fill="${SKIN[1]}"/>
      <circle cx="173.5" cy="114.5" r=".9" fill="#2a1a10"/>
    </g>`;
    const jesus = `
    <g class="x-baby">
      <circle cx="113" cy="148" r="11" fill="url(#tsPresepeHalo)"/>
      <circle cx="113" cy="148" r="7.5" fill="none" stroke="#ffd166" stroke-width="1.6" opacity=".9"/>
      <ellipse cx="124" cy="152" rx="11.5" ry="5.2" fill="#fbf7ef"/>
      <path d="M118 148.5v7M124 147v10M130 148.5v7" stroke="#e3d9c5" stroke-width="1"/>
      <circle cx="113" cy="149.5" r="4.6" fill="${SKIN[0]}"/>
      <path d="M110.5 150.5q1 1 2 0M114 150.5q1 1 2 0" stroke="#5a3a2a" stroke-width=".7" fill="none"/>
    </g>`;

    return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 192">
  <defs>
    <radialGradient id="tsPresepeHalo"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset="1" stop-color="#ffd166" stop-opacity="0"/></radialGradient>
    <radialGradient id="tsPresepeLight" cx=".5" cy=".7" r=".6"><stop offset="0" stop-color="#ffd98a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="120" cy="187" rx="128" ry="8" fill="#eef3f8"/>
  <path d="M30 72L120 27l90 45v112H30z" fill="#4b3020"/>
  <path d="M48 70v114M66 61v123M84 52v132M102 43v141M138 43v141M156 52v132M174 61v123M192 70v114" stroke="#3b2416" stroke-width="1.4"/>
  <rect class="x-light" x="30" y="60" width="180" height="124" fill="url(#tsPresepeLight)" opacity=".35"/>
  <g>
    <ellipse cx="72" cy="146" rx="30" ry="18" fill="#a8977c"/>
    <path d="M78 116q-12-8-14-18q8 4 16 12zM104 116q12-8 14-18q-8 4-16 12z" fill="#efe6d2"/>
    <ellipse cx="78" cy="117" rx="6" ry="3" transform="rotate(25 78 117)" fill="#a8977c"/>
    <ellipse cx="105" cy="117" rx="6" ry="3" transform="rotate(-25 105 117)" fill="#a8977c"/>
    <ellipse cx="91" cy="124" rx="14" ry="13" fill="#c9b99e"/>
    <ellipse cx="91" cy="136" rx="10" ry="7" fill="#e8ddca"/>
    <circle cx="87" cy="136" r="1.4" fill="#5a4a3a"/><circle cx="95" cy="136" r="1.4" fill="#5a4a3a"/>
    <circle cx="85" cy="122" r="1.6" fill="#1a1210"/><circle cx="97" cy="122" r="1.6" fill="#1a1210"/>
  </g>
  <g>
    <ellipse cx="174" cy="146" rx="28" ry="16" fill="#7f7a76"/>
    <path d="M141 112q-6-18-2-26q6 8 7 24zM157 112q2-19 8-25q2 10-3 25z" fill="#77726e"/>
    <path d="M142 108q-3-10-1-15M158 108q1-10 5-15" stroke="#3f3b38" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="150" cy="122" rx="11" ry="12" fill="#8f8a86"/>
    <ellipse cx="150" cy="136" rx="8.5" ry="8" fill="#cfcac4"/>
    <circle cx="147" cy="137" r="1.2" fill="#3f3b38"/><circle cx="153" cy="137" r="1.2" fill="#3f3b38"/>
    <circle cx="145" cy="120" r="1.5" fill="#1a1210"/><circle cx="155" cy="120" r="1.5" fill="#1a1210"/>
  </g>
  ${family ? mary + joseph : ''}
  <path d="M102 174l-5 10M138 174l5 10M106 174l-2 10M134 174l2 10" stroke="#6b4628" stroke-width="3" stroke-linecap="round"/>
  <path d="M96 156h48l-6 18h-36z" fill="#8a5a33"/>
  <path d="M99 162h42M101 168h38" stroke="#6b4628" stroke-width="1.2"/>
  <path d="M93 158q6-9 12-3q6-8 12-2q6-8 12-2q6-8 12-2l3 9z" fill="#e2b84f"/>
  <path d="M97 156l-4-6M108 155l2-7M121 154l-3-7M132 155l3-7M142 156l4-5" stroke="#c99a35" stroke-width="1.2" stroke-linecap="round"/>
  ${baby ? jesus : ''}
  <rect x="22" y="70" width="12" height="116" rx="2" fill="#7a5232"/>
  <rect x="206" y="70" width="12" height="116" rx="2" fill="#7a5232"/>
  <path d="M26 76v104M210 76v104" stroke="#5e3d24" stroke-width="1.2"/>
  <path d="M0 84L120 14l120 70v11L120 28L0 95z" fill="#c79a45"/>
  <path d="M14 82l6 8M34 70l6 9M54 59l6 9M74 47l6 9M94 36l6 9M146 36l-6 9M166 47l-6 9M186 59l-6 9M206 70l-6 9M226 82l-6 8" stroke="#9c7430" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M-1 83L120 12l121 71" stroke="#f4f7fb" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="30" cy="70" r="3.2" fill="#f4f7fb"/><circle cx="62" cy="52" r="2.6" fill="#f4f7fb"/><circle cx="176" cy="51" r="3" fill="#f4f7fb"/><circle cx="214" cy="70" r="2.4" fill="#f4f7fb"/>
</svg>`;
}

const GROUND_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 20" preserveAspectRatio="none">
  <path d="M0 7Q8 3 17 6T35 5T52 7T70 4T86 6T100 5V20H0z" fill="#eef3f8"/>
  <path d="M0 12Q10 9 22 11T46 10T70 12T100 10V20H0z" fill="#dfe8f1"/>
</svg>`;

/* ------------------------------------------------------------------ */
/* Personaggi che camminano                                           */
/* ------------------------------------------------------------------ */

function walker(html, w, h, z) {
    const el = layer(html, `width:${w}px;height:${h}px;z-index:${z};will-change:transform`);

    return {
        el,
        w,
        h,
        legs: [...el.querySelectorAll('.x-leg')],
        body: el.querySelector('.x-body'),
        head: el.querySelector('.x-head'),
        staff: el.querySelector('.x-staff'),
        x: 0,
        y: 0,
        dir: 1,
        clock: rand(0, 50),
        // I Magi hanno la veste lunga: si muovono i piedi, non le gambe.
        feet: el.querySelector('.x-leg')?.tagName === 'ellipse',
    };
}

function place(f, bob = 0) {
    f.el.style.transform = `translate(${f.x}px, ${f.y - f.h - bob}px) scaleX(${f.dir})`;
}

// Un passo dell'animazione di camminata; swing = ampiezza in gradi (o px per i piedi).
function stepLegs(f, dt, speed, swing = 22, feet = false) {
    f.clock += dt * speed;
    const s = Math.sin(f.clock);
    f.legs.forEach((l) => {
        const v = l.dataset.p === '0' ? s : -s;
        l.style.transform = feet ? `translateX(${v * 3.5}px)` : `rotate(${v * swing}deg)`;
    });
    if (f.staff) f.staff.style.transform = `rotate(${s * 4}deg)`;

    return Math.abs(s);
}

function standLegs(f) {
    f.legs.forEach((l) => {
        l.style.transform = '';
    });
    if (f.staff) f.staff.style.transform = '';
}

// Un bel "Beee!" e un saltello al clic su una pecorella.
function bleat(sheep) {
    if (sheep.jump > 0) return;
    sheep.jump = 1;
    const r = sheep.el.getBoundingClientRect();
    const bubble = document.createElement('div');
    bubble.className = 'ts-attore ts-presepe';
    bubble.textContent = 'Beee!';
    bubble.style.cssText = `position:fixed;left:${r.left + r.width * (sheep.dir > 0 ? 0.75 : 0.25)}px;top:${r.top - 6}px;z-index:38;pointer-events:none;transform:translate(-50%,-100%);font:600 13px/1 Inter,system-ui,sans-serif;color:#1a1210;background:#fff;border-radius:999px;padding:5px 9px;box-shadow:0 3px 8px rgba(0,0,0,.35)`;
    document.body.appendChild(bubble);
    bubble.animate?.([{ opacity: 0, transform: 'translate(-50%,-80%)' }, { opacity: 1, transform: 'translate(-50%,-100%)', offset: 0.15 }, { opacity: 1, offset: 0.8 }, { opacity: 0, transform: 'translate(-50%,-130%)' }], { duration: 1400 }).finished.then(() => bubble.remove(), () => bubble.remove());
}

/* ------------------------------------------------------------------ */
/* Stella cometa (canvas)                                             */
/* ------------------------------------------------------------------ */

function cometCanvas() {
    const canvas = document.createElement('canvas');
    canvas.className = 'ts-attore ts-presepe';
    canvas.setAttribute('aria-hidden', 'true');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.cssText = `position:fixed;left:0;top:0;width:${window.innerWidth}px;height:${window.innerHeight}px;z-index:38;pointer-events:none`;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    return { canvas, ctx };
}

function drawStar(ctx, x, y, r, spin, alpha) {
    const glow = ctx.createRadialGradient(x, y, 0, x, y, r * 3.2);
    glow.addColorStop(0, `rgba(255,250,230,${alpha})`);
    glow.addColorStop(0.25, `rgba(255,214,120,${0.55 * alpha})`);
    glow.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, r * 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Stella a otto punte: quattro lunghe e quattro corte.
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(spin);
    ctx.fillStyle = `rgba(255,248,225,${alpha})`;
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI) / 8;
        const len = i % 4 === 0 ? r * 1.9 : i % 2 === 0 ? r * 0.9 : r * 0.28;
        ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}

/* ------------------------------------------------------------------ */
/* La scena                                                           */
/* ------------------------------------------------------------------ */

export async function presepe(stage, gen, parts) {
    const has = (p) => parts.includes(p);
    const mobile = window.innerWidth < 768;
    const s = mobile ? 0.62 : 1;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const withHut = has('stella') || has('pastori') || has('gesu') || has('magi');
    const family = has('pastori') || has('gesu') || has('magi');
    const all = [];

    // Neve per terra lungo il fondo della finestra.
    const groundH = Math.round(24 * s);
    const ground = layer(GROUND_SVG, `top:auto;bottom:0;width:100%;height:${groundH}px;z-index:36;opacity:0;transition:opacity 1s`);
    all.push(ground);
    const baseline = h - groundH * 0.4;

    let hut = null;
    let hutLeft = w;
    const hutW = Math.round(240 * s * 1.1);
    const hutH = Math.round(192 * s * 1.1);
    if (withHut) {
        hutLeft = w - hutW - (mobile ? 6 : 18);
        hut = layer(hutSvg(family, has('gesu')), `width:${hutW}px;height:${hutH}px;z-index:36;opacity:0;transform:translate(${hutLeft}px, ${h - hutH + 24}px);transition:opacity 1.2s, transform 1.2s ease-out`);
        all.push(hut);
    }

    requestAnimationFrame(() => {
        ground.style.opacity = '1';
        if (hut) {
            hut.style.opacity = '1';
            hut.style.transform = `translate(${hutLeft}px, ${h - hutH + 2}px)`;
        }
    });

    // Pecorelle: camminano fino a un punto a caso, brucano un po' di neve, ripartono.
    const flock = [];
    if (has('pecore')) {
        const n = mobile ? 2 : 3;
        const area = [10, (withHut ? hutLeft + 10 * s : w) - 62 * s];
        for (let i = 0; i < n; i++) {
            const k = s * 0.85 * rand(0.88, 1.05);
            const f = walker(sheepSvg(), 72 * k, 52 * k, 37);
            const fromLeft = withHut || Math.random() < 0.5;
            f.dir = fromLeft ? 1 : -1;
            f.x = fromLeft ? -f.w - i * 90 * s : w + i * 90 * s;
            f.y = baseline + rand(-4, 3) * s;
            f.mode = 'walk';
            f.target = rand(area[0], area[1]);
            f.timer = 0;
            f.jump = 0;
            f.area = area;
            f.el.style.pointerEvents = 'auto';
            f.el.style.cursor = 'pointer';
            f.el.addEventListener('click', () => bleat(f));
            flock.push(f);
            all.push(f.el);
        }
    }

    // Pastori e Re Magi in fila verso la capanna: i pastori davanti, i Magi dietro.
    const line = [];
    if (withHut) {
        const front = hutLeft + 12 * s;
        let edge = front;
        const add = (svg, vw, vh, k, delay) => {
            const f = walker(svg, vw * k, vh * k, 37);
            f.dir = 1;
            f.x = -f.w - 10;
            f.y = baseline + 1;
            f.stopX = edge - f.w;
            edge -= f.w * 0.82;
            f.delay = delay;
            f.arrived = false;
            line.push(f);
            all.push(f.el);
        };
        if (has('pastori')) {
            SHEPHERDS.slice(0, mobile ? 2 : 3).forEach((o, i) => add(shepherdSvg(o), 50, 92, s * (o.small ? 0.72 : 0.85), 60 + i * 55));
        }
        if (has('magi')) {
            edge -= 8 * s;
            const start = has('pastori') ? 260 : 60;
            KINGS.forEach((o, i) => add(kingSvg(o), 56, 98, s * 0.88, start + i * 60));
        }
        // La velocità dipende dalla larghezza: al più una decina di secondi di cammino.
        line.forEach((f) => {
            f.speed = Math.max(1.1 * s + 0.3, (f.stopX - f.x) / 600);
            place(f);
        });
    }
    flock.forEach((f) => place(f));

    // Stella cometa: da in alto a sinistra fin sopra la capanna, poi resta e brilla.
    let comet = null;
    if (has('stella') && hut) {
        const { canvas, ctx } = cometCanvas();
        all.push(canvas);
        const from = { x: rand(w * 0.04, w * 0.18), y: Math.max(mobile ? 90 : 120, h * 0.16) };
        const to = { x: hutLeft + hutW / 2, y: h - hutH - (mobile ? 34 : 56) };
        const ctrl = { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - h * 0.12 };
        comet = { canvas, ctx, from, to, ctrl, t: 0, delay: 40, trail: [], sparks: [], beam: 0, done: false };
    }

    const baby = hut?.querySelector('.x-baby');
    const light = hut?.querySelector('.x-light');
    let clock = 0;
    let hold = withHut ? 480 : 0;
    let fade = 0;
    const sheepOnly = !withHut;
    const sheepTime = 1300;

    const posOnCurve = (c, t) => ({
        x: (1 - t) * (1 - t) * c.from.x + 2 * t * (1 - t) * c.ctrl.x + t * t * c.to.x,
        y: (1 - t) * (1 - t) * c.from.y + 2 * t * (1 - t) * c.ctrl.y + t * t * c.to.y,
    });

    function updateSheep(f, dt, leaving) {
        if (f.jump > 0) f.jump = Math.max(0, f.jump - dt / 40);
        const hop = f.jump > 0 ? Math.sin(f.jump * Math.PI) * 18 * s : 0;

        if (leaving && f.mode !== 'exit') {
            f.mode = 'exit';
            f.dir = f.x + f.w / 2 < w / 2 ? -1 : 1;
            if (f.head) f.head.style.transform = '';
        }

        if (f.mode === 'walk' || f.mode === 'exit') {
            const goal = f.mode === 'exit' ? (f.dir > 0 ? w + 20 : -f.w - 20) : f.target;
            f.dir = goal > f.x ? 1 : -1;
            const v = 0.75 * (s + 0.2) * dt;
            f.x += f.dir * Math.min(v, Math.abs(goal - f.x));
            const bob = stepLegs(f, dt, 0.2, 20) * 1.5;
            place(f, bob + hop);
            if (f.mode === 'walk' && Math.abs(goal - f.x) < 1) {
                f.mode = Math.random() < 0.7 ? 'graze' : 'pause';
                f.timer = f.mode === 'graze' ? rand(150, 260) : rand(50, 110);
                standLegs(f);
            }

            return f.mode !== 'exit' || (f.x > -f.w - 10 && f.x < w + 10);
        }

        // Ferma: bruca (testa giù, mastica e stacca un ciuffo di neve) o si guarda intorno.
        f.timer -= dt;
        f.clock += dt;
        if (f.mode === 'graze' && f.head) {
            const down = clamp(Math.min(f.clock * 0.04, f.timer * 0.04), 0, 1);
            const chew = down > 0.9 ? Math.sin(f.clock * 0.5) * 4 : 0;
            f.head.style.transform = `translate(${2 * down}px, ${9 * down}px) rotate(${55 * down + chew}deg)`;
            if (down > 0.9 && Math.random() < 0.025 * dt) snowBite(f);
        }
        place(f, hop);
        if (f.timer <= 0) {
            if (f.head) f.head.style.transform = '';
            f.mode = 'walk';
            f.clock = 0;
            // Prossima meta: non troppo vicina, dentro l'area concessa.
            let target = rand(f.area[0], f.area[1]);
            if (Math.abs(target - f.x) < 60 * s) target = clamp(f.x + (Math.random() < 0.5 ? -1 : 1) * rand(80, 200) * s, f.area[0], f.area[1]);
            f.target = target;
        }

        return true;
    }

    // Un ciuffetto di neve che si stacca davanti al muso della pecorella.
    function snowBite(f) {
        const mouthX = f.dir > 0 ? f.x + f.w * 0.78 : f.x + f.w * 0.22;
        for (let i = 0; i < 3; i++) {
            const puff = document.createElement('div');
            puff.className = 'ts-attore ts-presepe';
            const size = rand(2.5, 4.5) * (s + 0.3);
            puff.style.cssText = `position:fixed;left:${mouthX + rand(-4, 4)}px;top:${f.y - 4}px;width:${size}px;height:${size}px;border-radius:50%;background:#f4f7fb;z-index:38;pointer-events:none`;
            document.body.appendChild(puff);
            all.push(puff);
            puff.animate?.([{ transform: 'translate(0,0)', opacity: 1 }, { transform: `translate(${rand(-8, 8)}px, ${rand(-14, -6)}px)`, opacity: 0 }], { duration: rand(500, 800), easing: 'ease-out' }).finished.then(() => puff.remove(), () => puff.remove());
        }
    }

    function updateComet(c, dt) {
        const { ctx } = c;
        ctx.clearRect(0, 0, w, h);
        if (c.delay > 0) {
            c.delay -= dt;

            return;
        }
        if (!c.done) {
            c.t = Math.min(1, c.t + dt / 420);
            if (c.t >= 1) c.done = true;
        }
        const p = posOnCurve(c, easeInOut(c.t));
        c.trail.push(p);
        // Arrivata, la coda si ritira piano piano.
        const maxTrail = c.done ? Math.max(0, c.trail.length - 1) : 46;
        while (c.trail.length > maxTrail) c.trail.shift();
        if (!c.done && Math.random() < 0.7 * dt) {
            c.sparks.push({ x: p.x + rand(-4, 4), y: p.y + rand(-4, 4), vx: rand(-0.3, 0.3), vy: rand(-0.1, 0.5), life: rand(40, 70), max: 70 });
        }

        ctx.globalCompositeOperation = 'lighter';

        // Fascio di luce che scende sulla capanna.
        if (c.done) c.beam = Math.min(1, c.beam + dt / 90);
        if (c.beam > 0) {
            const top = h - hutH + 24 * s;
            const grad = ctx.createLinearGradient(0, p.y, 0, top + 60 * s);
            grad.addColorStop(0, `rgba(255,226,150,${0.26 * c.beam})`);
            grad.addColorStop(1, 'rgba(255,226,150,0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(p.x - 4, p.y);
            ctx.lineTo(p.x + 4, p.y);
            ctx.lineTo(hutLeft + hutW * 0.8, top + 60 * s);
            ctx.lineTo(hutLeft + hutW * 0.2, top + 60 * s);
            ctx.closePath();
            ctx.fill();
        }

        // Coda: segmenti sempre più sottili e trasparenti verso il fondo.
        ctx.lineCap = 'round';
        for (let i = 1; i < c.trail.length; i++) {
            const k = i / c.trail.length;
            ctx.strokeStyle = `rgba(255,${200 + 40 * k},${120 + 90 * k},${0.5 * k})`;
            ctx.lineWidth = (1 + 9 * k) * (s + 0.2);
            ctx.beginPath();
            ctx.moveTo(c.trail[i - 1].x, c.trail[i - 1].y);
            ctx.lineTo(c.trail[i].x, c.trail[i].y);
            ctx.stroke();
        }

        for (let i = c.sparks.length - 1; i >= 0; i--) {
            const sp = c.sparks[i];
            sp.x += sp.vx * dt;
            sp.y += sp.vy * dt;
            sp.life -= dt;
            ctx.fillStyle = `rgba(255,236,190,${Math.max(0, sp.life / sp.max)})`;
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, 1.6, 0, Math.PI * 2);
            ctx.fill();
            if (sp.life <= 0) c.sparks.splice(i, 1);
        }

        const twinkle = c.done ? 1 + Math.sin(clock * 0.08) * 0.12 : 1;
        drawStar(ctx, p.x, p.y, 9 * (s + 0.25) * twinkle, clock * 0.004, 1);
        ctx.globalCompositeOperation = 'source-over';
    }

    try {
        await frames(stage, gen, (dt) => {
            clock += dt;
            const leaving = sheepOnly && clock > sheepTime;
            let sheepIn = false;
            flock.forEach((f) => {
                if (f.gone) return;
                if (updateSheep(f, dt, leaving)) sheepIn = true;
                else {
                    f.gone = true;
                    f.el.style.display = 'none';
                }
            });

            let walking = false;
            line.forEach((f) => {
                if (f.delay > 0) {
                    f.delay -= dt;
                    walking = true;

                    return;
                }
                if (!f.arrived) {
                    f.x = Math.min(f.stopX, f.x + f.speed * dt);
                    const bob = stepLegs(f, dt, 0.17, 18, f.feet) * 2;
                    place(f, bob);
                    walking = true;
                    if (f.x >= f.stopX) {
                        f.arrived = true;
                        f.bow = 0;
                        standLegs(f);
                        place(f);
                    }
                } else if (f.body && f.bow < 1) {
                    // Arrivati, un piccolo inchino davanti alla capanna.
                    f.bow = Math.min(1, f.bow + dt / 70);
                    f.body.style.transform = `rotate(${Math.sin(f.bow * Math.PI) * 9}deg)`;
                }
            });

            if (comet) updateComet(comet, dt);
            const cometDone = !comet || comet.done;
            if (light) light.style.opacity = String(0.35 + (comet ? comet.beam : 1) * 0.55);
            if (baby) baby.style.opacity = String(0.85 + Math.sin(clock * 0.06) * 0.15);

            if (sheepOnly) {
                if (!leaving || sheepIn) return true;
                if (!fade) ground.style.opacity = '0';
                fade += dt;

                return fade < 60;
            }

            if (walking || !cometDone || clock < 120) return true;
            if (hold > 0) {
                hold -= dt;

                return true;
            }
            // Fine: tutto sfuma insieme.
            if (!fade) {
                all.forEach((el) => {
                    el.style.transition = 'opacity 1.2s';
                    el.style.opacity = '0';
                });
            }
            fade += dt;

            return fade < 75;
        });
    } finally {
        all.forEach((el) => el.remove());
    }
}
