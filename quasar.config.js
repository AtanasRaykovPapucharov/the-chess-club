// https://v2.quasar.dev/quasar-cli-vite/quasar-config-file
import { defineConfig } from '#q-app'

export default defineConfig(() => ({
  boot: ['gbh', 'i18n', 'club'],
  css: ['app.scss'],
  extras: [], // icons are imported one by one as SVG, fonts come from @fontsource

  build: {
    // <gbh-hub-link> е custom element от gamebookhub.com/embed/hub-link.js
    viteVuePluginOptions: {
      template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith('gbh-') } }
    },
    // History mode for Vercel. ROUTER_MODE=hash builds a copy that runs from any static folder.
    vueRouterMode: process.env.ROUTER_MODE || 'history',
    publicPath: process.env.PUBLIC_PATH || '/',
    distDir: process.env.DIST_DIR || undefined
  },

  devServer: { open: true },

  framework: {
    config: {
      dark: 'auto',
      notify: { position: 'top', timeout: 2600 },
      brand: { primary: '#3246C8', secondary: '#1E6B57', accent: '#C2447A', positive: '#1E7F5C', negative: '#C0344D', warning: '#E0A800', info: '#3246C8', dark: '#171E45', 'dark-page': '#10163A' }
    },
    iconSet: 'svg-material-symbols-rounded',
    plugins: ['Notify', 'Dialog', 'Meta']
  },

  animations: [],

  pwa: {
    workboxMode: 'GenerateSW',
    extendPWAGenerateSWOptions (cfg) {
      cfg.skipWaiting = true
      cfg.clientsClaim = true
      cfg.cleanupOutdatedCaches = true
    }
  }
}))
