<template>
  <div class="pb" :class="{ 'pb--on': active }">
    <PersonFace v-if="bot" :id="bot.id" :size="42" />
    <span v-else class="pb__me"><ChessPiece type="p" :color="color" /></span>
    <span class="pb__who"><b>{{ name }}</b>
      <span v-if="lost.length || plus > 0" class="pb__lost" aria-hidden="true"><i v-for="(x, i) in lost" :key="i"><ChessPiece :type="x" :color="color === 'w' ? 'b' : 'w'" /></i><em v-if="plus > 0" class="num">+{{ plus }}</em></span>
    </span>
    <q-icon v-if="thinking" :name="ico.brain" size="22px" class="pb__think" />
    <span v-if="time !== null" class="pb__clock num" :class="{ 'pb__clock--low': time < 20000 }">{{ clock }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import PersonFace from './PersonFace.vue'
import ChessPiece from './ChessPiece.vue'
import { ico } from '@/utils/icons'
const props = defineProps({ bot: Object, name: String, color: String, active: Boolean, thinking: Boolean, lost: { type: Array, default: () => [] }, plus: { type: Number, default: 0 }, time: { type: Number, default: null } })
const clock = computed(() => {
  const s = Math.max(0, props.time) / 1000
  return s < 20 ? s.toFixed(1) : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
})
</script>

<style lang="scss">
.pb {
  display: flex; align-items: center; gap: 10px; min-height: 48px;
  &__me { width: 42px; height: 42px; flex: none; }
  &__who { flex: 1; min-width: 0; line-height: 1.15; b { font-size: 1.05rem; } }
  &__lost { display: flex; align-items: center; height: 19px; i { width: 17px; height: 17px; margin-right: -4px; } em { margin-left: 8px; font-style: normal; font-weight: 700; font-size: .88rem; color: var(--ink-2); } }
  &__clock { font: 800 1.7rem/1 var(--head); padding: 6px 11px; border-radius: 5px; background: var(--paper); box-shadow: 0 0 0 1px var(--rule); font-variant-numeric: tabular-nums; }
  &--on &__clock { background: var(--ink); color: var(--paper); box-shadow: none; }
  &__clock--low { color: var(--red); } &--on &__clock--low { background: #c0344d; color: #fff; }
  &__think { color: var(--ink-2); animation: think 1.1s ease-in-out infinite alternate; }
}
@keyframes think { from { opacity: .3; } }
</style>
