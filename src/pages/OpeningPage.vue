<template>
  <q-page v-if="o" class="page">
    <div class="table2">
      <div class="bleed"><ChessBoard :fen="fen" :orientation="o.side" :movable="mode === 'drill' && !wait && !finished ? o.side : null" :last-move="last" :marks="marks" :arrows="arrows" @move="onMove" /></div>
      <div class="stack">
        <header><span class="muted num">{{ o.eco }}</span><h1>{{ tx(o.name) }}</h1></header>
        <p class="op__idea">{{ tx(o.idea) }}</p>
        <div class="seg"><button type="button" :aria-pressed="mode === 'look'" @click="look">{{ t('openings.look') }}</button><button type="button" :aria-pressed="mode === 'drill'" @click="drill">{{ t('openings.drill') }}</button></div>
        <p class="solver__say" :class="{ 'solver__say--good': finished, 'solver__say--bad': bad }" aria-live="polite">{{ say }}</p>
        <div v-if="mode === 'look'" class="gm__nav">
          <button class="iconbtn" type="button" :aria-label="t('game.first')" :disabled="!at" @click="at = 0"><q-icon :name="ico.first" /></button>
          <button class="iconbtn" type="button" :aria-label="t('game.prev')" :disabled="!at" @click="at--"><q-icon :name="ico.prev" /></button>
          <button class="btn btn--sm" type="button" :disabled="at >= o.moves.length" @click="at++">{{ t('openings.nextMove') }}<q-icon :name="ico.next" /></button>
        </div>
        <MoveList :moves="mode === 'look' ? o.moves : o.moves.slice(0, at)" :at="at" @go="mode === 'look' && (at = $event)" />
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ChessBoard from '@/components/ChessBoard.vue'
import MoveList from '@/components/MoveList.vue'
import { OPENINGS } from '@/data/openings'
import { ico } from '@/utils/icons'
import { replay } from '@/utils/chess'
import { play } from '@/utils/sound'
import { useTx } from '@/utils/useTx'
import { useProgress } from '@/stores/progress'
import { useSettings } from '@/stores/settings'
const { t, tx } = useTx()
const route = useRoute(), progress = useProgress(), settings = useSettings()
const o = computed(() => OPENINGS.find(x => x.id === route.params.id))
const at = ref(0), mode = ref('look'), wait = ref(false), bad = ref(false), finished = ref(false), marks = ref({}), arrows = ref([]), wrong = ref(null)
let timer
const game = computed(() => replay(null, o.value.moves.slice(0, at.value)))
const fen = computed(() => wrong.value || game.value.fen())
const last = computed(() => { const h = game.value.history({ verbose: true }).pop(); return h && !wrong.value ? [h.from, h.to] : [] })
const say = computed(() => finished.value ? t('openings.done') : bad.value ? t('openings.wrong') : mode.value === 'drill' ? t('openings.yourTurn') : t('openings.follow'))
watch(at, (v) => { if (v && mode.value === 'look') { play('move', settings.sound); if (v === o.value.moves.length) progress.playedOpening(o.value.id) } })
function clear () { clearTimeout(timer); wait.value = false; bad.value = false; finished.value = false; marks.value = {}; arrows.value = []; wrong.value = null }
const look = () => { clear(); mode.value = 'look'; at.value = 0 }
function drill () { clear(); mode.value = 'drill'; at.value = 0; if (o.value.side === 'b') other() }
function other () { wait.value = true; timer = setTimeout(() => { wait.value = false; at.value++; play('move', settings.sound); if (at.value >= o.value.moves.length) done() }, 550) }
function done () { finished.value = true; play('good', settings.sound); progress.playedOpening(o.value.id) }
function onMove (mv) {
  const c = replay(null, o.value.moves.slice(0, at.value)), good = c.moves({ verbose: true }).find(m => m.san === o.value.moves[at.value]), m = c.move(mv)
  arrows.value = []; bad.value = false
  if (m.san !== good.san) {
    wrong.value = c.fen(); marks.value = { [m.to]: 'bad' }; wait.value = true; bad.value = true; play('bad', settings.sound)
    timer = setTimeout(() => { wrong.value = null; marks.value = {}; wait.value = false; arrows.value = [{ from: good.from, to: good.to, kind: 'best' }] }, 700)
    return
  }
  at.value++; play(m.captured ? 'capture' : 'move', settings.sound)
  if (at.value >= o.value.moves.length) done(); else other()
}
onBeforeUnmount(() => clearTimeout(timer))
</script>

<style lang="scss">.op__idea { font: 400 1.08rem/1.6 var(--read); margin: 0; }</style>
