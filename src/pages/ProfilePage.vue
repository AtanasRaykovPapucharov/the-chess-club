<template>
  <q-page class="page">
    <div class="pf__grid">
      <div class="stack">
        <header class="pf__top"><span class="pf__piece"><ChessPiece :type="progress.rank.id" /></span>
          <div class="grow"><h1>{{ settings.name || t('home.you') }}</h1><p><b>{{ tx(progress.rank) }}</b> <span class="muted num">{{ t('profile.xp', { n: progress.xp }) }}</span></p><div class="bar"><i :style="{ width: progress.rankProgress * 100 + '%' }" /></div></div></header>
        <section>
          <h2 class="home__h">{{ t('profile.stats') }}</h2>
          <dl class="pf__stats"><div v-for="s in stats" :key="s.k"><dt>{{ s.k }}</dt><dd class="num">{{ s.v }}</dd></div></dl>
        </section>
        <section>
          <h2 class="home__h">{{ t('profile.month') }}</h2>
          <div class="pf__cal"><i v-for="d in days" :key="d.k" :class="{ on: d.on, today: d.today }" :title="d.k">{{ d.n }}</i></div>
        </section>
        <section>
          <h2 class="home__h">{{ t('profile.games') }}</h2>
          <ul v-if="progress.history.length" class="rows"><li v-for="(g, i) in progress.history.slice(0, 12)" :key="i"><router-link :to="'/review/' + i" class="rowlink"><PersonFace :id="g.bot" :size="42" /><span class="grow"><b>{{ tx(botById[g.bot]?.name) }}</b><br><span class="muted num">{{ g.date }}, {{ t('profile.moves', { n: Math.ceil(g.moves.length / 2) }) }}</span></span><span class="box pf__res">{{ g.result === 'win' ? '1' : g.result === 'draw' ? '½' : '0' }}</span></router-link></li></ul>
          <p v-else>{{ t('profile.noGames') }} <router-link to="/play">{{ t('game.pick') }}</router-link></p>
        </section>
      </div>

      <section class="sheet pf__set stack">
        <h2>{{ t('settings.title') }}</h2>
        <label><span class="label">{{ t('home.player') }}</span><input v-model.trim="settings.name" class="field" maxlength="18" :placeholder="t('home.yourName')"></label>
        <div v-for="g in groups" :key="g.key"><span class="label">{{ g.label }}</span><div class="seg"><button v-for="o in g.options" :key="o.v" type="button" :aria-pressed="settings[g.key] === o.v" @click="g.set(o.v)">{{ o.l }}</button></div></div>
        <div class="pf__sample"><ChessBoard fen="r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3" /></div>
        <div class="pf__tog"><q-toggle v-for="k in ['sound', 'coach', 'coords']" :key="k" v-model="settings[k]" color="primary" :label="t('settings.' + k)" /></div>
        <p class="muted" style="margin: -8px 0 0">{{ t('settings.coachSub') }}</p>
        <div><span class="label">{{ t('settings.data') }}</span><p class="muted">{{ t('settings.dataSub') }}</p>
          <div class="btns"><button class="btn btn--line btn--sm" type="button" @click="save"><q-icon :name="ico.download" />{{ t('settings.export') }}</button><button class="btn btn--line btn--sm" type="button" @click="file.click()"><q-icon :name="ico.upload" />{{ t('settings.import') }}</button><button class="btn btn--line btn--sm" type="button" @click="wipe"><q-icon :name="ico.trash" />{{ t('settings.reset') }}</button></div>
          <input ref="file" type="file" accept="application/json" hidden @change="load">
        </div>
      </section>
    </div>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { exportFile, useQuasar } from 'quasar'
import ChessBoard from '@/components/ChessBoard.vue'
import ChessPiece from '@/components/ChessPiece.vue'
import PersonFace from '@/components/PersonFace.vue'
import { botById } from '@/data/bots'
import { LOCALES } from '@/i18n'
import { ico } from '@/utils/icons'
import { today } from '@/utils/random'
import { useTx } from '@/utils/useTx'
import { useGame } from '@/stores/game'
import { useProgress } from '@/stores/progress'
import { useSettings } from '@/stores/settings'
import { useStory } from '@/stores/story'

const { t, tx } = useTx()
const $q = useQuasar(), settings = useSettings(), progress = useProgress(), story = useStory(), game = useGame()
const file = ref(null)
const stats = computed(() => {
  const s = progress.stats
  return [[t('profile.s.games'), s.games], [t('profile.s.wdl'), `${s.wins} / ${s.draws} / ${s.losses}`], [t('profile.s.rating'), progress.rating], [t('profile.s.solved'), s.solved], [t('profile.s.rush'), s.rushBest], [t('profile.s.streak'), progress.streak.best], [t('profile.s.lessons'), Object.keys(progress.lessons).length], [t('profile.s.endings'), `${progress.endings.length} / 5`]].map(([k, v]) => ({ k, v }))
})
const days = computed(() => Array.from({ length: 28 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 27 + i); const k = today(d); return { k, n: d.getDate(), on: !!progress.dailyLog[k], today: i === 27 } }))
const groups = computed(() => [
  { key: 'locale', label: t('nav.language'), options: LOCALES.map(l => ({ v: l.value, l: l.label })), set: v => settings.setLocale(v) },
  { key: 'theme', label: t('settings.theme'), options: ['auto', 'light', 'dark'].map(v => ({ v, l: t('settings.themes.' + v) })), set: v => settings.setTheme(v) },
  { key: 'board', label: t('settings.board'), options: ['felt', 'ink', 'rose', 'wood'].map(v => ({ v, l: t('settings.boards.' + v) })), set: v => { settings.board = v } },
  { key: 'notation', label: t('settings.notation'), options: ['letters', 'figurine'].map(v => ({ v, l: t('settings.notations.' + v) })), set: v => { settings.notation = v } }
])
const stores = { settings, progress, story, game }
const save = () => exportFile('chess-club-' + today() + '.json', JSON.stringify({ app: 'chess-club', v: 1, ...Object.fromEntries(Object.entries(stores).map(([k, s]) => [k, s.$state])) }), 'application/json')
async function load (e) {
  try {
    const d = JSON.parse(await e.target.files[0].text())
    if (d.app !== 'chess-club') throw new Error('format')
    for (const [k, s] of Object.entries(stores)) if (d[k]) s.$patch(st => { for (const key of Object.keys(st)) if (key in d[k]) st[key] = d[k][key] })
    settings.apply(); $q.notify({ message: t('settings.imported'), color: 'positive' })
  } catch { $q.notify({ message: t('settings.badFile'), color: 'negative' }) }
  e.target.value = ''
}
const wipe = () => $q.dialog({ title: t('settings.reset'), message: t('settings.resetAsk'), cancel: { flat: true, noCaps: true, label: t('common.cancel') }, ok: { noCaps: true, unelevated: true, color: 'negative', label: t('settings.resetYes') } }).onOk(() => { progress.resetAll(); story.restart(); story.started = false; game.clear() })
</script>

<style lang="scss">
.pf__grid { display: grid; gap: 34px; > * { min-width: 0; } @media (min-width: 900px) { grid-template-columns: 1.1fr 1fr; gap: 48px; align-items: start; } .stack { gap: 30px; } }
.pf__top { display: flex; align-items: center; gap: 16px; .grow { flex: 1; min-width: 0; } p { margin: 6px 0 8px; } h1 { overflow-wrap: anywhere; } }
.pf__piece { width: 92px; flex: none; }
.pf__stats { display: grid; grid-template-columns: 1fr 1fr; column-gap: 24px; margin: 0; border-top: 2px solid var(--ink); div { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; border-bottom: 1px solid var(--rule); padding: 8px 2px; } dt { color: var(--ink-2); line-height: 1.2; } dd { margin: 0; font: 800 1.4rem/1 var(--head); white-space: nowrap; } }
.pf__cal { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; max-width: 420px; i { display: grid; place-items: center; height: 38px; border-radius: 4px; font-style: normal; color: var(--ink-2); box-shadow: inset 0 0 0 1px var(--rule); font-variant-numeric: tabular-nums; } .on { background: var(--green); color: #fff; box-shadow: none; font-weight: 700; } .today { outline: 2px solid var(--ink); outline-offset: -2px; } }
.pf__sample { max-width: 220px; pointer-events: none; }
.pf__tog { display: grid; justify-items: start; gap: 2px; margin-left: -8px; }
.pf__set { gap: 20px !important; }
</style>
