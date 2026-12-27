<template>
  <div class="cb" :class="[`cb--${theme}`, { 'cb--live': live }]">
    <div
      ref="el" class="cb__grid" role="grid" :aria-label="t('board.label')" :tabindex="live ? 0 : -1"
      @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="cancel" @keydown="key"
    >
      <div
        v-for="s in squares" :key="s.sq" class="cb__sq" :class="s.cls" :style="s.pos" role="gridcell" :aria-label="s.label"
      >
        <i v-if="s.dest" class="cb__dot" :class="{ 'cb__dot--cap': s.cap }" />
        <span v-if="showCoords && s.rank" class="cb__rank">{{ s.rank }}</span>
        <span v-if="showCoords && s.file" class="cb__file">{{ s.file }}</span>
      </div>

      <div
        v-for="p in pieces" :key="p.id" class="cb__piece" :class="{ 'cb__piece--drag': drag && drag.sq === p.sq && drag.on, 'cb__piece--instant': instant === p.id }"
        :style="pieceStyle(p)"
      >
        <ChessPiece :type="p.type" :color="p.color" />
      </div>

      <svg v-if="arrowList.length" class="cb__arrows" viewBox="0 0 8 8" aria-hidden="true">
        <g v-for="(a, i) in arrowList" :key="i" :class="`cb__arrow cb__arrow--${a.kind}`">
          <line :x1="a.x1" :y1="a.y1" :x2="a.x2" :y2="a.y2" />
          <polygon :points="a.head" />
        </g>
      </svg>

      <div v-if="promo" class="cb__promo" :style="promoStyle" @pointerdown.stop>
        <button v-for="x in ['q', 'n', 'r', 'b']" :key="x" type="button" :aria-label="t('piece.' + x)" @click="choosePromo(x)">
          <ChessPiece :type="x" :color="promo.color" />
        </button>
      </div>
      <div v-if="promo" class="cb__veil" @pointerdown.stop="promo = null" />
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import ChessPiece from './ChessPiece.vue'
import { useSettings } from '@/stores/settings'
import { allSquares, coords, fenPieces, isLight, looseChess } from '@/utils/chess'

const props = defineProps({
  fen: { type: String, required: true },
  orientation: { type: String, default: 'w' },
  /** which side may move: w, b, both, or null for a picture */
  movable: { type: String, default: null },
  lastMove: { type: Array, default: () => [] },
  /** [{ from, to, kind }] or 'e2e4 d2d4' */
  arrows: { type: [Array, String], default: '' },
  /** { e4: 'good' } or 'e4 d5' */
  marks: { type: [Object, String], default: '' },
  hideCoords: Boolean,
  /** free mode: emit `square` for every tap and skip chess rules */
  free: Boolean
})
const emit = defineEmits(['move', 'square'])
const { t } = useI18n()
const settings = useSettings()
const theme = computed(() => settings.board)
const showCoords = computed(() => settings.coords && !props.hideCoords)

const el = ref(null)
const selected = ref(null)
const drag = ref(null)
const promo = ref(null)
const instant = ref(null)
const cursor = ref(null)
const flipped = computed(() => props.orientation === 'b')
const live = computed(() => !!props.movable || props.free)

/* Pieces keep an id across positions, so CSS can slide them. */
let uid = 0
const pieces = ref([])
watch(() => props.fen, (fen) => {
  const want = fenPieces(fen), old = pieces.value, next = [], left = []
  const free = { ...want }
  for (const p of old) {
    const w = free[p.sq]
    if (w && w.type === p.type && w.color === p.color) { next.push(p); delete free[p.sq] } else left.push(p)
  }
  for (const [sq, w] of Object.entries(free)) {
    let i = left.findIndex(p => p.color === w.color && p.type === w.type)
    if (i < 0) i = left.findIndex(p => p.color === w.color && p.type === 'p' && 'qrbn'.includes(w.type) && /[18]/.test(sq) && /[27]/.test(p.sq))
    if (i >= 0) next.push({ ...left.splice(i, 1)[0], sq, type: w.type })
    else next.push({ id: ++uid, sq, type: w.type, color: w.color })
  }
  pieces.value = next.sort((a, b) => a.id - b.id)
  selected.value = null; promo.value = null
}, { immediate: true })

const bySq = computed(() => fenPieces(props.fen))
const legal = computed(() => {
  if (!props.movable) return []
  const c = looseChess(props.fen)
  return c && (props.movable === 'both' || props.movable === c.turn()) ? c.moves({ verbose: true }) : []
})
const dests = computed(() => selected.value ? legal.value.filter(m => m.from === selected.value) : [])
const checkSq = computed(() => {
  const c = looseChess(props.fen)
  return c && c.inCheck() ? Object.entries(bySq.value).find(([, p]) => p.type === 'k' && p.color === c.turn())?.[0] : null
})
const marks = computed(() => typeof props.marks === 'string' ? Object.fromEntries(props.marks.split(' ').filter(Boolean).map(s => [s, 'note'])) : props.marks || {})

const at = (sq) => { const { x, y } = coords(sq, flipped.value); return { transform: `translate(${x * 100}%, ${y * 100}%)` } }
const squares = computed(() => allSquares().map(sq => {
  const { x, y } = coords(sq, flipped.value), d = dests.value.find(m => m.to === sq), p = bySq.value[sq]
  return {
    sq, pos: at(sq), dest: !!d, cap: !!d && (!!p || d.flags.includes('e')),
    rank: x === 0 ? sq[1] : '', file: y === 7 ? sq[0] : '',
    label: sq + (p ? ', ' + t(`piece.${p.color}${p.type}`) : ''),
    cls: {
      'cb__sq--light': isLight(sq), 'cb__sq--dark': !isLight(sq),
      'cb__sq--last': props.lastMove.includes(sq), 'cb__sq--sel': selected.value === sq,
      'cb__sq--check': checkSq.value === sq, 'cb__sq--cursor': cursor.value === sq,
      [`cb__sq--${marks.value[sq]}`]: !!marks.value[sq]
    }
  }
}))

const arrowList = computed(() => {
  const list = typeof props.arrows === 'string'
    ? props.arrows.split(' ').filter(Boolean).map(a => ({ from: a.slice(0, 2), to: a.slice(2, 4), kind: 'note' })) : props.arrows
  return list.map(({ from, to, kind = 'note' }) => {
    const a = coords(from, flipped.value), b = coords(to, flipped.value)
    const x1 = a.x + 0.5, y1 = a.y + 0.5, x2 = b.x + 0.5, y2 = b.y + 0.5
    const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L
    const tx = x2 - ux * 0.12, ty = y2 - uy * 0.12, bx = tx - ux * 0.38, by = ty - uy * 0.38
    return { kind, x1: x1 + ux * 0.28, y1: y1 + uy * 0.28, x2: bx, y2: by, head: `${tx},${ty} ${bx - uy * 0.23},${by + ux * 0.23} ${bx + uy * 0.23},${by - ux * 0.23}` }
  })
})

const pieceStyle = (p) => {
  const d = drag.value
  if (d && d.on && d.sq === p.sq) return { transform: `translate(${d.x * 100}%, ${d.y * 100}%) scale(1.18)`, zIndex: 9 }
  return at(p.sq)
}

const locate = (e) => {
  const r = el.value.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width * 8, y = (e.clientY - r.top) / r.height * 8
  if (x < 0 || y < 0 || x >= 8 || y >= 8) return { sq: null, x, y }
  const f = Math.floor(flipped.value ? 8 - x : x), k = Math.floor(flipped.value ? y : 8 - y)
  return { sq: 'abcdefgh'[Math.min(7, f)] + (Math.min(7, k) + 1), x, y }
}
const canPick = (sq) => legal.value.some(m => m.from === sq)

function tryMove (from, to, dragged) {
  const opts = legal.value.filter(m => m.from === from && m.to === to)
  if (!opts.length) return false
  if (dragged) { const p = pieces.value.find(q => q.sq === from); instant.value = p?.id; setTimeout(() => { instant.value = null }, 60) }
  if (opts[0].promotion) { promo.value = { from, to, color: opts[0].color }; return true }
  selected.value = null
  emit('move', { from, to })
  return true
}
const choosePromo = (promotion) => { const { from, to } = promo.value; promo.value = null; selected.value = null; emit('move', { from, to, promotion }) }
const promoStyle = computed(() => {
  const { x, y } = coords(promo.value.to, flipped.value)
  return { left: x * 12.5 + '%', [y === 0 ? 'top' : 'bottom']: 0, flexDirection: y === 0 ? 'column' : 'column-reverse' }
})

function tap (sq) {
  if (selected.value && selected.value !== sq && tryMove(selected.value, sq)) return
  selected.value = selected.value === sq ? null : canPick(sq) ? sq : null
}
function down (e) {
  if (!live.value || (e.button && e.button > 0) || promo.value) return
  const { sq, x, y } = locate(e)
  if (!sq) return
  cursor.value = null
  if (props.free) { emit('square', sq); return }
  if (canPick(sq)) {
    drag.value = { sq, was: selected.value === sq, sx: e.clientX, sy: e.clientY, x: x - 0.5, y: y - 0.5, on: false, id: e.pointerId }
    if (!(selected.value && selected.value !== sq && legal.value.some(m => m.from === selected.value && m.to === sq))) selected.value = sq
    try { el.value.setPointerCapture(e.pointerId) } catch { /* synthetic event */ }
  } else tap(sq)
}
function move (e) {
  const d = drag.value
  if (!d) return
  const { x, y } = locate(e)
  if (!d.on && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 5) d.on = true
  d.x = x - 0.5; d.y = y - 0.5
}
function up (e) {
  const d = drag.value
  if (!d) return
  drag.value = null
  if (!d.on) { if (d.was) selected.value = null; return }
  const { sq } = locate(e)
  if (sq && sq !== d.sq) { if (!tryMove(d.sq, sq, true)) selected.value = null }
}
const cancel = () => { drag.value = null }

function key (e) {
  if (!live.value) return
  const step = { ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key]
  if (step) {
    e.preventDefault()
    const c = cursor.value || (flipped.value ? 'd7' : 'e2'), k = flipped.value ? -1 : 1
    const f = Math.min(7, Math.max(0, 'abcdefgh'.indexOf(c[0]) + step[0] * k)), r = Math.min(8, Math.max(1, +c[1] + step[1] * k))
    cursor.value = 'abcdefgh'[f] + r
  } else if ((e.key === 'Enter' || e.key === ' ') && cursor.value) {
    e.preventDefault()
    if (props.free) emit('square', cursor.value); else tap(cursor.value)
  } else if (e.key === 'Escape') { selected.value = null; promo.value = null }
}
nextTick(() => { selected.value = null })
</script>

<style lang="scss">
.cb {
  --sq-light: #edf1e0; --sq-dark: #6fa58e; --sq-ink: #2f5a4a;
  width: 100%; border-radius: 10px; overflow: hidden; box-shadow: 0 0 0 1px rgba(24, 33, 79, .18);
  &--ink { --sq-light: #e9edfb; --sq-dark: #8d9ede; --sq-ink: #37458c; }
  &--rose { --sq-light: #fcecf0; --sq-dark: #dc93ab; --sq-ink: #83344f; }
  &--wood { --sq-light: #f3e3c4; --sq-dark: #c1925f; --sq-ink: #6d4620; }

  &__grid { position: relative; width: 100%; aspect-ratio: 1; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; outline-offset: -3px; }
  &--live &__grid { touch-action: none; cursor: pointer; }
  &__sq { position: absolute; width: 12.5%; height: 12.5%; }
  &__sq--light { background: var(--sq-light); color: var(--sq-ink); }
  &__sq--dark { background: var(--sq-dark); color: var(--sq-light); }
  &__sq--last { box-shadow: inset 0 0 0 100px rgba(249, 210, 74, .5); }
  &__sq--sel { box-shadow: inset 0 0 0 100px rgba(50, 70, 200, .42); }
  &__sq--note { box-shadow: inset 0 0 0 4px #d9447f; }
  &__sq--good { box-shadow: inset 0 0 0 100px rgba(44, 178, 118, .55); }
  &__sq--bad { box-shadow: inset 0 0 0 100px rgba(217, 58, 78, .5); }
  &__sq--star::after { content: ''; position: absolute; inset: 22%; background: #f0b90b; clip-path: polygon(50% 0, 62% 36%, 100% 37%, 69% 59%, 80% 96%, 50% 74%, 20% 96%, 31% 59%, 0 37%, 38% 36%); }
  &__sq--check { background-image: radial-gradient(circle, rgba(226, 38, 64, .95) 0, rgba(226, 38, 64, .55) 45%, transparent 74%); }
  &__sq--cursor { outline: 3px solid #f0b90b; outline-offset: -3px; z-index: 1; }
  &__dot { position: absolute; inset: 34%; border-radius: 50%; background: rgba(24, 33, 79, .36); }
  &__dot--cap { inset: 5%; background: none; border: 4px solid rgba(24, 33, 79, .42); }
  &__rank, &__file { position: absolute; font: 700 clamp(9px, 2.2cqw, 13px)/1 'Sofia Sans Variable', sans-serif; opacity: .85; }
  &__rank { top: 5%; left: 6%; }
  &__file { bottom: 5%; right: 7%; }
  &__piece { position: absolute; width: 12.5%; height: 12.5%; padding: .6%; pointer-events: none; transition: transform .19s cubic-bezier(.3, .8, .4, 1); will-change: transform; }
  &__piece--drag, &__piece--instant { transition: none; }
  &__piece--drag { filter: drop-shadow(0 5px 5px rgba(24, 33, 79, .35)); }
  &__arrows { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  &__arrow { opacity: .82; line { stroke-width: .17; stroke-linecap: round; } }
  &__arrow--note { line { stroke: #d9447f; } polygon { fill: #d9447f; } }
  &__arrow--best { line { stroke: #3246c8; } polygon { fill: #3246c8; } }
  &__arrow--good { line { stroke: #1e7f5c; } polygon { fill: #1e7f5c; } }
  &__promo {
    position: absolute; z-index: 12; width: 12.5%; min-width: 46px; display: flex; background: #fff; border-radius: 8px; box-shadow: 0 6px 24px rgba(24, 33, 79, .4); overflow: hidden;
    button { border: 0; background: none; padding: 3px; aspect-ratio: 1; cursor: pointer; &:hover, &:focus-visible { background: #f9de73; } }
  }
  &__veil { position: absolute; inset: 0; z-index: 11; background: rgba(24, 33, 79, .25); }
}
@media (prefers-reduced-motion: reduce) { .cb__piece { transition: none; } }
</style>
