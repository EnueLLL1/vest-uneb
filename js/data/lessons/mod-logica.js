/**
 * @fileoverview Roteiro declarativo do Eixo 1 (Lógica Matemática & Tabela-Verdade).
 * Didática narrativa: primeiros princípios (contrato da promessa), conflito antes da regra,
 * caso único ("Chove hoje" -> "Levo guarda-chuva") e feedback causal por distrator.
 */

function createLogicHookVisual() {
  const board = document.createElement('div');
  board.className = 'lesson-editorial-board';
  board.setAttribute('role', 'img');
  board.setAttribute('aria-label', 'Quatro cenários da promessa: Se chover hoje (P), então levo guarda-chuva (Q). Apenas Chove e Não levo quebra a promessa.');

  const title = document.createElement('p');
  title.className = 'lesson-editorial-board-title';
  title.textContent = 'Promessa: "Se chover hoje (P), levo guarda-chuva (Q)"';

  const grid = document.createElement('div');
  grid.className = 'lesson-editorial-grid-2';

  const cells = [
    { val: 'V → V = V', sub: 'Choveu e levou guarda-chuva. Promessa cumprida.', tone: 'is-ok' },
    { val: 'V → F = F', sub: 'Choveu e NÃO levou. Única promessa quebrada.', tone: 'is-alert' },
    { val: 'F → V = V', sub: 'Não choveu, mas levou mesmo assim. Não mentiu.', tone: '' },
    { val: 'F → F = V', sub: 'Não choveu e não levou. Condição nem ocorreu.', tone: '' }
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

function createLogicEquivalenceVisual() {
  const board = document.createElement('div');
  board.className = 'lesson-editorial-board';

  const title = document.createElement('p');
  title.className = 'lesson-editorial-board-title';
  title.textContent = 'Comparação direta para P → Q ("Se chover, levo guarda-chuva")';

  const grid = document.createElement('div');
  grid.className = 'lesson-editorial-grid-2';

  const cells = [
    {
      val: 'Pegadinha: ~P → ~Q',
      sub: '"Se não chover, não levo" NÃO equivale nem nega P → Q.',
      tone: 'is-alert'
    },
    {
      val: 'Negação (MANÉ): P ∧ ~Q',
      sub: 'Mantém P e nega Q: "Choveu E não levei guarda-chuva".',
      tone: 'is-accent'
    },
    {
      val: 'Contrapositiva: ~Q → ~P',
      sub: 'Inverte negando tudo: "Se não levei, então não choveu".',
      tone: 'is-ok'
    },
    {
      val: 'De Morgan: ~(P ∧ Q)',
      sub: 'Troca E por OU negando as duas partes: ~P ∨ ~Q.',
      tone: ''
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

export const LOGIC_LESSON = {
  id: 'mod-logica',
  subject: 'matematica',
  axisNumber: 1,
  shortTitle: 'Eixo 1 • Lógica',
  title: 'Lógica Matemática & Tabela-Verdade',
  drawer: {
    formulas: [
      { label: 'Condicional (P → Q)', expr: 'Só é FALSO quando P = V e Q = F (Vera Fischer)' },
      { label: 'Negação da condicional (MANÉ)', expr: '~(P → Q) ≡ P ∧ ~Q' },
      { label: 'Equivalência contrapositiva', expr: 'P → Q ≡ ~Q → ~P' },
      { label: 'Equivalência disjuntiva', expr: 'P → Q ≡ ~P ∨ Q' },
      { label: 'Leis de De Morgan', expr: '~(P ∧ Q) ≡ ~P ∨ ~Q   |   ~(P ∨ Q) ≡ ~P ∧ ~Q' }
    ],
    concepts: [
      { term: 'Conjunção (P ∧ Q)', desc: 'Só é verdadeira quando P e Q são ambas verdadeiras.' },
      { term: 'Disjunção (P ∨ Q)', desc: 'Só é falsa quando P e Q são ambas falsas.' },
      { term: 'Condicional (P → Q)', desc: 'Funciona como uma promessa: só falha quando P acontece (V) e Q falha (F).' },
      { term: 'Bicondicional (P ↔ Q)', desc: 'É verdadeira quando P e Q têm o mesmo valor lógico (ambas V ou ambas F).' }
    ],
    teacherNote: 'Peça aos alunos para encontrarem no simulador a única linha em que a promessa "Se P então Q" quebra (V → F = F) antes de apresentar a negação P ∧ ~Q (MANÉ).'
  },
  scenes: [
    {
      id: 'abertura-promessa',
      kind: 'hook',
      title: 'Quando uma promessa é quebrada?',
      copy: 'Imagine alguém dizer: "Se chover hoje, levo guarda-chuva". Das quatro situações possíveis, só uma transforma essa frase em mentira.',
      highlights: [
        { label: 'V → F = F', detail: 'única quebra' },
        { label: 'F → qualquer', detail: 'sempre verdadeira' }
      ],
      renderVisual: createLogicHookVisual,
      ctaLabel: 'Testar na tabela'
    },
    {
      id: 'missao-condicional',
      kind: 'sim-mission',
      kicker: 'Desafio no simulador',
      title: 'Encontre a única linha que deixa P → Q falsa',
      copy: 'Alterne os botões de P e Q até a coluna P → Q na tabela-verdade acender em vermelho (F).',
      challengeIndex: 0,
      preset: { propP: true, propQ: true },
      check: (ctx) => ctx.propP === true && ctx.propQ === false,
      hint: 'Para quebrar a promessa "Se chover (P), levo guarda-chuva (Q)", precisa chover (P = V) e você não levar (Q = F).',
      getSuccessMessage: () => 'Exato! P = V e Q = F é a única linha em que P → Q vale F (regra Vera Fischer).',
      getOutOfConditionMessage: (ctx) => {
        if (!ctx.propP) {
          return `Com P = F ("não choveu"), a condicional P → Q é automaticamente verdadeira. Deixe P = V e Q = F.`;
        }
        return 'Com P = V e Q = V a promessa foi cumprida (P → Q = V). Mude Q para Falso (F).';
      },
      solutionPreset: { propP: true, propQ: false },
      ctaLabel: 'Ver equivalências'
    },
    {
      id: 'conceito-equivalencia',
      kind: 'concept',
      title: 'Negar uma promessa não é fazer outra promessa',
      copy: 'O erro mais comum na prova da UNEB é negar "Se P, então Q" trocando por "Se não P, então não Q". Para negar, você mostra o caso em que a promessa quebrou: P aconteceu E Q falhou.',
      subcopy: 'Já para reescrever a mesma frase sem mudar a tabela-verdade (equivalência), inverta negando as duas partes: ~Q → ~P.',
      renderVisual: createLogicEquivalenceVisual,
      ctaLabel: 'Ir para a prática'
    },
    {
      id: 'pratica-contrapositiva',
      kind: 'practice',
      kicker: 'Sua vez • 1 de 2',
      title: 'Qual frase diz exatamente a mesma coisa?',
      copy: 'Novo caso: "Se o edital da UNEB sair, então começarei a revisão". Assinale a proposição logicamente EQUIVALENTE.',
      challengeIndex: 1,
      optionFeedback: [
        'Cuidado: ~P → ~Q (negar as duas sem inverter) não tem a mesma tabela-verdade de P → Q.',
        'Essa é a negação (P ∧ ~Q, regra do MANÉ): ela contradiz a frase original em vez de equivaler a ela.',
        'Certo! A contrapositiva (~Q → ~P) inverte e nega as duas partes, preservando exatamente a mesma tabela-verdade.',
        '"Se e somente se" (P ↔ Q) exige ida e volta, o que é mais restritivo do que a condicional simples.'
      ],
      ctaLabel: 'Próxima questão'
    },
    {
      id: 'pratica-demorgan',
      kind: 'practice',
      kicker: 'Sua vez • 2 de 2',
      title: 'Como negar uma afirmação com "E"?',
      copy: 'Assinale a negação lógica correta de: "A questão é de geometria E o gráfico é linear".',
      challengeIndex: 2,
      optionFeedback: [
        'Certo! Pela Lei de De Morgan, negar P ∧ Q significa negar as duas partes e trocar "E" por "OU": ~P ∨ ~Q.',
        'Faltou trocar o conectivo: negar P ∧ Q exige trocar "E" por "OU", senão você exige que ambas falhem juntas.',
        'Transformar em "Se... então" cria uma condicional que não equivale à negação de P ∧ Q.',
        'Trocar "E" por "OU" sem negar as proposições não inverte o valor lógico da conjunção.'
      ],
      ctaLabel: 'Ver fechamento'
    },
    {
      id: 'fechamento-logica',
      kind: 'summary',
      kicker: 'Fechamento',
      title: 'Três regras resolvem quase toda questão de Lógica',
      copy: 'Quando voltar a encontrar proposições compostas na UNEB, cheque primeiro estas três estruturas:',
      takeaways: [
        { badge: 'V → F = F', title: 'Quebra da promessa', desc: 'A condicional só é falsa quando P é verdadeira e Q é falsa.' },
        { badge: 'P ∧ ~Q', title: 'Negação (MANÉ)', desc: 'Mantém a primeira parte, troca por "E" e nega a segunda.' },
        { badge: '~Q → ~P', title: 'Contrapositiva & De Morgan', desc: 'Inverte negando tudo na equivalência; troca E ↔ OU ao negar.' }
      ],
      allowFreeLab: true,
      ctaLabel: 'Concluir Eixo 1'
    }
  ]
};
