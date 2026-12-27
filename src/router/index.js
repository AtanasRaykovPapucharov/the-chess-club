import { defineRouter } from '#q-app'
import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router'
import routes from './routes.js'

export default defineRouter(() => createRouter({
  scrollBehavior: (to, from, saved) => saved || { left: 0, top: 0 },
  routes,
  history: (import.meta.env.QUASAR_VUE_ROUTER_MODE === 'history' ? createWebHistory : createWebHashHistory)(import.meta.env.QUASAR_VUE_ROUTER_BASE)
}))
