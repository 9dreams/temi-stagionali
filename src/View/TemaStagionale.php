<?php

namespace TemiStagionali\View;

use Illuminate\Contracts\View\View;
use Illuminate\View\Component;
use TemiStagionali\Http\ScriptController;
use TemiStagionali\Temi;

/**
 * <x-tema-stagionale />: va messo in fondo al body. Senza attributi segue
 * config/temi-stagionali.php; ogni attributo passato vale al posto della configurazione,
 * per i siti che tengono le scelte in un pannello. Non stampa nulla se non c'è un tema acceso.
 */
class TemaStagionale extends Component
{
    public string $tema;

    /** @var list<string> */
    public array $numeri = [];

    /** Attrazione da far partire subito, in anteprima. */
    public string $numero = '';

    public int $velocitaNeve;

    /** @var list<string> */
    public array $cornici;

    public string $sfondo;

    /**
     * @param  string|null  $tema  Chiave di Temi::TEMI; '' = nessun tema. Se passato, il periodo
     *                             della configurazione non conta: decide il sito.
     * @param  array|null  $attrazioni  Vedi Temi::attrazioni().
     * @param  bool|null  $anteprima  Se vale l'anteprima con ?tema=…&numero=…
     */
    public function __construct(
        ?string $tema = null,
        ?array $attrazioni = null,
        ?int $velocitaNeve = null,
        ?array $cornici = null,
        ?string $sfondo = null,
        ?bool $anteprima = null,
    ) {
        $config = (array) config('temi-stagionali');
        $richiesto = request()->query('tema');
        $inAnteprima = ($anteprima ?? $config['anteprima']) && is_string($richiesto) && isset(Temi::TEMI[$richiesto]);

        $tema = match (true) {
            $inAnteprima => $richiesto,
            $tema !== null => $tema,
            Temi::nelPeriodo($config['dal'], $config['al']) => (string) $config['tema'],
            default => '',
        };

        $velocita = $velocitaNeve ?? (int) $config['velocita_neve'];

        $this->tema = isset(Temi::TEMI[$tema]) ? $tema : '';
        $this->velocitaNeve = isset(Temi::VELOCITA_NEVE[$velocita]) ? $velocita : 3;
        $this->cornici = array_values($cornici ?? $config['cornici']);
        $this->sfondo = $sfondo ?? $config['sfondo'];

        if ($this->tema !== 'christmas') {
            return;
        }

        $this->numeri = Temi::attrazioniAttive($attrazioni ?? $config['attrazioni'], $inAnteprima);

        $numero = request()->query('numero');

        if ($inAnteprima && is_string($numero) && isset(Temi::ATTRAZIONI[$numero])) {
            $this->numero = $numero;

            if (! in_array($numero, $this->numeri, true)) {
                $this->numeri[] = $numero;
            }
        }
    }

    public function shouldRender(): bool
    {
        return $this->tema !== '';
    }

    public function render(): View
    {
        return view('temi-stagionali::tema-stagionale', [
            'script' => route('temi-stagionali.script', ScriptController::ingresso(), absolute: false),
        ]);
    }
}
