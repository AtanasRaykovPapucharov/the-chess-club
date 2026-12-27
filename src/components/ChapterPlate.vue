<template>
  <!-- eslint-disable-next-line vue/no-v-html: static art -->
  <svg class="plate" viewBox="0 0 600 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true" v-html="art" />
</template>

<script setup>
import { computed } from 'vue'
import { pieceSvg } from './pieces.js'

const props = defineProps({ name: { type: String, default: 'door' } })

const I = '#18214F'
const pc = (t, c, x, y, s = 1.1, extra = '') => `<g transform="translate(${x} ${y}) scale(${s}) ${extra}">${pieceSvg(t, c)}</g>`
const line = (d, w = 5, fill = 'none', stroke = I) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
const squares = (a, b) => { let s = `<rect width="600" height="240" fill="${a}"/>`; for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) if ((r + c) % 2) s += `<rect x="${c * 120}" y="${r * 120}" width="120" height="120" fill="${b}"/>`; return s }
const PINK = ['#F6C9D6', '#EFAFC3'], YEL = ['#F9DE73', '#F2CC45'], SKY = ['#C9D4FA', '#A9B8F2'], MINT = ['#CFE6DC', '#A9D0BF'], NIGHT = ['#232D68', '#2C3880']
const envelope = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${line('M0 0h170v110H0Z', 5, '#FFF9DD')}${line('m2 4 83 62 83-62')}<circle cx="85" cy="62" r="15" fill="#C0344D" stroke="${I}" stroke-width="5"/></g>`
const clock = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${line('M0 24h180v82H0Z', 5, '#A8553A')}${line('M34 24v-12M146 12v12', 9)}<circle cx="48" cy="65" r="28" fill="#fff" stroke="${I}" stroke-width="5"/><circle cx="132" cy="65" r="28" fill="#fff" stroke="${I}" stroke-width="5"/>${line('M48 65V46M48 65l12 8M132 65l-13-8M132 65v18', 4)}</g>`

const PLATES = {
  door: () => squares(...SKY) + line('M380 240V70c0-28 20-46 50-46s50 18 50 46v170Z', 6, '#3246C8') + line('M400 240V82c0-18 12-32 30-32s30 14 30 32v158Z', 5, '#F9DE73') + pc('p', 'w', 124, 122) + line('M356 240h148', 8),
  duel: () => squares(...PINK) + pc('n', 'b', 0, 120, 1.15, 'translate(100 0) scale(-1 1)') + pc('n', 'w', 482, 120, 1.15) + clock(210, 116),
  sealed: () => squares(...YEL) + pc('k', 'w', 124, 122) + pc('p', 'w', 244, 2) + pc('r', 'b', 364, 122) + pc('k', 'b', 484, 122) + envelope(382, 14, 0.75),
  letter: () => squares(...SKY) + envelope(214, 58, 1.05) + pc('r', 'b', 484, 122) + pc('p', 'w', 4, 122) + pc('p', 'w', 84, 122, 1.1),
  training: () => squares(...MINT) + pc('p', 'w', 4, 122) + pc('n', 'w', 124, 122) + pc('b', 'w', 244, 122) + pc('r', 'w', 364, 122) + pc('p', 'b', 484, 2),
  park: () => squares(...MINT) + pc('q', 'b', 124, 2) + pc('b', 'w', 364, 122) + line('M20 228h170M40 228v-30M170 228v-30M20 198h170M20 172h170', 7),
  crack: () => squares(...PINK) + pc('q', 'w', 124, 122) + pc('p', 'w', 364, 122) + line('M300 0l-22 48 34 34-30 44 28 36-24 40 16 38', 9),
  notebook: () => squares(...SKY) + `<g transform="rotate(-6 300 120)">${line('M215 24h170v196H215Z', 5, '#3246C8')}${line('M240 24v196', 5)}${line('M262 62h98v44h-98Z', 5, '#fff')}</g>` + pc('p', 'w', 4, 122) + pc('b', 'b', 484, 122),
  cup: () => squares(...YEL) + line('M238 34h124v52c0 40-24 62-62 62s-62-22-62-62Z', 6, '#fff') + line('M238 50h-34c0 40 16 54 42 56M362 50h34c0 40-16 54-42 56', 6) + line('M300 148v34M262 208c0-18 14-26 38-26s38 8 38 26Z', 6, '#fff') + pc('p', 'w', 4, 122) + pc('p', 'b', 484, 122),
  night: () => squares(...NIGHT) + `<path d="M300 34 190 240h220Z" fill="#F9DE73" opacity=".9"/><circle cx="300" cy="34" r="16" fill="#FFF3B8" stroke="#F9DE73" stroke-width="5"/><path d="M300 0v18" stroke="#F9DE73" stroke-width="5"/>` + pc('k', 'w', 246, 126, 1.05),
  final: () => squares(...PINK) + pc('k', 'w', 124, 122) + pc('k', 'b', 364, 122) + pc('p', 'w', 4, 2, 1.1) + pc('p', 'b', 484, 2, 1.1),
  draw: () => squares(...MINT) + pc('k', 'w', 124, 122) + pc('k', 'b', 364, 122) + `<text x="300" y="98" text-anchor="middle" font-family="Sofia Sans Extra Condensed Variable, sans-serif" font-weight="800" font-size="118" fill="${I}">(=)</text>`
}
const art = computed(() => (PLATES[props.name] || PLATES.door)())
</script>

<style lang="scss">
.plate { display: block; width: 100%; height: auto; max-height: 260px; border-radius: 5px 5px 0 0; .body--dark & { filter: brightness(.86); } }
</style>
