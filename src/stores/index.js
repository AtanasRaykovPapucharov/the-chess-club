import { defineStore } from '#q-app'
import { createPinia } from 'pinia'
import { persist } from '@/utils/persist'

export default defineStore(() => {
  const pinia = createPinia()
  pinia.use(persist)
  return pinia
})
