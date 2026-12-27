<template>
  <q-page class="page">
    <div class="table2">
      <div class="bleed"><ChessBoard fen="8/8/8/8/8/8/8/8 w - - 0 1" :orientation="side" free hide-coords :marks="marks" @square="tap" /></div>
      <div class="stack">
        <template v-if="run"><div class="row-between"><span class="co__sq">{{ target }}</span><span class="rush__n num" :style="{ font: '800 2.7rem/1 var(--head)' }">{{ left }}</span></div><p class="solver__say">{{ t('coords.score', { n: score }) }}</p></template>
        <template v-else>
          <h1>{{ over ? t('coords.over', { n: score }) : t('tools.coordinates.name') }}</h1>
          <p>{{ over && record ? t('rush.record') : t('coords.how') }}</p>
          <p v-if="progress.stats.coordsBest" class="muted">{{ t('rush.best', { n: progress.stats.coordsBest }) }}</p>
          <div class="seg"><button v-for="c in ['w', 'b']" :key="c" type="button" :aria-pressed="side === c" @click="side = c">{{ t('play.colors.' + c) }}</button></div>
          <button class="btn" type="button" @click="start"><q-icon :name="ico.start" />{{ over ? t('puzzle.again') : t('rush.start') }}</button>
        </template>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { onBeforeUnmount, ref } from 'vue'
import ChessBoard from '@/components/ChessBoard.vue'
import { allSquares } from '@/utils/chess'
import { ico } from '@/utils/icons'
import { play } from '@/utils/sound'
import { useTx } from '@/utils/useTx'
import { useProgress } from '@/stores/progress'
import { useSettings } from '@/stores/settings'
const { t } = useTx()
const progress = useProgress(), settings = useSettings()
const side = ref('w'), run = ref(false), over = ref(false), record = ref(false), target = ref(''), score = ref(0), left = ref(30), marks = ref({})
let timer, flash, endAt
const pick = () => { const s = allSquares().filter(x => x !== target.value); target.value = s[Math.floor(Math.random() * 64) % s.length] }
function start () { run.value = true; score.value = 0; left.value = 30; endAt = Date.now() + 30e3; pick(); timer = setInterval(() => { left.value = Math.max(0, Math.ceil((endAt - Date.now()) / 1000)); if (!left.value) stop() }, 100) }
function stop () { clearInterval(timer); run.value = false; over.value = true; marks.value = {}; play('end', settings.sound); record.value = progress.best('coordsBest', score.value, 'coords') }
function tap (sq) {
  if (!run.value) return
  const ok = sq === target.value
  marks.value = ok ? { [sq]: 'good' } : { [sq]: 'bad' }
  play(ok ? 'move' : 'bad', settings.sound)
  if (ok) { score.value++; pick() }
  clearTimeout(flash); flash = setTimeout(() => { marks.value = {} }, 260)
}
onBeforeUnmount(() => { clearInterval(timer); clearTimeout(flash) })
</script>

<style lang="scss">.co__sq { font: 800 6.5rem/.8 var(--head); color: var(--blue-text); }</style>
