<template>
  <div class="solver">
    <div class="bleed">
      <ChessBoard :fen="fen" :orientation="side" :movable="over || waiting ? null : side" :last-move="last" :arrows="arrows" :marks="marks" @move="onMove" />
    </div>
    <div class="solver__foot" aria-live="polite">
      <p class="solver__say" :class="`solver__say--${tone}`">{{ say }}</p>
      <div v-if="!over" class="btns">
        <button class="btn btn--line btn--sm" type="button" :disabled="waiting" @click="hint"><q-icon :name="ico.hint" />{{ hints ? t('puzzle.moreHint') : t('puzzle.hint') }}</button>
        <button v-if="mistakes > 1 || hints > 1" class="btn btn--line btn--sm" type="button" :disabled="waiting" @click="reveal"><q-icon :name="ico.eye" />{{ t('puzzle.reveal') }}</button>
      </div>
      <slot v-else name="done" :solved="solved" :clean="clean" />
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { Chess } from 'chess.js'
import ChessBoard from './ChessBoard.vue'
import { ico } from '@/utils/icons'
import { fromUci, toUci } from '@/utils/chess'
import { play } from '@/utils/sound'
import { useTx } from '@/utils/useTx'
import { useSettings } from '@/stores/settings'

const props = defineProps({
  /** { fen, sol: ['e2e4', ...], accept?: [], tip?: {bg,en}, q?: {bg,en} } : sol holds player moves and replies in turn */
  puzzle: { type: Object, required: true }
})
const emit = defineEmits(['done'])
const { t, tx } = useTx()
const settings = useSettings()

let chess, timer
const fen = ref(''), side = ref('w'), step = ref(0), last = ref([]), marks = ref({}), arrows = ref([])
const mistakes = ref(0), hints = ref(0), over = ref(false), solved = ref(false), waiting = ref(false), tone = ref('ask'), sayKey = ref('')
const clean = computed(() => solved.value && !mistakes.value && !hints.value)
const say = computed(() => {
  if (sayKey.value === 'ask') return props.puzzle.q ? tx(props.puzzle.q) : t(side.value === 'w' ? 'puzzle.whiteMoves' : 'puzzle.blackMoves')
  if (sayKey.value === 'tip') return tx(props.puzzle.tip)
  return t('puzzle.' + sayKey.value)
})

function reset () {
  clearTimeout(timer)
  chess = new Chess(props.puzzle.fen)
  fen.value = chess.fen(); side.value = chess.turn(); step.value = 0; last.value = []; marks.value = {}; arrows.value = []
  mistakes.value = 0; hints.value = 0; over.value = false; solved.value = false; waiting.value = false; tone.value = 'ask'; sayKey.value = 'ask'
}
watch(() => props.puzzle, reset, { immediate: true })
onBeforeUnmount(() => clearTimeout(timer))

function apply (m) {
  fen.value = chess.fen(); last.value = [m.from, m.to]
  play(chess.inCheck() ? 'check' : m.captured ? 'capture' : 'move', settings.sound)
}
function finish (ok) {
  over.value = true; solved.value = ok; waiting.value = false
  tone.value = ok ? 'good' : 'ask'; sayKey.value = ok ? (clean.value ? 'solvedClean' : 'solved') : 'shown'
  if (ok) setTimeout(() => play('good', settings.sound), 160)
  emit('done', { solved: ok, clean: clean.value, mistakes: mistakes.value, hints: hints.value })
}
function onMove (mv) {
  const uci = toUci(mv), want = props.puzzle.sol[step.value]
  const m = chess.move(mv)
  const ok = uci === want || chess.isCheckmate() || (step.value === 0 && props.puzzle.accept?.includes(uci))
  arrows.value = []
  if (!ok) {
    fen.value = chess.fen(); mistakes.value++; marks.value = { [m.to]: 'bad' }; tone.value = 'bad'; sayKey.value = 'wrong'; waiting.value = true
    play('bad', settings.sound)
    timer = setTimeout(() => { chess.undo(); fen.value = chess.fen(); marks.value = {}; waiting.value = false }, 650)
    return
  }
  apply(m); marks.value = { [m.to]: 'good' }; step.value++
  if (chess.isGameOver() || step.value >= props.puzzle.sol.length || uci !== want) return finish(true)
  tone.value = 'good'; sayKey.value = 'goon'; waiting.value = true
  timer = setTimeout(() => {
    apply(chess.move(fromUci(props.puzzle.sol[step.value++]))); marks.value = {}; waiting.value = false
    if (step.value >= props.puzzle.sol.length) finish(true)
  }, 520)
}
function hint () {
  const u = props.puzzle.sol[step.value]
  if (!hints.value && props.puzzle.tip) { sayKey.value = 'tip'; tone.value = 'ask' } else {
    marks.value = { [u.slice(0, 2)]: 'note' }; sayKey.value = 'thisPiece'; tone.value = 'ask'
    if (hints.value > (props.puzzle.tip ? 1 : 0)) arrows.value = [{ from: u.slice(0, 2), to: u.slice(2, 4), kind: 'best' }]
  }
  hints.value++
}
function reveal () {
  waiting.value = true; arrows.value = []; marks.value = {}
  const next = () => {
    if (step.value >= props.puzzle.sol.length) return finish(false)
    apply(chess.move(fromUci(props.puzzle.sol[step.value++])))
    timer = setTimeout(next, 750)
  }
  mistakes.value++; next()
}
defineExpose({ reset })
</script>

<style lang="scss">
.solver { display: grid; gap: 14px; > * { min-width: 0; } }
.solver__foot { display: grid; gap: 12px; }
</style>
