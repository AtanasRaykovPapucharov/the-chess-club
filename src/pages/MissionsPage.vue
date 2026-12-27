<template>
  <q-page class="page page--narrow">
    <h1>{{ t('missions.title') }}</h1><p class="lead">{{ t('missions.lead') }}</p>
    <ul class="rows ms">
      <li v-for="m in list" :key="m.id" class="ms__i" :class="{ 'ms__i--done': m.claimed }">
        <span class="box" :class="{ 'box--done': m.claimed }"><q-icon v-if="m.claimed" :name="ico.check" /><q-icon v-else :name="ico.star" size="20px" /></span>
        <div class="grow"><b>{{ tx(m.name) }}</b><div v-if="!m.claimed" class="bar" :class="{ 'bar--done': m.ready }"><i :style="{ width: m.count / m.target * 100 + '%' }" /></div><span class="muted num">{{ m.claimed ? t('missions.done', { xp: m.xp }) : `${m.count} / ${m.target}` }}</span></div>
        <button v-if="m.ready" class="btn btn--sm btn--yellow" type="button" @click="progress.claim(m.id)">{{ t('missions.claim', { xp: m.xp }) }}</button>
        <router-link v-else-if="!m.claimed" :to="m.to" class="iconbtn" :aria-label="t('missions.go')"><q-icon :name="ico.next" /></router-link>
      </li>
    </ul>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { ico } from '@/utils/icons'
import { useTx } from '@/utils/useTx'
import { useProgress } from '@/stores/progress'
const { t, tx } = useTx()
const progress = useProgress()
const list = computed(() => [...progress.missions].sort((a, b) => b.ready - a.ready || a.claimed - b.claimed))
</script>

<style lang="scss">.ms { margin-top: 20px; } .ms__i { display: flex; align-items: center; gap: 14px; padding: 13px 2px; .grow { flex: 1; min-width: 0; } .bar { margin: 6px 0 3px; } &--done b { color: var(--ink-2); } }</style>
