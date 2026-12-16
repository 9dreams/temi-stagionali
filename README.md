# Temi stagionali

Animazioni leggere da appoggiare sopra un sito Laravel nei periodi di festa. Il tema Natale ha la neve che si posa sui riquadri, gli orsetti (uno la spala via), la slitta che lascia cadere i regali, Babbo Natale, i fuochi d'artificio, la Befana e un presepe che si completa a tappe. Ci sono anche Pasqua, Halloween, Estate e Festival del cinema.

Non servono Vite, Tailwind, Livewire o file da pubblicare: il JavaScript è già compilato e lo serve il pacchetto.

## Installazione

Il pacchetto non è su Packagist, quindi la prima volta va indicato dove trovarlo:

```bash
composer config repositories.temi-stagionali vcs https://github.com/9dreams/temi-stagionali
composer require 9dreams/temi-stagionali
```

Poi, in fondo al `<body>` del layout:

```blade
<x-tema-stagionale />
```

Così il tema Natale si accende da solo ogni anno, dal 1° dicembre al 6 gennaio. Per aggiornarlo: `composer update 9dreams/temi-stagionali`.

## Dove si posa la neve

Finché non lo si dice, la neve cade soltanto. Si posa sugli elementi con `data-neve`:

```blade
<div class="card" data-neve>…</div>
<h1 data-neve="testo">BUON NATALE</h1> {{-- segue le righe del testo; rende meglio col maiuscolo --}}
```

oppure su tutti quelli indicati in `cornici`, nella configurazione. Gli angoli arrotondati si riconoscono da soli. Con la neve posata, link e bottoni dentro `<main>` non si spostano al passaggio del mouse, altrimenti la neve resterebbe dov'era.

`data-no-regali` su un contenitore evita che ci finiscano sopra i pacchi della slitta.

## Barre fisse

Se il sito ha una barra di navigazione fissa in basso (di solito sul telefono) o un menu fisso a sinistra, va segnata con `data-barra`: personaggi, presepe e bottoncino si fermano dove comincia lei, invece di finirci dietro. Si misura da sola e quando è nascosta non conta.

```blade
<nav class="tabbar lg:hidden" data-barra>…</nav>
```

L'attributo va sull'elemento che si vede, non su un contenitore più grande.

## Configurazione

```bash
php artisan vendor:publish --tag=temi-stagionali-config
```

Nel file pubblicato si possono lasciare solo le chiavi da cambiare.

| Chiave | Che cosa fa | Predefinito |
|---|---|---|
| `tema` | `christmas`, `easter`, `halloween`, `summer`, `festival`; vuoto = nessuno | `christmas` |
| `dal`, `al` | periodo `gg/mm`, ogni anno; un estremo vuoto = sempre acceso | `01/12`, `06/01` |
| `attrazioni` | per ognuna il giorno da cui compare, oppure `false` | vedi sotto |
| `cornici` | selettori CSS su cui si posa la neve | nessuno |
| `velocita_neve` | `1` lenta, `3` normale, `6` veloce | `3` |
| `sfondo` | `scuro` (neve bianca), `chiaro` (azzurrina) o `auto`, dal colore di sfondo della pagina | `auto` |
| `anteprima` | permette `?tema=…&numero=…` | solo in locale |

`tema`, `dal`, `al` e `anteprima` si cambiano anche dal `.env`: `TEMA_STAGIONALE`, `TEMA_STAGIONALE_DAL`, `TEMA_STAGIONALE_AL`, `TEMA_STAGIONALE_ANTEPRIMA`.

### Attrazioni di Natale

| Chiave | Che cos'è | Dal |
|---|---|---|
| `orsetti` | orsetti che sbucano dal fondo e orsetto spalatore | 07/12 |
| `slitta` | slitta che lascia cadere i regali (si aprono con un clic) | 14/12 |
| `babbo` | Babbo Natale che si arrampica su una corda | 21/12 |
| `fuochi` | fuochi d'artificio | 28/12 |
| `befana` | Befana che lancia le calze | 04/01 |
| `pecore` | presepe: pecorelle | 04/12 |
| `stella` | presepe: stella cometa e capanna | 11/12 |
| `pastori` | presepe: pastori, Giuseppe e Maria | 18/12 |
| `gesu` | presepe: Gesù Bambino | 25/12 |
| `magi` | presepe: Re Magi | 01/01 |

### Scelte prese da un pannello

Ogni attributo passato al componente vale al posto della configurazione:

```blade
<x-tema-stagionale
    :tema="$site->tema ?? ''"          {{-- '' = spento; null = decide la configurazione --}}
    :attrazioni="$site->attrazioni"    {{-- anche ['slitta' => ['enabled' => true, 'from' => '14/12']] --}}
    :velocita-neve="6"
    :anteprima="auth()->check()"
/>
```

Con `tema` passato dal sito il periodo della configurazione non conta. Per costruire il pannello ci sono i cataloghi con etichette e descrizioni: `Temi::TEMI`, `Temi::ATTRAZIONI`, `Temi::TAPPE_PRESEPE`, `Temi::VELOCITA_NEVE` (classe `TemiStagionali\Temi`).

### Cambiare altro insieme al tema

`Temi::attivo()` dice quale tema è acceso adesso secondo la configurazione (anteprima compresa), oppure `null`. Per esempio, per passare allo scuro a Natale:

```blade
<html @class(['dark' => \TemiStagionali\Temi::attivo() === 'christmas'])>
```

## Anteprima e prove

- `/?tema=christmas` mostra tutte le attrazioni accese, senza guardare le date.
- `/?tema=christmas&numero=magi` ne fa partire una dopo un paio di secondi.
- Dalla console: `temaStagionale.mostra()` elenca quelle disponibili, `temaStagionale.mostra('slitta')` ne fa partire una, `temaStagionale.mostra('presepe', 'stella')` ferma il presepe a una tappa.

## Aspetto del bottoncino

In basso a sinistra un bottoncino spegne e riaccende gli effetti; la scelta resta nel browser. I colori si cambiano dal CSS del sito:

```css
:root {
    --ts-bottone-sfondo: #211613;
    --ts-bottone-colore: #e5c896;
    --ts-bottone-bordo: rgb(255 255 255 / 0.15);
    --ts-bottone-spento: rgb(255 255 255 / 0.4);
}
```

## Buono a sapersi

- Con `prefers-reduced-motion` non parte nulla.
- Funziona con `wire:navigate` di Livewire.
- `sfondo: auto` guarda il colore di sfondo di `html` e `body` quando la pagina si apre, non le immagini. Se sbaglia, si indica a mano.
- Livelli (`z-index`): 34-37. Testate e finestre del sito vanno tenute sopra.
- Il server deve passare a Laravel i `.js` che non trova in `public/` (`try_files $uri /index.php?$query_string`).

## Sviluppo

```bash
composer install && npm install
npm run build        # compila resources/js in dist/, che va committata
composer test
```
