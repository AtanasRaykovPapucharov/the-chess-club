import { defineStore } from 'pinia'

/** Round-robin events for a real club night (circle method, colours alternate). */
export const useTournament = defineStore('tournament', {
  persist: true,
  state: () => ({ players: [], rounds: [] }),
  actions: {
    build (players, double) {
      this.players = [...players]
      const ring = [...players]
      if (ring.length % 2) ring.push(null)
      const n = ring.length, rounds = []
      for (let r = 0; r < n - 1; r++) {
        const round = []
        for (let i = 0; i < n / 2; i++) {
          let w = ring[i], b = ring[n - 1 - i]
          if (i === 0 ? r % 2 : i % 2) [w, b] = [b, w]
          round.push(!w || !b ? { w: w || b, b: null, r: null } : { w, b, r: null })
        }
        rounds.push(round)
        ring.splice(1, 0, ring.pop())
      }
      if (double) rounds.push(...rounds.map(r => r.map(g => g.b ? { w: g.b, b: g.w, r: null } : { ...g })))
      this.rounds = rounds
    },
    clear () { this.$reset() }
  }
})
