import { defineStore } from 'pinia'
import { NODES, START } from '@/data/story'
import { useProgress } from './progress'

const fresh = () => ({
  node: START,
  vars: { courage: 0, focus: 0, mira: 0, kalin: 0, viki: 0, train: 0 },
  flags: {},
  taken: {}, // choices marked `once`
  log: [], // [{ ch, node, t: { bg, en } }] shown as the score sheet of the story
  started: false,
  finished: false
})

export const useStory = defineStore('story', {
  persist: true,
  state: () => ({ ...fresh(), ease: 1 }), // ease: 0 full strength, 1 friendly, 2 very friendly
  getters: {
    page: (s) => NODES[s.node] || NODES[START],
    choices () {
      return this.page.choices.map((x, i) => ({ ...x, key: this.page.id + i }))
        .filter(x => !(x.once && this.taken[x.key]) && (!x.if || x.if(this)))
    },
    /** Main text plus paragraphs that depend on earlier choices. */
    text () {
      const extra = (this.page.add || []).filter(a => a.if(this))
      return { bg: [this.page.text.bg, ...extra.map(a => a.bg)].join('\n\n'), en: [this.page.text.en, ...extra.map(a => a.en)].join('\n\n') }
    }
  },
  actions: {
    applyFx (fx = {}) {
      for (const [k, v] of Object.entries(fx)) {
        if (k === 'set') this.flags[v] = true
        else if (k === 'unset') delete this.flags[v]
        else this.vars[k] = Math.max(-3, (this.vars[k] || 0) + v)
      }
    },
    go (to) {
      const id = typeof to === 'function' ? to(this) : to
      this.node = id
      this.started = true
      const p = NODES[id]
      if (p.ending) { this.finished = true; useProgress().foundEnding(p.ending) }
      useProgress().track('page')
    },
    choose (choice) {
      if (choice.once) this.taken[choice.key] = true
      this.log.push({ ch: this.page.ch, node: this.page.id, t: choice.t })
      this.applyFx(choice.fx)
      this.go(choice.to)
    },
    /** outcome: win, draw, loss, solved or failed */
    resolve (outcome) {
      const p = this.page
      const say = {
        win: { bg: 'Победа', en: 'A win' }, draw: { bg: 'Реми', en: 'A draw' }, loss: { bg: 'Загуба', en: 'A loss' },
        solved: { bg: 'Намерен ход', en: 'Move found' }, failed: { bg: 'Ходът остана скрит', en: 'The move stayed hidden' }
      }[outcome]
      this.log.push({ ch: p.ch, node: p.id, t: say, outcome })
      this.applyFx(p.fx?.any); this.applyFx(p.fx?.[outcome])
      if (p.id === 'sealed' && outcome === 'solved') useProgress().best('sealed', 1)
      this.go(p[outcome])
    },
    restart () { Object.assign(this, fresh()); this.started = true }
  }
})
