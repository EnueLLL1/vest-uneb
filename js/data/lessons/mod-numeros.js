/**
 * @fileoverview Roteiro declarativo do Eixo 2 (Números, Sequências PA/PG & Combinatória).
 * Didática narrativa: caso único (Ana, Beto e Caio no pódio vs comissão) + vídeo Manim +
 * micro-missões focando 1 painel por vez (Combinatória ou PA/PG).
 */

function createCombHookVisual() {
  const board = document.createElement('div');
  board.className = 'lesson-editorial-board';
  board.setAttribute('role', 'img');
  board.setAttribute('aria-label', 'Comparação entre pódio onde a ordem importa (6 casos) e comissão onde a ordem não importa (3 grupos) escolhendo 2 entre Ana, Beto e Caio.');

  const title = document.createElement('p');
  title.className = 'lesson-editorial-board-title';
  title.textContent = '3 alunos (Ana, Beto, Caio) para escolher 2';

  const grid = document.createElement('div');
  grid.className = 'lesson-editorial-grid-2';

  const cells = [
    {
      val: 'Pódio: 6 resultados',
      sub: '1º Ana, 2º Beto ≠ 1º Beto, 2º Ana. Trocar a ordem cria outro resultado (Arranjo).',
      tone: 'is-accent'
    },
    {
      val: 'Comissão: 3 grupos',
      sub: '{Ana, Beto} = {Beto, Ana}. Como a ordem não muda o grupo, dividimos por 2! (Combinação).',
      tone: 'is-ok'
    }
  ];

  cells.forEach((c) => {
    const cell = document.createElement('div');
    cell.className = `lesson-editorial-cell ${c.tone}`.trim();
    const v = document.createElement('span');
    v.className = 'lesson-editorial-val';
    v.textContent = c.val;
    const s = document.createElement('span');
    s.className = 'lesson-editorial-sub';
    s.textContent = c.sub;
    cell.append(v, s);
    grid.appendChild(cell);
  });

  board.append(title, grid);
  return board;
}

export const COMBINATORIA_LESSON = {
  id: 'mod-numeros',
  subject: 'matematica',
  axisNumber: 2,
  shortTitle: 'Eixo 2 • Contagem',
  title: 'Números, Sequências e Combinatória',
  drawer: {
    formulas: [
      { label: 'Arranjo simples (ordem importa)', expr: 'A(n, p) = n! / (n - p)!' },
      { label: 'Combinação simples (ordem não importa)', expr: 'C(n, p) = n! / [p! · (n - p)!]' },
      { label: 'Permutação com repetição', expr: 'P = n! / (a! · b! · ...)' },
      { label: 'Progressão Aritmética (PA)', expr: 'aₙ = a₁ + (n - 1)·r   |   Sₙ = (a₁ + aₙ)·n / 2' },
      { label: 'Progressão Geométrica (PG)', expr: 'aₙ = a₁ · q^(n - 1)   |   Sₙ = a₁·(qⁿ - 1) / (q - 1)' }
    ],
    concepts: [
      { term: 'Teste da ordem', desc: 'Troque dois escolhidos de lugar: se mudou o resultado (pódio, senha), é Arranjo; se continuou o mesmo grupo (comissão, dupla), é Combinação.' },
      { term: 'Soma de Gauss (PA)', desc: 'Juntar extremos opostos (a₁ + aₙ) gera sempre o mesmo valor; multiplicando por n/2 sai a soma.' },
      { term: 'Crescimento em PA vs PG', desc: 'Na PA você soma uma constante r; na PG você multiplica por uma constante q a cada passo.' }
    ],
    transcriptTitle: 'Transcrição — Pílula animada do Eixo 2 (50s)',
    transcript: [
      'No Eixo dois, imagine uma progressão aritmética em degraus, do primeiro termo a1 até o último termo an.',
      'Virando uma cópia de cabeça para baixo, formamos um retângulo de largura n por altura a1 + an.',
      'Dividindo por dois: soma dos extremos vezes a metade dos termos.',
      'Agora em contagem: três alunos, Ana, Beto e Caio, para escolher dois. Trocar a ordem muda o resultado?',
      'Num pódio de primeiro e segundo lugares, Ana e Beto é diferente de Beto e Ana. Como a ordem importa, usamos arranjo: seis pódios.',
      'Já numa comissão sem cargos, Ana e Beto formam o mesmo grupo. Dividimos pelo fatorial de p para cortar repetições: três comissões pela combinação.',
      'Resumo: extremos na soma e ordem no pódio.'
    ],
    teacherNote: 'Oriente a turma com a pergunta-chave: "Trocar a ordem gera um caso diferente?" Alterne entre Arranjo e Combinação mantendo N e P fixos para provar a divisão por p!.'
  },
  scenes: [
    {
      id: 'abertura-ordem',
      kind: 'hook',
      title: 'Ana e Beto formam um resultado ou dois?',
      copy: 'Antes de escolher qualquer fórmula de contagem, faça um único teste: troque duas pessoas de lugar e veja se a situação mudou.',
      highlights: [
        { label: 'Mudou', detail: 'Arranjo (pódio, senha)' },
        { label: 'Mesmo grupo', detail: 'Combinação (comissão)' }
      ],
      renderVisual: createCombHookVisual,
      ctaLabel: 'Ver animação (50s)'
    },
    {
      id: 'pilula-eixo2',
      kind: 'video',
      kicker: 'Visão geral • 50s',
      title: 'Soma de Gauss e a divisão por p! na prática',
      copy: 'Observe como o retângulo da PA e a diferença entre pódio e comissão evitam decorar fórmulas soltas. A transcrição completa está em Apoio.',
      videoContainerId: 'video-figure-eixo2',
      ctaLabel: 'Testar no simulador'
    },
    {
      id: 'missao-divisao-fatorial',
      kind: 'sim-mission',
      kicker: 'Descoberta 1',
      title: 'Corte as repetições de ordem com 1 clique',
      copy: 'Com n = 5 e p = 3, temos 60 pódios possíveis. Clique em "Ordem NÃO importa (Combinação)" e veja o total ser dividido por 3! = 6.',
      preset: { n: 5, p: 3, isCombinationMode: false },
      focusControls: ['comb'],
      check: (ctx) => ctx.isCombinationMode === true && ctx.n === 5 && ctx.p === 3,
      hint: 'Clique no botão verde "Ordem NÃO importa (Combinação)" mantendo n = 5 e p = 3.',
      getSuccessMessage: () => 'De 60 arranjos para 10 combinações: cada trio tinha 3! = 6 ordens repetidas que foram eliminadas.',
      getOutOfConditionMessage: (ctx) =>
        `Estado atual: ${ctx.isCombinationMode ? 'Combinação' : 'Arranjo'} com n = ${ctx.n} e p = ${ctx.p}. Deixe n = 5, p = 3 em Combinação.`,
      solutionPreset: { n: 5, p: 3, isCombinationMode: true },
      ctaLabel: 'Ir para o desafio'
    },
    {
      id: 'desafio-comissao',
      kind: 'sim-mission',
      kicker: 'Desafio no simulador',
      title: 'Monte uma comissão de 2 entre 6 estudantes',
      copy: 'Não há cargos distintos. Escolha o modo correto e ajuste os sliders n e p para encontrar o total de comissões.',
      challengeIndex: 0,
      preset: { n: 7, p: 3, isCombinationMode: false },
      focusControls: ['comb'],
      check: (ctx) => ctx.n === 6 && ctx.p === 2 && ctx.isCombinationMode === true,
      hint: 'Comissão sem cargos é Combinação. Selecione "Ordem NÃO importa" e ajuste n = 6 e p = 2 (resultado: 15).',
      getSuccessMessage: () => 'Exato! C(6, 2) = 30 / 2! = 15 comissões distintas. Desafio registrado!',
      getOutOfConditionMessage: (ctx) =>
        `Atual: ${ctx.isCombinationMode ? 'Combinação' : 'Arranjo'} (${ctx.n}, ${ctx.p}). Configure Combinação com n = 6 e p = 2.`,
      solutionPreset: { n: 6, p: 2, isCombinationMode: true },
      ctaLabel: 'Comparar PA e PG'
    },
    {
      id: 'missao-pa-vs-pg',
      kind: 'sim-mission',
      kicker: 'Descoberta 2',
      title: 'Troque de PA para PG e veja o salto no 6º termo',
      copy: 'Com a₁ = 2, razão 2 e n = 6, a PA chega apenas a 12. Clique em PG para trocar a soma por multiplicação.',
      preset: { seqType: 'pa', seqA1: 2, seqRaz: 2, seqN: 6 },
      focusControls: ['seq'],
      check: (ctx) => ctx.seqType === 'pg' && ctx.seqA1 === 2 && ctx.seqRaz === 2 && ctx.seqN === 6,
      hint: 'Clique no botão "PG" no canto superior direito do laboratório de sequências.',
      getSuccessMessage: () => 'Na PG com q = 2, o 6º termo salta de 12 para 64 (2 · 2⁵), porque cada passo dobra o anterior.',
      getOutOfConditionMessage: (ctx) =>
        `Você está em ${ctx.seqType === 'pg' ? 'PG' : 'PA'} (a₁=${ctx.seqA1}, razão=${ctx.seqRaz}, n=${ctx.seqN}). Selecione PG com 2, 2 e 6.`,
      solutionPreset: { seqType: 'pg', seqA1: 2, seqRaz: 2, seqN: 6 },
      ctaLabel: 'Ir para a prática'
    },
    {
      id: 'pratica-anagramas',
      kind: 'practice',
      kicker: 'Sua vez • 1 de 2',
      title: 'Quantos anagramas tem a palavra SALVADOR?',
      copy: 'Conte todas as letras de SALVADOR e verifique se alguma se repete antes de calcular o fatorial.',
      challengeIndex: 1,
      optionFeedback: [
        '40.320 é 8! — faltou dividir por 2! porque a letra "A" aparece duas vezes em SALVADOR.',
        'Certo! São 8 letras com 2 repetições de "A": 8! / 2! = 40.320 / 2 = 20.160 anagramas.',
        '10.080 equivale a dividir por 4 (2! · 2!), mas apenas a letra "A" se repete na palavra.',
        '5.040 é 7!, como se a palavra tivesse apenas 7 letras.'
      ],
      ctaLabel: 'Próxima questão'
    },
    {
      id: 'pratica-pg-bacterias',
      kind: 'practice',
      kicker: 'Sua vez • 2 de 2',
      title: 'Qual será o 5º termo da colônia de bactérias?',
      copy: 'Novo caso: uma cultura começa com 3 bactérias (a₁ = 3) e dobra a cada hora. Quantas haverá no 5º termo?',
      challengeIndex: 2,
      optionFeedback: [
        '15 seria uma conta linear (3 × 5), mas dobrar a cada hora é crescimento exponencial (PG).',
        '32 é apenas 2⁵, esquecendo o valor inicial a₁ = 3 e usando o expoente errado.',
        'Certo! Na PG com a₁ = 3 e q = 2, o 5º termo dá 4 saltos: a₅ = 3 · 2⁴ = 3 · 16 = 48.',
        'Cuidado: 96 é 3 · 2⁵ (6º termo). Do 1º ao 5º termo multiplicamos a razão apenas n - 1 = 4 vezes.'
      ],
      ctaLabel: 'Ver fechamento'
    },
    {
      id: 'fechamento-numeros',
      kind: 'summary',
      kicker: 'Fechamento',
      title: 'Ordem na contagem e salto constante nas sequências',
      copy: 'Antes de aplicar qualquer fórmula do Eixo 2 na UNEB, cheque estas três decisões:',
      takeaways: [
        { badge: 'A × C', title: 'Ordem importa?', desc: 'Se trocar dois elementos cria outro caso, use Arranjo; se não, divida por p! (Combinação).' },
        { badge: 'n! / a!', title: 'Letras repetidas', desc: 'Em anagramas, divida o fatorial total pelo fatorial de cada letra repetida.' },
        { badge: 'PA × PG', title: 'Soma ou multiplica?', desc: 'PA soma r por passo; PG multiplica por q com expoente sempre igual a n - 1.' }
      ],
      allowFreeLab: true,
      ctaLabel: 'Concluir Eixo 2'
    }
  ]
};
