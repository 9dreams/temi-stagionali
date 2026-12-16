<?php

namespace TemiStagionali;

use Carbon\CarbonInterface;

/** Catalogo dei temi e delle attrazioni di Natale, e regole sulle loro date. */
final class Temi
{
    /** Temi disponibili (disegnati da resources/js/motore.js): chiave => [etichetta, descrizione]. */
    public const TEMI = [
        'christmas' => ['Natale', 'Neve leggera che scende lenta.'],
        'easter' => ['Pasqua', 'Petali color pastello che cadono piano.'],
        'halloween' => ['Halloween', 'Foglie d’autunno che volteggiano.'],
        'summer' => ['Estate', 'Bolle di luce dorata che salgono adagio.'],
        'festival' => ['Festival del cinema', 'Scintille dorate che brillano qua e là.'],
    ];

    /**
     * Attrazioni del tema Natale: chiave => [etichetta, descrizione, giorno di partenza
     * predefinito gg/mm]. Ognuna compare dal suo giorno in poi, ogni anno, finché il tema è acceso.
     */
    public const ATTRAZIONI = [
        'orsetti' => ['Orsetti', 'Ogni tanto un orsetto col cappello sbuca dal fondo della pagina; l\'orsetto spalatore spinge giù dai bordi la neve posata.', '07/12'],
        'slitta' => ['Slitta dei regali', 'Una slitta carica di regali attraversa il cielo e lascia cadere pacchi, piccoli e grandi, che rotolano crescendo fino a un posto libero della pagina.', '14/12'],
        'babbo' => ['Babbo Natale si arrampica', 'Babbo Natale col sacco dei regali si arrampica su una corda dal fondo della finestra, saluta e scivola giù.', '21/12'],
        'fuochi' => ['Fuochi d\'artificio', 'Qualche fuoco d\'artificio nel cielo, in preparazione al Capodanno.', '28/12'],
        'befana' => ['Befana', 'La Befana passeggia lungo il fondo della finestra e lancia qua e là calze piene di dolciumi.', '04/01'],
        // Presepe (resources/js/presepe.js): un solo numero che si costruisce a tappe,
        // ogni tappa accesa e arrivata aggiunge i suoi personaggi a quelle precedenti.
        'pecore' => ['Pecorelle', 'Qualche pecorella cammina qua e là sul fondo della finestra e ogni tanto si ferma a mangiare un po\' di neve.', '04/12'],
        'stella' => ['Stella cometa e capanna', 'Una stella cometa attraversa il cielo e si ferma sopra la capanna, nell\'angolo in basso a destra, ancora vuota: ci sono solo l\'asino e il bue.', '11/12'],
        'pastori' => ['Pastori, Giuseppe e Maria', 'Nella capanna arrivano Giuseppe e Maria; i pastori camminano lungo il fondo verso la capanna e si fermano lì davanti.', '18/12'],
        'gesu' => ['Gesù Bambino', 'Nella mangiatoia compare Gesù Bambino.', '25/12'],
        'magi' => ['Re Magi', 'Dopo i pastori arrivano anche i Re Magi coi loro doni e si fermano davanti alla capanna.', '01/01'],
    ];

    /** Le tappe del presepe fra le attrazioni, in ordine. */
    public const TAPPE_PRESEPE = ['pecore', 'stella', 'pastori', 'gesu', 'magi'];

    /** Velocità di accumulo della neve: moltiplicatore => [etichetta, descrizione]. */
    public const VELOCITA_NEVE = [
        1 => ['Lenta', 'Si vede bene solo dopo qualche minuto.'],
        3 => ['Normale', 'In un minuto circa c\'è già lavoro per l\'orsetto spalatore.'],
        6 => ['Veloce', 'Bianco quasi subito.'],
    ];

    /**
     * Il tema acceso adesso secondo la configurazione (o l'anteprima), o null. Serve ai siti che
     * cambiano altro insieme al tema, per esempio passando allo sfondo scuro.
     */
    public static function attivo(): ?string
    {
        return self::inAnteprima() ?? self::delPeriodo();
    }

    /** Il tema della configurazione, se oggi è nel suo periodo. */
    public static function delPeriodo(): ?string
    {
        $tema = (string) config('temi-stagionali.tema');

        return isset(self::TEMI[$tema]) && self::nelPeriodo(config('temi-stagionali.dal'), config('temi-stagionali.al'))
            ? $tema
            : null;
    }

    /** Il tema chiesto con ?tema=…, se l'anteprima è permessa (null = come da configurazione). */
    public static function inAnteprima(?bool $permessa = null): ?string
    {
        $tema = request()->query('tema');

        return ($permessa ?? config('temi-stagionali.anteprima')) && is_string($tema) && isset(self::TEMI[$tema])
            ? $tema
            : null;
    }

    public static function oggi(): CarbonInterface
    {
        return now(config('temi-stagionali.fuso', 'Europe/Rome'));
    }

    /**
     * Attrazioni con i valori normalizzati. Per ognuna si accetta il giorno "gg/mm", false o
     * true, oppure ['enabled' => bool, 'from' => 'gg/mm']. Quelle mancanti o con una data non
     * valida prendono il giorno predefinito.
     *
     * @return array<string, array{enabled: bool, from: string}>
     */
    public static function attrazioni(array $scelte = []): array
    {
        $attrazioni = [];

        foreach (self::ATTRAZIONI as $chiave => [, , $predefinita]) {
            $scelta = $scelte[$chiave] ?? null;
            $riga = match (true) {
                is_array($scelta) => $scelta,
                is_bool($scelta) => ['enabled' => $scelta],
                default => ['from' => $scelta],
            };

            $attrazioni[$chiave] = [
                'enabled' => (bool) ($riga['enabled'] ?? true),
                'from' => self::giornoMese((string) ($riga['from'] ?? '')) ?? $predefinita,
            ];
        }

        return $attrazioni;
    }

    /**
     * Attrazioni da mostrare oggi: accese e col giorno di partenza già arrivato. Con
     * $ignoraDate (anteprima) contano solo gli interruttori.
     *
     * @return list<string>
     */
    public static function attrazioniAttive(array $scelte = [], bool $ignoraDate = false): array
    {
        $oggi = self::oggi();
        $giorno = self::giornoDellaStagione($oggi->day, $oggi->month);

        return array_keys(array_filter(
            self::attrazioni($scelte),
            function (array $attrazione) use ($giorno, $ignoraDate): bool {
                [$g, $m] = array_map('intval', explode('/', $attrazione['from']));

                return $attrazione['enabled'] && ($ignoraDate || $giorno >= self::giornoDellaStagione($g, $m));
            },
        ));
    }

    /** Oggi è fra i due giorni gg/mm, compresi? Il periodo può passare l'anno; un estremo vuoto = sempre. */
    public static function nelPeriodo(?string $dal, ?string $al): bool
    {
        $dal = self::giornoMese((string) $dal);
        $al = self::giornoMese((string) $al);

        if ($dal === null || $al === null) {
            return true;
        }

        $numero = fn (string $giorno): int => (int) implode('', array_reverse(explode('/', $giorno)));
        $oggi = $numero(self::oggi()->format('d/m'));

        return $numero($dal) <= $numero($al)
            ? $oggi >= $numero($dal) && $oggi <= $numero($al)
            : $oggi >= $numero($dal) || $oggi <= $numero($al);
    }

    /** "14/12", "4-1", "04.01" → "14/12" / "04/01"; null se non è una data valida. */
    public static function giornoMese(string $valore): ?string
    {
        if (! preg_match('/^\s*(\d{1,2})\s*[\/.\-]\s*(\d{1,2})\s*$/', $valore, $m)) {
            return null;
        }

        // Anno bisestile qualsiasi, perché il 29/02 sia accettato.
        return checkdate((int) $m[2], (int) $m[1], 2028) ? sprintf('%02d/%02d', $m[1], $m[2]) : null;
    }

    /** Posizione del giorno nella stagione luglio → giugno: il 4 gennaio viene dopo dicembre. */
    private static function giornoDellaStagione(int $giorno, int $mese): int
    {
        return ($mese >= 7 ? $mese : $mese + 12) * 100 + $giorno;
    }
}
