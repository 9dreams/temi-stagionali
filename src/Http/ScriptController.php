<?php

namespace TemiStagionali\Http;

use Symfony\Component\HttpFoundation\BinaryFileResponse;

/**
 * Serve il JavaScript già compilato dal pacchetto, senza vendor:publish né build nel sito.
 * Il nome del file cambia col contenuto, quindi il browser può tenerlo per sempre.
 */
class ScriptController
{
    public function __invoke(string $file): BinaryFileResponse
    {
        $percorso = dirname(__DIR__, 2).'/dist/'.$file;

        abort_unless(is_file($percorso), 404);

        return response()->file($percorso, [
            'Content-Type' => 'text/javascript; charset=utf-8',
            'Cache-Control' => 'public, max-age=31536000, immutable',
        ]);
    }

    /** File da cui parte tutto, dal manifest scritto da build.js. */
    public static function ingresso(): string
    {
        static $ingresso = null;

        return $ingresso ??= json_decode(file_get_contents(dirname(__DIR__, 2).'/dist/manifest.json'), true, flags: JSON_THROW_ON_ERROR)['entry'];
    }
}
