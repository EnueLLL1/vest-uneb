/**
 * @fileoverview Roteiro declarativo do Eixo 5 (Matemática Financeira — Simples vs. Composto).
 * Didática narrativa: conflito do "empate no mês 1", por que o composto descola a partir de t = 2,
 * armadilha do desconto à vista vs parcelado e feedback causal.
 */

function createFinHookVisual() {
  const board = document.createElement('div');
  board.className = 'lesson-editorial-board';
  board.setAttribute('role', 'img');
  board.setAttribute('aria-label', 'Evolução de R$ 1.000 a 10% ao mês comparando juros simples e compostos do mês 1 ao mês 3.');

  const title = document.createElement('p');
  title.className = 'lesson-editorial-board-title';
  title.textContent = 'R$ 1.000 a 10% ao mês: quando os regimes se separam?';

  const grid = document.createElement('div');
  grid.className = 'lesson-editorial-grid-2';

  const cells = [
    { val: 'Mês 1: empate', sub: 'Simples: R$ 1.100 | Composto: R$ 1.100. No 1º período ainda não há juros sobre juros.', tone: '' },
    { val: 'Mês 2: +R$ 10 extras', sub: 'Simples: R$ 1.200 | Composto: R$ 1.210 (10% sobre os R$ 100 de juros do mês 1).', tone: 'is-accent' },
    { val: 'Mês 6: +R$ 171,56', sub: 'Simples: R$ 1.600 | Composto: R$ 1.771,56. A curva exponencial descola da reta.', tone: 'is-ok' },
    { val: 'Armadilha clássica', sub: 'Subir 10% e cair 10% dá 1,10 × 0,90 = 0,99 (-1% líquido), não volta ao início!', tone: 'is-alert' }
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

export const FINANCAS_LESSON = {
  id: 'mod-financas',
  subject: 'matematica',
  axisNumber: 5,
  shortTitle: 'Eixo 5 • Finanças',
  title: 'Matemática Financeira: Simples vs. Composto',
  drawer: {
    formulas: [
      { label: 'Juros Simples (PA)', expr: 'M = C · (1 + i · t)' },
      { label: 'Juros Compostos (PG)', expr: 'M = C · (1 + i)ᵗ' },
      { label: 'Fator multiplicativo', expr: 'Aumento i: ×(1 + i)   |   Desconto d: ×(1 - d)' },
      { label: 'Taxa real no parcelado', expr: 'i = (Preço_Parcelado / Preço_À_Vista) - 1' }
    ],
    concepts: [
      { term: 'Juros Simples', desc: 'A taxa incide sempre sobre o capital inicial C — gera crescimento linear (reta).' },
      { term: 'Juros Compostos', desc: 'A taxa incide sobre o montante acumulado do período anterior — gera crescimento exponencial.' },
      { term: 'Desconto à vista', desc: 'Quem paga parcelado financia o valor À VISTA, não o preço de etiqueta.' }
    ],
    teacherNote: 'No Laboratório Livre, use a tabela de evolução para provar que em t = 1 os regimes empatam e o efeito "juros sobre juros" só nasce a partir de t ≥ 2.'
  },
  scenes: [
    {
      id: 'abertura-juros',
      kind: 'hook',
      title: 'Por que 10% + 10% nos juros compostos dá 21%?',
      copy: 'No primeiro mês, juros simples e compostos entregam exatamente o mesmo valor. A diferença nasce no segundo mês, quando os juros começam a render sobre os próprios juros.',
      highlights: [
        { label: 't = 1', detail: 'empate exato' },
        { label: 't ≥ 2', detail: 'composto descola' }
      ],
      renderVisual: createFinHookVisual,
      ctaLabel: 'Ver no gráfico'
    },
    {
      id: 'missao-empate-descolamento',
      kind: 'sim-mission',
      kicker: 'Descoberta 1',
      title: 'Encontre o instante em que a diferença zera',
      copy: 'Arraste apenas o controle de Tempo (t) até 1 período e confira que Simples e Composto empatam exatamente em R$ 1.100,00.',
      preset: { capital: 1000, rate: 10, time: 6 },
      focusControls: ['time'],
      check: (ctx) => Number(ctx.time) === 1,
      hint: 'Leve o controle "Tempo em períodos (t)" todo para a esquerda até t = 1.',
      getSuccessMessage: () => 'Em t = 1, a diferença é R$ 0,00: ambos aplicam 10% uma única vez sobre os R$ 1.000 iniciais.',
      getOutOfConditionMessage: (ctx) =>
        `Com t = ${ctx.time} períodos já existe diferença de juros sobre juros. Arraste t até 1 para ver o empate.`,
      solutionPreset: { capital: 1000, rate: 10, time: 1 },
      ctaLabel: 'Ir para o desafio'
    },
    {
      id: 'desafio-composto',
      kind: 'sim-mission',
      kicker: 'Desafio no simulador',
      title: 'Simule R$ 2.000 a 10% durante 2 períodos',
      copy: 'Configure Capital = 2000, Taxa = 10% e Tempo = 2 para isolar exatamente quanto o regime composto gera a mais no 2º período.',
      challengeIndex: 0,
      preset: { capital: 1000, rate: 10, time: 6 },
      focusControls: ['capital', 'rate', 'time'],
      check: (ctx) =>
        Math.abs(Number(ctx.capital) - 2000) < 0.01 &&
        Math.abs(Number(ctx.rate) - 10) < 0.01 &&
        Number(ctx.time) === 2,
      hint: 'Digite 2000 em Capital Inicial, ajuste Taxa para 10% e Tempo para 2 períodos (diferença de R$ 20,00).',
      getSuccessMessage: () => 'Correto! Simples = R$ 2.400,00 vs Composto = R$ 2.420,00 (+R$ 20,00 vindos de 10% sobre os R$ 200 do 1º mês).',
      getOutOfConditionMessage: (ctx) =>
        `Atual: C = R$ ${ctx.capital}, i = ${ctx.rate}%, t = ${ctx.time}. Ajuste para C = 2000, i = 10% e t = 2.`,
      solutionPreset: { capital: 2000, rate: 10, time: 2 },
      ctaLabel: 'Ir para a prática'
    },
    {
      id: 'pratica-reajustes',
      kind: 'practice',
      kicker: 'Sua vez • 1 de 2',
      title: 'Quanto custa um boleto após dois reajustes de 10%?',
      copy: 'Novo caso: um boleto de R$ 500,00 sofreu dois reajustes compostos sucessivos de 10%. Qual é o valor final?',
      challengeIndex: 1,
      optionFeedback: [
        'R$ 550,00 aplica apenas um reajuste de 10% (faltou o segundo período).',
        'R$ 600,00 soma 10% + 10% = 20% (juro simples), ignorando os 10% sobre o primeiro acréscimo de R$ 50.',
        'Certo! 500 × 1,10 × 1,10 = 500 × 1,21 = R$ 605,00 (alta acumulada de 21%).',
        'R$ 610,00 superestima o segundo reajuste: 10% de R$ 550 é R$ 55, levando a R$ 605.'
      ],
      ctaLabel: 'Próxima questão'
    },
    {
      id: 'pratica-avista',
      kind: 'practice',
      kicker: 'Sua vez • 2 de 2',
      title: 'Qual é a taxa real embutida no "sem acréscimo"?',
      copy: 'Uma TV custa R$ 2.000 em 30 dias ou R$ 1.800 à vista (10% de desconto). Qual taxa mensal paga quem escolhe 30 dias?',
      challengeIndex: 2,
      optionFeedback: [
        '10,00% divide os R$ 200 pelo preço de etiqueta (R$ 2.000), mas o valor financiado é o preço à vista.',
        '9,00% inverte a relação percentual sobre a base errada.',
        '12,50% corresponde a 1/8, mas a razão aqui é 200 / 1800 = 1/9.',
        'Certo! Os R$ 200 extras incidem sobre os R$ 1.800 à vista: 200 / 1800 = 1/9 ≈ 11,11% ao mês.'
      ],
      ctaLabel: 'Ver fechamento'
    },
    {
      id: 'fechamento-financas',
      kind: 'summary',
      kicker: 'Fechamento',
      title: 'Pense em fatores multiplicativos, nunca em soma solta',
      copy: 'Com estas três chaves você evita as pegadinhas financeiras clássicas da UNEB:',
      takeaways: [
        { badge: '×(1 + i)ᵗ', title: 'Fator de correção', desc: 'Aumentos sucessivos se multiplicam: dois aumentos de 10% viram ×1,21.' },
        { badge: 't ≥ 2', title: 'Onde nasce o composto', desc: 'No 1º período ambos empatam; do 2º em diante os juros rendem juros.' },
        { badge: 'Base à vista', title: 'Taxa real no parcelado', desc: 'Sempre divida o acréscimo pelo valor à vista para achar os juros verdadeiros.' }
      ],
      allowFreeLab: true,
      ctaLabel: 'Concluir Eixo 5'
    }
  ]
};
