<template>
  <q-page class="page">
    <h1>{{ t('tools.title') }}</h1><p class="lead">{{ t('tools.lead') }}</p>
    <ul class="tl">
      <li v-for="x in tools" :key="x.id"><router-link :to="x.to"><span class="pz__ico" :style="{ background: x.c }"><q-icon :name="x.icon" /></span><span><b>{{ t(`tools.${x.id}.name`) }}</b><span class="muted">{{ t(`tools.${x.id}.sub`) }}</span></span></router-link></li>
    </ul>
  </q-page>
</template>

<script setup>
import { ico } from '@/utils/icons'
import { useTx } from '@/utils/useTx'
const { t } = useTx()
const tools = [
  { id: 'analysis', to: '/tools/analysis', icon: ico.search, c: 'var(--sky)' }, { id: 'clock', to: '/clock', icon: ico.timer, c: 'var(--yellow)' },
  { id: 'endgames', to: '/tools/endgames', icon: ico.flag, c: 'var(--mint)' }, { id: 'coordinates', to: '/tools/coordinates', icon: ico.target, c: 'var(--pink)' },
  { id: 'knight', to: '/tools/knight', icon: ico.route, c: 'var(--sky)' }, { id: 'tournament', to: '/tools/tournament', icon: ico.groups, c: 'var(--yellow)' },
  { id: 'elo', to: '/tools/elo', icon: ico.calc, c: 'var(--mint)' }, { id: 'glossary', to: '/glossary', icon: ico.dict, c: 'var(--pink)' }
]
</script>

<style lang="scss">
.tl { list-style: none; padding: 0; margin: 20px 0 0; border-top: 2px solid var(--ink); @media (min-width: 900px) { display: grid; grid-template-columns: 1fr 1fr; column-gap: 48px; }
  a { display: flex; gap: 14px; align-items: center; min-height: 84px; padding: 12px 2px; color: inherit; text-decoration: none; border-bottom: 1px solid var(--rule); &:hover { background: var(--soft); } > span:last-child { display: grid; gap: 2px; min-width: 0; } b { font: 800 1.45rem/1.05 var(--head); } }
}
</style>
