# temi-stagionali

Pacchetto Composer con i temi stagionali per i siti Laravel. Uso e configurazione: [README.md](README.md). Repository **pubblico**: niente dati, credenziali o nomi di clienti.

- `src/Temi.php`: catalogo e regole sulle date. `src/View/TemaStagionale.php`: il componente. `resources/js/tema.js`: avvio; `motore.js`: particelle e neve posata; `orsetti.js`, `natale.js`, `presepe.js`: attrazioni, caricate solo se servono.
- **Dopo ogni modifica a `resources/js` va rifatto `npm run build` e committata `dist/`**: i siti usano quella. Nome dei file = impronta del contenuto, letta da `dist/manifest.json`.
- **Nuova versione**: test, commit, tag `vX.Y.Z` e push del tag; poi `composer update 9dreams/temi-stagionali` nei siti.
- **Tema nuovo**: una voce in `Temi::TEMI` e un preset in `motore.js` (`<chiave>Light` facoltativo per i siti chiari).
- **I personaggi recitano nel palco** (`palco.js`): `salePalco(el)` al posto di `document.body.appendChild`, larghezza e altezza da `misuraPalco()` e non da `window`. Lì dentro `position: fixed` si misura dal palco; chi lancia qualcosa sulla pagina (`sendLeftover`) aggiunge `left`. Così le barre `data-barra` valgono per tutti.
- **Un numero alla volta**: `stage = {busy, enabled, gen, light}`, creato in `start()` e condiviso. Spegnere gli effetti incrementa `gen` e i cicli in corso (`frames()`) si fermano.
- **`destroy()` deve togliere tutto** (elementi, timer, ascoltatori): con `wire:navigate` il body cambia e il tema riparte sul nuovo `#tema-stagionale`.
- La neve posata sta in piccoli canvas in coordinate della pagina (`docLeft`/`docTop`), non sul canvas fisso dei fiocchi: così scorre col contenuto. Le cornici si rimisurano ogni 500 ms, al resize e quando il body cambia altezza, mai sullo scroll.
- Solo sulla parte piatta del bordo. Se l'elemento non ha angoli arrotondati suoi valgono quelli del contenitore che lo ritaglia (`cornerRadii()`). Niente neve su ciò che non è visibile (`checkVisibility`). Niente spalatore sugli `h1`: nei caroselli cambiano di continuo.
- Ogni fiocco ha il 55% di probabilità di posarsi: voluto, così la neve arriva anche alle cornici più in basso.
- Pacchi e calze restano sulla pagina solo nei posti liberi da testi, immagini e link (`findSpot()`), al massimo 12.
- **Confronto a pixel fra due versioni** (Playwright): vanno fermati l'orologio (`page.clock`), `Math.random` e anche `Element.animate`, che va a tempo reale. La prova ha comunque più esiti possibili: si ripete, e conta che esista quello a zero differenze.
