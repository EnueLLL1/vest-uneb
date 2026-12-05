/**
 * @fileoverview Roteiro declarativo do Eixo 6 (Tratamento da Informação & Estatística).
 * Didática narrativa: por que ordenar antes da mediana, Sturges para organizar amostras grandes,
 * escolha de gráficos do Apêndice A (UNEB) e feedback causal.
 */

function createStatsHookVisual() {
  const board = document.createElement('div');
  board.className = 'lesson-editorial-board';
  board.setAttribute('role', 'img');
  board.setAttribute('aria-label', 'Comparação entre lista desordenada e ROL ordenado com destaque da Mediana e das barras coladas do Histograma.');

  const title = document.createElement('p');
  title.className = 'lesson-editorial-board-title';
  title.textContent = 'Por que um único valor extremo engana a Média?';

  const grid = document.createElement('div');
  grid.className = 'lesson-editorial-grid-2';

  const cells = [
    { val: 'ROL: 5, 6, 7, 9, 9, 10', sub: 'Sempre ordene antes de buscar o centro. Com n par, a Mediana é a média dos 2 centrais.', tone: 'is-ok' },
    { val: 'Moda ≠ Mediana', sub: 'Moda é quem mais repete (9). Mediana é a posição central (7 e 9 → 8,0).', tone: 'is-accent' },
    { val: 'Sturges: 1 + 3,3·log(n)', sub: 'Define quantas faixas (classes) resumem uma amostra grande sem perder padrão.', tone: '' },
    { val: 'Gráfico certo', sub: 'Tempo contínuo → Linhas. Classes contínuas → Histograma (barras coladas).', tone: '' }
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

export const STATS_LESSON = {
  id: 'mod-estatistica',
  subject: 'matematica',
  axisNumber: 6,
  shortTitle: 'Eixo 6 • Estatística',
  title: 'Tratamento da Informação & Estatística',
  drawer: {
    formulas: [
      { label: 'Regra de Sturges (nº de classes)', expr: 'i = 1 + 3,3 · log₁₀(n)' },
      { label: 'Amplitude da classe', expr: 'h ≥ AA / i   (onde AA = Máx - Mín)' },
      { label: 'Média aritmética', expr: 'x̄ = (Σ xᵢ) / n' },
      { label: 'Mediana (com ROL ordenado)', expr: 'n ímpar: termo central  |  n par: média dos 2 centrais' }
    ],
    concepts: [
      { term: 'ROL Ordenado', desc: 'É obrigatório colocar os dados em ordem crescente antes de identificar a Mediana.' },
      { term: 'Histograma vs Barras', desc: 'Histograma tem barras coladas (intervalos numéricos contínuos); Barras têm espaço (categorias).' },
      { term: 'Gráfico de Linhas', desc: 'Escolha padrão para evolução contínua ao longo do tempo (horas, meses, anos).' }
    ],
    teacherNote: 'Mostre no ROL colorido que qualquer amostra simétrica em torno de 7 faz Média e Mediana coincidirem (ex.: 4, 6, 7, 7, 7, 8, 8, 9).'
  },
  scenes: [
    {
      id: 'abertura-stats',
      kind: 'hook',
      title: 'O que um número fora da curva faz com a Média?',
      copy: 'Se 5 pessoas ganham R$ 2 mil e 1 ganha R$ 50 mil, a média sobe para R$ 10 mil — mas ninguém ali ganha isso. É por isso que a UNEB cobra Média, Mediana e Moda juntas.',
      highlights: [
        { label: 'Mediana', detail: 'resiste a extremos' },
        { label: 'Sturges', detail: 'agrupa amostras grandes' }
      ],
      renderVisual: createStatsHookVisual,
      ctaLabel: 'Testar Sturges'
    },
    {
      id: 'missao-sturges',
      kind: 'sim-mission',
      kicker: 'Descoberta 1',
      title: 'Calcule quantas classes Sturges indica para n = 50',
      copy: 'Altere o tamanho da amostra (n) para 50 na calculadora de Sturges e descubra quantas classes a regra recomenda.',
      preset: { sturgesN: 100, sturgesAA: 48 },
      focusControls: ['sturges'],
      check: (ctx) => Number(ctx.sturgesN) === 50,
      hint: 'Digite 50 no campo "Amostra (n)" da Calculadora de Sturges.',
      getSuccessMessage: () => 'Com n = 50, 1 + 3,3·log(50) ≈ 6,61, arredondando para 7 classes contínuas no histograma.',
      getOutOfConditionMessage: (ctx) =>
        `Amostra atual: n = ${ctx.sturgesN}. Digite n = 50 para descobrir quantas classes a regra recomenda.`,
      solutionPreset: { sturgesN: 50, sturgesAA: 48 },
      ctaLabel: 'Ir para o desafio'
    },
    {
      id: 'desafio-media-mediana',
      kind: 'sim-mission',
      kicker: 'Desafio no simulador',
      title: 'Equilibre Média = 7,00 e Mediana = 7,00',
      copy: 'Monte uma lista com pelo menos 8 números onde Média e Mediana sejam ambas 7,00 e clique em Calcular.',
      challengeIndex: 0,
      preset: { statData: '15, 22, 22, 28, 35, 40, 42, 50, 50, 50, 62' },
      focusControls: ['desc'],
      check: (ctx, calc) =>
        Array.isArray(ctx.values) &&
        ctx.values.length >= 8 &&
        calc !== null &&
        Math.abs(calc.media - 7) < 0.05 &&
        Math.abs(calc.mediana - 7) < 0.05,
      hint: 'Distribua 8 valores simétricos ao redor de 7 — por exemplo: 4, 6, 7, 7, 7, 8, 8, 9 (e clique em Calcular).',
      getSuccessMessage: () => 'Perfeito! Sua distribuição simétrica equilibrou Média = 7,00 e Mediana = 7,00. Desafio registrado!',
      getOutOfConditionMessage: (ctx, calc) =>
        calc
          ? `Amostra atual (${ctx.values.length} itens): Média = ${calc.media.toFixed(2)}, Mediana = ${calc.mediana.toFixed(2)}. Busque 8+ itens com ambas = 7,00.`
          : 'Digite ao menos 8 números separados por vírgula e clique em Calcular.',
      solutionPreset: { statData: '4, 6, 7, 7, 7, 8, 8, 9' },
      ctaLabel: 'Ir para a prática'
    },
    {
      id: 'pratica-mediana',
      kind: 'practice',
      kicker: 'Sua vez • 1 de 2',
      title: 'Qual é a Mediana de um grupo com 6 notas?',
      copy: 'Novo caso: as notas ordenadas de 6 candidatos foram [5, 6, 7, 9, 9, 10]. Calcule a Mediana.',
      challengeIndex: 1,
      optionFeedback: [
        '7,0 é apenas o 3º termo; com 6 itens (n par), a mediana faz a média entre o 3º (7) e o 4º (9).',
        'Certo! Com n = 6 (par), pegamos os dois termos centrais do ROL (7 e 9): (7 + 9) / 2 = 8,0.',
        '8,5 seria a média entre 8 e 9, não entre o 3º termo (7) e o 4º termo (9).',
        'Cuidado: 9,0 é a Moda (valor que mais se repete), não a Mediana.'
      ],
      ctaLabel: 'Próxima questão'
    },
    {
      id: 'pratica-grafico',
      kind: 'practice',
      kicker: 'Sua vez • 2 de 2',
      title: 'Qual gráfico representa melhor 24 horas de temperatura?',
      copy: 'Para mostrar a variação contínua da temperatura em Salvador ao longo das 24 horas do dia, qual gráfico escolher?',
      challengeIndex: 2,
      optionFeedback: [
        'Certo! Séries temporais contínuas pedem pontos conectados em sequência: Gráfico de Linhas.',
        'Setores (Pizza) servem para fatias percentuais de um todo estático, não para evolução no tempo.',
        'Gráfico de Radar compara múltiplas variáveis independentes, não uma linha do tempo.',
        'Um histograma sem eixo temporal agrupa frequências por faixa de valor, escondendo a ordem das horas.'
      ],
      ctaLabel: 'Ver fechamento'
    },
    {
      id: 'fechamento-stats',
      kind: 'summary',
      kicker: 'Fechamento',
      title: 'Ordene primeiro, escolha o gráfico pelo tipo de dado',
      copy: 'Com estes três hábitos você acerta as questões de Estatística da UNEB sem tropeçar:',
      takeaways: [
        { badge: 'ROL', title: 'Ordem antes da Mediana', desc: 'Nunca aponte o termo central sem ordenar os dados; com n par, faça a média dos dois do meio.' },
        { badge: 'Sturges', title: '1 + 3,3·log(n)', desc: 'Estima o número ideal de classes contínuas para montar a tabela e o histograma.' },
        { badge: 'Gráfico', title: 'Tempo vs Categorias', desc: 'Evolução no tempo pede Linhas; proporção de poucas fatias pede Setores; classes contínuas pedem Histograma.' }
      ],
      allowFreeLab: true,
      ctaLabel: 'Concluir Eixo 6'
    }
  ]
};
