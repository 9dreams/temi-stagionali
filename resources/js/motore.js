// Temi stagionali: un canvas fisso sopra la pagina (senza intercettare i click) con
// poche particelle lente. Il tema arriva da <div id="tema-stagionale" data-tema="…">,
// messo dal componente Blade <x-tema-stagionale>; lo avvia tema.js. Regole per non dare fastidio:
// - nulla se il sistema chiede movimento ridotto (prefers-reduced-motion);
// - poche particelle, ancora meno su telefono;
// - un bottoncino in basso a sinistra spegne/riaccende, scelta ricordata nel browser;
// - requestAnimationFrame si ferma da solo quando la scheda non è visibile.
//
// Un tema nuovo = una voce in Temi::TEMI (PHP) + un preset qui sotto.

import { misuraPalco, togliPalco } from './palco.js';
import { applicaStile } from './stile.js';

const STORAGE_KEY = 'temi-stagionali-spenti';
const OLD_STORAGE_KEY = 'cdb-effetti-spenti'; // il tema è nato nel sito del Cinema Don Bosco

const rand = (min, max) => min + Math.random() * (max - min);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

// Particelle che cadono dall'alto e oscillano di lato.
function falling({ count, mobile, size, speed, sway, colors, draw, spin = 0, accumulate = false }) {
    return {
        accumulate,
        count,
        mobile,
        create(w, h, initial) {
            const r = rand(size[0], size[1]);
            const depth = (r - size[0]) / (size[1] - size[0] || 1); // più grandi = più vicine = più veloci

            return {
                x: rand(0, w),
                y: initial ? rand(-h * 0.1, h) : rand(-40, -10),
                r,
                vy: speed[0] + (speed[1] - speed[0]) * depth * rand(0.8, 1.2),
                swayAmp: rand(sway[0], sway[1]),
                swayFreq: rand(0.004, 0.012),
                phase: rand(0, Math.PI * 2),
                angle: rand(0, Math.PI * 2),
                spin: rand(-spin, spin),
                color: pick(colors),
                alpha: rand(0.45, 0.9),
            };
        },
        step(p, dt, t, w, h) {
            p.y += p.vy * dt;
            p.x += Math.sin(t * p.swayFreq + p.phase) * p.swayAmp * dt;
            p.angle += p.spin * dt;

            return p.y < h + 40 && p.x > -60 && p.x < w + 60;
        },
        draw,
    };
}

// Neve: puntini sfumati, bianchi sui siti scuri e azzurrini su quelli chiari.
const snowflakes = (color, boost = 1) =>
    falling({
        accumulate: true,
        count: 55,
        mobile: 26,
        size: [1, 3.4],
        speed: [0.35, 1.05],
        sway: [0.15, 0.5],
        colors: [color],
        draw(ctx, p) {
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2);
            g.addColorStop(0, `rgba(${p.color},${Math.min(1, p.alpha * boost)})`);
            g.addColorStop(0.45, `rgba(${p.color},${Math.min(1, p.alpha * 0.55 * boost)})`);
            g.addColorStop(1, `rgba(${p.color},0)`);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * 2, 0, Math.PI * 2);
            ctx.fill();
        },
    });

const PRESETS = {
    christmas: snowflakes('255,255,255'),
    christmasLight: snowflakes('132,166,206', 1.35),

    // Pasqua: petali pastello che ruotano piano.
    easter: falling({
        count: 18,
        mobile: 10,
        size: [3.5, 6.5],
        speed: [0.35, 0.75],
        sway: [0.3, 0.8],
        spin: 0.02,
        colors: ['247,183,206', '214,190,247', '255,226,140', '178,232,200', '255,255,255'],
        draw(ctx, p) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);
            ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.cos(p.angle * 1.7)));
            ctx.fillStyle = `rgba(${p.color},${p.alpha * 0.8})`;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.r, p.r * 0.62, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        },
    }),

    // Halloween: foglie arancio/ruggine che volteggiano.
    halloween: falling({
        count: 14,
        mobile: 8,
        size: [5, 9],
        speed: [0.45, 0.95],
        sway: [0.4, 1],
        spin: 0.025,
        colors: ['230,126,34', '211,84,0', '192,57,43', '243,156,18', '160,82,45'],
        draw(ctx, p) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);
            ctx.scale(Math.cos(p.angle * 1.3), 1); // si gira mentre cade
            ctx.fillStyle = `rgba(${p.color},${p.alpha * 0.85})`;
            ctx.beginPath();
            ctx.moveTo(0, -p.r);
            ctx.quadraticCurveTo(p.r * 0.9, -p.r * 0.2, 0, p.r);
            ctx.quadraticCurveTo(-p.r * 0.9, -p.r * 0.2, 0, -p.r);
            ctx.fill();
            ctx.strokeStyle = `rgba(80,30,10,${p.alpha * 0.5})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(0, -p.r * 0.85);
            ctx.lineTo(0, p.r * 1.25);
            ctx.stroke();
            ctx.restore();
        },
    }),

    // Estate: bolle di luce dorata che salgono e si spengono.
    summer: {
        count: 14,
        mobile: 8,
        create(w, h, initial) {
            return {
                x: rand(0, w),
                y: initial ? rand(0, h) : h + rand(10, 60),
                r: rand(8, 22),
                vy: -rand(0.12, 0.32),
                phase: rand(0, Math.PI * 2),
                color: pick(['229,200,150', '247,183,49', '255,236,179']),
                alpha: rand(0.07, 0.16),
            };
        },
        step(p, dt, t) {
            p.y += p.vy * dt;
            p.x += Math.sin(t * 0.005 + p.phase) * 0.15 * dt;

            return p.y > -40;
        },
        draw(ctx, p, t, w, h) {
            const fade = Math.min(1, p.y / (h * 0.25)); // sparisce salendo verso l'alto
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
            g.addColorStop(0, `rgba(${p.color},${p.alpha * fade})`);
            g.addColorStop(0.7, `rgba(${p.color},${p.alpha * 0.6 * fade})`);
            g.addColorStop(1, `rgba(${p.color},0)`);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
        },
    },

    // Festival del cinema: scintille a quattro punte che si accendono e si spengono.
    festival: {
        count: 24,
        mobile: 12,
        create(w, h) {
            return {
                x: rand(0, w),
                y: rand(0, h),
                r: rand(2.5, 6),
                life: 0,
                duration: rand(140, 320),
                vy: -rand(0.03, 0.12),
                color: pick(['211,169,95', '229,200,150', '255,255,255']),
            };
        },
        step(p, dt) {
            p.life += dt;
            p.y += p.vy * dt;

            return p.life < p.duration;
        },
        draw(ctx, p) {
            const a = Math.sin((p.life / p.duration) * Math.PI) * 0.85;
            const r = p.r;
            ctx.fillStyle = `rgba(${p.color},${a})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y - r);
            ctx.quadraticCurveTo(p.x, p.y, p.x + r, p.y);
            ctx.quadraticCurveTo(p.x, p.y, p.x, p.y + r);
            ctx.quadraticCurveTo(p.x, p.y, p.x - r, p.y);
            ctx.quadraticCurveTo(p.x, p.y, p.x, p.y - r);
            ctx.fill();
        },
    },
};

// Neve che si posa: sugli elementi con data-neve (cornici: locandine, riquadri, bottoni)
// o data-neve="testo" (sopra le righe dei titoli grandi) i fiocchi che toccano il bordo
// superiore si fermano e alzano una cresta bianca, a "colonne" di BIN px, che cresce fino a
// un massimo e si assottiglia verso gli angoli. Resta sull'elemento anche scorrendo la
// pagina; un ridimensionamento che cambia la larghezza lo azzera.
// Le altre cornici sono selettori CSS scelti dal sito (config "cornici" → data-cornici).
function snowTargets(root) {
    let extra = [];
    try {
        extra = JSON.parse(root.dataset.cornici || '[]');
    } catch {
        // Attributo scritto a mano e non valido: restano gli elementi con data-neve.
    }

    return ['[data-neve]', ...extra]
        .filter((selector) => {
            // Un selettore sbagliato non deve fermare la neve su tutti gli altri.
            try {
                document.querySelector(selector);

                return true;
            } catch {
                console.warn(`Tema stagionale: selettore non valido nelle cornici: ${selector}`);

                return false;
            }
        })
        .join(',');
}

// Colori della neve posata, dall'alto verso il bordo: bianca sui siti scuri, azzurrina e
// con un filo di contorno su quelli chiari, dove il bianco non si vedrebbe.
const SNOW_COLORS = {
    scuro: { crest: ['rgba(255,255,255,0.96)', 'rgba(222,233,245,0.9)'], pile: ['rgba(255,255,255,0.98)', 'rgba(214,227,242,0.95)'], chunk: '#fff,#d6e3f2', line: null },
    chiaro: { crest: ['rgba(244,249,255,0.98)', 'rgba(186,207,232,0.96)'], pile: ['rgba(244,249,255,0.98)', 'rgba(176,199,227,0.97)'], chunk: '#f4f9ff,#b0c7e3', line: 'rgba(128,158,196,0.75)' },
};

function createSnowLedges(speed, targets, colors) {
    const BIN = 3;
    const PAD = 90; // margine orizzontale dei canvas, per i mucchi che sporgono dai lati
    const ABOVE = 24; // spazio sopra il bordo (cresta max 7 px, mucchi max 16 px)
    const ledges = new Map(); // chiave: elemento + riga
    const keys = new WeakMap();
    const capsCache = new Map();
    let present = [];
    let dirty = true;
    let lastScan = 0;
    let sx = 0;
    let sy = 0;

    // La neve posata non sta sul canvas fisso dei fiocchi ma in piccoli canvas dentro uno
    // strato assoluto nella pagina: scorrono insieme al contenuto, senza il fotogramma di
    // ritardo che avrebbe un disegno fatto a ogni scroll.
    const layer = document.createElement('div');
    layer.setAttribute('aria-hidden', 'true');
    layer.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:0;overflow:hidden;pointer-events:none;z-index:35';
    document.body.appendChild(layer);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Il contenuto che cambia altezza (immagini caricate, "Dettaglio prezzi" aperto) sposta le cornici.
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(() => (dirty = true)) : null;
    observer?.observe(document.body);

    const keyOf = (el, line) => {
        if (!keys.has(el)) keys.set(el, Math.random().toString(36).slice(2));

        return keys.get(el) + ':' + line;
    };

    function rectsFor(el) {
        if (el.dataset.neve === 'testo') {
            // Una mensola per ogni riga del testo, all'altezza delle maiuscole.
            const range = document.createRange();
            range.selectNodeContents(el);
            const lines = [];
            for (const r of range.getClientRects()) {
                if (r.width < 8) continue;
                const last = lines[lines.length - 1];
                if (last && Math.abs(last.top - r.top) < 4) {
                    last.left = Math.min(last.left, r.left);
                    last.right = Math.max(last.right, r.right);
                } else {
                    lines.push({ left: r.left, right: r.right, top: r.top, height: r.height });
                }
            }

            const capsTop = capsOffset(el);

            return lines.map((r) => ({ left: r.left + 2, right: r.right - 2, top: r.top + r.height * capsTop, taper: 6, max: 5 }));
        }

        const r = el.getBoundingClientRect();
        // Sugli angoli arrotondati la neve non regge: solo la parte piatta del bordo
        // (un po' dentro la curva), così sui bottoni a pillola non esce dai lati.
        const limit = Math.min(r.height, r.width) / 2;
        const [topLeft, topRight] = cornerRadii(el, r);
        const radiusLeft = Math.min(topLeft, limit);
        const radiusRight = Math.min(topRight, limit);
        const left = r.left + radiusLeft * 0.72;
        const right = r.right - radiusRight * 0.72;

        return [{ left, right, top: r.top, radii: [radiusLeft, radiusRight], taper: Math.max(5, Math.max(radiusLeft, radiusRight) * 0.35), max: Math.min(7, 3 + (right - left) / 60) }];
    }

    // Dove cominciano le maiuscole, in frazione dell'altezza della riga: dipende dal carattere.
    // Un soffio più in alto (0,01), così la neve appoggia sulle lettere senza coprirle.
    function capsOffset(el) {
        const style = getComputedStyle(el);
        const font = `${style.fontStyle} ${style.fontWeight} 100px ${style.fontFamily}`;
        if (!capsCache.has(font)) {
            const ctx = document.createElement('canvas').getContext('2d');
            ctx.font = font;
            const m = ctx.measureText('H');
            const height = m.fontBoundingBoxAscent + m.fontBoundingBoxDescent;
            const offset = height ? (m.fontBoundingBoxAscent - m.actualBoundingBoxAscent) / height - 0.01 : 0.27;
            // Finché il carattere si sta scaricando la misura è quella del sostituto: non si ricorda.
            if (document.fonts?.status === 'loading') return offset;
            capsCache.set(font, offset);
        }

        return capsCache.get(font);
    }

    // Raggi degli angoli in alto. Se l'elemento non li ha suoi ma sta in un contenitore che
    // lo ritaglia con gli angoli arrotondati (la locandina dentro il suo link), valgono quelli.
    function cornerRadii(el, rect) {
        let node = el;
        for (let depth = 0; node && depth < 3; depth++, node = node.parentElement) {
            const style = getComputedStyle(node);
            const radii = [parseFloat(style.borderTopLeftRadius) || 0, parseFloat(style.borderTopRightRadius) || 0];
            if (radii[0] || radii[1]) {
                if (node === el) return radii;
                const box = node.getBoundingClientRect();
                const clips = style.overflow !== 'visible' || style.overflowX !== 'visible';
                // Conta solo se il contenitore ha lo stesso bordo superiore e gli stessi lati.
                if (clips && Math.abs(box.top - rect.top) < 2 && Math.abs(box.left - rect.left) < 2 && Math.abs(box.right - rect.right) < 2) return radii;
            }
        }

        return [0, 0];
    }

    function createLedge(r, width) {
        const bins = Math.ceil(width / BIN);
        // Altezza massima un po' irregolare, fissa per colonna: la cresta non è un righello.
        const cap = Float32Array.from({ length: bins }, (_, i) => {
            const edge = Math.min(i * BIN, width - i * BIN);
            const t = Math.min(1, edge / r.taper);
            const smooth = t * t * (3 - 2 * t);

            return r.max * smooth * (0.75 + 0.25 * Math.sin(i * 0.9 + bins) * Math.sin(i * 0.37));
        });
        const canvas = document.createElement('canvas');
        canvas.width = Math.round((width + PAD * 2) * dpr);
        canvas.height = Math.round((ABOVE + 2) * dpr);
        canvas.style.cssText = `position:absolute;width:${width + PAD * 2}px;height:${ABOVE + 2}px`;
        layer.appendChild(canvas);

        return { bins: new Float32Array(bins), cap, total: 0, mounds: [], pile: null, canvas, ctx: canvas.getContext('2d'), width, needsDraw: false };
    }

    function scan() {
        sx = window.scrollX;
        sy = window.scrollY;
        layer.style.height = `${document.documentElement.scrollHeight}px`;
        const seen = new Set();

        document.querySelectorAll(targets).forEach((el) => {
            // Niente neve su ciò che non si vede (tooltip, slide nascoste, bottoni trasparenti).
            if (typeof el.checkVisibility === 'function' && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return;
            rectsFor(el).forEach((r, line) => {
                const width = r.right - r.left;
                if (width < 20) return;

                const key = keyOf(el, line);
                let ledge = ledges.get(key);

                if (ledge && ledge.bins.length !== Math.ceil(width / BIN)) {
                    ledge.canvas.remove();
                    ledge = null;
                }
                if (!ledge) {
                    ledge = createLedge(r, width);
                    // I titoli del carousel cambiano ogni pochi secondi: niente spalatore lì sopra.
                    ledge.shovelable = el.tagName !== 'H1';
                    ledges.set(key, ledge);
                }

                // Coordinate della pagina: non cambiano scorrendo.
                const docLeft = r.left + sx;
                const docTop = r.top + sy;
                if (ledge.docLeft !== docLeft || ledge.docTop !== docTop) {
                    ledge.docLeft = docLeft;
                    ledge.docTop = docTop;
                    ledge.canvas.style.transform = `translate(${docLeft - PAD}px, ${docTop - ABOVE}px)`;
                }
                // Raggi degli angoli: il mucchio spinto fino in fondo ci scivola sopra (dropPile).
                ledge.radii = r.radii || [0, 0];
                ledge.canvas.style.display = 'block';
                seen.add(ledge);
            });
        });

        for (const ledge of ledges.values()) {
            if (!seen.has(ledge)) ledge.canvas.style.display = 'none';
        }
        present = [...seen];
    }

    // Mucchio di neve (quantità = somma delle altezze delle colonne): mezza ellisse con la
    // stessa area, alta al massimo 16 px e quindi più larga quando la neve è tanta.
    const moundShape = (amount) => {
        const height = Math.min(16, 1.4 * Math.sqrt(amount));

        return { height, half: Math.max(4, (amount * BIN) / (1.57 * height)) };
    };

    function deposit(ledge, x, amount) {
        const center = Math.floor(x / BIN);
        const weights = [0.25, 0.6, 1, 0.6, 0.25];
        weights.forEach((wgt, k) => {
            const i = center + k - 2;
            if (i < 0 || i >= ledge.bins.length) return;
            ledge.bins[i] = Math.min(ledge.cap[i], ledge.bins[i] + amount * wgt);
        });
        ledge.total += amount;
        ledge.needsDraw = true;
    }

    // Contorno del tracciato corrente, solo dove la neve c'è: non lungo il bordo (baseline).
    function outline(ctx, width, baseline) {
        if (!colors.line) return;
        const path = new Path2D();
        path.rect(0, 0, width, baseline - 0.7);
        ctx.save();
        ctx.strokeStyle = colors.line;
        ctx.lineWidth = 0.8;
        ctx.clip(path);
        ctx.stroke();
        ctx.restore();
    }

    function draw(ledge) {
        const { ctx, bins, width } = ledge;
        const left = PAD;
        const top = ABOVE;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width + PAD * 2, ABOVE + 2);

        ctx.beginPath();
        ctx.moveTo(left, top);
        let prevX = left;
        let prevY = top - bins[0];
        ctx.lineTo(prevX, prevY);
        for (let i = 1; i < bins.length; i++) {
            const x = left + i * BIN + BIN / 2;
            const y = top - bins[i];
            ctx.quadraticCurveTo(prevX, prevY, (prevX + x) / 2, (prevY + y) / 2);
            prevX = x;
            prevY = y;
        }
        ctx.lineTo(left + width, top - bins[bins.length - 1]);
        ctx.lineTo(left + width, top);
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, top - 8, 0, top + 1);
        grad.addColorStop(0, colors.crest[0]);
        grad.addColorStop(1, colors.crest[1]);
        ctx.fillStyle = grad;
        ctx.fill();
        outline(ctx, width + PAD * 2, top);

        const heaps = ledge.mounds.map((m) => ({ x: m.x, amount: m.amount }));
        if (ledge.pile && ledge.pile.amount > 1) {
            const { half } = moundShape(ledge.pile.amount);
            heaps.push({ x: ledge.pile.x + ledge.pile.dir * half * 0.55, amount: ledge.pile.amount });
        }
        for (const heap of heaps) {
            const shape = moundShape(heap.amount);
            const height = shape.height;
            // Il mucchio resta sulla parte piatta del bordo: mai sopra gli angoli arrotondati,
            // e non più largo del bordo stesso.
            const half = Math.min(shape.half, width / 2);
            const cx = Math.min(width - half, Math.max(half, heap.x));
            ctx.beginPath();
            ctx.ellipse(left + cx, top + 0.5, half, height, 0, Math.PI, Math.PI * 2);
            ctx.closePath();
            const g2 = ctx.createLinearGradient(0, top - height, 0, top + 1);
            g2.addColorStop(0, colors.pile[0]);
            g2.addColorStop(1, colors.pile[1]);
            ctx.fillStyle = g2;
            ctx.fill();
            outline(ctx, width + PAD * 2, top);
        }
        ledge.needsDraw = false;
    }

    const sum = (ledge) => ledge.bins.reduce((a, b) => a + b, 0);

    // Il mucchio arrivato in fondo al bordo: scivola fino al capo della mensola, gira
    // sull'angolo arrotondato seguendone la curva, si stacca e cade sbriciolandosi.
    // Disegnato su un suo canvas nello strato della pagina, come la neve posata.
    function dropPile(ledge, startX, amount, dir) {
        const shape = moundShape(amount);
        const height = shape.height;
        const half = Math.min(shape.half, ledge.width / 2);
        const w = Math.ceil(half * 2 + 2);
        const h = Math.ceil(height + 2);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        canvas.style.cssText = `position:absolute;left:0;top:0;width:${w}px;height:${h}px;transform-origin:50% 100%;will-change:transform,opacity`;
        const ctx = canvas.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.beginPath();
        ctx.ellipse(w / 2, h - 1, half, height, 0, Math.PI, Math.PI * 2);
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, h - 1 - height, 0, h);
        grad.addColorStop(0, colors.pile[0]);
        grad.addColorStop(1, colors.pile[1]);
        ctx.fillStyle = grad;
        ctx.fill();
        outline(ctx, w, h - 1);
        layer.appendChild(canvas);

        // Tutto in coordinate della mensola (y verso il basso dal bordo), fotografate ora.
        const ox = ledge.docLeft;
        const oy = ledge.docTop;
        const radius = dir > 0 ? ledge.radii[1] : ledge.radii[0];
        const edge = dir > 0 ? ledge.width : 0;
        // La mensola comincia al 28% del raggio dentro la curva (rectsFor): centro dell'arco.
        const arcX = edge - dir * 0.28 * radius;
        let phi = radius > 2 ? Math.asin(0.28) : 0;
        let phase = 'slide';
        let x = startX;
        let y = 0;
        let v = 0.5;
        let vx = 0;
        let vy = 0;
        let angle = 0;
        let spin = 0;
        let alpha = 1;
        let t = 0;
        let last = 0;
        const chunks = [];

        function detach() {
            phase = 'fall';
            vx = dir * v * Math.cos(phi);
            vy = v * Math.sin(phi);
            // Ruzzola piano: un blocco di neve, non una ruota.
            spin = dir * Math.min(0.07, Math.max(0.03, radius > 2 ? v / radius : 0.05));
        }

        function crumble() {
            const n = Math.round(Math.min(14, 5 + amount / 40));
            for (let i = 0; i < n; i++) {
                const u = (n > 1 ? i / (n - 1) - 0.5 : 0) * half * 1.6;
                const lift = -Math.random() * height * 0.7;
                const size = 2.5 + Math.random() * (2 + height * 0.4);
                const el = document.createElement('div');
                el.style.cssText = `position:absolute;left:0;top:0;width:${size}px;height:${size}px;border-radius:50%;background:radial-gradient(circle at 35% 35%,${colors.chunk});will-change:transform,opacity`;
                layer.appendChild(el);
                chunks.push({
                    el,
                    size,
                    x: x + u * Math.cos(angle) - lift * Math.sin(angle),
                    y: y + u * Math.sin(angle) + lift * Math.cos(angle),
                    vx: vx + (Math.random() - 0.5) * 1.4,
                    vy: vy - Math.random() * 1.3,
                    life: 55 + Math.random() * 30,
                });
            }
        }

        function frame(now) {
            const dt = last ? Math.min((now - last) / 16.67, 3) : 1;
            last = now;

            if (phase === 'slide') {
                v += 0.05 * dt;
                x += dir * v * dt;
                if (dir > 0 ? x >= edge : x <= edge) {
                    x = edge;
                    if (radius > 2) phase = 'arc';
                    else detach();
                }
            } else if (phase === 'arc') {
                // Sulla curva accelera, sempre di più man mano che la pendenza cresce.
                v += (0.03 + 0.3 * Math.sin(phi)) * dt;
                phi += (v / radius) * dt;
                x = arcX + dir * radius * Math.sin(phi);
                y = radius - radius * Math.cos(phi);
                angle = dir * phi;
                if (phi >= 1.15) detach();
            } else {
                t += dt;
                vy += 0.32 * dt;
                x += vx * dt;
                y += vy * dt;
                angle += spin * dt;
                if (t > 7 && !chunks.length) crumble();
                if (chunks.length) alpha = Math.max(0, alpha - 0.09 * dt);
            }

            canvas.style.opacity = String(alpha);
            canvas.style.transform = `translate(${ox + x - w / 2}px, ${oy + y - h + 1}px) rotate(${angle}rad)`;

            let alive = alpha > 0;
            for (const c of chunks) {
                c.vy += 0.32 * dt;
                c.vx *= 0.99;
                c.x += c.vx * dt;
                c.y += c.vy * dt;
                c.life -= dt;
                const fade = Math.max(0, Math.min(1, c.life / 25));
                c.el.style.opacity = String(fade);
                c.el.style.transform = `translate(${ox + c.x - c.size / 2}px, ${oy + c.y - c.size / 2}px)`;
                if (c.life > 0) alive = true;
            }

            if (alive || !chunks.length) {
                requestAnimationFrame(frame);
            } else {
                canvas.remove();
                chunks.forEach((c) => c.el.remove());
            }
        }

        requestAnimationFrame(frame);
    }

    return {
        BIN,
        moundShape,
        isVisible: (ledge) => present.includes(ledge),
        // Mensole su cui un orsetto può spalare: larghe, ben dentro lo schermo e con neve.
        candidates(w, h) {
            return present.filter((l) => {
                const top = l.docTop - window.scrollY;
                const left = l.docLeft - window.scrollX;

                return l.shovelable && l.width >= 150 && top > 130 && top < h - 60 && left > 10 && left + l.width < w - 10 && !l.pile && sum(l) > 50;
            });
        },
        // Spinge la neve: tutte le colonne fra la partenza e "front" (px dal bordo sinistro)
        // finiscono nel mucchio davanti alla pala; finish() lo fa scivolare giù dal bordo
        // (finish(false), o mensola non più visibile: resta lì come mucchio fermo).
        push(ledge, dir) {
            let reached = dir > 0 ? 0 : ledge.bins.length - 1;
            ledge.pile = { x: dir > 0 ? 0 : ledge.width, amount: 0, dir };

            return {
                // true = il mucchio è arrivato in fondo alla parte piatta: da lì comincia a
                // cadere e l'orsetto si deve fermare, altrimenti gli passerebbe sopra.
                advance(front) {
                    const target = Math.max(0, Math.min(ledge.bins.length - 1, Math.floor(front / BIN)));
                    while (dir > 0 ? reached <= target : reached >= target) {
                        ledge.pile.amount += ledge.bins[reached] * 0.92;
                        ledge.bins[reached] *= 0.08;
                        reached += dir;
                    }
                    ledge.pile.x = front;
                    ledge.needsDraw = true;
                    const half = Math.min(moundShape(ledge.pile.amount).half, ledge.width / 2);
                    const center = front + dir * half * 0.55;

                    return dir > 0 ? center >= ledge.width - half : center <= half;
                },
                finish(fall = true) {
                    // La neve rimasta sotto il mucchio, fino al capo, cade insieme a lui.
                    if (fall && ledge.pile) {
                        for (; reached >= 0 && reached < ledge.bins.length; reached += dir) {
                            ledge.pile.amount += ledge.bins[reached] * 0.92;
                            ledge.bins[reached] *= 0.08;
                        }
                    }
                    const pile = ledge.pile;
                    ledge.pile = null;
                    ledge.needsDraw = true;
                    if (!pile || pile.amount < 2) return;
                    const { half } = moundShape(pile.amount);
                    const x = pile.x + pile.dir * half * 0.55;
                    if (fall && present.includes(ledge)) {
                        // Parte da dove era disegnato (dentro la parte piatta, vedi draw()).
                        const drawnHalf = Math.min(half, ledge.width / 2);
                        dropPile(ledge, Math.min(ledge.width - drawnHalf, Math.max(drawnHalf, x)), pile.amount, pile.dir);

                        return;
                    }
                    const near = ledge.mounds.find((m) => Math.abs(m.x - x) < half);
                    if (near) near.amount = Math.min(900, near.amount + pile.amount);
                    else ledge.mounds.push({ x, amount: Math.min(900, pile.amount) });
                },
            };
        },
        markDirty() {
            dirty = true;
        },
        setVisible(value) {
            layer.style.display = value ? 'block' : 'none';
        },
        destroy() {
            observer?.disconnect();
            layer.remove();
            present = [];
        },
        update(now) {
            // Le cornici si ricontrollano solo quando la pagina cambia (e ogni mezzo secondo
            // per le slide del carousel): scorrere non richiede nulla.
            if (dirty || now - lastScan > 500) {
                scan();
                dirty = false;
                lastScan = now;
            }
        },
        // true = il fiocco si è posato (e va sostituito da uno nuovo in cima).
        land(p, prevY) {
            const bottom = p.y + p.r;
            const prevBottom = prevY + p.r;
            const scrollY = window.scrollY;
            const scrollX = window.scrollX;
            for (const ledge of present) {
                const top = ledge.docTop - scrollY;
                const x = p.x - (ledge.docLeft - scrollX);
                if (prevBottom <= top && bottom >= top && x >= 0 && x <= ledge.width && Math.random() < 0.55) {
                    deposit(ledge, x, p.r * 0.45 * speed);

                    return true;
                }
            }

            return false;
        },
        // Ridisegna solo le mensole cambiate.
        render() {
            for (const ledge of present) {
                if (ledge.needsDraw) draw(ledge);
            }
        },
    };
}

function readOff() {
    try {
        return [STORAGE_KEY, OLD_STORAGE_KEY].some((key) => localStorage.getItem(key) === '1');
    } catch {
        return false;
    }
}

function writeOff(off) {
    try {
        if (off) localStorage.setItem(STORAGE_KEY, '1');
        else [STORAGE_KEY, OLD_STORAGE_KEY].forEach((key) => localStorage.removeItem(key));
    } catch {
        // Senza storage la scelta vale solo per questa pagina.
    }
}

// Lo sfondo della pagina è chiaro? Si chiede al browser di dipingere il colore su un pixel,
// così va bene in qualunque formato (rgb, oklch…). Conta il colore, non le immagini di sfondo.
function isLightPage() {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#fff'; // senza sfondo il foglio è bianco
    ctx.fillRect(0, 0, 1, 1);
    for (const el of [document.documentElement, document.body]) {
        ctx.fillStyle = getComputedStyle(el).backgroundColor;
        ctx.fillRect(0, 0, 1, 1);
    }
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;

    return 0.299 * r + 0.587 * g + 0.114 * b > 150;
}

// Accende il tema descritto da root; restituisce come fermarlo, o null se non c'è nulla da fare.
export function start(root) {
    const theme = root.dataset.tema;

    if (!PRESETS[theme] || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

    const background = SNOW_COLORS[root.dataset.sfondo] ? root.dataset.sfondo : isLightPage() ? 'chiaro' : 'scuro';
    const preset = (background === 'chiaro' && PRESETS[`${theme}Light`]) || PRESETS[theme];
    const listening = new AbortController();
    let destroyed = false;
    applicaStile();

    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:35';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ts-bottone';
    button.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="18" height="18" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z"/></svg>';
    document.body.appendChild(button);

    let w = 0;
    let h = 0;
    let particles = [];
    let off = readOff();
    let frame = null;
    let last = 0;
    let t = 0;

    const target = () => (w < 768 ? preset.mobile : preset.count);

    // Velocità di accumulo: 1 lenta, 3 normale, 6 veloce.
    const snow = preset.accumulate ? createSnowLedges(Number(root.dataset.neveVelocita) || 3, snowTargets(root), SNOW_COLORS[background]) : null;

    // Con la neve posata niente cornici che si spostano al passaggio del mouse (vedi stile.js).
    if (snow) document.documentElement.classList.add('ts-neve-attiva');

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth;
        h = window.innerHeight;
        misuraPalco(); // il bottoncino sta fuori dalle barre fisse
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        while (particles.length < target()) particles.push(preset.create(w, h, true));
        particles.length = Math.min(particles.length, target());
    }

    function tick(now) {
        // dt in "fotogrammi a 60 fps", limitato per non far saltare le particelle dopo una pausa.
        const dt = last ? Math.min((now - last) / 16.67, 3) : 1;
        last = now;
        t += dt;

        ctx.clearRect(0, 0, w, h);

        snow?.update(now);

        particles = particles.map((p) => {
            const prevY = p.y;

            if (!preset.step(p, dt, t, w, h) || snow?.land(p, prevY)) return preset.create(w, h, false);

            return p;
        });
        snow?.render();
        particles.forEach((p) => preset.draw(ctx, p, t, w, h));

        frame = requestAnimationFrame(tick);
    }

    // Attrazioni di Natale (data-numeri), una alla volta in
    // scena: "stage" è condiviso fra orsetti e gli altri numeri. Seguono il bottoncino.
    const stage = { busy: false, enabled: !off, gen: 0, light: background === 'chiaro' };
    const numbers = (root.dataset.numeri || '').split(' ').filter(Boolean);
    const forced = root.dataset.numero || '';
    let bears = null;
    let extras = null;

    if (root.dataset.tema === 'christmas' && numbers.includes('orsetti')) {
        import('./orsetti.js').then(({ startBears }) => {
            if (destroyed) return;
            bears = startBears(snow, stage, forced === 'orsetti');
            bears.setEnabled(!off);
        }).catch(() => {}); // file non raggiungibile: resta la neve
    }

    const others = numbers.filter((n) => n !== 'orsetti');
    if (root.dataset.tema === 'christmas' && others.length) {
        import('./natale.js').then(({ startChristmasExtras }) => {
            if (destroyed) return;
            extras = startChristmasExtras(others, stage, forced !== 'orsetti' ? forced : '');
            extras.setEnabled(!off);
        }).catch(() => {});
    }

    function apply() {
        button.setAttribute('aria-pressed', off ? 'false' : 'true');
        button.setAttribute('aria-label', off ? 'Accendi gli effetti a tema' : 'Spegni gli effetti a tema');
        button.title = button.getAttribute('aria-label');
        button.classList.toggle('is-off', off);
        canvas.style.display = off ? 'none' : 'block';
        snow?.setVisible(!off);
        stage.enabled = !off;
        if (off) {
            // Chi è in scena se ne va: i numeri in corso vedono cambiare "gen" e si fermano.
            stage.gen++;
            stage.busy = false;
        }
        bears?.setEnabled(!off);
        extras?.setEnabled(!off);

        if (off && frame) {
            cancelAnimationFrame(frame);
            frame = null;
        } else if (!off && !frame) {
            last = 0;
            frame = requestAnimationFrame(tick);
        }
    }

    button.addEventListener('click', () => {
        off = !off;
        writeOff(off);
        apply();
    });

    window.addEventListener('resize', resize, { passive: true, signal: listening.signal });
    if (snow) {
        window.addEventListener('resize', () => snow.markDirty(), { passive: true, signal: listening.signal });
    }
    resize();
    apply();

    return {
        // Per le prove dalla console: temaStagionale.mostra('slitta'), mostra('presepe', 'magi'),
        // mostra('spalatore'); senza nome, l'elenco di ciò che si può chiedere.
        mostra(name, upTo) {
            if (bears?.scenes.includes(name)) return bears.showNow(name);
            if (extras?.numbers.includes(name)) return extras.showNow(name, upTo);

            return [...(bears?.scenes ?? []), ...(extras?.numbers ?? [])];
        },
        // Spegne tutto e toglie ogni traccia dalla pagina (cambio pagina con wire:navigate).
        destroy() {
            destroyed = true;
            listening.abort();
            if (frame) cancelAnimationFrame(frame);
            frame = null;
            stage.enabled = false;
            stage.gen++;
            bears?.setEnabled(false);
            extras?.setEnabled(false);
            extras?.destroy();
            snow?.destroy();
            togliPalco();
            canvas.remove();
            button.remove();
            document.documentElement.classList.remove('ts-neve-attiva');
        },
    };
}
