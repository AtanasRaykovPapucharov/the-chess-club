<template>
  <q-page class="page page--narrow">
    <h1>{{ t('glossary.title') }}</h1>
    <input v-model="q" type="search" class="field gl__q" :placeholder="t('glossary.search')" :aria-label="t('glossary.search')">
    <dl class="rows gl">
      <div v-for="g in list" :key="g.term.en" class="rows__i"><dt>{{ tx(g.term) }} <span class="muted">{{ locale === 'bg' ? g.term.en : g.term.bg }}</span></dt><dd>{{ tx(g.def) }}</dd></div>
    </dl>
    <p v-if="!list.length">{{ t('glossary.none', { q }) }}</p>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import TERMS from '@/data/glossary'
import { useTx } from '@/utils/useTx'
const { t, tx, locale } = useTx()
const q = ref('')
const list = computed(() => {
  const s = q.value.trim().toLowerCase()
  return TERMS.filter(g => !s || [g.term.bg, g.term.en, tx(g.def)].some(x => x.toLowerCase().includes(s))).sort((a, b) => tx(a.term).localeCompare(tx(b.term), locale.value))
})
</script>

<style lang="scss">.gl__q { margin: 18px 0; } .gl { > div { padding: 12px 2px; } dt { font-weight: 800; font-size: 1.1rem; span { font-weight: 500; font-size: .95rem; margin-left: 6px; } } dd { margin: 2px 0 0; } }</style>
