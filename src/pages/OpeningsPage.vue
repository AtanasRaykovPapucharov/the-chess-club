<template>
  <q-page class="page">
    <h1>{{ t('openings.title') }}</h1><p class="lead">{{ t('openings.lead') }}</p>
    <div class="seg" style="margin: 18px 0"><button v-for="s in ['all', 'w', 'b']" :key="s" type="button" :aria-pressed="side === s" @click="side = s">{{ t('openings.side.' + s) }}</button></div>
    <ul class="rows op__list">
      <li v-for="o in list" :key="o.id"><router-link :to="'/openings/' + o.id" class="rowlink">
        <span class="op__mini"><ChessBoard :fen="fens[o.id]" :orientation="o.side" hide-coords /></span>
        <span class="grow"><b class="play__name">{{ tx(o.name) }}</b><br><span class="muted op__line">{{ o.moves.slice(0, 6).map((m, i) => (i % 2 ? '' : i / 2 + 1 + '. ') + showSan(m, settings.locale, settings.notation)).join(' ') }}</span></span>
        <q-icon v-if="progress.openings[o.id]" :name="ico.check" size="24px" style="color: var(--green)" />
      </router-link></li>
    </ul>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import ChessBoard from '@/components/ChessBoard.vue'
import { OPENINGS } from '@/data/openings'
import { ico } from '@/utils/icons'
import { replay, showSan } from '@/utils/chess'
import { useTx } from '@/utils/useTx'
import { useProgress } from '@/stores/progress'
import { useSettings } from '@/stores/settings'
const { t, tx } = useTx()
const progress = useProgress(), settings = useSettings()
const side = ref('all')
const list = computed(() => OPENINGS.filter(o => side.value === 'all' || o.side === side.value))
const fens = Object.fromEntries(OPENINGS.map(o => [o.id, replay(null, o.moves.slice(0, 6)).fen()]))
</script>

<style lang="scss">
.op__mini { width: 84px; flex: none; pointer-events: none; .cb { border-radius: 4px; } }
.op__line { font-family: var(--read); font-size: .94rem; }
@media (min-width: 900px) { .op__list { display: grid; grid-template-columns: 1fr 1fr; column-gap: 40px; > li + li { border-top: 0; } > li { border-bottom: 1px solid var(--rule); } } }
</style>
