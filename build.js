// Compila resources/js in dist/: file col nome che cambia col contenuto (si possono tenere in
// cache per sempre) e manifest.json, da cui PHP legge quale caricare. dist/ va committata.
import { build } from 'esbuild';
import { rmSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';

rmSync('dist', { recursive: true, force: true });

const { metafile } = await build({
    entryPoints: ['resources/js/tema.js'],
    outdir: 'dist',
    bundle: true,
    splitting: true,
    format: 'esm',
    target: 'es2022',
    minify: true,
    metafile: true,
    entryNames: '[name]-[hash]',
    chunkNames: '[name]-[hash]',
});

const entry = Object.entries(metafile.outputs).find(([, output]) => output.entryPoint === 'resources/js/tema.js');
writeFileSync('dist/manifest.json', JSON.stringify({ entry: basename(entry[0]) }, null, 4) + '\n');
for (const [file, { bytes }] of Object.entries(metafile.outputs)) console.log(file, `${(bytes / 1024).toFixed(1)} KB`);
