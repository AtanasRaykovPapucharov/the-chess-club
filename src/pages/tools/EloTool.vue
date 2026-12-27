<template>
  <q-page class="page page--narrow">
    <h1>{{ t('tools.elo.name') }}</h1><p class="lead">{{ t('elo.how') }}</p>
    <div class="elo__in"><label><span class="label">{{ t('elo.you') }}</span><input v-model.number="me" class="field num" type="number" inputmode="numeric" min="100" max="3500"></label><label><span class="label">{{ t('elo.them') }}</span><input v-model.number="them" class="field num" type="number" inputmode="numeric" min="100" max="3500"></label></div>
    <span class="label">{{ t('elo.k') }}</span>
    <div class="seg"><button v-for="x in [40, 20, 10]" :key="x" type="button" :aria-pressed="k === x" @click="k = x">{{ t('elo.ks.' + x) }}</button></div>
    <p class="elo__exp">{{ t('elo.expect', { n: Math.round(e * 100) }) }}</p>
    <ul class="rows"><li v-for="r in [['win', 1], ['draw', .5], ['loss', 0]]" :key="r[0]" class="elo__r"><span>{{ t('review.' + r[0]) }}</span><b class="num">{{ sign(k * (r[1] - e)) }}</b><span class="num muted">{{ Math.round(me + k * (r[1] - e)) || '' }}</span></li></ul>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useTx } from '@/utils/useTx'
const { t } = useTx()
const me = ref(1200), them = ref(1400), k = ref(20)
const e = computed(() => 1 / (1 + 10 ** (((them.value || 0) - (me.value || 0)) / 400)))
const sign = (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(1)
</script>

<style lang="scss">.elo__in { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin: 22px 0 18px; } .elo__exp { margin: 22px 0 12px; font-size: 1.1rem; font-weight: 700; } .elo__r { display: grid; grid-template-columns: 1fr auto 70px; gap: 16px; align-items: baseline; padding: 11px 2px; b { font: 800 1.7rem/1 var(--head); } span:last-child { text-align: right; } }</style>
