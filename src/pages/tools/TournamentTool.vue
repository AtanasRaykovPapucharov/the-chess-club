<template>
  <q-page class="page">
    <h1>{{ t('tools.tournament.name') }}</h1><p class="lead">{{ t('tour.how') }}</p>
    <div v-if="!tour.rounds.length" class="stack page--narrow" style="margin-top: 20px">
      <div><label class="label" for="tr-n">{{ t('tour.players') }}</label><textarea id="tr-n" v-model="names" class="field" rows="7" :placeholder="t('tour.placeholder')" /></div>
      <div class="seg"><button v-for="d in [false, true]" :key="String(d)" type="button" :aria-pressed="double === d" @click="double = d">{{ t(d ? 'tour.double' : 'tour.single') }}</button></div>
      <button class="btn" type="button" :disabled="list.length < 3 || list.length > 16" @click="make">{{ t('tour.make', { n: list.length }) }}</button>
      <p v-if="list.length < 3" class="muted">{{ t('tour.min') }}</p>
    </div>
    <div v-else class="tr__grid">
      <section>
        <h2 class="home__h">{{ t('tour.table') }}</h2>
        <table class="tr__t num"><thead><tr><th /><th>{{ t('home.player') }}</th><th>{{ t('tour.played') }}</th><th>{{ t('tour.points') }}</th></tr></thead><tbody><tr v-for="(s, i) in table" :key="s.n"><td>{{ i + 1 }}</td><td>{{ s.n }}</td><td>{{ s.g }}</td><td><b>{{ s.p }}</b></td></tr></tbody></table>
        <button class="btn btn--line btn--sm" type="button" style="margin-top: 16px" @click="tour.clear()">{{ t('tour.new') }}</button>
      </section>
      <section>
        <div v-for="(r, ri) in tour.rounds" :key="ri" class="tr__round"><h3>{{ t('tour.round', { n: ri + 1 }) }}</h3>
          <ul class="rows"><li v-for="(g, gi) in r" :key="gi" class="tr__g"><template v-if="g.b"><span>{{ g.w }}</span><div class="tr__res"><button v-for="x in RES" :key="x.v" type="button" :aria-pressed="g.r === x.v" :aria-label="`${g.w} ${x.l} ${g.b}`" @click="g.r = g.r === x.v ? null : x.v">{{ x.l }}</button></div><span>{{ g.b }}</span></template><span v-else class="muted">{{ t('tour.bye', { name: g.w }) }}</span></li></ul>
        </div>
      </section>
    </div>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useTournament } from '@/stores/tournament'
import { useTx } from '@/utils/useTx'
const { t } = useTx()
const tour = useTournament()
const names = ref(''), double = ref(false)
const RES = [{ v: 1, l: '1-0' }, { v: 0.5, l: '½' }, { v: 0, l: '0-1' }]
const list = computed(() => [...new Set(names.value.split(/[\n,;]+/).map(s => s.trim()).filter(Boolean))])
const make = () => tour.build(list.value, double.value)
const table = computed(() => {
  const s = Object.fromEntries(tour.players.map(n => [n, { n, g: 0, p: 0, sb: 0 }])), games = tour.rounds.flat().filter(g => g.b && g.r !== null)
  games.forEach(g => { s[g.w].g++; s[g.b].g++; s[g.w].p += g.r; s[g.b].p += 1 - g.r })
  games.forEach(g => { s[g.w].sb += g.r * s[g.b].p; s[g.b].sb += (1 - g.r) * s[g.w].p }) // Sonneborn-Berger tie-break
  return Object.values(s).sort((a, b) => b.p - a.p || b.sb - a.sb || a.n.localeCompare(b.n))
})
</script>

<style lang="scss">
.tr__grid { display: grid; gap: 32px; margin-top: 24px; > * { min-width: 0; } @media (min-width: 900px) { grid-template-columns: 1fr 1.3fr; gap: 48px; align-items: start; } }
.tr__t { width: 100%; border-collapse: collapse; th { text-align: left; border-bottom: 2px solid var(--ink); padding: 6px 4px; } td { border-bottom: 1px solid var(--rule); padding: 9px 4px; overflow-wrap: anywhere; } }
.tr__round { margin-bottom: 22px; h3 { margin-bottom: 6px; } }
.tr__g { display: grid; grid-template-columns: 1fr auto 1fr; gap: 10px; align-items: center; padding: 7px 2px; > span { overflow-wrap: anywhere; font-weight: 600; } > span:last-child { text-align: right; } > .muted { grid-column: 1 / -1; text-align: left !important; } }
.tr__res { display: flex; button { min-width: 44px; min-height: 42px; border: 0; background: var(--soft); color: inherit; font: 700 1rem 'Sofia Sans Variable'; cursor: pointer; box-shadow: inset 0 0 0 1px var(--rule); &[aria-pressed='true'] { background: var(--ink); color: var(--paper); } } }
</style>
