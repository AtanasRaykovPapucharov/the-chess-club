import { Chess } from 'chess.js'

export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
export const FILES = 'abcdefgh'
export const allSquares = () => Array.from({ length: 64 }, (_, i) => FILES[i % 8] + (8 - (i >> 3)))
export const isLight = (sq) => (FILES.indexOf(sq[0]) + +sq[1]) % 2 === 0

export const toUci = (m) => m.from + m.to + (m.promotion || '')
export const fromUci = (u) => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] })

/** 'e4' -> { x, y } on an 8x8 grid as drawn. */
export const coords = (sq, flipped) => {
  const f = FILES.indexOf(sq[0]), r = 8 - +sq[1]
  return flipped ? { x: 7 - f, y: 7 - r } : { x: f, y: r }
}

export const fenPieces = (fen) => {
  const out = {}
  fen.split(' ')[0].split('/').forEach((row, r) => {
    let f = 0
    for (const ch of row) {
      if (/\d/.test(ch)) f += +ch
      else { out[FILES[f] + (8 - r)] = { type: ch.toLowerCase(), color: ch === ch.toLowerCase() ? 'b' : 'w' }; f++ }
    }
  })
  return out
}

export const piecesToFen = (pieces, turn = 'w') => {
  let s = ''
  for (let r = 8; r >= 1; r--) {
    let gap = 0
    for (const f of FILES) {
      const p = pieces[f + r]
      if (!p) { gap++; continue }
      if (gap) { s += gap; gap = 0 }
      s += p.color === 'w' ? p.type.toUpperCase() : p.type
    }
    if (gap) s += gap
    if (r > 1) s += '/'
  }
  const at = (sq, t, c) => pieces[sq]?.type === t && pieces[sq]?.color === c
  let cast = ''
  if (at('e1', 'k', 'w')) { if (at('h1', 'r', 'w')) cast += 'K'; if (at('a1', 'r', 'w')) cast += 'Q' }
  if (at('e8', 'k', 'b')) { if (at('h8', 'r', 'b')) cast += 'k'; if (at('a8', 'r', 'b')) cast += 'q' }
  return `${s} ${turn} ${cast || '-'} - 0 1`
}

/** A Chess instance or null when the position is not legal. */
export const safeChess = (fen) => { try { return new Chess(fen) } catch { return null } }
/** Also accepts teaching positions without kings. */
export const looseChess = (fen) => { try { return new Chess(fen, { skipValidation: true }) } catch { return null } }

const BG = { K: 'Ц', Q: 'Д', R: 'Т', B: 'О', N: 'К' }
const FIG = { K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘' }
/** Shows SAN with Bulgarian letters, English letters or figurines. */
export const showSan = (san, locale, style) => {
  if (!san) return ''
  if (style === 'figurine') return san.replace(/[KQRBN]/g, c => FIG[c])
  if (locale === 'bg') return san.replace(/[KQRBN]/g, c => BG[c]).replace(/^O-O-O/, '0-0-0').replace(/^O-O/, '0-0')
  return san
}

export const replay = (fen, sans) => {
  const c = new Chess(fen || START_FEN)
  for (const s of sans) { try { c.move(s) } catch { break } }
  return c
}

const WORTH = { p: 1, n: 3, b: 3, r: 5, q: 9 }
/** Captured pieces per side and the material balance for White. */
export const material = (fen) => {
  const left = { w: { p: 0, n: 0, b: 0, r: 0, q: 0 }, b: { p: 0, n: 0, b: 0, r: 0, q: 0 } }
  let balance = 0
  for (const p of Object.values(fenPieces(fen))) if (p.type !== 'k') { left[p.color][p.type]++; balance += p.color === 'w' ? WORTH[p.type] : -WORTH[p.type] }
  const full = { p: 8, n: 2, b: 2, r: 2, q: 1 }
  const lost = (c) => Object.entries(full).flatMap(([t, n]) => Array(Math.max(0, n - left[c][t])).fill(t))
  return { lostWhite: lost('w'), lostBlack: lost('b'), balance }
}

export const MATE = 30000
/** Engine score (from the side to move) as text from White's side. */
export const scoreText = (score, whiteToMove) => {
  const s = whiteToMove ? score : -score
  if (Math.abs(s) > MATE - 500) return (s > 0 ? '#' : '#-') + Math.ceil((MATE - Math.abs(s)) / 2)
  return (s > 0 ? '+' : s < 0 ? '−' : '') + (Math.abs(s) / 100).toFixed(1)
}
export const winChance = (cp) => 1 / (1 + Math.pow(10, -Math.max(-1200, Math.min(1200, cp)) / 400))
