/**
 * @fileoverview Roteiro declarativo do Eixo 4 (Geometria & Círculo Trigonométrico).
 * Didática narrativa: altura = seno, largura = cosseno, simetria 30° ↔ 150° sem decoreba,
 * vídeo Manim (42s) + transcrição no drawer + micro-missões no círculo interativo.
 */

function createTrigHookVisual() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 440 290');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Círculo trigonométrico unitário mostrando a simetria entre 30 graus e 150 graus com mesma altura de seno (+1/2) e cossenos opostos.');
  svg.setAttribute('class', 'lesson-hook-svg');

  const bg = document.createElementNS(ns, 'rect');
  bg.setAttribute('width', '440');
  bg.setAttribute('height', '290');
  bg.setAttribute('rx', '16');
  bg.setAttribute('fill', '#0f172a');
  svg.appendChild(bg);

  const cx = 220;
  const cy = 148;
  const r = 98;

  const line = (x1, y1, x2, y2, stroke, width = '1.5', dash = '') => {
    const el = document.createElementNS(ns, 'line');
    el.setAttribute('x1', String(x1));
    el.setAttribute('y1', String(y1));
    el.setAttribute('x2', String(x2));
    el.setAttribute('y2', String(y2));
    el.setAttribute('stroke', stroke);
    el.setAttribute('stroke-width', width);
    if (dash) el.setAttribute('stroke-dasharray', dash);
    svg.appendChild(el);
  };

  // Axes
  line(cx - r - 30, cy, cx + r + 30, cy, '#475569', '1.5');
  line(cx, cy - r - 24, cx, cy + r + 24, '#475569', '1.5');

  // Unit circle
  const circle = document.createElementNS(ns, 'circle');
  circle.setAttribute('cx', String(cx));
  circle.setAttribute('cy', String(cy));
  circle.setAttribute('r', String(r));
  circle.setAttribute('fill', 'none');
  circle.setAttribute('stroke', '#64748b');
  circle.setAttribute('stroke-width', '2');
  svg.appendChild(circle);

  // 30° point and 150° symmetric point
  const dx = Math.cos(Math.PI / 6) * r;
  const dy = Math.sin(Math.PI / 6) * r;
  const p30x = cx + dx;
  const p30y = cy - dy;
  const p150x = cx - dx;
  const p150y = cy - dy;

  // Horizontal symmetry bridge
  line(p150x, p150y, p30x, p30y, 'rgba(16, 185, 129, 0.45)', '1.5', '4 4');

  // Cosine (blue) & Sine (emerald) for 30°
  line(cx, cy, p30x, cy, '#3b82f6', '3.2');
  line(p30x, cy, p30x, p30y, '#10b981', '3.2');
  line(cx, cy, p30x, p30y, '#cbd5e1', '1.5', '3 3');

  // Cosine & Sine for 150°
  line(cx, cy, p150x, cy, '#60a5fa', '2.5', '4 3');
  line(p150x, cy, p150x, p150y, '#10b981', '3.2');
  line(cx, cy, p150x, p150y, '#94a3b8', '1.5', '3 3');

  const dot = (x, y, fill) => {
    const c = document.createElementNS(ns, 'circle');
    c.setAttribute('cx', String(x));
    c.setAttribute('cy', String(y));
    c.setAttribute('r', '6');
    c.setAttribute('fill', fill);
    c.setAttribute('stroke', '#0f172a');
    c.setAttribute('stroke-width', '2');
    svg.appendChild(c);
  };
  dot(p30x, p30y, '#f59e0b');
  dot(p150x, p150y, '#f59e0b');

  const text = (x, y, txt, fill, anchor = 'start', size = '13') => {
    const t = document.createElementNS(ns, 'text');
    t.setAttribute('x', String(x));
    t.setAttribute('y', String(y));
    t.setAttribute('fill', fill);
    t.setAttribute('font-size', size);
    t.setAttribute('font-weight', '700');
    t.setAttribute('font-family', 'Inter, system-ui, sans-serif');
    t.setAttribute('text-anchor', anchor);
    t.textContent = txt;
    svg.appendChild(t);
  };

  text(p30x + 10, p30y - 4, '30°', '#fde68a', 'start');
  text(p150x - 10, p150y - 4, '150°', '#fde68a', 'end');
  text(cx, p30y - 10, 'mesma altura: sen = +1/2', '#6ee7b7', 'middle', '12');
  text(cx + dx * 0.5, cy + 18, '+√3/2', '#93c5fd', 'middle', '12');
  text(cx - dx * 0.5, cy + 18, '-√3/2', '#93c5fd', 'middle', '12');
  text(cx, 24, 'sen (vertical)', '#34d399', 'middle', '12');
  text(424, cy - 8, 'cos', '#60a5fa', 'end', '12');

  return svg;
}

export const TRIG_LESSON = {
  id: 'mod-trig',
  subject: 'matematica',
  axisNumber: 4,
  shortTitle: 'Eixo 4 • Trigonometria',
  title: 'Geometria & Círculo Trigonométrico',
  drawer: {
    formulas: [
      { label: 'Relação Fundamental', expr: 'sen²(θ) + cos²(θ) = 1' },
      { label: 'Tangente', expr: 'tg(θ) = sen(θ) / cos(θ)   (cos θ ≠ 0)' },
      { label: 'Redução ao 1º Quadrante', expr: '2ºQ: 180° - α  |  3ºQ: 180° + α  |  4ºQ: 360° - α' },
      { label: 'Arcos Notáveis', expr: '30° (1/2, √3/2)  |  45° (√2/2, √2/2)  |  60° (√3/2, 1/2)' },
      { label: 'Geometria Espacial UNEB', expr: 'Prisma/Cilindro: Ab·h  |  Cone/Pirâmide: (Ab·h)/3' }
    ],
    concepts: [
      { term: 'Seno (em pé)', desc: 'É a altura vertical (eixo Y). Positivo nos quadrantes de cima (1º e 2º); negativo embaixo (3º e 4º).' },
      { term: 'Cosseno (deitado)', desc: 'É a posição horizontal (eixo X). Positivo à direita (1º e 4º); negativo à esquerda (2º e 3º).' },
      { term: 'Simetria de arcos', desc: '30° e 150° estão na mesma altura (mesmo seno), mas em lados opostos (cossenos com sinais trocados).' }
    ],
    transcriptTitle: 'Transcrição — Pílula animada do Eixo 4 (42s)',
    transcript: [
      'No ciclo de raio um, a altura em verde é o seno, e a largura em azul é o cosseno.',
      'Nos arcos notáveis: em 30° (π/6), o seno vale 1/2. Em 45°, √2/2. Em 60° (π/3), sobe para √3/2.',
      'No segundo quadrante, 150° tem a mesma altura de 30°: seno igual a 1/2, mas cosseno negativo à esquerda.',
      'Completando 360° (2π), a altura negativa desenha a parte de baixo da onda.',
      'Pelo triângulo retângulo no círculo, sen²(θ) + cos²(θ) é sempre igual a 1.'
    ],
    teacherNote: 'Clique em 30° e depois em 150° no simulador para mostrar visualmente que ambos compartilham a mesma altura vertical (sen = +1/2) com cossenos opostos (±√3/2).'
  },
  scenes: [
    {
      id: 'abertura-ciclo',
      kind: 'hook',
      title: 'Você não precisa decorar a tabela dos 4 quadrantes',
      copy: 'No círculo de raio 1, o seno é a altura do ponto e o cosseno é o quanto ele foi para a direita ou para a esquerda. O sinal sai só de olhar onde o ponto caiu.',
      highlights: [
        { label: 'seno', detail: 'altura (eixo Y)' },
        { label: 'cosseno', detail: 'largura (eixo X)' }
      ],
      renderVisual: createTrigHookVisual,
      ctaLabel: 'Ver animação (42s)'
    },
    {
      id: 'pilula-eixo4',
      kind: 'video',
      kicker: 'Visão geral • 42s',
      title: 'Do círculo unitário à simetria dos quadrantes',
      copy: 'Acompanhe como os arcos de 30°, 45°, 60° e 150° se conectam à relação sen²θ + cos²θ = 1. A transcrição está no botão Apoio.',
      videoContainerId: 'video-figure-eixo4',
      ctaLabel: 'Girar o círculo'
    },
    {
      id: 'missao-sinais',
      kind: 'sim-mission',
      kicker: 'Descoberta 1',
      title: 'Leve o ponto para onde seno e cosseno são negativos',
      copy: 'Arraste o ponto no círculo (ou o slider) para o quadrante que fica à esquerda e abaixo do centro.',
      preset: { angleDeg: 45 },
      check: (ctx) => ctx.angleDeg > 180 && ctx.angleDeg < 270,
      hint: 'Esquerda (cos < 0) e abaixo (sen < 0) corresponde ao 3º Quadrante: entre 180° e 270° (ex.: 225°).',
      getSuccessMessage: (ctx) =>
        `Em ${ctx.angleDeg}° (3º Quadrante), o ponto está abaixo (sen < 0) e à esquerda (cos < 0), deixando a tangente positiva.`,
      getOutOfConditionMessage: (ctx) =>
        `Em ${ctx.angleDeg}° pelo menos um dos dois ainda não é negativo. Gire para o 3º Quadrante (entre 180° e 270°).`,
      solutionPreset: { angleDeg: 225 },
      ctaLabel: 'Ir para o desafio'
    },
    {
      id: 'desafio-simetrico',
      kind: 'sim-mission',
      kicker: 'Desafio no simulador',
      title: 'Encontre o simétrico de 30° no 2º Quadrante',
      copy: 'Gire o círculo até achar o ângulo do 2º Quadrante que mantém exatamente a mesma altura de 30° (sen = +1/2 e cos < 0).',
      challengeIndex: 0,
      preset: { angleDeg: 30 },
      check: (ctx) => Number(ctx.angleDeg) === 150,
      hint: 'No 2º Quadrante, o espelho horizontal de α é 180° - α. Calcule 180° - 30° = 150°.',
      getSuccessMessage: () => 'Exato! 150° (5π/6 rad) tem sen = +1/2 (mesma altura de 30°) e cos = -√3/2. Desafio registrado!',
      getOutOfConditionMessage: (ctx) =>
        `Ângulo atual: ${ctx.angleDeg}°. Busque 180° - 30° = 150° para espelhar 30° no 2º Quadrante.`,
      solutionPreset: { angleDeg: 150 },
      ctaLabel: 'Ir para a prática'
    },
    {
      id: 'pratica-quadrante',
      kind: 'practice',
      kicker: 'Sua vez • 1 de 2',
      title: 'Em qual quadrante cai sen(x) < 0 e cos(x) > 0?',
      copy: 'Use a leitura geométrica: altura negativa (abaixo do eixo X) e largura positiva (à direita do eixo Y).',
      challengeIndex: 1,
      optionFeedback: [
        'No 1º Quadrante tanto a altura (seno) quanto a largura (cosseno) são positivos.',
        'No 2º Quadrante o seno é positivo (acima) e o cosseno é negativo (esquerda) — exatamente o oposto.',
        'No 3º Quadrante ambos ficam negativos (abaixo e à esquerda).',
        'Certo! Direita (cos > 0) e abaixo (sen < 0) define exclusivamente o 4º Quadrante.'
      ],
      ctaLabel: 'Próxima questão'
    },
    {
      id: 'pratica-relacao-fundamental',
      kind: 'practice',
      kicker: 'Sua vez • 2 de 2',
      title: 'Qual é o valor de cos(θ) no 2º Quadrante?',
      copy: 'Novo caso: sabendo que sen(θ) = 3/5 e que θ está no 2º Quadrante, calcule o valor exato de cos(θ).',
      challengeIndex: 2,
      optionFeedback: [
        'Cuidado com a pegadinha do sinal: 4/5 acerta o módulo, mas no 2º Quadrante o ponto está à esquerda (cos < 0).',
        'Certo! (3/5)² + cos²(θ) = 1 dá cos²(θ) = 16/25; como θ está no 2º Quadrante, cos(θ) = -4/5.',
        '-3/4 é o valor da tangente (sen/cos), não do cosseno.',
        '-16/25 esqueceu de extrair a raiz quadrada de cos²(θ) = 16/25.'
      ],
      ctaLabel: 'Ver fechamento'
    },
    {
      id: 'fechamento-trig',
      kind: 'summary',
      kicker: 'Fechamento',
      title: 'O círculo entrega sinal, simetria e relação fundamental',
      copy: 'Na hora da prova da UNEB, desenhe um círculo rápido no rascunho e cheque estes três pontos:',
      takeaways: [
        { badge: 'Y / X', title: 'Seno em pé, cosseno deitado', desc: 'Cima/baixo define o sinal do seno; direita/esquerda define o do cosseno.' },
        { badge: '180° - α', title: 'Espelho no 2º Quadrante', desc: 'Arcos simétricos dividem a mesma altura (seno) e trocam o sinal do cosseno.' },
        { badge: 's² + c² = 1', title: 'Pitágoras no raio 1', desc: 'Achou um, calcula o outro pela relação fundamental e ajusta o sinal pelo quadrante.' }
      ],
      allowFreeLab: true,
      ctaLabel: 'Concluir Eixo 4'
    }
  ]
};
