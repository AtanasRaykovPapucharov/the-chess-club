<template>
  <q-page class="page pzp">
    <div v-if="!puzzle" class="stack page--narrow"><h1>{{ title }}</h1><p>{{ t('puzzle.noMistakes') }}</p><router-link class="btn" to="/puzzles/train">{{ t('puzzle.train') }}</router-link></div>
    <template v-else>
      <div class="row-between pzp__head"><h2>{{ title }}</h2><span class="muted num">{{ mode === 'daily' ? date : t('puzzle.rated', { n: progress.rating }) }}</span></div>
      <div class="pzp__wrap">
        <PuzzleSolver :key="puzzle.id + round" :puzzle="puzzle" @done="done">
          <template #done="{ clean }">
            <div class="stack" style="gap: 12px">
              <p class="muted pzp__line">{{ solution }}</p>
              <p v-if="mode === 'daily'" class="note" :class="{ 'note--good': clean }">{{ progress.day.puzzle ? t('puzzle.dailyDone', { n: progress.streak.count }) : t('puzzle.dailyRetry') }}</p>
              <p v-else-if="delta" class="num"><b>{{ t('puzzle.rated', { n: progress.rating }) }}</b> <span :style="{ color: delta > 0 ? 'var(--green)' : 'var(--red)' }">{{ delta > 0 ? '+' : '−' }}{{ Math.abs(delta) }}</span></p>
              <div class="btns">
                <button v-if="mode === 'daily' && !progress.day.puzzle" class="btn" type="button" @click="round++"><q-icon :name="ico.restart" />{{ t('puzzle.again') }}</button>
                <button v-else-if="mode !== 'daily'" class="btn" type="button" @click="next">{{ t('puzzle.next') }}<q-icon :name="ico.next" /></button>
                <router-link v-else to="/puzzles/train" class="btn">{{ t('puzzle.train') }}</router-link>
                <router-link class="btn btn--line" :to="{ path: '/tools/analysis', query: { fen: puzzle.fen } }"><q-icon :name="ico.search" />{{ t('puzzle.analyse') }}</router-link>
              </div>
            </div>
          </template>
        </PuzzleSolver>
      </div>
    </template>
  </q-page>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Chess } from 'chess.js'
import PuzzleSolver from '@/components/PuzzleSolver.vue'
import PUZZLES from '@/data/puzzles.json'
import { THEMES } from '@/data/themes'
import { ico } from '@/utils/icons'
import { fromUci, showSan } from '@/utils/chess'
import { useTx } from '@/utils/useTx'
import { useProgress } from '@/stores/progress'
import { useSettings } from '@/stores/settings'

const { t, tx, locale } = useTx()
const route = useRoute(), progress = useProgress(), settings = useSettings()
const mode = computed(() => route.params.mode)
const theme = computed(() => THEMES.find(x => 'theme-' + x.id === mode.value))
const title = computed(() => theme.value ? tx(theme.value) : mode.value === 'daily' ? t('home.dailyPuzzle') : mode.value === 'mistakes' ? t('puzzle.mistakes') : t('puzzle.train'))
const date = computed(() => new Intl.DateTimeFormat(locale.value === 'bg' ? 'bg-BG' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date()))
const puzzle = ref(null), round = ref(0), delta = ref(0)

function next () {
  delta.value = 0; round.value++
  if (mode.value === 'daily') { puzzle.value = progress.dailyPuzzle; return }
  if (mode.value === 'mistakes') { puzzle.value = PUZZLES.find(p => progress.mistakes.includes(p.id) && p.id !== puzzle.value?.id) || PUZZLES.find(p => progress.mistakes.includes(p.id)) || null; return }
  const pool = (theme.value ? PUZZLES.filter(p => p.t.includes(theme.value.id)) : PUZZLES).filter(p => p.id !== puzzle.value?.id)
  const fresh = pool.filter(p => !progress.seen[p.id]), from = fresh.length ? fresh : pool
  // close to the player's level, with a little variety
  const near = from.slice().sort((a, b) => Math.abs(a.r - progress.rating) - Math.abs(b.r - progress.rating)).slice(0, 7)
  puzzle.value = near[Math.floor(Math.random() * near.length)]
}
watch(mode, () => { puzzle.value = null; next() }, { immediate: true })

const solution = computed(() => {
  const c = new Chess(puzzle.value.fen)
  return puzzle.value.sol.map((u, i) => { const n = c.moveNumber(), w = c.turn() === 'w', s = showSan(c.move(fromUci(u)).san, settings.locale, settings.notation); return (w ? n + '. ' : i ? '' : n + '... ') + s }).join(' ')
})
function done ({ solved, clean }) {
  const was = progress.rating
  progress.puzzleResult(puzzle.value, { solved, clean, rated: mode.value !== 'daily' && mode.value !== 'mistakes' })
  delta.value = progress.rating - was
  if (mode.value === 'daily' && solved) progress.dailySolved()
}
</script>

<style lang="scss">
.pzp { @media (max-width: 899px) { padding-top: 6px; } }
.pzp__head { margin-bottom: 10px; }
.pzp__wrap .solver { @media (min-width: 900px) { grid-template-columns: minmax(0, min(68vh, 640px)) minmax(260px, 1fr); gap: 32px; align-items: start; } }
.pzp__line { margin: 0; font-family: var(--read); }
</style>
