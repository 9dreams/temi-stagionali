// Il palco: il riquadro della finestra dove recitano i personaggi. Di solito è tutta la
// finestra; se il sito ha barre fisse (navigazione in basso sul telefono, menu a sinistra)
// segnate con data-barra, finisce dove cominciano loro, così nessuno resta nascosto dietro.
//
// Il transform fa sì che i figli position:fixed si misurino dal palco e non dalla finestra:
// chi recita usa larghezza e altezza restituite da misuraPalco() e non sa delle barre.

const palco = document.createElement('div');
palco.className = 'ts-palco';
palco.setAttribute('aria-hidden', 'true');
palco.style.cssText = 'position:fixed;inset:0;z-index:36;overflow:hidden;pointer-events:none;transform:translate(0,0)';

export function salePalco(el) {
    if (!palco.isConnected) document.body.appendChild(palco);
    palco.appendChild(el);
}

export function togliPalco() {
    palco.remove();
    ['--ts-fondo', '--ts-sinistra'].forEach((nome) => document.documentElement.style.removeProperty(nome));
}

// Larghezza e altezza del palco, e quanto tolgono le barre (left, bottom). Si richiama
// all'inizio di ogni numero: le barre cambiano con la larghezza della finestra.
export function misuraPalco() {
    let left = 0;
    let bottom = 0;

    document.querySelectorAll('[data-barra]').forEach((barra) => {
        const r = barra.getBoundingClientRect();
        if (!r.width || !r.height) return; // nascosta a questa larghezza
        if (r.width >= r.height) {
            if (r.bottom > window.innerHeight - 40) bottom = Math.max(bottom, window.innerHeight - r.top);
        } else if (r.left < 40) {
            left = Math.max(left, r.right);
        }
    });

    left = Math.round(left);
    bottom = Math.round(bottom);
    palco.style.left = `${left}px`;
    palco.style.bottom = `${bottom}px`;
    // Anche il bottoncino si sposta (stile.js).
    document.documentElement.style.setProperty('--ts-sinistra', `${left}px`);
    document.documentElement.style.setProperty('--ts-fondo', `${bottom}px`);

    return { w: window.innerWidth - left, h: window.innerHeight - bottom, left, bottom };
}
