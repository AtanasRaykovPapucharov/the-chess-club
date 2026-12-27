<template>
  <q-layout view="hHh lpr fFf" class="club">
    <q-header class="club__top" :class="{ 'lt-md': true }">
      <div class="club__bar">
        <router-link v-if="route.meta.back" :to="route.meta.back" class="iconbtn" :aria-label="t('nav.back')"><q-icon :name="ico.back" /></router-link>
        <HubBack />
        <router-link to="/" class="club__brand"><BrandMark :size="30" /><span>The Chess Club</span></router-link>
        <span class="club__sp" />
        <button class="club__lang" type="button" :aria-label="t('nav.language')" @click="settings.toggleLocale()">{{ locale === 'bg' ? 'EN' : 'БГ' }}</button>
        <router-link to="/profile" class="iconbtn" :aria-label="t('nav.profile')"><q-icon :name="ico.person" /></router-link>
      </div>
    </q-header>

    <aside class="rail gt-sm">
      <HubBack class="rail__hub" />
      <router-link to="/" class="rail__brand"><BrandMark :size="44" /><span>The Chess<br>Club</span></router-link>
      <nav>
        <router-link v-for="i in items" :key="i.tab" :to="i.to" class="rail__i" :class="{ 'rail__i--on': route.meta.tab === i.tab }">
          <q-icon :name="ico[i.icon]" />{{ t('nav.' + i.tab) }}
        </router-link>
        <router-link to="/profile" class="rail__i" :class="{ 'rail__i--on': route.meta.tab === 'profile' }"><q-icon :name="ico.person" />{{ t('nav.profile') }}</router-link>
      </nav>
      <div class="rail__foot">
        <button v-for="l in LOCALES" :key="l.value" type="button" :aria-pressed="locale === l.value" @click="settings.setLocale(l.value)">{{ l.label }}</button>
      </div>
    </aside>

    <q-page-container>
      <router-view />
    </q-page-container>

    <q-footer v-if="!route.meta.focus" class="tabs lt-md">
      <nav :aria-label="t('nav.main')">
        <router-link v-for="i in items" :key="i.tab" :to="i.to" class="tabs__i" :class="{ 'tabs__i--on': route.meta.tab === i.tab }">
          <q-icon :name="ico[i.icon]" /><span>{{ t('nav.' + i.tab) }}</span>
        </router-link>
      </nav>
    </q-footer>
  </q-layout>
</template>

<script setup>
import HubBack from '../components/HubBack.vue'
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useMeta, useQuasar } from 'quasar'
import BrandMark from '@/components/BrandMark.vue'
import { ico } from '@/utils/icons'
import { useTx } from '@/utils/useTx'
import { LOCALES } from '@/i18n'
import { useSettings } from '@/stores/settings'
import { useProgress } from '@/stores/progress'

const { t, tx, locale } = useTx()
const route = useRoute()
const $q = useQuasar()
const settings = useSettings()
const progress = useProgress()
const items = [
  { tab: 'home', to: '/', icon: 'home' }, { tab: 'story', to: '/story', icon: 'story' }, { tab: 'play', to: '/play', icon: 'play' },
  { tab: 'puzzles', to: '/puzzles', icon: 'puzzle' }, { tab: 'learn', to: '/learn', icon: 'learn' }, { tab: 'tools', to: '/tools', icon: 'tools' }
]
const title = computed(() => route.name === 'home' ? 'The Chess Club' : `${t('nav.' + (route.meta.tab || 'home'))} | The Chess Club`)
useMeta(() => ({ title: title.value }))

// Tell the player when a daily task or a new rank is reached, wherever they are.
watch(() => Object.keys(progress.day.done).join(), (now, old) => {
  const fresh = progress.dailyTasks.filter(x => progress.day.done[x.id] && !(old || '').split(',').includes(x.id))
  fresh.forEach(x => $q.notify({ message: t('daily.done', { task: tx(x), xp: x.xp }), icon: ico.check, color: 'positive' }))
})
watch(() => progress.rank.id, (id, was) => { if (was && progress.xp > 0 && id !== was) $q.notify({ message: t('profile.newRank', { rank: tx(progress.rank) }), icon: ico.medal, color: 'primary' }) })
</script>

<style lang="scss">
.club__top { background: var(--page); color: var(--ink); padding-top: env(safe-area-inset-top); box-shadow: none; }
.club__bar { display: flex; align-items: center; gap: 4px; height: 56px; padding: 0 8px 0 12px; }
.club__brand { display: flex; align-items: center; gap: 9px; color: inherit; text-decoration: none; font: 800 1.5rem/1 var(--head); white-space: nowrap; }
.club__lang { min-width: 44px; height: 44px; border: 0; background: none; color: inherit; font: 800 1rem 'Sofia Sans Variable'; border-radius: 8px; cursor: pointer; }
.tabs {
  background: var(--paper); color: var(--ink-2); box-shadow: 0 -1px 0 var(--rule); padding-bottom: env(safe-area-inset-bottom);
  nav { display: grid; grid-template-columns: repeat(6, 1fr); }
  &__i { display: grid; justify-items: center; align-content: center; gap: 1px; height: 60px; color: inherit; text-decoration: none; font-weight: 600; font-size: .75rem; letter-spacing: -.01em; .q-icon { font-size: 25px; padding: 2px 12px; border-radius: 6px; } }
  &__i--on { color: var(--ink); font-weight: 800; .q-icon { background: #f9de73; color: #18214f; } }
}
.rail {
  position: fixed; inset: 0 auto 0 0; width: 224px; padding: 26px 16px; display: flex; flex-direction: column; background: var(--paper); box-shadow: 1px 0 0 var(--rule); overflow: auto;
  &__brand { display: flex; align-items: center; gap: 12px; font: 800 1.75rem/.92 var(--head); color: inherit; text-decoration: none; padding: 0 8px 26px; }
  &__i { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 0 12px; border-radius: 8px; color: var(--ink-2); font-weight: 600; font-size: 1.05rem; text-decoration: none; .q-icon { font-size: 25px; } &:hover { background: var(--soft); } }
  &__i--on { background: #f9de73 !important; color: #18214f; font-weight: 800; }
  &__foot { margin-top: auto; padding-top: 20px; display: flex; gap: 4px; button { flex: 1; border: 0; background: none; color: var(--ink-2); font: 600 .95rem 'Sofia Sans Variable'; min-height: 40px; border-radius: 6px; cursor: pointer; &[aria-pressed='true'] { color: var(--ink); font-weight: 800; box-shadow: inset 0 -3px 0 var(--blue); border-radius: 0; } } }
}
@media (min-width: 1024px) { .club .q-page-container { padding-left: 224px !important; } }
</style>
