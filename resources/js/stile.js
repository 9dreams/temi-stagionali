// Stile del tema, messo nella pagina dal JavaScript: il sito non deve importare CSS.
// Il bottoncino si adatta al sito con le variabili --ts-bottone-*.

const CSS = `
.ts-bottone {
    position: fixed; bottom: calc(1rem + var(--ts-fondo, 0px)); left: calc(1rem + var(--ts-sinistra, 0px)); z-index: 36;
    display: inline-flex; align-items: center; justify-content: center;
    box-sizing: border-box; width: 2.25rem; height: 2.25rem; margin: 0; padding: 0;
    border: 1px solid var(--ts-bottone-bordo, rgb(255 255 255 / 0.15)); border-radius: 999px;
    background: var(--ts-bottone-sfondo, rgb(20 24 32 / 0.8)); color: var(--ts-bottone-colore, #fff);
    box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.4), 0 4px 6px -4px rgb(0 0 0 / 0.4);
    backdrop-filter: blur(8px); opacity: 0.6; cursor: pointer;
    transition: opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1);
}
.ts-bottone:hover, .ts-bottone:focus-visible { opacity: 1; }
.ts-bottone.is-off { color: var(--ts-bottone-spento, rgb(255 255 255 / 0.4)); }

/* Con la neve posata le cornici non si spostano al passaggio del mouse, altrimenti la neve
   resterebbe dov'era. Si azzerano anche le variabili con cui Tailwind 4 sposta gli elementi. */
.ts-neve-attiva main :is(a, button):hover, .ts-neve-attiva [data-neve]:hover {
    --tw-translate-x: 0 !important;
    --tw-translate-y: 0 !important;
    translate: 0 0 !important;
    transform: none !important;
}
`;

export function applicaStile() {
    if (document.getElementById('ts-stile')) return;
    const style = document.createElement('style');
    style.id = 'ts-stile';
    style.textContent = CSS;
    // In testa, così a parità di peso vince il CSS del sito.
    document.head.prepend(style);
}
