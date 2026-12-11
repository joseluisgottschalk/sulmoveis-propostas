/*
  Trata as fotos baixadas do Instagram (pasta originais/) e grava em img/:
    - img/<nome>.jpg      no máximo 1600 px, níveis, cor e nitidez leves, JPG progressivo
    - img/m/<nome>.jpg    miniatura de 800 px para grades
    - img/antes/<nome>.jpg  original só reduzido (para o comparativo antes/depois)
  Nunca amplia: as capas de reels têm 640 px e ficam assim.
  Uso (dentro de sulmoveis/):  node ferramentas/tratar-fotos.mjs
*/
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(new URL('../../roloff/package.json', import.meta.url));
const sharp = require('sharp');

const NOMES = {
  'DPEmMrWkWgS-1': 'loja-ers235',
  'DcBYnUZP0P1-1': 'mesa-octogonal-tauari',
  'DcEE8ygOiPZ-1': 'balanco-grapia-reto',
  'DcgdCw3Pq8c-1': 'balanco-pergolado',
  'De2GYwDhEje-1': 'balanco-rustico-cavalete',
  'DfAlmZduRX0-1': 'estante-rack-sob-medida',
  'DfFD_ujvchO-1': 'conjunto-rustico-mesa-bancos',
  'Dfm2kcsFmPD-1': 'canela-poltronas-fogo',
  'Dfm2kcsFmPD-2': 'canela-poltronas-fogo-perto',
  'Dfm2kcsFmPD-3': 'canela-banco-jardim',
  'DgGLm3lgWT1-1': 'gramado-poltronas-banco-leque',
  'DgGLm3lgWT1-2': 'gramado-banco-leque',
  'DgaY8WtBmfK-1': 'balanco-rustico-peca-unica',
  'DZkVaSiPxN_-1': 'post-garapeira',
  'DZsKFwuNPb7-1': 'post-tauari',
};

import { fileURLToPath } from 'node:url';
const raiz = fileURLToPath(new URL('..', import.meta.url)).replace(/[\\/]$/, '');
for (const d of ['img', 'img/m', 'img/antes']) fs.mkdirSync(`${raiz}/${d}`, { recursive: true });

for (const [orig, nome] of Object.entries(NOMES)) {
  const ent = `${raiz}/originais/${orig}.jpg`;
  const base = sharp(ent).rotate().resize(1600, 1600, { fit: 'inside', withoutEnlargement: true });
  await base.clone()
    .normalise({ lower: 1, upper: 99 })
    .modulate({ saturation: 1.06 })
    .sharpen({ sigma: 0.7 })
    .toColourspace('srgb')
    .jpeg({ quality: 84, mozjpeg: true, progressive: true })
    .toFile(`${raiz}/img/${nome}.jpg`);
  await sharp(`${raiz}/img/${nome}.jpg`).resize(800, 800, { fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true, progressive: true }).toFile(`${raiz}/img/m/${nome}.jpg`);
  await base.clone().resize(800, 800, { fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 80 }).toFile(`${raiz}/img/antes/${nome}.jpg`);
  const m = await sharp(`${raiz}/img/${nome}.jpg`).metadata();
  console.log(nome.padEnd(34), `${m.width}x${m.height}`);
}
