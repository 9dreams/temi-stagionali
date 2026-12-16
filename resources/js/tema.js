// Punto d'ingresso, caricato dal componente Blade <x-tema-stagionale>: accende il tema
// descritto da <div id="tema-stagionale"> e lo segue nei cambi di pagina di Livewire
// (wire:navigate sostituisce il body senza rieseguire questo file).

import { start } from './motore.js';

let root = null;
let running = null;

function boot() {
    const found = document.getElementById('tema-stagionale');
    if (found === root) return;

    running?.destroy();
    root = found;
    running = root ? start(root) : null;
    window.temaStagionale = running;
}

document.addEventListener('livewire:navigated', boot);
boot();
