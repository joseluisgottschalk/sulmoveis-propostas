# Sul Móveis e Decorações — propostas de site

Feitas a partir do Instagram [@sulmoveismadrumm](https://www.instagram.com/sulmoveismadrumm/) (posts públicos, dez/2026).

- **`index.html`** — apresentação das 3 propostas + comparativo antes/depois das fotos.
- **`layouts/a-atelie.html`** — A: editorial creme, serifado.
- **`layouts/b-orcamento.html`** — B: catálogo branco/verde com "Minha lista" que envia o pedido pelo WhatsApp.
- **`layouts/c-estrada.html`** — C: escuro, tipografia forte, peças únicas em formato de story.
- **`dados.js`** — conteúdo comum (contato, linhas, peças, madeiras). Editar aqui muda as 3 propostas.

Ver localmente: `node servidor.js` → http://localhost:5174

## Fotos

`originais/` guarda o que veio do Instagram (1440 px nos posts, 640 px nas capas de reels). Para tratar de novo:

```powershell
node ferramentas/tratar-fotos.mjs
```

Gera `img/` (até 1600 px, níveis/cor/nitidez leves), `img/m/` (800 px) e `img/antes/` (para o comparativo). Usa o `sharp` instalado em `../roloff/node_modules`.

> Páginas com `noindex` e `robots.txt` bloqueando buscadores: são de teste.

## Publicar no GitHub Pages

Repositório **público** → **Settings → Pages** → *Deploy from a branch* → **main** / **(root)** → **Save**.
Em 1–2 minutos o site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`. `originais/` e `instagram/` ficam fora do Git (`.gitignore`).

WhatsApp (54) 3298-3121 confirmado pelo cliente: os botões usam `wa.me/555432983121`.
Horário confirmado pelo cliente: todos os dias, das 9h às 17h30.

## Pendências com o cliente

- Logo em arquivo (hoje é recriado em texto).
- Fotos de decoração (gamelas, tábuas, facas, esculturas) e fotos originais das peças que só existem em reels.
