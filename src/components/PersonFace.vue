<template>
  <span class="face" :style="{ width: size + 'px', height: size + 'px', background: f.bg }" :title="label || undefined">
    <!-- eslint-disable-next-line vue/no-v-html: static art from faces.js -->
    <svg viewBox="0 0 100 100" stroke="#18214F" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" v-html="f.art" />
  </span>
</template>

<script setup>
import { computed } from 'vue'
import { FACES } from './faces.js'
const props = defineProps({ id: { type: String, required: true }, size: { type: Number, default: 56 }, label: String })
const f = computed(() => FACES[props.id] || FACES.kalin)
</script>

<style lang="scss">
.face { display: inline-block; flex: none; border-radius: 22%; overflow: hidden; line-height: 0; svg { width: 100%; height: 100%; } }
</style>
