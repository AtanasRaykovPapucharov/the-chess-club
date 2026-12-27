<template>
  <main class="ck">
    <button v-for="p in ['b', 'w']" :key="p" type="button" class="ck__side" :class="[`ck__side--${p}`, { 'ck__side--on': turn === p && running, 'ck__side--out': left[p] <= 0 }]" @pointerdown.prevent="tap(p)" @keydown.enter="tap(p)">
      <span class="ck__t num">{{ show(left[p]) }}</span><span class="ck__m">{{ left[p] <= 0 ? t('clock.flag') : turn ? t('clock.moves', { n: count[p] }) : t('clock.tap') }}</span>
    </button>
    <div class="ck__mid">
      <router-link to="/tools" class="iconbtn" :aria-label="t('nav.back')"><q-icon :name="ico.back" /></router-link>
      <template v-if="turn && !over"><button class="iconbtn" type="button" :aria-label="running ? t('clock.pause') : t('clock.go')" @click="toggle"><q-icon :name="running ? ico.pause : ico.start" /></button></template>
      <button v-if="turn" class="iconbtn" type="button" :aria-label="t('clock.reset')" @click="reset"><q-icon :name="ico.restart" /></button>
      <div v-else class="ck__set"><button v-for="x in SET" :key="x.n" type="button" class="num" :aria-pressed="cfg.n === x.n" @click="cfg = x; reset()">{{ x.n }}</button></div>
    </div>
  </main>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ico } from '@/utils/icons'
import { play } from '@/utils/sound'
import { useTx } from '@/utils/useTx'
import { useSettings } from '@/stores/settings'
const { t } = useTx()
const settings = useSettings()
const SET = [['1+0', 1, 0], ['3+2', 3, 2], ['5+3', 5, 3], ['10+0', 10, 0], ['15+10', 15, 10], ['30+0', 30, 0]].map(([n, m, i]) => ({ n, m, i }))
const cfg = ref(SET[2]), left = ref({}), count = ref({}), turn = ref(null), running = ref(false)
const over = computed(() => left.value.w <= 0 || left.value.b <= 0)
let timer, since, lock
function reset () { left.value = { w: cfg.value.m * 6e4, b: cfg.value.m * 6e4 }; count.value = { w: 0, b: 0 }; turn.value = null; running.value = false }
reset()
const show = (ms) => { const s = Math.max(0, ms) / 1000; return s < 20 ? s.toFixed(1) : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` }
/** Press your own side after moving: the other clock starts. */
function tap (p) {
  if (over.value || (turn.value && (!running.value || turn.value !== p))) return
  if (turn.value) { left.value[p] += cfg.value.i * 1000; count.value[p]++ }
  turn.value = p === 'w' ? 'b' : 'w'; running.value = true; since = Date.now(); play('clock', settings.sound); awake()
}
const toggle = () => { running.value = !running.value; since = Date.now() }
async function awake () { try { lock ||= await navigator.wakeLock?.request('screen') } catch { /* not supported */ } }
onMounted(() => { timer = setInterval(() => { if (!running.value) return; const n = Date.now(); left.value[turn.value] = Math.max(0, left.value[turn.value] - (n - since)); since = n; if (over.value) { running.value = false; play('end', settings.sound) } }, 50) })
onBeforeUnmount(() => { clearInterval(timer); lock?.release?.() })
</script>

<style lang="scss">
.ck { position: fixed; inset: 0; display: grid; grid-template-rows: 1fr 64px 1fr; padding: env(safe-area-inset-top) 0 env(safe-area-inset-bottom); background: var(--page); touch-action: none; user-select: none;
  &__side { grid-row: 1; border: 0; display: grid; place-content: center; justify-items: center; gap: 8px; cursor: pointer; background: #18214f; color: #aeb9f5; &--b { transform: rotate(180deg); } &--w { grid-row: 3; background: #fff; color: #535b84; } &--on { background: #f9de73; color: #18214f; } &--out { background: #c0344d; color: #fff; } }
  &__t { font: 800 clamp(6rem, 33vw, 13rem)/.85 var(--head); } &__m { font-weight: 600; font-size: 1.1rem; }
  &__mid { grid-row: 2; display: flex; align-items: center; justify-content: center; gap: 6px; padding: 0 8px; }
  &__set { display: flex; gap: 2px; overflow-x: auto; button { border: 0; background: none; color: inherit; font: 700 1.05rem 'Sofia Sans Variable'; min-height: 44px; padding: 0 10px; border-radius: 6px; cursor: pointer; &[aria-pressed='true'] { background: var(--ink); color: var(--paper); } } }
  @media (orientation: landscape) and (min-width: 700px) { grid-template: 1fr / 1fr 72px 1fr; &__side { grid-row: 1; &--b { transform: none; } &--w { grid-column: 3; } } &__mid { grid-row: 1; grid-column: 2; flex-direction: column; } &__set { flex-direction: column; } &__t { font-size: 17vw; } }
}
</style>
