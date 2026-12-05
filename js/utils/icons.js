/**
 * @fileoverview Sistema de ícones SVG do Portal Vestibular UNEB.
 * Especificação completa em ICONS.md (Rounded Duotone Geometric Outline, viewBox 0 0 18 18,
 * stroke-width 1.6, round caps/joins, duotone fill-opacity 0.14 em corpos fechados).
 */

const ICON_DEFS = {
  'arrow-right': [
    { tag: 'path', d: 'M3.5 9H14.5' },
    { tag: 'path', d: 'M10 4.5L14.5 9L10 13.5' }
  ],
  'arrow-left': [
    { tag: 'path', d: 'M14.5 9H3.5' },
    { tag: 'path', d: 'M8 4.5L3.5 9L8 13.5' }
  ],
  'chevron-down': [
    { tag: 'path', d: 'M4.5 7L9 11.5L13.5 7' }
  ],
  'grid': [
    { tag: 'rect', x: '2.5', y: '2.5', width: '5', height: '5', rx: '1.2', duotone: true },
    { tag: 'rect', x: '10.5', y: '2.5', width: '5', height: '5', rx: '1.2' },
    { tag: 'rect', x: '2.5', y: '10.5', width: '5', height: '5', rx: '1.2' },
    { tag: 'rect', x: '10.5', y: '10.5', width: '5', height: '5', rx: '1.2', duotone: true }
  ],
  'sliders': [
    { tag: 'path', d: 'M3 5H6.5' },
    { tag: 'path', d: 'M10.5 5H15' },
    { tag: 'circle', cx: '8.5', cy: '5', r: '2', duotone: true },
    { tag: 'path', d: 'M3 13H9.5' },
    { tag: 'path', d: 'M13.5 13H15' },
    { tag: 'circle', cx: '11.5', cy: '13', r: '2', duotone: true }
  ],
  'book': [
    { tag: 'path', d: 'M2.5 4C2.5 3.45 2.95 3 3.5 3H6.5C7.88 3 9 4.12 9 5.5V14.5C9 13.67 8.33 13 7.5 13H3.5C2.95 13 2.5 12.55 2.5 12V4Z', duotone: true },
    { tag: 'path', d: 'M15.5 4C15.5 3.45 15.05 3 14.5 3H11.5C10.12 3 9 4.12 9 5.5V14.5C9 13.67 9.67 13 10.5 13H14.5C15.05 13 15.5 12.55 15.5 12V4Z', duotone: true }
  ],
  'lock': [
    { tag: 'rect', x: '3.5', y: '8', width: '11', height: '7.5', rx: '2', duotone: true },
    { tag: 'path', d: 'M6.25 8V5.75C6.25 4.23 7.48 3 9 3C10.52 3 11.75 4.23 11.75 5.75V8' },
    { tag: 'circle', cx: '9', cy: '11.75', r: '1.1', solid: true }
  ],
  'unlock': [
    { tag: 'rect', x: '3.5', y: '8', width: '11', height: '7.5', rx: '2', duotone: true },
    { tag: 'path', d: 'M6.25 8V5.75C6.25 4.23 7.48 3 9 3C10.22 3 11.25 3.79 11.61 4.9' },
    { tag: 'circle', cx: '9', cy: '11.75', r: '1.1', solid: true }
  ],
  'plus': [
    { tag: 'path', d: 'M9 3.5V14.5' },
    { tag: 'path', d: 'M3.5 9H14.5' }
  ],
  'bulb': [
    { tag: 'path', d: 'M6.5 11.6C5.25 10.72 4.5 9.28 4.5 7.65C4.5 5.08 6.51 3 9 3C11.49 3 13.5 5.08 13.5 7.65C13.5 9.28 12.75 10.72 11.5 11.6V12.5C11.5 13.05 11.05 13.5 10.5 13.5H7.5C6.95 13.5 6.5 13.05 6.5 12.5V11.6Z', duotone: true },
    { tag: 'path', d: 'M7 15.5H11' }
  ],
  'check': [
    { tag: 'path', d: 'M3.5 9.5L7.2 13.2L14.5 5.2' }
  ],
  'x': [
    { tag: 'path', d: 'M4.5 4.5L13.5 13.5' },
    { tag: 'path', d: 'M13.5 4.5L4.5 13.5' }
  ],
  'file-text': [
    { tag: 'path', d: 'M4 3.5C4 2.67 4.67 2 5.5 2H10.5L14 5.5V14.5C14 15.33 13.33 16 12.5 16H5.5C4.67 16 4 15.33 4 14.5V3.5Z', duotone: true },
    { tag: 'path', d: 'M10 2.5V5.5H13.5' },
    { tag: 'path', d: 'M6.5 9.2H11.5' },
    { tag: 'path', d: 'M6.5 12.2H10' }
  ],
  'skip': [
    { tag: 'path', d: 'M3.5 4.5L10.5 9L3.5 13.5V4.5Z', duotone: true },
    { tag: 'path', d: 'M13.5 4.5V13.5' }
  ],
  'home': [
    { tag: 'path', d: 'M3 8.2L9 3L15 8.2V14.2C15 14.92 14.42 15.5 13.7 15.5H4.3C3.58 15.5 3 14.92 3 14.2V8.2Z', duotone: true },
    { tag: 'path', d: 'M7.2 15.5V10.8H10.8V15.5' }
  ],
  'bar-chart': [
    { tag: 'rect', x: '2.5', y: '9.5', width: '3', height: '6', rx: '0.8', duotone: true },
    { tag: 'rect', x: '7.5', y: '6', width: '3', height: '9.5', rx: '0.8', duotone: true },
    { tag: 'rect', x: '12.5', y: '3', width: '3', height: '12.5', rx: '0.8', duotone: true }
  ],
  'check-circle': [
    { tag: 'circle', cx: '9', cy: '9', r: '6.5', duotone: true },
    { tag: 'path', d: 'M6.2 9.2L8.2 11.2L12.2 6.8' }
  ],
  'axis-logic': [
    { tag: 'rect', x: '2.5', y: '2.5', width: '13', height: '13', rx: '2', duotone: true },
    { tag: 'path', d: 'M9 2.5V15.5' },
    { tag: 'path', d: 'M2.5 9H15.5' }
  ],
  'axis-count': [
    { tag: 'path', d: 'M6.5 3L5 15' },
    { tag: 'path', d: 'M13 3L11.5 15' },
    { tag: 'path', d: 'M3 6.5H15' },
    { tag: 'path', d: 'M2.5 11.5H14.5' }
  ],
  'axis-parabola': [
    { tag: 'path', d: 'M2.5 14.5H15.5' },
    { tag: 'path', d: 'M4 3.5C5.6 13.2 12.4 13.2 14 3.5' },
    { tag: 'circle', cx: '9', cy: '10.8', r: '1.3', solid: true }
  ],
  'axis-trig': [
    { tag: 'circle', cx: '9', cy: '9', r: '6.2', duotone: true },
    { tag: 'path', d: 'M2.8 9H15.2' },
    { tag: 'path', d: 'M9 9L13.3 4.7' }
  ],
  'axis-finance': [
    { tag: 'circle', cx: '9', cy: '9', r: '6.5', duotone: true },
    { tag: 'path', d: 'M9 5V13' },
    { tag: 'path', d: 'M11.2 6.8C11.2 5.9 10.2 5.4 9 5.4C7.8 5.4 6.9 6 6.9 6.9C6.9 7.8 7.7 8.3 9 8.7C10.3 9.1 11.2 9.6 11.2 10.6C11.2 11.6 10.2 12.3 9 12.3C7.7 12.3 6.8 11.7 6.8 10.8' }
  ],
  'axis-stats': [
    { tag: 'path', d: 'M2.5 15H15.5' },
    { tag: 'rect', x: '3.5', y: '9.5', width: '2.5', height: '5.5', rx: '0.7', duotone: true },
    { tag: 'rect', x: '7.75', y: '4.5', width: '2.5', height: '10.5', rx: '0.7', duotone: true },
    { tag: 'rect', x: '12', y: '7.5', width: '2.5', height: '7.5', rx: '0.7', duotone: true }
  ]
};

/**
 * Cria um elemento `<svg>` padronizado no grid 18x18 (ICONS.md).
 * @param {keyof typeof ICON_DEFS} name
 * @param {number} [size=18]
 * @returns {SVGSVGElement}
 */
export function createIcon(name, size = 18) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('viewBox', '0 0 18 18');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.6');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'lesson-icon');

  const primitives = ICON_DEFS[name] || ICON_DEFS['arrow-right'];
  for (const item of primitives) {
    const el = document.createElementNS(ns, item.tag);
    for (const [k, v] of Object.entries(item)) {
      if (k === 'tag' || k === 'duotone' || k === 'solid') continue;
      el.setAttribute(k, v);
    }
    if (item.solid) {
      el.setAttribute('fill', 'currentColor');
      el.setAttribute('stroke', 'none');
    } else if (item.duotone) {
      el.setAttribute('fill', 'currentColor');
      el.setAttribute('fill-opacity', '0.14');
    } else {
      el.setAttribute('fill', 'none');
    }
    svg.appendChild(el);
  }
  return svg;
}

export function getAllIconNames() {
  return Object.keys(ICON_DEFS);
}
