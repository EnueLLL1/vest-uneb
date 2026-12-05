/**
 * @fileoverview Roteiro declarativo do Eixo 3 (Função Quadrática & Parábola).
 * Dados 100% separados da UI para reutilizar o mesmo player em outros eixos e matérias.
 */

export const ALGEBRA_LESSON = {
  id: 'mod-algebra',
  subject: 'matematica',
  axisNumber: 3,
  shortTitle: 'Eixo 3 • Parábola',
  title: 'Função Quadrática e Parábola',
  drawer: {
    formulas: [
      { label: 'Forma geral', expr: 'f(x) = ax² + bx + c   (com a ≠ 0)' },
      { label: 'Discriminante', expr: 'Δ = b² - 4ac' },
      { label: 'Vértice', expr: 'xᵥ = -b / (2a)   |   yᵥ = -Δ / (4a)' },
      { label: 'Raízes reais', expr: 'x = (-b ± √Δ) / (2a)' },
      { label: 'Corte no eixo Y', expr: '(0, c) — basta fazer x = 0' }
    ],
    concepts: [
      { term: 'Coeficiente a', desc: 'Controla a abertura. Se a > 0, abre para cima (mínimo); se a < 0, abre para baixo (máximo).' },
      { term: 'Coeficiente b', desc: 'Define se a curva sobe ou desce ao cruzar Y e desloca o vértice na horizontal: xᵥ = -b / (2a).' },
      { term: 'Coeficiente c', desc: 'Marca exatamente a altura em que a parábola corta o eixo vertical: ponto (0, c).' },
      { term: 'Discriminante Δ', desc: 'Δ > 0 corta o eixo X duas vezes; Δ = 0 tangencia em um ponto; Δ < 0 não toca o eixo X.' }
    ],
    transcriptTitle: 'Transcrição — Pílula animada do Eixo 3 (51s)',
    transcript: [
      'Na função quadrática, cada letra da fórmula controla um traço visível da parábola. Veja o significado de cada uma na prática.',
      'O coeficiente a manda na abertura da curva. Positivo, boca para cima com mínimo. Negativo, boca para baixo com máximo.',
      'O termo c em roxo marca onde a curva corta o eixo vertical. Fazendo x igual a zero, sobra exatamente o ponto c.',
      'Em âmbar, o vértice V é o ponto mais fundo ou mais alto da curva. O eixo tracejado divide o gráfico em dois lados iguais.',
      'O delta mostra quantas vezes a curva corta o eixo horizontal. Com delta positivo, temos duas raízes reais em verde.',
      'Se delta zera, a curva só encosta no chão em um ponto. Se delta fica negativo, ela sobe e não toca o eixo nenhuma vez.',
      'Agora teste esses controles no Laboratório Vivo.'
    ],
    teacherNote: 'Mostre o eixo de simetria tracejado passando em xᵥ: as raízes ficam sempre à mesma distância dele. No Laboratório Livre, use os 4 cenários prontos para alternar entre Δ > 0, Δ = 0 e Δ < 0 em segundos.'
  },
  scenes: [
    {
      id: 'abertura',
      kind: 'hook',
      kicker: 'Eixo 3 • Parábola',
      title: 'O que três números fazem com uma curva?',
      copy: 'Em f(x) = x² - 2x - 3, cada coeficiente controla uma marca visível no gráfico. Você não precisa montar tabela para enxergar a parábola.',
      ctaLabel: 'Continuar',
      svgDiagram: {
        ariaLabel: 'Diagrama da parábola f(x) = x² - 2x - 3 com corte Y em (0, -3), vértice V(1, -4) e raízes -1 e 3',
        caption: 'Caso da aula: f(x) = x² - 2x - 3',
        equation: 'f(x) = 1x² - 2x - 3',
        highlights: [
          { label: 'a = 1', detail: 'abre para cima' },
          { label: 'c = -3', detail: 'corta Y em (0, -3)' },
          { label: 'V(1, -4)', detail: 'ponto mais baixo' }
        ]
      }
    },
    {
      id: 'pilula-video',
      kind: 'video',
      kicker: 'Visão geral • 51s',
      title: 'Veja a, c, vértice e delta agindo juntos',
      copy: 'Em menos de um minuto, observe como a curva vira, sobe e cruza os eixos. Se preferir ler, a transcrição está no botão Apoio.',
      videoContainerId: 'video-figure-eixo3',
      ctaLabel: 'Testar no gráfico'
    },
    {
      id: 'missao-concavidade',
      kind: 'sim-mission',
      kicker: 'Descoberta 1',
      title: 'Vire a parábola de cabeça para baixo',
      copy: 'Arraste apenas o coeficiente a para um valor negativo. Observe o vértice âmbar deixar de ser mínimo e virar ponto de máximo.',
      preset: { a: 1, b: -2, c: -3 },
      focusControls: ['a'],
      check: (ctx) => Number.isFinite(ctx.a) && ctx.a < 0,
      hint: 'Deslize o controle do coeficiente a para a esquerda do zero (por exemplo, a = -1).',
      getSuccessMessage: (ctx, calc) => {
        const xv = calc?.vertex ? calc.vertex.xv.toFixed(1) : '0';
        const yv = calc?.vertex ? calc.vertex.yv.toFixed(1) : '0';
        return `Com a = ${ctx.a}, a curva abre para baixo e o vértice V(${xv}, ${yv}) passa a ser ponto de máximo.`;
      },
      getOutOfConditionMessage: (ctx) => {
        if (ctx.a === 0) {
          return 'Com a = 0, a curva vira uma reta (função afim) e perde a concavidade. Arraste a para um valor negativo.';
        }
        return `Com a = ${ctx.a} (positivo), a curva voltou a abrir para cima (mínimo). Arraste a para a esquerda do zero.`;
      },
      solutionPreset: { a: -1, b: -2, c: -3 },
      ctaLabel: 'Continuar'
    },
    {
      id: 'missao-delta',
      kind: 'sim-mission',
      kicker: 'Descoberta 2',
      title: 'Faça a curva flutuar sem tocar o eixo X',
      copy: 'Com a positivo, suba o coeficiente c até a parábola não cruzar mais o eixo horizontal. Repare no sinal de Δ.',
      preset: { a: 1, b: 0, c: -2 },
      focusControls: ['c'],
      check: (ctx, calc) => Number.isFinite(ctx.a) && ctx.a > 0 && calc?.isQuadratic && calc.delta < 0,
      hint: 'Mantenha a = 1 e leve o coeficiente c para cima de 0 (ex.: c = 2). Assim Δ = b² - 4ac fica negativo.',
      getSuccessMessage: (ctx, calc) =>
        `Com c = ${ctx.c}, o corte sobe para (0, ${ctx.c}) e Δ = ${calc.delta.toFixed(1)} fica negativo: zero raízes reais.`,
      getOutOfConditionMessage: (ctx, calc) => {
        const dStr = calc?.isQuadratic ? calc.delta.toFixed(1) : '—';
        return `Com c = ${ctx.c}, Δ = ${dStr} ainda não é negativo e a curva toca o eixo X. Suba o valor de c.`;
      },
      solutionPreset: { a: 1, b: 0, c: 2 },
      ctaLabel: 'Ir para o desafio'
    },
    {
      id: 'desafio-vertice',
      kind: 'sim-mission',
      kicker: 'Desafio no simulador',
      title: 'Posicione o vértice exatamente em V(2, -1)',
      copy: 'Mantenha a abertura para cima (a > 0) e ajuste a, b e c até o ponto âmbar estacionar em V(2, -1).',
      challengeIndex: 0,
      preset: { a: 1, b: -2, c: -3 },
      focusControls: ['a', 'b', 'c'],
      check: (ctx, calc) =>
        Boolean(
          calc?.isQuadratic &&
          ctx.a > 0 &&
          calc.vertex &&
          Math.abs(calc.vertex.xv - 2) < 1e-6 &&
          Math.abs(calc.vertex.yv + 1) < 1e-6
        ),
      hint: 'Fixe a = 1. Para xᵥ = -b/(2a) = 2, use b = -4. Depois escolha c = 3 para f(2) = 4 - 8 + 3 = -1.',
      getSuccessMessage: () =>
        'Em f(x) = x² - 4x + 3, temos a = 1 > 0, xᵥ = 4/2 = 2 e yᵥ = 4 - 8 + 3 = -1. Desafio registrado!',
      getOutOfConditionMessage: (ctx, calc) => {
        if (!calc?.isQuadratic) {
          return 'Com a = 0 não há vértice. Mantenha a > 0 e ajuste b e c para levar V até (2, -1).';
        }
        return `Vértice atual em V(${calc.vertex.xv.toFixed(1)}, ${calc.vertex.yv.toFixed(1)}). Ajuste até chegar em V(2, -1) com a > 0.`;
      },
      solutionPreset: { a: 1, b: -4, c: 3 },
      ctaLabel: 'Ir para a prática'
    },
    {
      id: 'pratica-lucro',
      kind: 'practice',
      kicker: 'Sua vez • 1 de 2',
      title: 'Onde o lucro diário atinge o pico?',
      copy: 'Novo caso: o lucro de um produtor segue L(x) = -x² + 12x - 20, com x em toneladas. Qual produção x maximiza o lucro?',
      challengeIndex: 1,
      optionFeedback: [
        'Em x = 2, L(2) = -4 + 24 - 20 = 0 (é uma raiz, onde o lucro zera, não o máximo).',
        'Certo! Com a = -1 e b = 12, o pico ocorre em xᵥ = -12 / (2 · (-1)) = 6 toneladas.',
        'Em x = 10, L(10) = -100 + 120 - 20 = 0 (a outra raiz da parábola, não o vértice).',
        'Atenção: 16 é o valor do lucro máximo (yᵥ), mas a pergunta pede a quantidade produzida (xᵥ = 6).'
      ],
      ctaLabel: 'Próxima questão'
    },
    {
      id: 'pratica-sinal',
      kind: 'practice',
      kicker: 'Sua vez • 2 de 2',
      title: 'O que a > 0 e Δ < 0 dizem sobre o gráfico?',
      copy: 'Sem desenhar ponto a ponto: se uma função quadrática tem a > 0 e Δ < 0, onde a curva fica no plano?',
      challengeIndex: 2,
      optionFeedback: [
        'Cortar o eixo X em dois pontos exige Δ > 0, não Δ < 0.',
        'Tangenciar o eixo X em um ponto acontece quando Δ = 0.',
        'Certo! Δ < 0 indica zero raízes reais; como a > 0 abre para cima, toda a curva fica acima do eixo X.',
        'Com a > 0 a parábola abre para cima e tem ponto de mínimo, não de máximo.'
      ],
      ctaLabel: 'Ver fechamento'
    },
    {
      id: 'fechamento',
      kind: 'summary',
      kicker: 'Fechamento',
      title: 'Agora você lê a parábola direto da fórmula',
      copy: 'Na próxima questão de 2º grau da UNEB, basta checar três marcas antes de fazer conta:',
      takeaways: [
        { badge: 'a', title: 'Abertura e extremo', desc: 'a > 0 abre para cima (mínimo); a < 0 abre para baixo (máximo).' },
        { badge: 'c', title: 'Corte vertical', desc: 'O ponto (0, c) entrega na hora onde a curva atravessa o eixo Y.' },
        { badge: 'Δ e V', title: 'Raízes e vértice', desc: 'O sinal de Δ conta as raízes; xᵥ = -b/(2a) localiza o pico ou fundo.' }
      ],
      allowFreeLab: true,
      ctaLabel: 'Concluir Eixo 3'
    }
  ]
};
