# ICONS.md — Sistema de Ícones do Portal Vestibular UNEB

## Origin
Estilo **Rounded Duotone Geometric Outline**, desenhado sob medida para a interface didática do Portal Vestibular UNEB (`Inter` 600 semibold em rótulos de 12–14px, botões pílula, cards com cantos arredondados e superfície tinted `#edefff` com acento Iris Bolt `#4255ff`).

## Rules (em unidades de `viewBox="0 0 18 18"`)
- **Canvas:** `viewBox="0 0 18 18"`, grade de 1 unidade = 1px em exibição padrão (`18px`), pontos alinhados a inteiros ou meios-pixels (`0.5`) para bordas nítidas.
- **Live area:** `x: 2..16`, `y: 2..16` (`14×14` unidades); pontas/setas podem avançar até `1.5` ou `16.5` para compensação óptica.
- **Keyshapes:**
  - Quadrado / cartão: `12×12` ou `13×13` (`rx="2"`).
  - Círculo: raio `6.5` (`13×13`, ligeiramente maior que o quadrado para peso óptico igual).
  - Retângulo horizontal: `14×10` (`rx="2"`).
  - Retângulo vertical (documento): `11×14` (`rx="1.8"`).
- **View:** frontal plana (sem perspectiva 3D).
- **Construction:** contornos com `stroke="currentColor"` + preenchimento secundário duotone opcional no corpo fechado principal (`fill="currentColor" fill-opacity="0.14"`). Linhas abertas (setas, eixos, divisórias) usam sempre `fill="none"`.
- **Weight:** `stroke-width="1.6"` uniforme em todo o conjunto.
- **Ends and corners:** `stroke-linecap="round"`, `stroke-linejoin="round"`; cantos externos arredondados (`rx="2"` em corpos, `rx="1"` em blocos internos).
- **Tones and layers:** cor única via `currentColor`; camada secundária exclusivamente via `fill="currentColor" fill-opacity="0.14"` em corpos fechados (nunca sobrepor duas formas translúcidas).
- **Minimum gaps:** mínimo de `1.5` unidades entre traços paralelos ou recortes para não fechar em `16px`.
- **Modifiers:** ponto de destaque (vértice da parábola, foco) usa círculo preenchido `r="1.25"` com `fill="currentColor" stroke="none"`.
- **Signature:** preenchimento duotone suave (`0.14`) no corpo principal fechado de objetos concretos (livro, cadeado, gráfico, casa, lâmpada), mantendo flechas e controles direcionais limpos sem preenchimento.

## Sizes
- **Padrão de barra superior, chips de eixo e controles do Lesson Player:** exibidos a `16px–18px` usando o canvas nativo `viewBox="0 0 18 18"`.
- **Gaps testados em:** `16px` e `18px` sobre fundo claro (`#ffffff`) e fundo primário escuro (`#4255ff` / `#10b981`).

## Shared parts
- **Seta direcional (`arrow-right` / `arrow-left`):** haste horizontal `M3.5 9H14.5` com ponta `M10 4.5L14.5 9L10 13.5` (espelhada em `x = 9` para `arrow-left`).
- **Corpo de cadeado (`lock` / `unlock`):** base `rect x="3.5" y="8" width="11" height="7.5" rx="2"` com `fill-opacity="0.14"`, arco centrado em `x = 9` (`r = 2.75`).
- **Moldura de eixo/gráfico (`axis-parabola`, `axis-stats`):** eixos internos sempre contidos na live area `2.5..15.5`.

## Decisions
- `viewBox="0 0 18 18"` foi escolhido em vez de `24×24` porque os botões do portal usam texto `12–14px` e ícones `16–18px`; mapear 1:1 evita subpixel blur nas linhas horizontais/verticais.
- Nunca usar `<mask>`, `<clipPath>` ou `<filter>` com IDs, pois ícones são injetados inline múltiplas vezes no DOM (ex.: barra desktop + mobile + drawer).
- Ícones de botões com rótulo sempre recebem `aria-hidden="true"`; botões somente-ícone recebem `aria-label`.

## Neighbors
Renderizar novos ícones sempre ao lado de: `arrow-right`, `book-open`, `lock` e `axis-parabola` (cobrindo aberto/direcional, corpo duotone simétrico, bloqueio denso e ícone temático matemático).
