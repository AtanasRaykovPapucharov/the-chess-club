<template>
  <q-page class="page">
    <div class="table2">
      <div class="kt" :style="{ gridTemplateColumns: `repeat(${n}, 1fr)` }">
        <button v-for="i in n * n" :key="i" type="button" class="kt__c" :class="{ 'kt__c--l': ((i - 1) % n + Math.floor((i - 1) / n)) % 2 === 0, 'kt__c--seen': order[i - 1], 'kt__c--go': can(i - 1), 'kt__c--hint': hint === i - 1 }" :aria-label="String(order[i - 1] || i)" @click="go(i - 1)">
          <ChessPiece v-if="here === i - 1" type="n" /><span v-else-if="order[i - 1]" class="num">{{ order[i - 1] }}</span>
        </button>
      </div>
      <div class="stack">
        <h1>{{ t('tools.knight.name') }}</h1><p>{{ t('knight.how') }}</p>
        <div class="seg"><button v-for="s in [5, 6, 8]" :key="s" type="button" class="num" :aria-pressed="n === s" @click="n = s; reset()">{{ s }}×{{ s }}</button></div>
        <p class="solver__say" :class="{ 'solver__say--good': done, 'solver__say--bad': stuck }" aria-live="polite">{{ done ? t('knight.done') : stuck ? t('knight.stuck', { n: path.length, all: n * n }) : t('knight.count', { n: path.length, all: n * n }) }}</p>
        <div class="btns"><button class="btn btn--line btn--sm" type="button" :disabled="!path.length" @click="path.pop(); hint = -1"><q-icon :name="ico.undo" />{{ t('game.undo') }}</button><button class="btn btn--line btn--sm" type="button" :disabled="!path.length || done || stuck" @click="help"><q-icon :name="ico.hint" />{{ t('game.hint') }}</button><button class="btn btn--line btn--sm" type="button" @click="reset"><q-icon :name="ico.restart" />{{ t('puzzle.again') }}</button></div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import ChessPiece from '@/components/ChessPiece.vue'
import { ico } from '@/utils/icons'
import { play } from '@/utils/sound'
import { useTx } from '@/utils/useTx'
import { useProgress } from '@/stores/progress'
import { useSettings } from '@/stores/settings'
const { t } = useTx()
const progress = useProgress(), settings = useSettings()
const n = ref(5), path = ref([]), hint = ref(-1)
const here = computed(() => path.value[path.value.length - 1])
const order = computed(() => { const o = {}; path.value.forEach((c, i) => { o[c] = i + 1 }); return o })
const hops = (c, seen) => { const x = c % n.value, y = Math.floor(c / n.value); return [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]].map(([a, b]) => [x + a, y + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < n.value && b < n.value).map(([a, b]) => b * n.value + a).filter(q => !seen[q]) }
const next = computed(() => path.value.length ? hops(here.value, order.value) : [])
const done = computed(() => path.value.length === n.value ** 2)
const stuck = computed(() => path.value.length > 0 && !done.value && !next.value.length)
const can = (c) => next.value.includes(c)
function reset () { path.value = []; hint.value = -1 }
function go (c) {
  if (path.value.length && !can(c)) return
  path.value.push(c); hint.value = -1; play('move', settings.sound)
  if (done.value) { play('good', settings.sound); progress.best('tour' + n.value, 1) && progress.addXp(n.value * 5) }
}
/** Warnsdorff's rule: go where the fewest exits remain. */
function help () { const seen = order.value; hint.value = next.value.map(c => [hops(c, { ...seen, [c]: 1 }).length, c]).sort((a, b) => a[0] - b[0])[0][1] }
</script>

<style lang="scss">
.kt { display: grid; border-radius: 10px; overflow: hidden; box-shadow: 0 0 0 1px var(--rule); &__c { aspect-ratio: 1; border: 0; background: #6fa58e; padding: 4%; position: relative; cursor: pointer; display: grid; place-items: center; color: #18214f; min-width: 0; span { font: 800 clamp(1.1rem, 5vw, 2rem)/1 var(--head); } &--l { background: #edf1e0; } &--seen { background: #f9de73; &.kt__c--l { background: #fdeea9; } } &--go::after { content: ''; position: absolute; inset: 36%; border-radius: 50%; background: rgba(24, 33, 79, .38); } &--hint { box-shadow: inset 0 0 0 5px #d9447f; } } }
</style>
