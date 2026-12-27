<template>
  <q-page class="page">
    <h1>{{ t('play.title') }}</h1>
    <router-link v-if="game.active && !game.result && game.mode !== 'story'" to="/game" class="btn btn--yellow play__resume"><q-icon :name="ico.start" />{{ t('play.resume') }}</router-link>

    <div class="play__grid">
      <section>
        <ul class="rows play__list">
          <li v-for="b in BOTS" :key="b.id">
            <button class="rowlink play__bot" :class="{ 'play__bot--on': who === b.id }" type="button" :aria-pressed="who === b.id" @click="who = b.id">
              <PersonFace :id="b.id" :size="60" />
              <span class="grow"><b class="play__name">{{ tx(b.name) }}</b><br><span class="muted">{{ tx(b.role) }}</span></span>
              <span class="play__elo num">{{ b.elo }}<small v-if="progress.beaten[b.id]" class="chip chip--mint"><q-icon :name="ico.check" />{{ progress.beaten[b.id] }}</small></span>
            </button>
          </li>
          <li>
            <button class="rowlink play__bot" :class="{ 'play__bot--on': who === 'friend' }" type="button" :aria-pressed="who === 'friend'" @click="who = 'friend'">
              <span class="play__two"><q-icon :name="ico.groups" size="34px" /></span>
              <span class="grow"><b class="play__name">{{ t('play.friend') }}</b><br><span class="muted">{{ t('play.friendSub') }}</span></span>
            </button>
          </li>
        </ul>
        <p class="muted play__note">{{ t('play.eloNote') }}</p>
      </section>

      <section class="sheet play__setup">
        <template v-if="bot"><h2>{{ tx(bot.name) }}</h2><p>{{ tx(bot.about) }}</p></template>
        <template v-else><h2>{{ t('play.friend') }}</h2><p>{{ t('play.friendAbout') }}</p></template>
        <div v-if="bot"><span class="label">{{ t('play.color') }}</span>
          <div class="seg"><button v-for="c in ['w', 'r', 'b']" :key="c" type="button" :aria-pressed="color === c" @click="color = c">{{ t('play.colors.' + c) }}</button></div></div>
        <div><span class="label">{{ t('play.time') }}</span>
          <div class="seg"><button v-for="x in TIMES" :key="x.id" type="button" class="num" :aria-pressed="time === x.id" @click="time = x.id">{{ x.m ? x.id : t('play.noClock') }}</button></div></div>
        <button class="btn btn--wide" type="button" @click="start"><q-icon :name="ico.play" />{{ t('play.start') }}</button>
      </section>
    </div>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PersonFace from '@/components/PersonFace.vue'
import { BOTS, botById } from '@/data/bots'
import { ico } from '@/utils/icons'
import { useTx } from '@/utils/useTx'
import { useGame } from '@/stores/game'
import { useProgress } from '@/stores/progress'

const { t, tx } = useTx()
const route = useRoute(), router = useRouter(), game = useGame(), progress = useProgress()
const TIMES = [{ id: '0', m: 0 }, { id: '3+2', m: 3, i: 2 }, { id: '5+3', m: 5, i: 3 }, { id: '10+0', m: 10, i: 0 }, { id: '15+10', m: 15, i: 10 }]
const who = ref(botById[route.query.with] ? route.query.with : (BOTS.find(b => !progress.beaten[b.id]) || BOTS[0]).id)
const color = ref('w'), time = ref('0')
const bot = computed(() => botById[who.value])
function start () {
  const x = TIMES.find(q => q.id === time.value)
  const side = color.value === 'r' ? (Math.random() < 0.5 ? 'w' : 'b') : color.value
  game.start({ mode: bot.value ? 'bot' : 'friend', bot: bot.value?.id || null, color: bot.value ? side : 'w', minutes: x.m, inc: x.i || 0, ret: '/play' })
  router.push('/game')
}
</script>

<style lang="scss">
.play__grid { display: grid; gap: 24px; margin-top: 18px; > * { min-width: 0; } @media (min-width: 900px) { grid-template-columns: 1.2fr 1fr; gap: 44px; align-items: start; } }
.play__bot { padding: 9px 8px; border-radius: 0; &--on { background: var(--yellow) !important; } }
.play__elo { font: 800 1.5rem/1 var(--head); display: grid; justify-items: end; gap: 4px; }
.play__two { width: 60px; height: 60px; border-radius: 22%; background: var(--sky); display: grid; place-items: center; }
.play__setup { display: grid; gap: 16px; > * { min-width: 0; } p { margin: 0; } @media (min-width: 900px) { position: sticky; top: 32px; } @media (max-width: 899px) { position: sticky; bottom: calc(60px + env(safe-area-inset-bottom)); z-index: 5; margin: 0 -8px; padding: 14px 16px; gap: 10px; box-shadow: 0 0 0 1px var(--rule), 0 -10px 24px rgba(24, 33, 79, .16); p { display: none; } h2 { font-size: 1.6rem; } .label { display: none; } .seg { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; margin: 0 -16px; padding: 0 16px; } .seg button { flex: none; min-height: 40px; padding: 4px 12px; } } }
.play__note { margin: 12px 0 0; font-size: .95rem; }
.play__resume { margin-top: 14px; }
</style>
