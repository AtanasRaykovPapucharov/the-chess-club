<template>
  <q-page class="page">
    <div class="st__grid">
      <div class="stack">
        <header>
          <h1>{{ t('story.title') }}</h1>
          <p class="lead">{{ t('story.lead') }}</p>
        </header>
        <div class="btns">
          <router-link v-if="!story.finished" to="/story/read" class="btn"><q-icon :name="ico.start" />{{ story.started ? t('home.continue') : t('home.begin') }}</router-link>
          <button v-if="story.started" class="btn" :class="{ 'btn--line': !story.finished }" type="button" @click="again"><q-icon :name="ico.restart" />{{ t('story.restart') }}</button>
        </div>

        <section>
          <h2 class="st__h">{{ t('story.friends') }}</h2>
          <ul class="rows">
            <li v-for="f in friends" :key="f.id" class="st__friend">
              <PersonFace :id="f.id" :size="52" />
              <span class="grow"><b>{{ tx(botById[f.id].name) }}</b><br><span class="muted">{{ t('story.bond.' + bond(f.v)) }}</span></span>
              <span class="st__pips" aria-hidden="true"><i v-for="i in 5" :key="i" :class="{ on: i <= Math.max(0, Math.min(5, f.v)) }" /></span>
            </li>
          </ul>
          <p class="st__traits muted">{{ t('story.traits', { courage: story.vars.courage, focus: story.vars.focus }) }}</p>
        </section>

        <section>
          <h2 class="st__h">{{ t('story.endings', { n: progress.endings.length }) }}</h2>
          <ul class="rows">
            <li v-for="e in ENDINGS" :key="e.id" class="st__end">
              <span class="box" :class="{ 'box--done': progress.endings.includes(e.id) }"><q-icon :name="progress.endings.includes(e.id) ? ico.check : ico.lock" size="20px" /></span>
              <span><b v-if="progress.endings.includes(e.id)">{{ tx(e) }}</b><span v-else class="muted">{{ tx(e.hint) }}</span></span>
            </li>
          </ul>
        </section>
      </div>

      <div class="isolate">
        <section class="sheet sheet--pad st__log">
          <h2>{{ t('story.sheet') }}</h2>
          <p class="muted">{{ t('story.sheetSub', { name: settings.name || t('home.you') }) }}</p>
          <table v-if="story.log.length">
            <thead><tr><th class="num">{{ t('story.no') }}</th><th>{{ t('story.yourMove') }}</th></tr></thead>
            <tbody>
              <template v-for="(l, i) in story.log" :key="i">
                <tr v-if="!i || story.log[i - 1].ch !== l.ch" class="st__ch"><td colspan="2">{{ tx(CHAPTERS[l.ch - 1]) }}</td></tr>
                <tr><td class="num">{{ i + 1 }}</td><td>{{ tx(l.t) }}</td></tr>
              </template>
            </tbody>
          </table>
          <p v-else>{{ t('story.empty') }}</p>
        </section>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import PersonFace from '@/components/PersonFace.vue'
import { botById } from '@/data/bots'
import { CHAPTERS, ENDINGS } from '@/data/story'
import { ico } from '@/utils/icons'
import { useTx } from '@/utils/useTx'
import { useSettings } from '@/stores/settings'
import { useProgress } from '@/stores/progress'
import { useStory } from '@/stores/story'

const { t, tx } = useTx()
const $q = useQuasar(), router = useRouter()
const story = useStory(), progress = useProgress(), settings = useSettings()
const friends = computed(() => ['mira', 'kalin', 'viki'].map(id => ({ id, v: story.vars[id] || 0 })))
const bond = (v) => v < 0 ? 'cold' : v < 2 ? 'new' : v < 4 ? 'warm' : 'close'
function again () {
  const go = () => { story.restart(); router.push('/story/read') }
  if (story.finished) return go()
  $q.dialog({ title: t('story.restart'), message: t('story.restartAsk'), cancel: { flat: true, noCaps: true, label: t('common.cancel') }, ok: { noCaps: true, unelevated: true, label: t('story.restartYes') } }).onOk(go)
}
</script>

<style lang="scss">
.st__grid { display: grid; gap: 32px; > * { min-width: 0; } @media (min-width: 900px) { grid-template-columns: 1fr 1fr; gap: 48px; } .stack { gap: 26px; align-content: start; } }
.st__h { margin-bottom: 10px; }
.st__friend, .st__end { display: flex; align-items: center; gap: 13px; padding: 10px 2px; min-height: 56px; .grow { flex: 1; } }
.st__pips { display: flex; gap: 4px; i { width: 12px; height: 12px; border-radius: 50%; box-shadow: inset 0 0 0 2px var(--rule); &.on { background: var(--red); box-shadow: none; } } }
.st__traits { margin: 10px 0 0; }
.st__log {
  table { width: 100%; border-collapse: collapse; margin-top: 14px; } th { text-align: left; font-weight: 700; border-bottom: 2px solid var(--ink); padding: 6px 4px; }
  td { border-bottom: 1px solid var(--rule); padding: 8px 4px; vertical-align: top; font: 500 1rem/1.4 var(--read); color: var(--blue-text); } td:first-child, th:first-child { width: 48px; color: var(--ink-2); font-family: inherit; }
  .st__ch td { color: var(--ink); font: 800 1.2rem/1 var(--head); padding-top: 18px; width: auto; }
}
</style>
