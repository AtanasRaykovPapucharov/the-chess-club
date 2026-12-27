<template>
  <q-page class="page">
    <div v-if="!rec" class="stack"><h1>{{ t('review.none') }}</h1><router-link class="btn" to="/play">{{ t('game.pick') }}</router-link></div>
    <div v-else class="table2">
      <div class="stack" style="gap: 10px">
        <div class="bleed"><ChessBoard :fen="fens[at]" :orientation="rec.color" :last-move="last" :arrows="arrows" /></div>
        <svg v-if="evals.length > 1" class="rv__graph" viewBox="0 0 100 24" preserveAspectRatio="none" role="img" :aria-label="t('review.graph')" @click="seek">
          <rect width="100" height="24" class="rv__b" /><path :d="area" class="rv__w" /><line x1="0" x2="100" y1="12" y2="12" class="rv__mid" /><line :x1="x(at)" :x2="x(at)" y1="0" y2="24" class="rv__at" />
        </svg>
        <div class="gm__nav">
          <button class="iconbtn" type="button" :aria-label="t('game.first')" :disabled="!at" @click="at = 0"><q-icon :name="ico.first" /></button>
          <button class="iconbtn" type="button" :aria-label="t('game.prev')" :disabled="!at" @click="at--"><q-icon :name="ico.prev" /></button>
          <button class="iconbtn" type="button" :aria-label="t('game.next')" :disabled="at >= rec.moves.length" @click="at++"><q-icon :name="ico.next" /></button>
          <button class="iconbtn" type="button" :aria-label="t('game.last')" :disabled="at >= rec.moves.length" @click="at = rec.moves.length"><q-icon :name="ico.last" /></button>
          <span class="club__sp" /><button class="btn btn--line btn--sm" type="button" :disabled="!ready || !nextBad" @click="at = nextBad">{{ t('review.nextMistake') }}</button>
        </div>
      </div>
      <div class="stack">
        <header><h1>{{ t('review.title') }}</h1><p class="muted" style="margin: 6px 0 0">{{ t('review.versus', { name: tx(botById[rec.bot]?.name), result: t('review.' + rec.result) }) }}</p></header>
        <div v-if="!ready"><p>{{ t('review.working') }}</p><div class="bar"><i :style="{ width: evals.length / fens.length * 100 + '%' }" /></div></div>
        <template v-else>
          <div class="rv__sum"><div><b class="num">{{ accuracy }}%</b><span>{{ t('review.accuracy') }}</span></div><div v-for="k in ['great', 'slip', 'mistake', 'blunder']" :key="k"><b class="num">{{ mine.filter(x => x === k).length }}</b><span>{{ t('review.tag.' + k) }}</span></div></div>
          <p class="note" :class="tags[at - 1] === 'blunder' || tags[at - 1] === 'mistake' ? 'note--bad' : ''">{{ comment }}</p>
        </template>
        <MoveList :moves="rec.moves" :at="at" :tags="tags" @go="at = $event" />
        <div class="btns"><button class="btn btn--line btn--sm" type="button" @click="copy"><q-icon :name="ico.copy" />{{ t('review.copy') }}</button><router-link class="btn btn--line btn--sm" :to="{ path: '/tools/analysis', query: { fen: fens[at] } }"><q-icon :name="ico.search" />{{ t('puzzle.analyse') }}</router-link></div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { copyToClipboard, useQuasar } from 'quasar'
import { Chess } from 'chess.js'
import ChessBoard from '@/components/ChessBoard.vue'
import MoveList from '@/components/MoveList.vue'
import { botById } from '@/data/bots'
import { think } from '@/engine/client'
import { ico } from '@/utils/icons'
import { fromUci, scoreText, showSan, toUci, winChance } from '@/utils/chess'
import { useTx } from '@/utils/useTx'
import { useProgress } from '@/stores/progress'
import { useSettings } from '@/stores/settings'

const { t, tx } = useTx()
const $q = useQuasar(), route = useRoute(), progress = useProgress(), settings = useSettings()
const rec = progress.history[+route.params.i]
const fens = [], hist = []
if (rec) { const c = new Chess(); fens.push(c.fen()); for (const s of rec.moves) { hist.push(c.move(s)); fens.push(c.fen()) } }
const at = ref(rec ? rec.moves.length : 0), evals = ref([]), alive = ref(true) // evals: { s: White's score, best }
const ready = computed(() => evals.value.length === fens.length)
const last = computed(() => at.value ? [hist[at.value - 1].from, hist[at.value - 1].to] : [])

onMounted(async () => {
  for (let i = 0; i < fens.length && alive.value; i++) {
    const w = fens[i].split(' ')[1] === 'w', r = await think({ fen: fens[i], time: 160 })
    const raw = r?.lines?.length ? r.lines[0].score : r?.over === 'mate' ? -30000 : 0
    evals.value.push({ s: w ? raw : -raw, best: r?.best, w })
  }
  if (alive.value && rec) progress.reviewed()
})
onBeforeUnmount(() => { alive.value = false })

const drop = (i) => { const a = evals.value[i], b = evals.value[i + 1]; if (!a || !b) return 0; const d = winChance(a.s) - winChance(b.s); return Math.max(0, a.w ? d : -d) }
const tags = computed(() => rec.moves.map((_, i) => {
  if (!evals.value[i + 1]) return ''
  const d = drop(i)
  if (d > 0.22) return 'blunder'
  if (d > 0.12) return 'mistake'
  if (d > 0.07) return 'slip'
  return i > 11 && toUci(hist[i]) === evals.value[i].best && (hist[i].captured || hist[i].san.includes('+') || hist[i].san.includes('#')) ? 'great' : ''
}))
const myTurn = (i) => (i % 2 === 0) === (rec.color === 'w')
const mine = computed(() => tags.value.filter((_, i) => myTurn(i)))
const accuracy = computed(() => { const d = rec.moves.map((_, i) => i).filter(myTurn).map(drop); return d.length ? Math.round(100 * d.reduce((s, x) => s + Math.max(0, 1 - x * 2.6), 0) / d.length) : 100 })
const nextBad = computed(() => { for (let i = at.value; i < tags.value.length; i++) if (myTurn(i) && ['mistake', 'blunder'].includes(tags.value[i])) return i + 1; return 0 })
const bestSan = (i) => { const e = evals.value[i]; if (!e?.best) return ''; return showSan(new Chess(fens[i]).move(fromUci(e.best)).san, settings.locale, settings.notation) }
const arrows = computed(() => { const i = at.value - 1, e = evals.value[i]; return e?.best && ['slip', 'mistake', 'blunder'].includes(tags.value[i]) ? [{ from: e.best.slice(0, 2), to: e.best.slice(2, 4), kind: 'good' }] : [] })
const comment = computed(() => {
  if (!at.value) return t('review.startHere')
  const tag = tags.value[at.value - 1], score = scoreText(evals.value[at.value].s, true)
  return tag && tag !== 'great' ? t('review.better', { tag: t('review.tag1.' + tag), move: bestSan(at.value - 1), score }) : t('review.fine', { score })
})
const x = (i) => fens.length > 1 ? i / (fens.length - 1) * 100 : 0
const area = computed(() => 'M0 24' + evals.value.map((e, i) => `L${x(i).toFixed(2)} ${(24 - winChance(e.s) * 24).toFixed(2)}`).join('') + `L${x(evals.value.length - 1).toFixed(2)} 24Z`)
const seek = (e) => { const r = e.currentTarget.getBoundingClientRect(); at.value = Math.round((e.clientX - r.left) / r.width * (fens.length - 1)) }
function copy () { const c = new Chess(); c.setHeader('Event', 'The Chess Club'); c.setHeader('Date', rec.date.replaceAll('-', '.')); rec.moves.forEach(m => c.move(m)); copyToClipboard(c.pgn()).then(() => $q.notify({ message: t('review.copied'), color: 'positive' })).catch(() => {}) }
</script>

<style lang="scss">
.rv__graph { width: 100%; height: 64px; border-radius: 4px; cursor: pointer; display: block; box-shadow: 0 0 0 1px var(--rule); }
.rv__b { fill: #4a5488; } .rv__w { fill: #fff; } .rv__mid { stroke: #8d9ede; stroke-width: .5; vector-effect: non-scaling-stroke; stroke-dasharray: 3 3; } .rv__at { stroke: #d9447f; stroke-width: 2; vector-effect: non-scaling-stroke; }
.rv__sum { display: flex; flex-wrap: wrap; gap: 8px 22px; div { display: grid; } b { font: 800 2rem/1 var(--head); } span { color: var(--ink-2); font-size: .95rem; } }
</style>
