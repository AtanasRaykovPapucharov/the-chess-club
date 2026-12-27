<template>
  <q-page class="page">
    <h1>{{ t('endgames.title') }}</h1><p class="lead">{{ t('endgames.lead') }}</p>
    <ul class="rows eg">
      <li v-for="e in ENDGAMES" :key="e.id"><button class="rowlink" type="button" @click="go(e)">
        <span class="op__mini"><ChessBoard :fen="e.fen" :orientation="e.color" hide-coords /></span>
        <span class="grow"><b class="play__name">{{ tx(e.name) }}</b><br><span class="muted">{{ t(e.goal === 'win' ? 'endgames.win' : 'endgames.draw') }}, {{ t('endgames.level.' + e.level) }}</span></span>
        <q-icon v-if="progress.endgames[e.id]" :name="ico.check" size="26px" style="color: var(--green)" /><q-icon v-else :name="ico.next" size="24px" class="muted" />
      </button></li>
    </ul>
  </q-page>
</template>

<script setup>
import { useRouter } from 'vue-router'
import ChessBoard from '@/components/ChessBoard.vue'
import { ENDGAMES } from '@/data/endgames'
import { ico } from '@/utils/icons'
import { useTx } from '@/utils/useTx'
import { useGame } from '@/stores/game'
import { useProgress } from '@/stores/progress'
const { t, tx } = useTx()
const router = useRouter(), game = useGame(), progress = useProgress()
function go (e) { game.start({ mode: 'endgame', bot: 'stoyan', drill: e.id, fen: e.fen, color: e.color, ret: '/tools/endgames' }); router.push('/game') }
</script>

<style lang="scss">.eg { margin-top: 20px; } @media (min-width: 900px) { .eg { display: grid; grid-template-columns: 1fr 1fr; column-gap: 40px; > li + li { border-top: 0; } > li { border-bottom: 1px solid var(--rule); } } }</style>
