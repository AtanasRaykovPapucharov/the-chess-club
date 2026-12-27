<template>
  <q-page class="page">
    <h1>{{ t('puzzle.title') }}</h1>
    <p class="lead">{{ t('puzzle.lead', { n: PUZZLES.length }) }}</p>
    <div class="pz__grid">
      <section>
        <ul class="rows">
          <li v-for="m in modes" :key="m.to"><router-link :to="m.to" class="rowlink pz__mode">
            <span class="pz__ico" :style="{ background: m.c }"><q-icon :name="m.icon" /></span>
            <span class="grow"><b>{{ m.name }}</b><br><span class="muted">{{ m.sub }}</span></span>
            <span v-if="m.side !== undefined" class="pz__side num">{{ m.side }}</span>
          </router-link></li>
        </ul>
      </section>
      <section>
        <h2 class="home__h">{{ t('puzzle.themes') }}</h2>
        <ul class="rows">
          <li v-for="x in themes" :key="x.id"><router-link :to="'/puzzles/theme-' + x.id" class="rowlink pz__theme">
            <span class="grow"><b>{{ tx(x) }}</b><span class="bar"><i :style="{ width: x.done / x.all * 100 + '%' }" /></span></span><span class="num muted">{{ x.done }} / {{ x.all }}</span>
          </router-link></li>
        </ul>
      </section>
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import PUZZLES from '@/data/puzzles.json'
import { THEMES } from '@/data/themes'
import { ico } from '@/utils/icons'
import { useTx } from '@/utils/useTx'
import { useProgress } from '@/stores/progress'
const { t, tx } = useTx()
const progress = useProgress()
const modes = computed(() => [
  { to: '/puzzles/daily', icon: ico.today, c: 'var(--yellow)', name: t('home.dailyPuzzle'), sub: progress.day.puzzle ? t('home.comeBack') : t('home.dailyPuzzleSub') },
  { to: '/puzzles/train', icon: ico.target, c: 'var(--sky)', name: t('puzzle.train'), sub: t('puzzle.trainSub'), side: progress.rating },
  { to: '/puzzles/rush', icon: ico.bolt, c: 'var(--pink)', name: t('puzzle.rush'), sub: t('puzzle.rushSub'), side: progress.stats.rushBest || undefined },
  { to: '/puzzles/mistakes', icon: ico.history, c: 'var(--mint)', name: t('puzzle.mistakes'), sub: t('puzzle.mistakesSub'), side: progress.mistakes.length }
])
const themes = computed(() => THEMES.map(x => { const all = PUZZLES.filter(p => p.t.includes(x.id)); return { ...x, all: all.length, done: all.filter(p => progress.seen[p.id]).length } }).filter(x => x.all))
</script>

<style lang="scss">
.pz__grid { display: grid; gap: 32px; margin-top: 22px; > * { min-width: 0; } @media (min-width: 900px) { grid-template-columns: 1.15fr 1fr; gap: 48px; } }
.pz__mode { min-height: 74px; b { font: 800 1.4rem/1.05 var(--head); } }
.pz__side { font: 800 1.6rem/1 var(--head); }
.pz__theme .bar { margin-top: 6px; height: 7px; }
</style>
