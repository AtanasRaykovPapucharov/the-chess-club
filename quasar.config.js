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
      // Game Book Hub: страниците винаги минават през мрежата, за да стигнат до пазача (middleware.js) –
      // той приема ?gbh_token от хъба и подновява бисквитката за вход; без мрежа – последната запазена страница.
      // Без предварително кеширане: инсталирането на нов service worker не бива да зависи от бисквитката
      // (иначе при изтекла бисквитка старият остава и файловете получават 401 „Unauthorized“).
      // Файловете се пазят, докато се ползват – после работят и без мрежа. Кешовете са с името на книгата:
      // всички книги са на gamebookhub.com и кешовете са общи за домейна.
      cfg.navigateFallback = null
      cfg.globPatterns = []
      cfg.runtimeCaching = [
        {
          urlPattern: ({ request }) => request.mode === 'navigate',
          handler: 'NetworkFirst',
          options: { cacheName: 'the-chess-club-pages', networkTimeoutSeconds: 6, cacheableResponse: { statuses: [200] } }
        },
        {
          // файловете с хеш в името не се променят
          urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.includes('/assets/'),
          handler: 'CacheFirst',
          options: { cacheName: 'the-chess-club-assets', cacheableResponse: { statuses: [200] }, expiration: { maxEntries: 400 } }
        },
        {
          urlPattern: ({ url, sameOrigin, request }) =>
            sameOrigin && request.method === 'GET' && !/\/(sw\.js|workbox-[^/]*\.js)$/.test(url.pathname),
          handler: 'StaleWhileRevalidate',
          options: { cacheName: 'the-chess-club-files', cacheableResponse: { statuses: [200] }, expiration: { maxEntries: 300 } }
        },
        ...(cfg.runtimeCaching || [])
      ]
    }
  }
}))
