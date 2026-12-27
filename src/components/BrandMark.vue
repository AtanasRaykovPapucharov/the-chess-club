<template>
  <svg :width="size" :height="size" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M14 20h72a6 6 0 0 1 6 6v50a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6V26a6 6 0 0 1 6-6Z" transform="translate(4 7)" fill="#F9DE73" />
    <path d="M14 20h72a6 6 0 0 1 6 6v50a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6V26a6 6 0 0 1 6-6Z" fill="#3246C8" />
    <path d="m11 24 39 32 39-32" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" />
    <circle cx="50" cy="45" r="10" fill="#fff" /><path d="M43 53h14c0 8 5 11 7 17H36c2-6 7-9 7-17Z" fill="#fff" /><path d="M33 68h34v7H33z" fill="#fff" />
  </svg>
</template>

<script setup>
defineProps({ size: { type: Number, default: 32 } })
</script>
