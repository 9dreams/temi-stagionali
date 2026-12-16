<?php

namespace TemiStagionali;

use Illuminate\Support\Facades\Blade;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\ServiceProvider;
use TemiStagionali\Http\ScriptController;
use TemiStagionali\View\TemaStagionale;

class TemiStagionaliServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->mergeConfigFrom(__DIR__.'/../config/temi-stagionali.php', 'temi-stagionali');
    }

    public function boot(): void
    {
        $this->loadViewsFrom(__DIR__.'/../resources/views', 'temi-stagionali');
        Blade::component('tema-stagionale', TemaStagionale::class);

        // Fuori dal gruppo "web": niente sessione né cookie per un file statico.
        Route::get('temi-stagionali/{file}', ScriptController::class)
            ->where('file', '[A-Za-z0-9-]+\.js')
            ->name('temi-stagionali.script');

        $this->publishes([
            __DIR__.'/../config/temi-stagionali.php' => config_path('temi-stagionali.php'),
        ], 'temi-stagionali-config');
    }
}
