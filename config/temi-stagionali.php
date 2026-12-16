<?php

return [

    /*
     * Tema da mostrare: christmas, easter, halloween, summer, festival. Vuoto = nessuno.
     * Nel periodo qui sotto si accende e si spegne da solo.
     */
    'tema' => env('TEMA_STAGIONALE', 'christmas'),

    /*
     * Periodo in cui il tema è acceso, ogni anno, giorni compresi (gg/mm). Può passare
     * da un anno all'altro. Un estremo vuoto = nessun limite: il tema resta sempre acceso.
     */
    'dal' => env('TEMA_STAGIONALE_DAL', '01/12'),
    'al' => env('TEMA_STAGIONALE_AL', '06/01'),

    /*
     * Attrazioni del tema Natale: giorno (gg/mm) da cui compaiono, oppure false per
     * spegnerle. Quelle tolte dall'elenco usano la data predefinita (vedi Temi::ATTRAZIONI).
     */
    'attrazioni' => [
        'orsetti' => '07/12',
        'slitta' => '14/12',
        'babbo' => '21/12',
        'fuochi' => '28/12',
        'befana' => '04/01',

        // Presepe: una scena sola, che si arricchisce a ogni tappa.
        'pecore' => '04/12',
        'stella' => '11/12',
        'pastori' => '18/12',
        'gesu' => '25/12',
        'magi' => '01/01',
    ],

    /*
     * Dove si posa la neve: selettori CSS dei riquadri e dei bottoni del sito, per esempio
     * '.card' o 'main .btn'. Si posa sempre anche sugli elementi con l'attributo data-neve
     * (data-neve="testo" sui titoli: la neve segue le righe del testo).
     */
    'cornici' => [],

    /* Quanto in fretta si accumula la neve: 1 lenta, 3 normale, 6 veloce. */
    'velocita_neve' => 3,

    /*
     * Sfondo del sito: scuro (neve bianca), chiaro (neve azzurrina, altrimenti non si
     * vedrebbe) o auto, che lo capisce dal colore di sfondo della pagina.
     */
    'sfondo' => 'auto',

    /*
     * Anteprima dall'indirizzo, senza guardare le date: ?tema=christmas e, per far partire
     * subito un'attrazione, &numero=slitta. Di norma solo in locale.
     */
    'anteprima' => env('TEMA_STAGIONALE_ANTEPRIMA', env('APP_ENV') === 'local'),

    /* Fuso orario con cui si guarda che giorno è. */
    'fuso' => 'Europe/Rome',

];
