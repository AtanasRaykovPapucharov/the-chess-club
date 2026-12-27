<template>
  <!-- eslint-disable-next-line vue/no-v-html: static art from pieces.js -->
  <svg class="piece-svg" viewBox="0 0 100 100" aria-hidden="true" v-html="art" />
</template>

<script setup>
import { computed } from 'vue'
import { pieceSvg } from './pieces.js'
const props = defineProps({ type: String, color: { type: String, default: 'w' } })
const art = computed(() => pieceSvg(props.type, props.color))
</script>

<style lang="scss">
.piece-svg { display: block; width: 100%; height: 100%; }
</style>
