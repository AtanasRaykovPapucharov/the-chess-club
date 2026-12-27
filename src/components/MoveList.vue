<template>
  <div ref="box" class="ml">
    <div v-for="r in rows" :key="r.n" class="ml__r">
      <span class="ml__n num">{{ r.n }}</span>
      <button v-for="m in r.moves" :key="m.i" type="button" class="ml__m" :class="[{ 'ml__m--on': m.i === at }, tags[m.i - 1] ? `ml__m--${tags[m.i - 1]}` : '']" :disabled="m.i < 0" @click="$emit('go', m.i)">
        {{ m.i > 0 ? showSan(m.san, settings.locale, settings.notation) + (SIGN[tags[m.i - 1]] || '') : '…' }}
      </button>
    </div>
    <p v-if="!moves.length" class="muted ml__empty">{{ $t('game.noMoves') }}</p>
  </div>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { showSan } from '@/utils/chess'
import { useSettings } from '@/stores/settings'

const props = defineProps({ moves: { type: Array, default: () => [] }, at: Number, blackFirst: Boolean, tags: { type: Array, default: () => [] } })
defineEmits(['go'])
const settings = useSettings()
const SIGN = { blunder: '??', mistake: '?', slip: '?!', great: '!' }
const box = ref(null)
const rows = computed(() => {
  const list = props.moves.map((san, i) => ({ san, i: i + 1 }))
  if (props.blackFirst) list.unshift({ san: '', i: -1 })
  const out = []
  for (let i = 0; i < list.length; i += 2) out.push({ n: i / 2 + 1, moves: list.slice(i, i + 2) })
  return out
})
watch(() => [props.at, props.moves.length], async () => {
  await nextTick()
  const el = box.value?.querySelector('.ml__m--on')
  if (el) box.value.scrollTo({ top: el.offsetTop - box.value.clientHeight / 2, left: el.offsetLeft - box.value.clientWidth / 2, behavior: 'smooth' })
}, { immediate: true })
</script>

<style lang="scss">
.ml {
  position: relative; max-height: 270px; overflow: auto; border-top: 2px solid var(--ink); scrollbar-width: thin;
  &__r { display: grid; grid-template-columns: 38px 1fr 1fr; border-bottom: 1px solid var(--rule); }
  &__n { color: var(--ink-2); align-self: center; padding-left: 4px; }
  &__m { min-height: 36px; border: 0; background: none; text-align: left; padding: 4px 10px; color: var(--blue-text); font: 500 1rem/1.2 var(--read); cursor: pointer; border-radius: 0; &:hover { background: var(--soft); } &:disabled { cursor: default; } }
  &__m--on { background: var(--yellow) !important; color: var(--ink); }
  &__m--blunder { color: var(--red); font-weight: 700; } &__m--great { color: var(--green); font-weight: 700; }
  &__empty { padding: 12px 4px; margin: 0; }
}
</style>
