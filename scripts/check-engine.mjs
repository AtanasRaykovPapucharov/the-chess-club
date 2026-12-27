// Move generator proof (perft) and a few tactical sanity checks.
import { Engine, MATE } from '../src/engine/core.js'
const e = new Engine()
const perfts = [
  ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', 4, 197281],
  ['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', 3, 97862],
  ['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', 5, 674624],
  ['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', 4, 422333],
  ['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8', 4, 2103487]
]
let bad = 0
for (const [fen, d, want] of perfts) {
  e.setFen(fen)
  const h = e.hl, got = e.perft(d)
  const ok = got === want && e.hl === h
  if (!ok) bad++
  console.log(ok ? 'ok  ' : 'FAIL', `perft(${d})`, got, fen)
}
const best = [
  ['8/2P5/8/8/3r4/8/2K5/k7 w - - 0 1', 'c7c8r', 'Saavedra underpromotion'],
  ['6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', 'd1d8', 'back rank mate'],
  ['r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', 'h5f7', 'scholar mate']
]
for (const [fen, want, name] of best) {
  e.clearHash()
  const r = e.think({ fen, time: 1500 })
  if (r.best !== want) bad++
  console.log(r.best === want ? 'ok  ' : 'FAIL', name, r.best, r.lines[0].score, 'depth', r.depth)
}
const r = e.think({ fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3', time: 1000 })
console.log('speed', r.nodes, 'nodes/s, depth', r.depth, r.best, r.lines[0].score, MATE)
process.exit(bad ? 1 : 0)
