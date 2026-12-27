<template>
  <q-page class="page">
    <div class="table2">
      <div class="stack" style="gap: 10px">
        <div v-if="mode === 'play'" class="an__eval" :aria-label="scoreLabel"><i :style="{ width: chance * 100 + '%' }" /><b class="num">{{ scoreLabel }}</b></div>
        <div class="bleed"><ChessBoard :fen="fen" :orientation="side" :movable="mode === 'play' ? 'both' : null" :free="mode === 'edit'" :last-move="last" :arrows="arrows" @move="onMove" @square="onSquare" /></div>
        <div v-if="mode === 'play'" class="gm__nav">
          <button class="iconbtn" type="button" :aria-label="t('game.first')" :disabled="!at" @click="at = 0"><q-icon :name="ico.first" /></button>
          <button class="iconbtn" type="button" :aria-label="t('game.prev')" :disabled="!at" @click="at--"><q-icon :name="ico.prev" /></button>
          <button class="iconbtn" type="button" :aria-label="t('game.next')" :disabled="at >= moves.length" @click="at++"><q-icon :name="ico.next" /></button>
          <button class="iconbtn" type="button" :aria-label="t('game.last')" :disabled="at >= moves.length" @click="at = moves.length"><q-icon :name="ico.last" /></button>
          <span class="club__sp" /><button class="iconbtn" type="button" :aria-label="t('game.flip')" @click="side = side === 'w' ? 'b' : 'w'"><q-icon :name="ico.flip" /></button>
        </div>
        <div v-else class="an__pal" role="group" :aria-label="t('analysis.pieces')">
          <button v-for="p in PALETTE" :key="p" type="button" :aria-pressed="brush === p" :aria-label="t('piece.' + p)" @click="brush = p"><ChessPiece :type="p[1]" :color="p[0]" /></button>
          <button type="button" class="an__era" :aria-pressed="brush === null" @click="brush = null"><q-icon :name="ico.trash" size="26px" /></button>
        </div>
      </div>

      <div class="stack">
        <h1>{{ t('tools.analysis.name') }}</h1>
        <div class="seg"><button type="button" :aria-pressed="mode === 'play'" @click="leaveEdit">{{ t('analysis.analyse') }}</button><button type="button" :aria-pressed="mode === 'edit'" @click="enterEdit">{{ t('analysis.edit') }}</button></div>
        <template v-if="mode === 'play'">
          <ol class="rows an__lines"><li v-for="(l, i) in lines" :key="i"><b class="num">{{ l.score }}</b><span>{{ l.text }}</span></li><li v-if="!lines.length" class="muted">{{ overText || t('analysis.thinking') }}</li></ol>
          <p class="muted num" style="margin: 0">{{ t('analysis.depth', { n: depth }) }}</p>
          <MoveList :moves="moves" :at="at" :black-first="base.split(' ')[1] === 'b'" @go="at = $event" />
        </template>
        <template v-else>
          <p>{{ t('analysis.editHow') }}</p>
          <div><span class="label">{{ t('analysis.turn') }}</span><div class="seg"><button v-for="c in ['w', 'b']" :key="c" type="button" :aria-pressed="turn === c" @click="turn = c">{{ t('play.colors.' + c) }}</button></div></div>
          <div class="btns"><button class="btn btn--line btn--sm" type="button" @click="grid = {}">{{ t('analysis.clear') }}</button><button class="btn btn--line btn--sm" type="button" @click="grid = fenPieces(START_FEN)">{{ t('analysis.start') }}</button></div>
          <p v-if="problem" class="note note--bad">{{ t('analysis.illegal') }}</p>
        </template>
        <div><label class="label" for="an-in">{{ t('analysis.paste') }}</label><textarea id="an-in" v-model="input" class="field" rows="3" spellcheck="false" :placeholder="START_FEN" /></div>
        <div class="btns"><button class="btn btn--sm" type="button" :disabled="!input.trim()" @click="importText">{{ t('analysis.load') }}</button><button class="btn btn--line btn--sm" type="button" @click="copy(fen)"><q-icon :name="ico.copy" />FEN</button><button v-if="moves.length" class="btn btn--line btn--sm" type="button" @click="copy(replay(base, moves).pgn())"><q-icon :name="ico.copy" />PGN</button></div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { copyToClipboard, useQuasar } from 'quasar'
import { Chess } from 'chess.js'
import ChessBoard from '@/components/ChessBoard.vue'
import ChessPiece from '@/components/ChessPiece.vue'
import MoveList from '@/components/MoveList.vue'
import { think } from '@/engine/client'
import { ico } from '@/utils/icons'
import { START_FEN, fenPieces, fromUci, piecesToFen, replay, safeChess, scoreText, showSan, winChance } from '@/utils/chess'
import { play } from '@/utils/sound'
import { useTx } from '@/utils/useTx'
import { useSettings } from '@/stores/settings'

const { t } = useTx()
const $q = useQuasar(), route = useRoute(), settings = useSettings()
const base = ref(route.query.fen && safeChess(String(route.query.fen)) ? String(route.query.fen) : START_FEN)
const moves = ref([]), at = ref(0), side = ref(base.value.split(' ')[1] === 'b' ? 'b' : 'w'), mode = ref('play'), input = ref('')
const cur = computed(() => replay(base.value, moves.value.slice(0, at.value)))
const last = computed(() => { const h = cur.value.history({ verbose: true }).pop(); return h && mode.value === 'play' ? [h.from, h.to] : [] })

/* editor */
const PALETTE = [...'kqrbnp'].map(x => 'w' + x).concat([...'kqrbnp'].map(x => 'b' + x))
const brush = ref('wq'), grid = ref({}), turn = ref('w')
const editFen = computed(() => piecesToFen(grid.value, turn.value))
const fen = computed(() => mode.value === 'edit' ? editFen.value : cur.value.fen())
const problem = computed(() => {
  const c = safeChess(editFen.value)
  if (!c) return true
  // the side that has just moved may not be in check
  const other = safeChess(piecesToFen(grid.value, turn.value === 'w' ? 'b' : 'w'))
  return !other || other.inCheck()
})
function enterEdit () { grid.value = fenPieces(cur.value.fen()); turn.value = cur.value.turn(); mode.value = 'edit' }
function leaveEdit () { if (mode.value === 'play' || problem.value) return; if (editFen.value.split(' ')[0] !== cur.value.fen().split(' ')[0] || turn.value !== cur.value.turn()) { base.value = editFen.value; moves.value = []; at.value = 0 } mode.value = 'play' }
function onSquare (sq) {
  const g = { ...grid.value }, p = g[sq]
  if (!brush.value || (p && p.color + p.type === brush.value)) delete g[sq]
  else g[sq] = { color: brush.value[0], type: brush.value[1] }
  grid.value = g
}

function onMove (mv) {
  const c = replay(base.value, moves.value.slice(0, at.value)), m = c.move(mv)
  play(c.inCheck() ? 'check' : m.captured ? 'capture' : 'move', settings.sound)
  if (moves.value[at.value] !== m.san) moves.value = [...moves.value.slice(0, at.value), m.san]
  at.value++
}
function importText () {
  const s = input.value.trim()
  if (safeChess(s)) { base.value = s; moves.value = []; at.value = 0 } else {
    try { const c = new Chess(); c.loadPgn(s); if (!c.history().length) throw new Error('empty'); base.value = c.getHeaders().FEN || START_FEN; moves.value = c.history(); at.value = moves.value.length } catch { $q.notify({ message: t('analysis.badText'), color: 'negative' }); return }
  }
  mode.value = 'play'; input.value = ''; $q.notify({ message: t('analysis.loaded'), color: 'positive' })
}
const copy = (s) => copyToClipboard(s).then(() => $q.notify({ message: t('analysis.copied'), color: 'positive' })).catch(() => {})

/* engine: a quick look first, then two deeper passes */
const raw = ref(null), depth = ref(0)
let job = 0
async function analyse () {
  const id = ++job, f = cur.value.fen()
  raw.value = null; depth.value = 0
  for (const time of [250, 1200, 4000]) {
    const r = await think({ fen: f, time, lines: 3 }, 'analysis')
    if (id !== job) return
    if (!r) continue
    raw.value = { ...r, fen: f }; depth.value = r.depth
    if (r.over || Math.abs(r.lines[0]?.score) > 29000) return
  }
}
watch([() => cur.value.fen(), mode], () => { if (mode.value === 'play') analyse(); else job++ }, { immediate: true })
onBeforeUnmount(() => { job++ })

const white = computed(() => raw.value?.fen.split(' ')[1] === 'w')
const lines = computed(() => (raw.value?.lines || []).map(l => {
  const c = new Chess(raw.value.fen)
  const text = l.pv.slice(0, 8).map((u, i) => { const n = c.moveNumber(), w = c.turn() === 'w', s = showSan(c.move(fromUci(u)).san, settings.locale, settings.notation); return (w ? n + '. ' : i ? '' : n + '... ') + s }).join(' ')
  return { text, score: scoreText(l.score, white.value) }
}))
const top = computed(() => raw.value?.over === 'mate' ? (white.value ? -30000 : 30000) : raw.value?.lines?.length ? (white.value ? 1 : -1) * raw.value.lines[0].score : 0)
const chance = computed(() => winChance(top.value))
const scoreLabel = computed(() => raw.value ? raw.value.over === 'mate' ? '#' : scoreText(top.value, true) : '…')
const overText = computed(() => raw.value?.over ? t('game.reason.' + raw.value.over) : '')
const arrows = computed(() => mode.value === 'play' && raw.value?.best && raw.value.fen === cur.value.fen() ? [{ from: raw.value.best.slice(0, 2), to: raw.value.best.slice(2, 4), kind: 'best' }] : [])
</script>

<style lang="scss">
.an__eval { position: relative; height: 26px; border-radius: 4px; background: #3a4478; overflow: hidden; box-shadow: 0 0 0 1px var(--rule); i { position: absolute; inset: 0 auto 0 0; background: #fff; transition: width .4s; } b { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); background: #f9de73; color: #18214f; padding: 0 9px; border-radius: 3px; font-size: .95rem; line-height: 20px; } }
.an__lines { li { display: flex; gap: 12px; padding: 9px 2px; } b { width: 54px; flex: none; } span { font: 400 1rem/1.4 var(--read); } }
.an__pal { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; button { border: 0; background: var(--paper); border-radius: 6px; padding: 3px; aspect-ratio: 1; max-height: 58px; width: 100%; cursor: pointer; color: inherit; display: grid; place-items: center; box-shadow: 0 0 0 1px var(--rule); &[aria-pressed='true'] { background: #f9de73; } } .an__era { grid-column: 7; grid-row: 1; } }
</style>
