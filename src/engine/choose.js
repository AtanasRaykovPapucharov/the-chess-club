/** Picks a move the way a given club member would. Runs next to the engine (worker or main thread). */
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random())
const MATE_ZONE = 29000

export function chooseMove (engine, bot, { fen, moves = [], ease = 0 }) {
  const style = bot.style || {}
  if (bot.time) {
    const r = engine.think({ fen, moves, time: bot.time, depth: Math.max(1, (bot.maxDepth || 30) - ease * 2), lines: bot.noise || ease ? 3 : 1 })
    if (r.lines.length < 2 || r.lines[0].score > MATE_ZONE) return r.best
    const noise = bot.noise + ease * 45
    return r.lines.map(l => ({ m: l.move, s: l.score + gauss() * noise })).sort((a, b) => b.s - a.s)[0].m
  }
  // ease > 0 makes a member play a little below their level (story difficulty)
  const all = engine.scoreAll({ fen, moves, depth: Math.max(1, bot.depth - (ease > 1 ? 1 : 0)) })
  if (!all.length) return null
  const noise = bot.noise * (1 + ease * 0.45), slip = bot.slip * (1 + ease * 0.6)
  const careless = Math.random() < slip
  const scored = all.map(x => {
    let s = x.score + gauss() * noise
    if (careless) s = s * 0.35 + (x.cap ? 60 : 0)
    if (style.attack) s += style.attack * Math.max(0, 5 - x.kd) / 4
    if (style.cap && x.cap) s += style.cap
    if (style.check && x.check) s += style.check
    if (style.pawn && x.piece === 'p') s += style.pawn
    if (!careless && x.score > MATE_ZONE && bot.depth > 1) s += 1e5
    return { m: x.move, s }
  })
  return scored.sort((a, b) => b.s - a.s)[0].m
}
