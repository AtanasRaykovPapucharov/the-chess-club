<template>
  <q-page class="page rush">
    <div v-if="state === 'ready'" class="stack page--narrow">
      <h1>{{ t('puzzle.rush') }}</h1><p class="lead">{{ t('rush.how') }}</p>
      <p v-if="progress.stats.rushBest"><b>{{ t('rush.best', { n: progress.stats.rushBest }) }}</b></p>
      <button class="btn" type="button" @click="start"><q-icon :name="ico.bolt" />{{ t('rush.start') }}</button>
    </div>
    <template v-else-if="state === 'run'">
      <div class="row-between rush__top">
        <span class="rush__n num">{{ score }}</span>
        <span class="rush__lives" :aria-label="t('rush.lives', { n: 3 - miss })"><q-icon v-for="i in 3" :key="i" :name="i <= miss ? ico.close : ico.check" size="26px" :style="{ color: i <= miss ? 'var(--red)' : 'var(--rule)' }" /></span>
        <span class="rush__n num" :class="{ low: left < 20 }">{{ Math.floor(left / 60) }}:{{ String(left % 60).padStart(2, '0') }}</span>
      </div>
      <div class="rush__board">
        <div class="bleed"><ChessBoard :fen="fen" :orientation="side" :movable="lock ? null : side" :last-move="last" :marks="marks" @move="onMove" /></div>
        <p class="solver__say">{{ t(side === 'w' ? 'puzzle.whiteMoves' : 'puzzle.blackMoves') }}</p>
      </div>
    </template>
    <div v-else class="stack page--narrow">
      <h1 class="num">{{ t('rush.over', { n: score }) }}</h1>
      <p class="lead">{{ record ? t('rush.record') : t('rush.best', { n: progress.stats.rushBest }) }}</p>
      <div class="btns"><button class="btn" type="button" @click="start"><q-icon :name="ico.restart" />{{ t('puzzle.again') }}</button><router-link class="btn btn--line" to="/puzzles/mistakes">{{ t('puzzle.mistakes') }}</router-link></div>
    </div>
  </q-page>
</template>

<script setup>
import { onBeforeUnmount, ref } from 'vue'
import { Chess } from 'chess.js'
import ChessBoard from '@/components/ChessBoard.vue'
import PUZZLES from '@/data/puzzles.json'
import { ico } from '@/utils/icons'
import { fromUci, toUci } from '@/utils/chess'
import { shuffle } from '@/utils/random'
import { play } from '@/utils/sound'
import { useTx } from '@/utils/useTx'
import { useProgress } from '@/stores/progress'
import { useSettings } from '@/stores/settings'

const { t } = useTx()
const progress = useProgress(), settings = useSettings()
const state = ref('ready'), score = ref(0), miss = ref(0), left = ref(180), record = ref(false)
const fen = ref(''), side = ref('w'), last = ref([]), marks = ref({}), lock = ref(false)
let queue = [], cur, step, chess, timer, wait, endAt

function start () {
  // rising difficulty: shuffle inside bands of 12
  const bands = []
  for (let i = 0; i < PUZZLES.length; i += 12) bands.push(...shuffle(PUZZLES.slice(i, i + 12)).slice(0, 5))
  queue = bands; score.value = 0; miss.value = 0; left.value = 180; state.value = 'run'; endAt = Date.now() + 180e3
  clearInterval(timer)
  timer = setInterval(() => { left.value = Math.max(0, Math.ceil((endAt - Date.now()) / 1000)); if (!left.value) finish() }, 200)
  load()
}
function load () {
  cur = queue.shift()
  if (!cur) return finish()
  chess = new Chess(cur.fen); step = 0; fen.value = chess.fen(); side.value = chess.turn(); last.value = []; marks.value = {}; lock.value = false
}
function onMove (mv) {
  const u = toUci(mv), m = chess.move(mv), ok = u === cur.sol[step] || chess.isCheckmate()
  fen.value = chess.fen(); last.value = [m.from, m.to]; marks.value = { [m.to]: ok ? 'good' : 'bad' }; lock.value = true
  if (!ok) {
    miss.value++; play('bad', settings.sound)
    if (!progress.mistakes.includes(cur.id)) progress.mistakes.unshift(cur.id)
    wait = setTimeout(() => miss.value >= 3 ? finish() : load(), 500)
    return
  }
  play(m.captured ? 'capture' : 'move', settings.sound); step++
  if (step >= cur.sol.length || chess.isGameOver()) { score.value++; progress.seen[cur.id] = 1; wait = setTimeout(load, 260); return }
  wait = setTimeout(() => { const r = chess.move(fromUci(cur.sol[step++])); fen.value = chess.fen(); last.value = [r.from, r.to]; marks.value = {}; lock.value = false }, 260)
}
function finish () {
  if (state.value !== 'run') return
  clearInterval(timer); clearTimeout(wait); state.value = 'over'; play('end', settings.sound)
  progress.stats.solved += score.value; progress.addXp(score.value * 3)
  record.value = progress.best('rushBest', score.value, 'rush')
}
onBeforeUnmount(() => { clearInterval(timer); clearTimeout(wait) })
</script>

<style lang="scss">
.rush__top { margin: 0 auto 10px; } .rush__top, .rush__board { max-width: min(640px, 72vh); margin-inline: auto; }
.rush__n { font: 800 2.7rem/1 var(--head); &.low { color: var(--red); } } .rush__board .solver__say { margin-top: 12px; text-align: center; }
</style>
