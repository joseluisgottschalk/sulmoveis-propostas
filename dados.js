/* Conteúdo comum às 3 propostas — tirado do Instagram @sulmoveismadrumm (posts públicos, dez/2026). */
window.SUL = {
  nome: 'Sul Móveis e Decorações',
  desde: 1986,
  slogan: 'Móveis em madeira maciça para área externa, interna e sob medida.',
  whatsapp: '555432983121',
  whatsappTexto: '(54) 3298-3121',
  whatsappBio: 'https://wa.me/message/KMDXKXGVPHSWD1',
  instagram: 'https://www.instagram.com/sulmoveismadrumm/',
  endereco: 'ERS-235, km 23 — Linha Araripe',
  cidade: 'Nova Petrópolis — RS',
  horario: 'Todos os dias, das 9h às 17h30, inclusive feriados e fins de semana, sem fechar ao meio-dia.',
  horarioCurto: '9h às 17h30',
  mapa: 'https://www.google.com/maps?q=ERS-235+km+23+Linha+Araripe+Nova+Petr%C3%B3polis+RS&output=embed',
  rota: 'https://www.google.com/maps/dir/?api=1&destination=ERS-235+km+23+Linha+Araripe+Nova+Petr%C3%B3polis+RS',
  sobre: [
    'Atuamos no ramo moveleiro desde 1986. Na nossa loja, à beira da ERS-235 em Nova Petrópolis, você encontra móveis em madeira maciça para área externa, interna e sob medida, além de peças decorativas em madeira, gamelas, tábuas e facas artesanais.',
    'Mora longe? Atendemos pelo WhatsApp e despachamos para todo o país.'
  ],
  linhas: [
    { id: 'externo', nome: 'Área externa', desc: 'Balanços, conjuntos, poltronas, bancos e namoradeiras feitos para sol, chuva e serra.', capa: 'canela-poltronas-fogo' },
    { id: 'interno', nome: 'Interno & sob medida', desc: 'Mesas, estantes, racks e projetos desenhados para o seu espaço.', capa: 'mesa-octogonal-tauari' },
    { id: 'unicas', nome: 'Peças únicas', desc: 'Peças rústicas exclusivas, feitas uma vez só, de madeira com história.', capa: 'balanco-rustico-peca-unica' },
    { id: 'decor', nome: 'Decoração', desc: 'Gamelas, tábuas, esculturas, carretas e facas artesanais.', capa: null }
  ],
  produtos: [
    { f: 'balanco-pergolado', nome: 'Balanço Pergolado', linha: 'externo', nota: 'Entregue em Nova Petrópolis', desc: 'Balanço com cobertura em pergolado, estrutura robusta em madeira maciça.' },
    { f: 'canela-poltronas-fogo', nome: 'Poltronas de jardim com mesinha', linha: 'externo', nota: 'Entregue em Canela', desc: 'Par de poltronas de encosto alto em ripas e mesinha redonda, para fogo de chão e varanda.', extra: ['canela-poltronas-fogo-perto'] },
    { f: 'gramado-poltronas-banco-leque', pos: '50% 70%', nome: 'Poltronas e Banco Leque', linha: 'externo', nota: 'Entregue em Gramado', desc: 'Conjunto com encosto em leque, conforto e presença para a varanda.', extra: ['gramado-banco-leque'] },
    { f: 'balanco-grapia-reto', pos: '50% 72%', nome: 'Balanço reto em Grapia', linha: 'externo', nota: 'Madeira de grapia', desc: 'Leve no desenho, marcante na presença: estrutura reta e peças de espessura mais fina, sem abrir mão da madeira maciça.' },
    { f: 'canela-banco-jardim', nome: 'Banco de jardim', linha: 'externo', nota: 'Entregue em Canela', desc: 'Banco com braços e encosto ripado, feito para ficar no jardim o ano todo.' },
    { f: 'balanco-rustico-peca-unica', pos: '50% 60%', nome: 'Balanço Rústico', linha: 'unicas', nota: 'Peça única', desc: 'Balanço rústico com estrutura em madeira entalhada. Exemplar único.' },
    { f: 'balanco-rustico-cavalete', pos: '50% 62%', nome: 'Balanço Rústico cavalete', linha: 'unicas', nota: 'Peça única', desc: 'Estrutura em cavalete com troncos maciços. Exemplar único.' },
    { f: 'conjunto-rustico-mesa-bancos', pos: '50% 62%', nome: 'Conjunto Rústico', linha: 'unicas', nota: 'Peça única', desc: 'Mesa e bancos em pranchas maciças, com o desenho natural da madeira.' },
    { f: 'mesa-octogonal-tauari', nome: 'Mesa octogonal em Tauari', linha: 'interno', nota: 'Sob medida', desc: 'Mesa de jantar octogonal com centro giratório, feita sob medida em madeira de tauari.' },
    { f: 'estante-rack-sob-medida', nome: 'Estante e rack', linha: 'interno', nota: 'Sob medida · Nova Petrópolis', desc: 'Conjunto de estantes e rack com gavetas, desenhado para a parede da cliente.' }
  ],
  madeiras: [
    { nome: 'Garapeira', uso: 'Área externa', cor: '#b9832f', texto: 'Tonalidade quente, entre o dourado e o castanho-amarelado. Densa e robusta, resiste a sol, chuva e umidade com pouca manutenção.', pontos: ['Alta resistência ao tempo', 'Durabilidade excepcional', 'Veios marcantes'] },
    { nome: 'Tauari', uso: 'Ambientes internos', cor: '#d9b88a', texto: 'Coloração clara e uniforme que traz amplitude e aconchego. Acabamento impecável para salas, quartos, cozinhas e espaços gourmet.', pontos: ['Tonalidade suave', 'Riqueza nos detalhes', 'Versátil em qualquer estilo'] },
    { nome: 'Grapia', uso: 'Balanços e estruturas', cor: '#a8692f', texto: 'Madeira nobre e firme, permite peças mais finas e leves no visual mantendo a solidez da madeira maciça.', pontos: ['Estrutura firme', 'Desenho mais leve', 'Madeira maciça'] }
  ],
  cidades: ['Nova Petrópolis', 'Gramado', 'Canela', 'todo o Brasil']
};
window.SUL.zap = (msg) => `https://wa.me/${window.SUL.whatsapp}?text=${encodeURIComponent(msg || 'Olá! Vi o site da Sul Móveis e gostaria de mais informações.')}`;
window.SUL.zapPeca = (p) => window.SUL.zap(`Olá! Gostaria de um orçamento da peça "${p.nome}" que vi no site.`);
