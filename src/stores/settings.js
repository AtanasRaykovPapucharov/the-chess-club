import { defineStore } from 'pinia'
import { Dark } from 'quasar'
import { i18n } from '@/boot/i18n'

export const useSettings = defineStore('settings', {
  persist: true,
  state: () => ({
    locale: i18n.global.locale.value,
    theme: 'auto', // auto | light | dark
    board: 'felt', // felt | ink | rose | wood
    notation: 'letters', // letters | figurine
    coords: true,
    sound: true,
    coach: true,
    name: ''
  }),
  actions: {
    apply () {
      i18n.global.locale.value = this.locale
      document.documentElement.lang = this.locale
      Dark.set(this.theme === 'auto' ? 'auto' : this.theme === 'dark')
    },
    setLocale (l) { this.locale = l; this.apply() },
    toggleLocale () { this.setLocale(this.locale === 'bg' ? 'en' : 'bg') },
    setTheme (t) { this.theme = t; this.apply() }
  }
})
