// Proves the content: story graph, positions, solutions, openings, puzzles and the BG/EN balance.
import { readFileSync } from 'node:fs'
import { Chess } from 'chess.js'
import { Engine } from '../src/engine/core.js'
import { NODES, START, CHAPTERS, ENDINGS } from '../src/data/story/index.js'
import first from '../src/data/guide1.js'
import second from '../src/data/guide2.js'
import { OPENINGS } from '../src/data/openings.js'
import { ENDGAMES } from '../src/data/endgames.js'
import { BOTS } from '../src/data/bots.js'
import GLOSSARY from '../src/data/glossary.js'
import bg from '../src/i18n/bg.js'
import en from '../src/i18n/en.js'

const LESSONS = [...first, ...second], PUZZLES = JSON.parse(readFileSync(new URL('../src/data/puzzles.json', import.meta.url)))
let bad = 0
const fail = (...a) => { bad++; console.log('FAIL', ...a) }
const mv = (u) => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] })
const engine = new Engine()

/* 1. interface strings: same keys, same placeholders */
const flat = (o, p = '') => Object.entries(o).flatMap(([k, v]) => typeof v === 'object' ? flat(v, p + k + '.') : [[p + k, v]])
const A = Object.fromEntries(flat(bg)), B = Object.fromEntries(flat(en))
for (const k of new Set([...Object.keys(A), ...Object.keys(B)])) {
  if (!A[k] || !B[k]) fail('i18n key', k)
  else if ((A[k].match(/\{\w+\}/g) || []).sort().join() !== (B[k].match(/\{\w+\}/g) || []).sort().join()) fail('placeholders', k)
}

/* 2. every { bg, en } pair is filled, and no word mixes the two alphabets */
let pairs = 0
const mixed = /[а-яА-Я][a-zA-Z]|[a-zA-Z][а-яА-Я]/
const walk = (o, path) => {
  if (!o || typeof o !== 'object') return
  if ('bg' in o || 'en' in o) {
    if (typeof o.bg === 'string' || typeof o.en === 'string') {
      pairs++
      if (!o.bg || !o.en) fail('missing language', path)
      if (mixed.test(String(o.bg).replace(/[a-h][1-8][ТДОК]/g, '').replace(/[ТДОКЦ]x?[a-h][1-8xd]/g, '').replace(/[ТО][a-h]\d/g, ''))) fail('mixed alphabets', path, String(o.bg).match(/\S*(?:[а-яА-Я][a-zA-Z]|[a-zA-Z][а-яА-Я])\S*/)[0])
      if (/[а-яА-Я]/.test(o.en) && path !== 'lesson.notation' && !path.startsWith('glossary')) fail('Cyrillic in English', path)
      if (Math.abs(String(o.bg).split('\n\n').length - String(o.en).split('\n\n').length) > 0) fail('paragraph count differs', path)
    }
  }
  for (const [k, v] of Object.entries(o)) if (typeof v === 'object') walk(v, k === 'text' || k === 'title' ? path : `${path}.${k}`)
}
Object.values(NODES).forEach(n => walk(n, 'story.' + n.id)); LESSONS.forEach(l => walk(l, 'lesson.' + l.id))
BOTS.forEach(b => walk(b, 'bot.' + b.id)); OPENINGS.forEach(o => walk(o, 'opening.' + o.id)); GLOSSARY.forEach((g, i) => walk(g, 'glossary.' + i)); walk(CHAPTERS, 'chapters'); walk(ENDINGS, 'endings')

/* 3. the story: no dead links, everything reachable, every ending playable */
for (const n of Object.values(NODES)) {
  const outs = [...n.choices.map(c => c.to).filter(x => typeof x === 'string'), n.win, n.draw, n.loss, n.solved, n.failed].filter(Boolean)
  outs.forEach(o => { if (!NODES[o]) fail('story link', n.id, '->', o) })
  if (!outs.length && !n.ending && !n.choices.length) fail('dead end', n.id)
  if (n.match && !(n.win && n.draw && n.loss)) fail('match outcome', n.id)
  if (n.puzzle) checkLine('story ' + n.id, n.puzzle, true)
}
const found = {}, visited = new Set()
for (let run = 0; run < 6000; run++) {
  const s = { vars: { courage: 0, focus: 0, mira: 0, kalin: 0, viki: 0, train: 0 }, flags: {} }, taken = {}
  const fx = (f = {}) => { for (const [k, v] of Object.entries(f)) if (k === 'set') s.flags[v] = true; else if (k === 'unset') delete s.flags[v]; else s.vars[k] = Math.max(-3, (s.vars[k] || 0) + v) }
  let id = START
  for (let i = 0; i < 80; i++) {
    const n = NODES[id]; visited.add(id)
    if (n.ending) { found[n.ending] = (found[n.ending] || 0) + 1; break }
    if (n.puzzle || n.match) { const o = n.puzzle ? ['solved', 'failed'] : ['win', 'draw', 'loss'], x = o[Math.floor(Math.random() * o.length)]; fx(n.fx?.any); fx(n.fx?.[x]); id = n[x]; continue }
    const list = n.choices.filter((c, j) => !(c.once && taken[id + j]) && (!c.if || c.if(s)))
    if (!list.length) { fail('stuck at', id, JSON.stringify(s)); break }
    const c = list[Math.floor(Math.random() * list.length)]
    if (c.once) taken[id + n.choices.indexOf(c)] = true
    fx(c.fx); id = typeof c.to === 'function' ? c.to(s) : c.to
  }
}
for (const e of ENDINGS) if (!found[e.id]) fail('ending never reached', e.id)
for (const id of Object.keys(NODES)) if (!visited.has(id)) fail('page never reached', id)

/* 4. lines: legal, and the first move really is the best one */
function checkLine (name, p, strict) {
  try {
    const c = new Chess(p.fen)
    if (strict) {
      const r = engine.think({ fen: p.fen, time: 700, lines: 2 })
      if (r.best !== p.sol[0]) fail('not best', name, p.sol[0], 'engine:', r.lines.map(l => l.move + ' ' + l.score).join(', '))
      else if (r.lines[1] && (r.lines[0].score > 29000 ? r.lines[1].score >= r.lines[0].score : r.lines[0].score - r.lines[1].score < 100)) fail('not unique', name, r.lines.map(l => l.move + ' ' + l.score).join(', '))
    }
    p.sol.forEach(u => c.move(mv(u)))
    ;(p.accept || []).forEach(u => new Chess(p.fen).move(mv(u)))
  } catch (e) { fail('line', name, e.message) }
}
for (const l of LESSONS) {
  if (l.try) checkLine('lesson ' + l.id, { fen: l.fen, ...l.try }, !l.try.free)
  else if (l.fen) { try { new Chess(l.fen, { skipValidation: true }) } catch (e) { fail('fen', l.id, e.message) } }
}
for (const o of OPENINGS) { const c = new Chess(); try { o.moves.forEach(m => { const x = c.move(m).san; if (x !== m) fail('opening SAN', o.id, m, x) }) } catch (e) { fail('opening', o.id, e.message) } const r = engine.think({ fen: c.fen(), time: 250 }); if (Math.abs(r.lines[0].score) > 130) fail('opening ends badly', o.id, r.lines[0].score) }
for (const e of ENDGAMES) { const r = engine.think({ fen: e.fen, time: 1200 }), s = r.lines[0].score, ok = e.goal === 'win' ? s > 250 : s > -300; if (!ok) fail('endgame goal', e.id, e.goal, s) }
for (const b of BOTS) b.book.forEach(id => { if (!OPENINGS.some(o => o.id === id)) fail('book', b.id, id) })

/* 5. puzzles: legal lines, unique ids, mates that are mates */
const ids = new Set()
for (const p of PUZZLES) {
  if (ids.has(p.id)) fail('duplicate puzzle', p.id)
  ids.add(p.id)
  try { const c = new Chess(p.fen); p.sol.forEach(u => c.move(mv(u))); if (p.t.some(x => /^mate\d/.test(x)) && !c.isCheckmate()) fail('no mate', p.id); if (p.sol.length % 2 === 0) fail('even line', p.id) } catch (e) { fail('puzzle', p.id, e.message) }
}
console.log(`${Object.keys(NODES).length} story pages, ${LESSONS.length} lessons, ${OPENINGS.length} openings, ${PUZZLES.length} puzzles, ${Object.keys(A).length} interface strings, ${pairs} content pairs`)
console.log('endings reached in 6000 random read-throughs:', found)
console.log(bad ? `${bad} problems` : 'all good')
process.exit(bad ? 1 : 0)
