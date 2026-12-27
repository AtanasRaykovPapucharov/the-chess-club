/**
 * Club engine: a compact alpha-beta chess engine in plain JavaScript.
 * 0x88 board, tapered evaluation, PVS, null move, LMR, quiescence, hash table.
 * No DOM access, so it runs in a Web Worker, on the main thread and in Node.
 */
export const MATE = 30000
const INF = 32000
const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6, BLACK = 8
const CAP = 1 << 17, EP = 1 << 18, CASTLE = 1 << 19, DOUBLE = 1 << 20
const CHARS = '.pnbrqk'

// Midgame and endgame piece-square tables, a8 first.
const VAL_MG = [0, 82, 337, 365, 477, 1025, 0]
const VAL_EG = [0, 94, 281, 297, 512, 936, 0]
const PST_MG = [null,
  [0,0,0,0,0,0,0,0,98,134,61,95,68,126,34,-11,-6,7,26,31,65,56,25,-20,-14,13,6,21,23,12,17,-23,-27,-2,-5,12,17,6,10,-25,-26,-4,-4,-10,3,3,33,-12,-35,-1,-20,-23,-15,24,38,-22,0,0,0,0,0,0,0,0],
  [-167,-89,-34,-49,61,-97,-15,-107,-73,-41,72,36,23,62,7,-17,-47,60,37,65,84,129,73,44,-9,17,19,53,37,69,18,22,-13,4,16,13,28,19,21,-8,-23,-9,12,10,19,17,25,-16,-29,-53,-12,-3,-1,18,-14,-19,-105,-21,-58,-33,-17,-28,-19,-23],
  [-29,4,-82,-37,-25,-42,7,-8,-26,16,-18,-13,30,59,18,-47,-16,37,43,40,35,50,37,-2,-4,5,19,50,37,37,7,-2,-6,13,13,26,34,12,10,4,0,15,15,15,14,27,18,10,4,15,16,0,7,21,33,1,-33,-3,-14,-21,-13,-12,-39,-21],
  [32,42,32,51,63,9,31,43,27,32,58,62,80,67,26,44,-5,19,26,36,17,45,61,16,-24,-11,7,26,24,35,-8,-20,-36,-26,-12,-1,9,-7,6,-23,-45,-25,-16,-17,3,0,-5,-33,-44,-16,-20,-9,-1,11,-6,-71,-19,-13,1,17,16,7,-37,-26],
  [-28,0,29,12,59,44,43,45,-24,-39,-5,1,-16,57,28,54,-13,-17,7,8,29,56,47,57,-27,-27,-16,-16,-1,17,-2,1,-9,-26,-9,-10,-2,-4,3,-3,-14,2,-11,-2,-5,2,14,5,-35,-8,11,2,8,15,-3,1,-1,-18,-9,10,-15,-25,-31,-50],
  [-65,23,16,-15,-56,-34,2,13,29,-1,-20,-7,-8,-4,-38,-29,-9,24,2,-16,-20,6,22,-22,-17,-20,-12,-27,-30,-25,-14,-36,-49,-1,-27,-39,-46,-44,-33,-51,-14,-14,-22,-46,-44,-30,-15,-27,1,7,-8,-64,-43,-16,9,8,-15,36,12,-54,8,-28,24,14]]
const PST_EG = [null,
  [0,0,0,0,0,0,0,0,178,173,158,134,147,132,165,187,94,100,85,67,56,53,82,84,32,24,13,5,-2,4,17,17,13,9,-3,-7,-7,-8,3,-1,4,7,-6,1,0,-5,-1,-8,13,8,8,10,13,0,2,-7,0,0,0,0,0,0,0,0],
  [-58,-38,-13,-28,-31,-27,-63,-99,-25,-8,-25,-2,-9,-25,-24,-52,-24,-20,10,9,-1,-9,-19,-41,-17,3,22,22,22,11,8,-18,-18,-6,16,25,16,17,4,-18,-23,-3,-1,15,10,-3,-20,-22,-42,-20,-10,-5,-2,-20,-23,-44,-29,-51,-23,-15,-22,-18,-50,-64],
  [-14,-21,-11,-8,-7,-9,-17,-24,-8,-4,7,-12,-3,-13,-4,-14,2,-8,0,-1,-2,6,0,4,-3,9,12,9,14,10,3,2,-6,3,13,19,7,10,-3,-9,-12,-3,8,10,13,3,-7,-15,-14,-18,-7,-1,4,-9,-15,-27,-23,-9,-23,-5,-9,-16,-5,-17],
  [13,10,18,15,12,12,8,5,11,13,13,11,-3,3,8,3,7,7,7,5,4,-3,-5,-3,4,3,13,1,2,1,-1,2,3,5,8,4,-5,-6,-8,-11,-4,0,-5,-1,-7,-12,-8,-16,-6,-6,0,2,-9,-9,-11,-3,-9,2,3,-1,-5,-13,4,-20],
  [-9,22,22,27,27,19,10,20,-17,20,32,41,58,25,30,0,-20,6,9,49,47,35,19,9,3,22,24,45,57,40,57,36,-18,28,19,47,31,34,39,23,-16,-27,15,6,9,17,10,5,-22,-23,-30,-16,-16,-23,-36,-32,-33,-28,-22,-43,-5,-32,-20,-41],
  [-74,-35,-18,-18,-11,15,4,-17,-12,17,14,17,17,38,23,11,10,17,23,15,20,45,44,13,-8,22,24,27,26,33,26,3,-18,-4,21,24,27,23,9,-11,-19,-3,11,21,23,16,7,-9,-27,-11,4,13,14,4,-5,-17,-53,-34,-21,-11,-28,-14,-24,-43]]
const PHASE = [0, 0, 1, 1, 2, 4, 0]

// tables indexed by [piece code][0x88 square]
const MG = [], EG = []
for (let pc = 0; pc < 16; pc++) {
  const t = pc & 7, a = new Int16Array(128), b = new Int16Array(128)
  if (t >= 1 && t <= 6) {
    for (let s = 0; s < 128; s++) {
      if (s & 0x88) continue
      const f = s & 7, r = s >> 4
      const i = pc & BLACK ? r * 8 + f : (7 - r) * 8 + f
      a[s] = VAL_MG[t] + PST_MG[t][i]
      b[s] = VAL_EG[t] + PST_EG[t][i]
    }
  }
  MG.push(a); EG.push(b)
}

let seed = 1070372
const rnd32 = () => {
  seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5
  return seed | 0
}
const ZL = [], ZH = []
for (let i = 0; i < 16; i++) {
  ZL.push(Int32Array.from({ length: 128 }, rnd32))
  ZH.push(Int32Array.from({ length: 128 }, rnd32))
}
const ZCL = Int32Array.from({ length: 16 }, rnd32), ZCH = Int32Array.from({ length: 16 }, rnd32)
const ZEL = Int32Array.from({ length: 128 }, rnd32), ZEH = Int32Array.from({ length: 128 }, rnd32)
const ZSL = rnd32(), ZSH = rnd32()

const KN = [33, 31, 18, 14, -33, -31, -18, -14]
const DIAG = [17, 15, -17, -15]
const ORTH = [16, 1, -16, -1]
const ALL = [...DIAG, ...ORTH]

const CR = new Uint8Array(128).fill(15) // castling rights kept after touching a square
CR[0] = 13; CR[7] = 14; CR[4] = 12; CR[112] = 7; CR[119] = 11; CR[116] = 3

export const sqName = (s) => 'abcdefgh'[s & 7] + ((s >> 4) + 1)
const sqIdx = (n) => 'abcdefgh'.indexOf(n[0]) + (n.charCodeAt(1) - 49) * 16

const TT_SIZE = 1 << 18
const LMR = Array.from({ length: 64 }, (_, d) => Array.from({ length: 64 }, (_, m) => d && m ? Math.floor(0.6 + Math.log(d) * Math.log(m) / 2.2) : 0))

export class Engine {
  constructor () {
    this.b = new Uint8Array(128)
    this.ttKey = new Int32Array(TT_SIZE)
    this.ttMove = new Int32Array(TT_SIZE)
    this.ttInfo = new Int32Array(TT_SIZE) // score<<16 | depth<<2 | flag
    this.killers = new Int32Array(256)
    this.hist = new Int32Array(16 * 128)
    this.lists = Array.from({ length: 130 }, () => new Int32Array(256))
    this.scores = Array.from({ length: 130 }, () => new Int32Array(256))
    this.pawns = [new Int8Array(10), new Int8Array(10)]
    this.stack = []
    this.setFen('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1')
  }

  clearHash () { this.ttKey.fill(0); this.ttMove.fill(0); this.ttInfo.fill(0); this.hist.fill(0) }

  put (pc, s) {
    this.b[s] = pc
    this.hl ^= ZL[pc][s]; this.hh ^= ZH[pc][s]
    const t = pc & 7
    if (pc & BLACK) { this.mg -= MG[pc][s]; this.eg -= EG[pc][s] } else { this.mg += MG[pc][s]; this.eg += EG[pc][s] }
    this.phase += PHASE[t]
    if (t === P) this.pawns[pc >> 3][(s & 7) + 1]++
    else if (t === K) this.kings[pc >> 3] = s
    this.count[pc]++
  }

  lift (s) {
    const pc = this.b[s], t = pc & 7
    this.b[s] = 0
    this.hl ^= ZL[pc][s]; this.hh ^= ZH[pc][s]
    if (pc & BLACK) { this.mg += MG[pc][s]; this.eg += EG[pc][s] } else { this.mg -= MG[pc][s]; this.eg -= EG[pc][s] }
    this.phase -= PHASE[t]
    if (t === P) this.pawns[pc >> 3][(s & 7) + 1]--
    this.count[pc]--
    return pc
  }

  setFen (fen) {
    const [pos, turn, cast, ep, half] = fen.trim().split(/\s+/)
    this.b.fill(0); this.pawns[0].fill(0); this.pawns[1].fill(0)
    this.hl = 0; this.hh = 0; this.mg = 0; this.eg = 0; this.phase = 0
    this.kings = [-1, -1]; this.count = new Int8Array(16); this.stack.length = 0
    let r = 7, f = 0
    for (const ch of pos) {
      if (ch === '/') { r--; f = 0 } else if (ch >= '1' && ch <= '8') f += +ch
      else {
        const t = CHARS.indexOf(ch.toLowerCase())
        this.put(ch === ch.toLowerCase() ? t | BLACK : t, r * 16 + f); f++
      }
    }
    this.side = turn === 'b' ? 1 : 0
    this.castle = 0
    if (cast && cast !== '-') for (const c of cast) this.castle |= { K: 1, Q: 2, k: 4, q: 8 }[c] || 0
    this.ep = ep && ep !== '-' ? sqIdx(ep) : -1
    this.half = +half || 0
    this.hl ^= ZCL[this.castle]; this.hh ^= ZCH[this.castle]
    if (this.ep >= 0) { this.hl ^= ZEL[this.ep]; this.hh ^= ZEH[this.ep] }
    if (this.side) { this.hl ^= ZSL; this.hh ^= ZSH }
  }

  attacked (s, by) {
    const b = this.b, c = by ? BLACK : 0
    const d = by ? 16 : -16
    let t = s + d - 1
    if (!(t & 0x88) && b[t] === (P | c)) return true
    t = s + d + 1
    if (!(t & 0x88) && b[t] === (P | c)) return true
    for (let i = 0; i < 8; i++) { t = s + KN[i]; if (!(t & 0x88) && b[t] === (N | c)) return true }
    for (let i = 0; i < 8; i++) { t = s + ALL[i]; if (!(t & 0x88) && b[t] === (K | c)) return true }
    for (let i = 0; i < 4; i++) {
      t = s + DIAG[i]
      while (!(t & 0x88)) { const p = b[t]; if (p) { if (p === (B | c) || p === (Q | c)) return true; break } t += DIAG[i] }
      t = s + ORTH[i]
      while (!(t & 0x88)) { const p = b[t]; if (p) { if (p === (R | c) || p === (Q | c)) return true; break } t += ORTH[i] }
    }
    return false
  }

  inCheck () { return this.attacked(this.kings[this.side], this.side ^ 1) }

  gen (list, capsOnly) {
    const b = this.b, us = this.side, usc = us ? BLACK : 0
    let n = 0
    for (let s = 0; s < 120; s++) {
      if (s & 0x88) { s += 7; continue }
      const pc = b[s]
      if (!pc || (pc & BLACK) !== usc) continue
      const t = pc & 7
      if (t === P) {
        const up = us ? -16 : 16, last = us ? 0 : 7, start = us ? 6 : 1
        let to = s + up
        if (!b[to]) {
          if (to >> 4 === last) {
            list[n++] = s | to << 7 | Q << 14
            if (!capsOnly) { list[n++] = s | to << 7 | N << 14; list[n++] = s | to << 7 | R << 14; list[n++] = s | to << 7 | B << 14 }
          } else if (!capsOnly) {
            list[n++] = s | to << 7
            if (s >> 4 === start && !b[to + up]) list[n++] = s | (to + up) << 7 | DOUBLE
          }
        }
        for (let d = -1; d < 2; d += 2) {
          to = s + up + d
          if (to & 0x88) continue
          const v = b[to]
          if (v && (v & BLACK) !== usc) {
            if (to >> 4 === last) for (let pr = Q; pr >= N; pr--) list[n++] = s | to << 7 | pr << 14 | CAP
            else list[n++] = s | to << 7 | CAP
          } else if (to === this.ep) list[n++] = s | to << 7 | CAP | EP
        }
        continue
      }
      const dirs = t === N ? KN : t === B ? DIAG : t === R ? ORTH : ALL
      const slide = t >= B && t <= Q
      for (let i = 0; i < dirs.length; i++) {
        let to = s + dirs[i]
        while (!(to & 0x88)) {
          const v = b[to]
          if (v) { if ((v & BLACK) !== usc) list[n++] = s | to << 7 | CAP; break }
          if (!capsOnly) list[n++] = s | to << 7
          if (!slide) break
          to += dirs[i]
        }
      }
      if (t === K && !capsOnly) {
        const base = us ? 112 : 0, x = us ^ 1
        if (s === base + 4) {
          const ks = us ? 4 : 1, qs = us ? 8 : 2
          if (this.castle & ks && !b[base + 5] && !b[base + 6] && !this.attacked(s, x) && !this.attacked(base + 5, x)) list[n++] = s | (base + 6) << 7 | CASTLE
          if (this.castle & qs && !b[base + 3] && !b[base + 2] && !b[base + 1] && !this.attacked(s, x) && !this.attacked(base + 3, x)) list[n++] = s | (base + 2) << 7 | CASTLE
        }
      }
    }
    return n
  }

  make (m) {
    const from = m & 127, to = m >> 7 & 127, promo = m >> 14 & 7, us = this.side
    const st = { m, cap: 0, castle: this.castle, ep: this.ep, half: this.half, hl: this.hl, hh: this.hh }
    this.stack.push(st)
    if (this.ep >= 0) { this.hl ^= ZEL[this.ep]; this.hh ^= ZEH[this.ep]; this.ep = -1 }
    this.half++
    if (m & EP) st.cap = this.lift(to + (us ? 16 : -16))
    else if (m & CAP) st.cap = this.lift(to)
    const pc = this.lift(from)
    if ((pc & 7) === P || st.cap) this.half = 0
    this.put(promo ? promo | (pc & BLACK) : pc, to)
    if (m & CASTLE) {
      if ((to & 7) === 6) this.put(this.lift(to + 1), to - 1)
      else this.put(this.lift(to - 2), to + 1)
    }
    if (m & DOUBLE) { this.ep = (from + to) >> 1; this.hl ^= ZEL[this.ep]; this.hh ^= ZEH[this.ep] }
    this.hl ^= ZCL[this.castle]; this.hh ^= ZCH[this.castle]
    this.castle &= CR[from] & CR[to]
    this.hl ^= ZCL[this.castle]; this.hh ^= ZCH[this.castle]
    this.hl ^= ZSL; this.hh ^= ZSH
    this.side ^= 1
    if (this.attacked(this.kings[us], us ^ 1)) { this.unmake(); return false }
    return true
  }

  unmake () {
    const st = this.stack.pop(), m = st.m
    this.side ^= 1
    const us = this.side, from = m & 127, to = m >> 7 & 127
    if (m & CASTLE) {
      if ((to & 7) === 6) this.put(this.lift(to - 1), to + 1)
      else this.put(this.lift(to + 1), to - 2)
    }
    const pc = this.lift(to)
    this.put(m >> 14 & 7 ? P | (pc & BLACK) : pc, from)
    if (st.cap) this.put(st.cap, m & EP ? to + (us ? 16 : -16) : to)
    this.castle = st.castle; this.ep = st.ep; this.half = st.half; this.hl = st.hl; this.hh = st.hh
  }

  makeNull () {
    this.stack.push({ m: 0, ep: this.ep, hl: this.hl, hh: this.hh, half: this.half })
    if (this.ep >= 0) { this.hl ^= ZEL[this.ep]; this.hh ^= ZEH[this.ep]; this.ep = -1 }
    this.hl ^= ZSL; this.hh ^= ZSH; this.side ^= 1; this.half++
  }

  unmakeNull () {
    const st = this.stack.pop()
    this.ep = st.ep; this.hl = st.hl; this.hh = st.hh; this.half = st.half; this.side ^= 1
  }

  repeated () {
    const s = this.stack
    for (let i = s.length - 2, n = 0; i >= 0 && n < this.half; i -= 2, n += 2) if (s[i].hl === this.hl && s[i].hh === this.hh) return true
    return false
  }

  drawnMaterial () {
    const c = this.count
    if (c[P] || c[P | 8] || c[R] || c[R | 8] || c[Q] || c[Q | 8]) return false
    return c[N] + c[B] + c[N | 8] + c[B | 8] <= 1
  }

  evaluate () {
    let mg = this.mg, eg = this.eg
    const b = this.b, wp = this.pawns[0], bp = this.pawns[1], c = this.count
    if (c[B] > 1) { mg += 25; eg += 40 }
    if (c[B | 8] > 1) { mg -= 25; eg -= 40 }
    for (let f = 1; f <= 8; f++) {
      if (wp[f]) {
        if (wp[f] > 1) { mg -= 8 * (wp[f] - 1); eg -= 20 * (wp[f] - 1) }
        if (!wp[f - 1] && !wp[f + 1]) { mg -= 12; eg -= 14 }
      }
      if (bp[f]) {
        if (bp[f] > 1) { mg += 8 * (bp[f] - 1); eg += 20 * (bp[f] - 1) }
        if (!bp[f - 1] && !bp[f + 1]) { mg += 12; eg += 14 }
      }
    }
    // passed pawns and rooks on open files
    for (let s = 0; s < 120; s++) {
      if (s & 0x88) { s += 7; continue }
      const pc = b[s]
      if (!pc) continue
      const t = pc & 7, f = s & 7
      if (t === P) {
        const blk = pc & BLACK, up = blk ? -16 : 16, foe = P | (blk ^ BLACK)
        let free = true
        for (let x = s + up; !(x & 0x88) && free; x += up) if (b[x] === foe || (f > 0 && b[x - 1] === foe) || (f < 7 && b[x + 1] === foe)) free = false
        if (free) {
          const adv = blk ? 6 - (s >> 4) : (s >> 4) - 1
          const mgB = adv * 6, egB = 10 + adv * adv * 6
          if (blk) { mg -= mgB; eg -= egB } else { mg += mgB; eg += egB }
        }
      } else if (t === R) {
        const own = pc & BLACK ? bp : wp, opp = pc & BLACK ? wp : bp
        if (!own[f + 1]) { const v = opp[f + 1] ? 12 : 26; if (pc & BLACK) mg -= v; else mg += v }
      }
    }
    // pawn shield
    if (this.phase > 8) {
      const wk = this.kings[0], bk = this.kings[1]
      for (let d = -1; d < 2; d++) {
        if (!((wk + 16 + d) & 0x88) && b[wk + 16 + d] !== P) mg -= !((wk + 32 + d) & 0x88) && b[wk + 32 + d] === P ? 6 : 16
        if (!((bk - 16 + d) & 0x88) && b[bk - 16 + d] !== (P | 8)) mg += !((bk - 32 + d) & 0x88) && b[bk - 32 + d] === (P | 8) ? 6 : 16
      }
    }
    // mop-up: drive a lone king to the edge
    if (this.phase <= 8 && Math.abs(eg) > 300 && c[P] + c[P | 8] < 3) {
      const win = eg > 0 ? 0 : 1, lk = this.kings[win ^ 1], wk = this.kings[win]
      const cd = Math.max(3 - (lk & 7), (lk & 7) - 4) + Math.max(3 - (lk >> 4), (lk >> 4) - 4)
      const md = Math.abs((lk & 7) - (wk & 7)) + Math.abs((lk >> 4) - (wk >> 4))
      const v = 12 * cd + 5 * (14 - md)
      eg += win ? -v : v
    }
    const ph = Math.min(24, this.phase)
    let score = (mg * ph + eg * (24 - ph)) / 24 | 0
    if (score > 0 && !c[P] && c[R] + c[Q] === 0 && c[N] + c[B] < 2) score = 0
    if (score < 0 && !c[P | 8] && c[R | 8] + c[Q | 8] === 0 && c[N | 8] + c[B | 8] < 2) score = 0
    return (this.side ? -score : score) + 8
  }

  order (list, sc, n, ttm, ply) {
    const b = this.b, k1 = this.killers[ply * 2], k2 = this.killers[ply * 2 + 1]
    for (let i = 0; i < n; i++) {
      const m = list[i]
      if (m === ttm) sc[i] = 1e9
      else if (m & CAP) sc[i] = 1e7 + (m & EP ? 1 : b[m >> 7 & 127] & 7) * 100 - (b[m & 127] & 7) + (m >> 14 & 7) * 100
      else if (m >> 14 & 7) sc[i] = 9e6 + (m >> 14 & 7)
      else if (m === k1) sc[i] = 8e6
      else if (m === k2) sc[i] = 7e6
      else sc[i] = this.hist[b[m & 127] * 128 + (m >> 7 & 127)]
    }
  }

  pick (list, sc, n, i) {
    let best = i
    for (let j = i + 1; j < n; j++) if (sc[j] > sc[best]) best = j
    if (best !== i) { let t = list[i]; list[i] = list[best]; list[best] = t; t = sc[i]; sc[i] = sc[best]; sc[best] = t }
    return list[i]
  }

  tick () {
    if ((++this.nodes & 2047) === 0 && this.deadline && Date.now() > this.deadline) this.stop = true
  }

  qs (alpha, beta, ply) {
    this.tick()
    if (this.stop || ply > 120) return 0
    const chk = this.inCheck()
    let best = -INF
    if (!chk) {
      best = this.evaluate()
      if (best >= beta) return best
      if (best > alpha) alpha = best
    }
    const list = this.lists[ply], sc = this.scores[ply], n = this.gen(list, !chk)
    this.order(list, sc, n, 0, ply)
    let legal = 0
    for (let i = 0; i < n; i++) {
      const m = this.pick(list, sc, n, i)
      if (!chk && !(m >> 14 & 7) && best + 200 + VAL_EG[this.b[m >> 7 & 127] & 7] < alpha) { legal = 1; continue }
      if (!this.make(m)) continue
      legal++
      const v = -this.qs(-beta, -alpha, ply + 1)
      this.unmake()
      if (this.stop) return 0
      if (v > best) { best = v; if (v > alpha) { alpha = v; if (v >= beta) break } }
    }
    return chk && !legal ? -MATE + ply : best
  }

  search (depth, alpha, beta, ply, nul) {
    if (depth <= 0) return this.qs(alpha, beta, ply)
    this.tick()
    if (this.stop || ply > 100) return 0
    if (this.half >= 100 || this.repeated() || this.drawnMaterial()) return 0
    alpha = Math.max(alpha, -MATE + ply); beta = Math.min(beta, MATE - ply)
    if (alpha >= beta) return alpha
    const pv = beta - alpha > 1, idx = this.hl & (TT_SIZE - 1), chk = this.inCheck()
    let ttm = 0
    if (this.ttKey[idx] === this.hh && this.ttInfo[idx]) {
      ttm = this.ttMove[idx]
      const inf = this.ttInfo[idx], d = inf >> 2 & 0x3fff, fl = inf & 3
      let s = inf >> 16
      if (s > MATE - 200) s -= ply; else if (s < -MATE + 200) s += ply
      if (!pv && d >= depth && (fl === 1 || (fl === 2 && s >= beta) || (fl === 3 && s <= alpha))) return s
    }
    if (chk) depth++
    const stand = chk ? -INF : this.evaluate()
    if (!pv && !chk) {
      if (depth <= 3 && stand - 110 * depth >= beta && Math.abs(beta) < MATE - 200) return stand
      const c = this.count, o = this.side ? 8 : 0
      if (nul && depth >= 3 && stand >= beta && c[N | o] + c[B | o] + c[R | o] + c[Q | o] > 0) {
        this.makeNull()
        const v = -this.search(depth - 3 - (depth > 6 ? 1 : 0), -beta, -beta + 1, ply + 1, false)
        this.unmakeNull()
        if (this.stop) return 0
        if (v >= beta) return v > MATE - 200 ? beta : v
      }
    }
    const list = this.lists[ply], sc = this.scores[ply], n = this.gen(list, false)
    this.order(list, sc, n, ttm, ply)
    let best = -INF, bm = 0, legal = 0
    const a0 = alpha
    for (let i = 0; i < n; i++) {
      const m = this.pick(list, sc, n, i), quiet = !(m & CAP) && !(m >> 14 & 7)
      if (!pv && !chk && quiet && legal > 0 && depth <= 2 && stand + 130 * depth < alpha && best > -MATE + 200) continue
      const pcTo = this.b[m & 127] * 128 + (m >> 7 & 127)
      if (!this.make(m)) continue
      legal++
      let v
      if (legal === 1) v = -this.search(depth - 1, -beta, -alpha, ply + 1, true)
      else {
        let r = 0
        if (depth >= 3 && legal > 3 && quiet && !chk) { r = LMR[Math.min(63, depth)][Math.min(63, legal)]; if (pv && r) r-- }
        v = -this.search(depth - 1 - r, -alpha - 1, -alpha, ply + 1, true)
        if (v > alpha && r) v = -this.search(depth - 1, -alpha - 1, -alpha, ply + 1, true)
        if (v > alpha && v < beta) v = -this.search(depth - 1, -beta, -alpha, ply + 1, true)
      }
      this.unmake()
      if (this.stop) return 0
      if (v > best) {
        best = v; bm = m
        if (v > alpha) {
          alpha = v
          if (v >= beta) {
            if (quiet) {
              if (this.killers[ply * 2] !== m) { this.killers[ply * 2 + 1] = this.killers[ply * 2]; this.killers[ply * 2] = m }
              this.hist[pcTo] = Math.min(6e6, this.hist[pcTo] + depth * depth)
            }
            break
          }
        }
      }
    }
    if (!legal) return chk ? -MATE + ply : 0
    let s = best
    if (s > MATE - 200) s += ply; else if (s < -MATE + 200) s -= ply
    this.ttKey[idx] = this.hh; this.ttMove[idx] = bm
    this.ttInfo[idx] = s << 16 | Math.min(depth, 200) << 2 | (best >= beta ? 2 : best > a0 ? 1 : 3)
    return best
  }

  legalMoves () {
    const list = new Int32Array(256), n = this.gen(list, false), out = []
    for (let i = 0; i < n; i++) if (this.make(list[i])) { this.unmake(); out.push(list[i]) }
    return out
  }

  uci (m) { return sqName(m & 127) + sqName(m >> 7 & 127) + (m >> 14 & 7 ? CHARS[m >> 14 & 7] : '') }

  find (uci) { return this.legalMoves().find(m => this.uci(m) === uci) || 0 }

  /** Set a position from a FEN plus played UCI moves, so repetitions are known. */
  setPosition (fen, moves = []) {
    this.setFen(fen)
    for (const u of moves) { const m = this.find(u); if (!m) break; this.make(m) }
  }

  pvLine (first, max) {
    const out = [this.uci(first)], seen = new Set()
    let made = 0
    this.make(first); made++
    while (out.length < max) {
      const idx = this.hl & (TT_SIZE - 1)
      if (this.ttKey[idx] !== this.hh || seen.has(this.hl)) break
      seen.add(this.hl)
      const m = this.ttMove[idx]
      if (!m || !this.legalMoves().includes(m)) break
      out.push(this.uci(m)); this.make(m); made++
    }
    while (made--) this.unmake()
    return out
  }

  /** Main entry. Returns { best, depth, nodes, lines: [{ move, score, pv }] }, scores from the side to move. */
  think ({ fen, moves = [], depth = 30, time = 1000, lines = 1 }) {
    this.setPosition(fen, moves)
    const root = this.legalMoves()
    this.nodes = 0; this.stop = false
    this.killers.fill(0)
    for (let i = 0; i < this.hist.length; i++) this.hist[i] >>= 3
    if (!root.length) return { best: null, depth: 0, nodes: 0, lines: [], over: this.inCheck() ? 'mate' : 'stalemate' }
    this.deadline = time ? Date.now() + time : 0
    let result = [{ m: root[0], score: 0 }], reached = 0
    const want = Math.min(lines, root.length), order = root.slice()
    for (let d = 1; d <= depth; d++) {
      const found = []
      for (let k = 0; k < want; k++) {
        let alpha = -INF, bm = 0
        for (const m of order) {
          if (found.some(x => x.m === m)) continue
          this.make(m)
          let v
          if (!bm) v = -this.search(d - 1, -INF, -alpha, 1, true)
          else {
            v = -this.search(d - 1, -alpha - 1, -alpha, 1, true)
            if (v > alpha) v = -this.search(d - 1, -INF, -alpha, 1, true)
          }
          this.unmake()
          if (this.stop) break
          if (v > alpha) { alpha = v; bm = m }
        }
        if (this.stop) {
          // keep an improvement found before time ran out
          if (k === 0 && bm && order.indexOf(bm) >= 0 && want === 1) result = [{ m: bm, score: alpha }]
          break
        }
        found.push({ m: bm, score: alpha })
      }
      if (this.stop) break
      result = found; reached = d
      found.slice().reverse().forEach(x => { order.splice(order.indexOf(x.m), 1); order.unshift(x.m) })
      if (Math.abs(found[0].score) > MATE - 200 && d > 2 * (MATE - Math.abs(found[0].score))) break
      if (root.length === 1 && d >= 6) break
      if (this.deadline && Date.now() > this.deadline - time * 0.45 && want === 1) break
    }
    this.stop = false
    return {
      best: this.uci(result[0].m), depth: reached, nodes: this.nodes,
      lines: result.map(x => ({ move: this.uci(x.m), score: x.score, pv: this.pvLine(x.m, 12) }))
    }
  }

  /** Shallow score for every legal move: used by the weaker club bots. */
  scoreAll ({ fen, moves = [], depth = 2 }) {
    this.setPosition(fen, moves)
    this.nodes = 0; this.stop = false; this.deadline = Date.now() + 1500
    return this.legalMoves().map(m => {
      const cap = !!(m & CAP), piece = CHARS[this.b[m & 127] & 7], us = this.side
      this.make(m)
      const check = this.inCheck()
      const kd = Math.max(Math.abs((this.kings[us ^ 1] & 7) - (m >> 7 & 7)), Math.abs((this.kings[us ^ 1] >> 4) - (m >> 11 & 7)))
      const score = -this.search(depth - 1, -INF, INF, 1, true)
      this.unmake()
      return { move: this.uci(m), score, cap, piece, check, kd }
    })
  }

  perft (d, ply = 0) {
    if (!d) return 1
    const list = this.lists[ply], n = this.gen(list, false)
    let t = 0
    for (let i = 0; i < n; i++) if (this.make(list[i])) { t += this.perft(d - 1, ply + 1); this.unmake() }
    return t
  }
}
