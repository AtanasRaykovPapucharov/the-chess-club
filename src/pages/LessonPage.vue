<template>
  <q-page class="page">
    <div v-if="lesson" class="table2 ls">
      <div class="ls__text stack">
        <header><span class="muted">{{ tx(cat) }}</span><h1>{{ tx(lesson.title) }}</h1></header>
        <div class="prose">{{ tx(lesson.text) }}</div>
      </div>
      <div class="stack ls__board">
        <div v-if="lesson.fen && show === 'look'" class="bleed"><ChessBoard :fen="lesson.fen" :orientation="side" :arrows="lesson.arrows || ''" :marks="lesson.marks || ''" /></div>
        <template v-if="show === 'stars'">
          <div class="bleed"><ChessBoard :fen="starFen" movable="w" :marks="starMarks" :last-move="starLast" @move="onStar" /></div>
          <p class="solver__say" aria-live="polite">{{ stars.length ? t('lesson.stars', { n: stars.length }) : t('lesson.starsDone', { n: starMoves }) }}</p>
        </template>
        <PuzzleSolver v-if="show === 'try'" :key="lesson.id + round" :puzzle="tryPuzzle"><template #done><button class="btn btn--line btn--sm" type="button" @click="round++"><q-icon :name="ico.restart" />{{ t('puzzle.again') }}</button></template></PuzzleSolver>
        <div v-if="lesson.fen && (lesson.try || lesson.stars)" class="seg">
          <button type="button" :aria-pressed="show === 'look'" @click="show = 'look'">{{ t('lesson.look') }}</button>
          <button v-if="lesson.stars" type="button" :aria-pressed="show === 'stars'" @click="startStars">{{ t('lesson.collect') }}</button>
          <button v-if="lesson.try" type="button" :aria-pressed="show === 'try'" @click="show = 'try'">{{ t('lesson.try') }}</button>
        </div>
      </div>
      <div class="ls__nav">
        <button class="btn btn--wide" type="button" @click="finish">{{ nextOne ? t('lesson.next', { name: tx(nextOne.title) }) : t('lesson.finish') }}<q-icon :name="ico.next" /></button>
        <router-link v-for="r in related" :key="r.to" :to="r.to" class="btn btn--line btn--wide">{{ r.label }}</router-link>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ChessBoard from '@/components/ChessBoard.vue'
import PuzzleSolver from '@/components/PuzzleSolver.vue'
import { CATS, LESSONS, lessonById } from '@/data/guide'
import { ico } from '@/utils/icons'
import { play } from '@/utils/sound'
import { useTx } from '@/utils/useTx'
import { useProgress } from '@/stores/progress'
import { useSettings } from '@/stores/settings'

const { t, tx } = useTx()
const route = useRoute(), router = useRouter(), progress = useProgress(), settings = useSettings()
const lesson = computed(() => lessonById[route.params.id])
const cat = computed(() => CATS.find(c => c.id === lesson.value.cat))
const nextOne = computed(() => LESSONS[LESSONS.indexOf(lesson.value) + 1])
const side = computed(() => lesson.value.fen?.split(' ')[1] === 'b' ? 'b' : 'w')
const show = ref('look'), round = ref(0)
const tryPuzzle = computed(() => ({ fen: lesson.value.fen, ...lesson.value.try }))
const related = computed(() => ({
  opening: [{ to: '/openings', label: t('openings.title') }], tactics: [{ to: '/puzzles', label: t('puzzle.title') }],
  endgame: [{ to: '/tools/endgames', label: t('endgames.title') }], club: [{ to: '/tools', label: t('tools.title') }]
}[lesson.value.cat] || []))
watch(lesson, (l) => { show.value = 'look'; if (!l) router.replace('/learn') }, { immediate: true })

/* star hunt: one lone white piece; ChessBoard moves it by the usual rules */
const stars = ref([]), at = ref(''), starMoves = ref(0), starLast = ref([])
const starFen = computed(() => {
  const L = lesson.value.stars, grid = { [at.value]: L.piece }
  let s = ''
  for (let r = 8; r; r--) { let g = 0; for (const f of 'abcdefgh') { const p = grid[f + r]; if (p) { s += (g || '') + p; g = 0 } else g++ } s += (g || '') + (r > 1 ? '/' : '') }
  return s + ' w - - 0 1'
})
const starMarks = computed(() => Object.fromEntries(stars.value.map(s => [s, 'star'])))
function startStars () { at.value = lesson.value.stars.from; stars.value = lesson.value.stars.to.split(' '); starMoves.value = 0; starLast.value = []; show.value = 'stars' }
function onStar ({ from, to }) {
  at.value = to; starMoves.value++; starLast.value = [from, to]
  const hit = stars.value.includes(to)
  stars.value = stars.value.filter(s => s !== to)
  play(!stars.value.length ? 'good' : hit ? 'capture' : 'move', settings.sound)
}
function finish () { progress.readLesson(lesson.value.id); router.push(nextOne.value ? '/learn/' + nextOne.value.id : '/learn') }
</script>

<style lang="scss">
.ls { @media (min-width: 900px) { grid-template-columns: minmax(0, 1fr) minmax(0, 480px); .ls__board { grid-row: span 2; } } }
.ls__text h1 { margin-top: 4px; } .ls__text .prose { font: 400 1.08rem/1.65 var(--read); }
.ls__nav { display: grid; gap: 10px; }
</style>
