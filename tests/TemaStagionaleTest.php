<?php

namespace TemiStagionali\Tests;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Blade;
use Illuminate\Support\Facades\Route;
use Orchestra\Testbench\TestCase;
use PHPUnit\Framework\Attributes\DataProvider;
use TemiStagionali\Temi;
use TemiStagionali\TemiStagionaliServiceProvider;

class TemaStagionaleTest extends TestCase
{
    protected function getPackageProviders($app): array
    {
        return [TemiStagionaliServiceProvider::class];
    }

    protected function setUp(): void
    {
        parent::setUp();
        Route::get('/pagina', fn () => Blade::render('<x-tema-stagionale />'));
        $this->oggi('2026-12-15');
    }

    private function oggi(string $giorno): void
    {
        $this->travelTo(now('Europe/Rome')->setDateFrom($giorno)->setTime(12, 0));
    }

    public function test_senza_configurare_nulla_il_natale_va_dal_primo_dicembre_all_epifania(): void
    {
        foreach (['2026-11-30' => false, '2026-12-01' => true, '2026-12-31' => true, '2027-01-06' => true, '2027-01-07' => false] as $giorno => $acceso) {
            $this->oggi($giorno);
            $risposta = $this->get('/pagina')->assertOk();
            $acceso ? $risposta->assertSee('data-tema="christmas"', false) : $risposta->assertDontSee('tema-stagionale', false);
        }
    }

    public function test_un_periodo_nello_stesso_anno(): void
    {
        config(['temi-stagionali.tema' => 'halloween', 'temi-stagionali.dal' => '20/10', 'temi-stagionali.al' => '02/11']);

        $this->get('/pagina')->assertDontSee('tema-stagionale', false);
        $this->oggi('2026-10-31');
        $this->get('/pagina')->assertSee('data-tema="halloween"', false)->assertSee('data-numeri=""', false);
    }

    public function test_senza_periodo_il_tema_resta_acceso(): void
    {
        config(['temi-stagionali.tema' => 'summer', 'temi-stagionali.dal' => '', 'temi-stagionali.al' => null]);

        $this->get('/pagina')->assertSee('data-tema="summer"', false);
    }

    public function test_le_attrazioni_arrivano_nel_loro_giorno_e_si_spengono(): void
    {
        $this->get('/pagina')->assertSee('data-numeri="orsetti slitta pecore stella"', false);

        $this->oggi('2027-01-05');
        $this->get('/pagina')->assertSee('data-numeri="orsetti slitta babbo fuochi befana pecore stella pastori gesu magi"', false);

        config(['temi-stagionali.attrazioni' => ['orsetti' => false, 'befana' => '6-1', 'slitta' => true]]);
        $this->get('/pagina')->assertSee('data-numeri="slitta babbo fuochi pecore stella pastori gesu magi"', false);
    }

    public function test_gli_attributi_valgono_al_posto_della_configurazione(): void
    {
        $this->oggi('2026-08-01');
        $html = Blade::render('<x-tema-stagionale tema="christmas" :attrazioni="$a" :velocita-neve="6" :cornici="$c" sfondo="chiaro" />', [
            'a' => ['babbo' => ['enabled' => true, 'from' => '01/07']],
            'c' => ['main a[href="/"]'],
        ]);

        $this->assertStringContainsString('data-numeri="babbo"', $html);
        $this->assertStringContainsString('data-neve-velocita="6"', $html);
        $this->assertStringContainsString('data-sfondo="chiaro"', $html);
        preg_match('/data-cornici="([^"]*)"/', $html, $m);
        $this->assertSame(['main a[href="/"]'], json_decode(html_entity_decode($m[1])));

        // '' = spento dal sito, anche nel periodo di Natale.
        $this->oggi('2026-12-15');
        $this->assertSame('', trim(Blade::render('<x-tema-stagionale tema="" />')));
        $this->assertSame('', trim(Blade::render('<x-tema-stagionale tema="carnevale" />')));
        $this->assertStringContainsString('data-neve-velocita="3"', Blade::render('<x-tema-stagionale :velocita-neve="42" />'));
    }

    public function test_l_anteprima_ignora_le_date_solo_se_permessa(): void
    {
        $this->oggi('2026-08-01');
        $this->get('/pagina?tema=christmas')->assertDontSee('tema-stagionale', false);

        config(['temi-stagionali.anteprima' => true, 'temi-stagionali.attrazioni' => ['befana' => false]]);
        $this->get('/pagina?tema=christmas&numero=befana')
            ->assertSee('data-numeri="orsetti slitta babbo fuochi pecore stella pastori gesu magi befana"', false)
            ->assertSee('data-numero="befana"', false);
        $this->get('/pagina?tema=christmas&numero=altro')->assertSee('data-numero=""', false);
        $this->get('/pagina?tema[]=christmas&numero[]=befana')->assertOk()->assertDontSee('tema-stagionale', false);
        $this->get('/pagina?tema=altro')->assertDontSee('tema-stagionale', false);
    }

    public function test_il_tema_attivo_segue_periodo_e_anteprima(): void
    {
        $attivo = function (string $indirizzo = '/'): ?string {
            $this->app->instance('request', Request::create($indirizzo));

            return Temi::attivo();
        };

        $this->assertSame('christmas', $attivo());
        $this->oggi('2027-01-07');
        $this->assertNull($attivo());
        $this->assertNull($attivo('/?tema=easter'));

        config(['temi-stagionali.anteprima' => true]);
        $this->assertSame('easter', $attivo('/?tema=easter'));
        $this->assertNull($attivo('/?tema=altro'));

        config(['temi-stagionali.tema' => '', 'temi-stagionali.dal' => '']);
        $this->assertNull($attivo());
    }

    public function test_lo_script_e_i_suoi_pezzi_si_scaricano(): void
    {
        preg_match('/src="([^"]+)"/', $this->get('/pagina')->getContent(), $m);

        $this->get($m[1])->assertOk()
            ->assertHeader('Content-Type', 'text/javascript; charset=utf-8')
            ->assertHeaderMissing('Set-Cookie');
        $this->assertStringContainsString('immutable', $this->get($m[1])->headers->get('Cache-Control'));

        foreach (glob(__DIR__.'/../dist/*.js') as $file) {
            $this->get('/temi-stagionali/'.basename($file))->assertOk();
        }

        $this->get('/temi-stagionali/inesistente.js')->assertNotFound();
        $this->get('/temi-stagionali/manifest.json')->assertNotFound();
    }

    #[DataProvider('date')]
    public function test_giorno_e_mese(string $valore, ?string $atteso): void
    {
        $this->assertSame($atteso, Temi::giornoMese($valore));
    }

    public static function date(): array
    {
        return [['14/12', '14/12'], [' 4-1 ', '04/01'], ['04.01', '04/01'], ['29/02', '29/02'], ['31/02', null], ['domani', null], ['', null]];
    }
}
