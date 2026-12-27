import { defineStore } from 'pinia'

/** The game on the table. Kept in storage, so a reload or a phone call does not lose it. */
export const useGame = defineStore('game', {
  persist: true,
  state: () => ({
    active: false,
    mode: 'bot', // bot | friend | endgame | story
    bot: null,
    color: 'w',
    fen: null, // custom start position
    moves: [], // SAN
    clock: null, // { base, inc, w, b } in milliseconds
    ease: 0,
    drill: null, // endgame id
    node: null, // story page this game belongs to
    ret: null, // where to go afterwards
    result: null, // { winner: 'w'|'b'|null, reason }
    counted: false,
    aided: false
  }),
  actions: {
    start (opts) {
      this.$reset()
      Object.assign(this, { active: true, moves: [] }, opts)
      if (opts.minutes) this.clock = { base: opts.minutes * 60e3, inc: (opts.inc || 0) * 1000, w: opts.minutes * 60e3, b: opts.minutes * 60e3 }
      delete this.minutes; delete this.inc
    },
    clear () { this.$reset() }
  }
})
