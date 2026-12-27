import { defineStore } from 'pinia'
import { DAILY, MISSIONS, RANKS } from '@/data/missions'
import PUZZLES from '@/data/puzzles.json'
import { today, dayNumber, seeded, pickSome } from '@/utils/random'
import { reportEnding } from '../hub.js'

const DAILY_PUZZLE_XP = 30

export const useProgress = defineStore('progress', {
  persist: true,
  state: () => ({
    xp: 0,
    streak: { count: 0, best: 0, last: '' },
    day: { key: '', puzzle: false, done: {}, count: {} },
    dailyLog: {}, // date -> 1 when the daily puzzle was solved
    stats: { games: 0, wins: 0, draws: 0, losses: 0, blackWins: 0, solved: 0, clean: 0, tried: 0, rushBest: 0, coordsBest: 0, reviews: 0, sealed: 0, tour5: 0, tour6: 0, tour8: 0 },
    rating: 900,
    beaten: {},
    lessons: {},
    openings: {},
    endgames: {},
    endings: [],
    claimed: {},
    seen: {}, // puzzle id -> 1
    mistakes: [], // puzzle ids to repeat
    history: [] // last games
  }),
  getters: {
    rank: (s) => RANKS.filter(r => s.xp >= r.xp).pop(),
    nextRank: (s) => RANKS.find(r => s.xp < r.xp) || null,
    rankProgress () {
      const n = this.nextRank
      return n ? (this.xp - this.rank.xp) / (n.xp - this.rank.xp) : 1
    },
    dailyTasks: (s) => pickSome(DAILY, 3, seeded(dayNumber(s.day.key || today()))).map(t => ({
      ...t, count: Math.min(t.target, s.day.count[t.id] || 0), done: !!s.day.done[t.id]
    })),
    /** Easier on Monday, hardest on Sunday. */
    dailyPuzzle: (s) => {
      const key = s.day.key || today(), n = dayNumber(key), wd = (new Date(key + 'T12:00:00Z').getUTCDay() + 6) % 7
      const sorted = PUZZLES, size = Math.floor(sorted.length / 7)
      return sorted[wd * size + Math.floor(seeded(n)() * size)]
    },
    missions: (s) => MISSIONS.map(m => {
      const v = Math.min(m.target, m.value(s))
      return { ...m, count: v, ready: v >= m.target && !s.claimed[m.id], claimed: !!s.claimed[m.id] }
    }),
    readyCount () { return this.missions.filter(m => m.ready).length },
    streakAlive: (s) => s.streak.last && dayNumber(today()) - dayNumber(s.streak.last) <= 1
  },
  actions: {
    /** Call on start and when the app returns to the foreground. */
    openDay () {
      const key = today()
      if (this.day.key !== key) this.day = { key, puzzle: false, done: {}, count: {} }
      if (this.streak.last && dayNumber(key) - dayNumber(this.streak.last) > 1) this.streak.count = 0
    },
    /** Any real activity keeps the streak. */
    touchStreak () {
      const key = today()
      if (this.streak.last === key) return
      this.streak.count = this.streak.last && dayNumber(key) - dayNumber(this.streak.last) === 1 ? this.streak.count + 1 : 1
      this.streak.last = key
      this.streak.best = Math.max(this.streak.best, this.streak.count)
    },
    /** One entry point for everything the player does. Returns the daily tasks finished by this event. */
    track (event, amount = 1) {
      this.openDay()
      this.touchStreak()
      const finished = []
      for (const t of this.dailyTasks) {
        if (t.event !== event || t.done) continue
        const v = t.best ? Math.max(t.count, amount) : t.count + amount
        this.day.count[t.id] = v
        if (v >= t.target) { this.day.done[t.id] = true; this.xp += t.xp; finished.push(t) }
      }
      if (finished.length) this.lastFinished = finished
      return finished
    },
    addXp (n) { this.xp += n },
    puzzleResult (p, { clean, solved, rated = true }) {
      this.stats.tried++
      this.seen[p.id] = 1
      if (rated) {
        const k = 28, e = 1 / (1 + Math.pow(10, (p.r - this.rating) / 400))
        this.rating = Math.max(400, Math.round(this.rating + k * ((clean ? 1 : solved ? 0.35 : 0) - e)))
      }
      if (solved) {
        this.stats.solved++
        this.addXp(clean ? 8 : 4)
        this.track('solve')
      }
      if (clean) { this.stats.clean++; this.track('solveClean'); this.mistakes = this.mistakes.filter(id => id !== p.id) } else if (!this.mistakes.includes(p.id)) this.mistakes = [p.id, ...this.mistakes].slice(0, 60)
    },
    dailySolved () {
      if (this.day.puzzle) return
      this.day.puzzle = true
      this.dailyLog[today()] = 1
      this.addXp(DAILY_PUZZLE_XP)
      this.track('daily')
    },
    gameResult ({ bot, color, result, rec }) {
      this.stats.games++
      if (result === 'win') { this.stats.wins++; this.addXp(30 + Math.round((bot?.elo || 600) / 20)) } else if (result === 'draw') { this.stats.draws++; this.addXp(20) } else { this.stats.losses++; this.addXp(10) }
      if (result === 'win' && color === 'b') this.stats.blackWins++
      if (result === 'win' && bot) this.beaten[bot.id] = (this.beaten[bot.id] || 0) + 1
      if (rec) this.history = [rec, ...this.history].slice(0, 30)
      this.track('game')
      if (color === 'b') this.track('gameBlack')
      if (result === 'win') this.track('win')
    },
    readLesson (id) {
      this.track('lesson')
      if (this.lessons[id]) return false
      this.lessons[id] = 1; this.addXp(12)
      return true
    },
    playedOpening (id) { this.track('opening'); if (!this.openings[id]) { this.openings[id] = 1; this.addXp(10) } },
    endgamePassed (id) { this.track('endgame'); if (!this.endgames[id]) { this.endgames[id] = 1; this.addXp(25) } },
    best (key, value, event) {
      if (event) this.track(event, value)
      if (value > this.stats[key]) { this.stats[key] = value; return true }
      return false
    },
    reviewed () { this.stats.reviews++; this.addXp(8); this.track('review') },
    foundEnding (id) { if (!this.endings.includes(id)) { this.endings.push(id); this.addXp(60); reportEnding(id) } this.track('story') },
    claim (id) {
      const m = this.missions.find(x => x.id === id)
      if (!m?.ready) return
      this.claimed[id] = today()
      this.addXp(m.xp)
    },
    resetAll () { this.$reset(); this.openDay() }
  }
})
