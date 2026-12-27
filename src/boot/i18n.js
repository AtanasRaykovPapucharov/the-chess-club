import { defineBoot } from '#q-app'
import { createI18n } from 'vue-i18n'
import messages from '@/i18n'

const guess = () => {
  try {
    const saved = JSON.parse(localStorage.getItem('chess-club:settings'))?.locale
    if (saved === 'bg' || saved === 'en') return saved
  } catch { /* first visit */ }
  return typeof navigator !== 'undefined' && !/^bg/i.test(navigator.language || 'bg') ? 'en' : 'bg'
}

export const i18n = createI18n({ legacy: false, locale: guess(), fallbackLocale: 'en', globalInjection: true, messages })

export default defineBoot(({ app }) => { app.use(i18n) })
