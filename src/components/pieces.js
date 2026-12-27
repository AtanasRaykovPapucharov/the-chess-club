/**
 * The club's own piece set, drawn for this project (viewBox 0 0 100 100).
 * `body` takes the piece colour, `line` holds inner details.
 */
const BASE = '<path d="M24 80h52a5 5 0 0 1 5 5v5a3 3 0 0 1-3 3H22a3 3 0 0 1-3-3v-5a5 5 0 0 1 5-5Z"/>'

export const SHAPES = {
  p: { body: '<path d="M42 50c1 14-9 20-13 30h42c-4-10-14-16-13-30Z"/><path d="M36 45h28a4 4 0 0 1 0 9H36a4 4 0 0 1 0-9Z"/><circle cx="50" cy="31" r="15.5"/>' + BASE, line: '' },
  r: { body: '<path d="M36 42h28l5 38H31Z"/><path d="M26 14h12v8h7v-8h10v8h7v-8h12v20l-8 9H34l-8-9Z"/>' + BASE, line: '<path d="M35 43h30M32 70h36"/>' },
  b: { body: '<path d="M41 56c0 12-8 16-12 24h42c-4-8-12-12-12-24Z"/><path d="M50 17c14 10 21 20 15 34-1 3-3 5-6 5H41c-3 0-5-2-6-5-6-14 1-24 15-34Z"/><circle cx="50" cy="13" r="6"/>' + BASE, line: '<path d="M57 27 47 41M36 57h28"/>' },
  n: { body: '<path d="M33 80c-1-15 14-20 17-32-6 4-13 4-18 8-5 4-12 2-14-4-1-5 2-8 6-13 4-8 9-15 19-18l3-11 9 9c20 4 27 30 19 61Z"/>' + BASE, line: '<path d="M61 27c9 12 10 27 6 43"/><circle cx="41" cy="33" r="2.6"/><path d="M25 50l4-2"/>' },
  q: { body: '<path d="M35 56c2 11-3 16-7 24h44c-4-8-9-13-7-24Z"/><path d="M17 26 33 58h34l16-32-18 14-15-24-15 24Z"/><circle cx="16" cy="23" r="6"/><circle cx="84" cy="23" r="6"/><circle cx="50" cy="13" r="6"/>' + BASE, line: '<path d="M33 57h34M31 71h38"/>' },
  k: { body: '<path d="M36 58c2 10-4 15-8 22h44c-4-7-10-12-8-22Z"/><path d="M50 33c5-9 27-11 29 4 1 9-8 14-12 22H33c-4-8-13-13-12-22 2-15 24-13 29-4Z"/><path d="M46 5h8v7h7v8h-7v14h-8V20h-7v-8h7Z"/>' + BASE, line: '<path d="M33 58h34M50 38v14M31 71h38"/>' }
}

export const pieceSvg = (type, color, ink = '#18214F') => {
  const w = color === 'w', s = SHAPES[type]
  return `<g fill="${w ? '#FFFFFF' : ink}" stroke="${ink}" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round">${s.body}</g>` +
    `<g fill="none" stroke="${w ? ink : '#AEB9F5'}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">${s.line}</g>`
}
