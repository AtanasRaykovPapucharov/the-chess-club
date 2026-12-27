<template>
  <q-page class="page gm">
    <div v-if="!game.active" class="stack page--narrow">
      <h1>{{ t('game.none') }}</h1><router-link to="/play" class="btn">{{ t('game.pick') }}</router-link>
    </div>
    <div v-else class="table2">
      <div class="gm__board">
        <PlayerBar v-bind="bars[0]" />
        <div class="bleed"><ChessBoard :fen="shown" :orientation="orient" :movable="canMove" :last-move="last" :arrows="arrows" @move="onMove" /></div>
        <PlayerBar v-bind="bars[1]" />
      </div>

      <div class="stack gm__side">
        <div v-if="warn" class="note note--bad" role="alert">
          <p><b>{{ t('game.warn') }}</b> {{ t('game.warnSub') }}</p>
          <div class="btns" style="margin-top: 10px"><button class="btn btn--sm" type="button" @click="takeWarned">{{ t('game.takeIt') }}</button><button class="btn btn--line btn--sm" type="button" @click="keepWarned">{{ t('game.keepIt') }}</button></div>
        </div>
        <p v-else-if="line" class="gm__say" aria-live="polite">{{ line }}</p>

        <div v-if="game.result" class="note gm__result" :class="{ 'note--good': iWon, 'note--yellow': !iWon }">
          <h2>{{ headline }}</h2><p>{{ t('game.reason.' + game.result.reason) }}</p>
          <p v-if="drill"><b>{{ passed ? t('endgames.passed') : t('endgames.failed') }}</b></p>
        </div>
        <div v-if="game.result" class="btns">
          <button v-if="game.mode === 'story'" class="btn btn--wide" type="button" @click="router.push(game.ret)">{{ t('game.toStory') }}</button>
          <template v-else>
            <button class="btn" type="button" @click="rematch"><q-icon :name="ico.restart" />{{ drill ? t('endgames.again') : t('game.rematch') }}</button>
            <router-link v-if="game.mode === 'bot'" to="/review/0" class="btn btn--line"><q-icon :name="ico.search" />{{ t('game.review') }}</router-link>
            <router-link :to="game.ret || '/play'" class="btn btn--line">{{ t('nav.back') }}</router-link>
          </template>
        </div>

        <div v-else class="gm__tools">
          <button v-if="vsBot" type="button" :disabled="!myTurn || busyHint" @click="hint"><q-icon :name="ico.hint" /><span>{{ t('game.hint') }}</span></button>
          <button v-if="!game.clock" type="button" :disabled="!game.moves.length || thinking" @click="takeback"><q-icon :name="ico.undo" /><span>{{ t('game.undo') }}</span></button>
          <button type="button" @click="flipped = !flipped"><q-icon :name="ico.flip" /><span>{{ t('game.flip') }}</span></button>
          <button v-if="!drill" type="button" :disabled="game.moves.length < 2 || thinking" @click="offerDraw"><q-icon :name="ico.draw" /><span>{{ t('game.draw') }}</span></button>
          <button type="button" @click="resign"><q-icon :name="ico.flag" /><span>{{ t('game.resign') }}</span></button>
        </div>

        <div class="gm__moves">
          <MoveList :moves="game.moves" :at="view" :black-first="blackFirst" @go="view = $event" />
          <div class="gm__nav">
            <button class="iconbtn" type="button" :aria-label="t('game.first')" :disabled="!view" @click="view = 0"><q-icon :name="ico.first" /></button>
            <button class="iconbtn" type="button" :aria-label="t('game.prev')" :disabled="!view" @click="view--"><q-icon :name="ico.prev" /></button>
            <button class="iconbtn" type="button" :aria-label="t('game.next')" :disabled="view >= game.moves.length" @click="view++"><q-icon :name="ico.next" /></button>
            <button class="iconbtn" type="button" :aria-label="t('game.last')" :disabled="view >= game.moves.length" @click="view = game.moves.length"><q-icon :name="ico.last" /></button>
            <span class="club__sp" />
            <button class="iconbtn" type="button" :aria-label="t('settings.sound')" :aria-pressed="settings.sound" @click="settings.sound = !settings.sound"><q-icon :name="settings.sound ? ico.soundOn : ico.soundOff" /></button>
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import ChessBoard from '@/components/ChessBoard.vue'
import MoveList from '@/components/MoveList.vue'
import PlayerBar from '@/components/PlayerBar.vue'
import { botById } from '@/data/bots'
import { ENDGAMES } from '@/data/endgames'
import { OPENINGS } from '@/data/openings'
import { botMove, resetEngine, think } from '@/engine/client'
import { ico } from '@/utils/icons'
import { START_FEN, fromUci, material, replay, toUci } from '@/utils/chess'
import { today } from '@/utils/random'
import { play } from '@/utils/sound'
import { useTx } from '@/utils/useTx'
import { useGame } from '@/stores/game'
import { useProgress } from '@/stores/progress'
import { useSettings } from '@/stores/settings'

const { t, tx } = useTx()
const router = useRouter(), $q = useQuasar()
const game = useGame(), progress = useProgress(), settings = useSettings()

const MASTER = { id: 'stoyan', time: 700, maxDepth: 30, noise: 0 }
const chess = shallowRef(replay(game.fen, game.moves))
const uciMoves = () => chess.value.history({ verbose: true }).map(toUci)
const drill = computed(() => game.drill && ENDGAMES.find(e => e.id === game.drill))
const vsBot = computed(() => game.mode !== 'friend')
const bot = computed(() => vsBot.value ? botById[game.bot || 'stoyan'] : null)

const view = ref(game.moves.length), flipped = ref(false), thinking = ref(false), busyHint = ref(false), arrows = ref([]), line = ref(''), warn = ref(null)
const orient = computed(() => (game.color === 'b') !== flipped.value ? 'b' : 'w')
const turn = computed(() => { game.moves.length; return chess.value.turn() })
const blackFirst = computed(() => (game.fen || START_FEN).split(' ')[1] === 'b')
const myTurn = computed(() => !game.result && !warn.value && (!vsBot.value || turn.value === game.color))
const canMove = computed(() => !game.result && !warn.value && view.value === game.moves.length ? (vsBot.value ? game.color : 'both') : null)
const position = computed(() => replay(game.fen, game.moves.slice(0, view.value)))
const shown = computed(() => position.value.fen())
const last = computed(() => { const h = position.value.history({ verbose: true }).pop(); return h ? [h.from, h.to] : [] })

/* clock */
const live = ref({ w: game.clock?.w ?? null, b: game.clock?.b ?? null })
let tick, since = Date.now(), alive = true
function pump () {
  if (!game.clock || game.result || !game.moves.length) { since = Date.now(); return }
  const now = Date.now(), s = turn.value
  live.value = { ...live.value, [s]: live.value[s] - (now - since) }
  since = now
  if (live.value[s] <= 0) {
    live.value = { ...live.value, [s]: 0 }
    const other = s === 'w' ? 'b' : 'w', lone = Object.values(chess.value.board().flat().filter(p => p && p.color === other)).length === 1
    end(lone ? null : other, lone ? 'timeDraw' : 'time')
  }
}
const saveClock = () => { if (game.clock) { game.clock.w = live.value.w; game.clock.b = live.value.b } }

const bars = computed(() => {
  const m = material(shown.value)
  const mk = (c) => ({
    color: c, bot: vsBot.value && c !== game.color ? bot.value : null,
    name: vsBot.value ? (c === game.color ? settings.name || t('home.you') : tx(bot.value.name)) : t(c === 'w' ? 'game.white' : 'game.black'),
    lost: c === 'w' ? m.lostBlack : m.lostWhite, plus: game.fen ? 0 : c === 'w' ? m.balance : -m.balance,
    active: turn.value === c && !game.result, thinking: thinking.value && c !== game.color, time: live.value[c]
  })
  const bottom = orient.value
  return [mk(bottom === 'w' ? 'b' : 'w'), mk(bottom)]
})

/* moves */
function commit (mv) {
  pump()
  const m = chess.value.move(mv)
  if (game.clock) { live.value = { ...live.value, [m.color]: live.value[m.color] + game.clock.inc }; saveClock() }
  game.moves.push(m.san); view.value = game.moves.length; arrows.value = []
  play(chess.value.inCheck() ? 'check' : m.captured ? 'capture' : 'move', settings.sound)
  const c = chess.value
  if (c.isCheckmate()) end(m.color, 'mate')
  else if (c.isStalemate()) end(null, 'stalemate')
  else if (c.isInsufficientMaterial()) end(null, 'material')
  else if (c.isThreefoldRepetition()) end(null, 'repetition')
  else if (c.isDrawByFiftyMoves()) end(null, 'fifty')
  return m
}
async function onMove (mv) {
  const coach = settings.coach && game.mode !== 'friend' && !game.clock && !drill.value
  const before = coach ? best : null
  commit(mv)
  if (game.result || !vsBot.value) return
  if (before) {
    thinking.value = true
    const after = await think({ fen: chess.value.fen(), time: 180, depth: 12 }, 'coach')
    thinking.value = false
    if (!alive || game.result) return
    const was = await before
    if (was?.lines?.length && after?.lines?.length) {
      const loss = was.lines[0].score + after.lines[0].score
      if (loss > 230 && was.lines[0].score > -450 && was.lines[0].move !== toUci(mv)) { warn.value = { loss }; arrows.value = [{ from: after.lines[0].move.slice(0, 2), to: after.lines[0].move.slice(2, 4), kind: 'note' }]; return }
    }
  }
  reply()
}
let best = null
function prepare () {
  best = null
  if (settings.coach && vsBot.value && !game.clock && !drill.value && myTurn.value) best = think({ fen: chess.value.fen(), time: 260, depth: 12 }, 'coach')
}
const keepWarned = () => { warn.value = null; arrows.value = []; reply() }
function takeWarned () { warn.value = null; game.aided = true; undo(1); prepare() }

function bookMove () {
  if (game.fen || game.moves.length > 9) return null
  const fits = OPENINGS.filter(o => bot.value.book.includes(o.id) && game.moves.every((m, i) => o.moves[i] === m) && o.moves[game.moves.length])
  return fits.length && Math.random() < 0.9 ? fits[Math.floor(Math.random() * fits.length)].moves[game.moves.length] : null
}
async function reply () {
  if (game.result || !vsBot.value || turn.value === game.color) return
  thinking.value = true
  const t0 = Date.now(), n = game.moves.length
  const san = bookMove()
  const uci = san ? null : await botMove({ bot: drill.value ? MASTER : bot.value, fen: game.fen || START_FEN, moves: uciMoves(), ease: game.ease || 0 })
  const wait = Math.max(0, 450 + Math.random() * 500 - (Date.now() - t0))
  await new Promise(resolve => setTimeout(resolve, wait))
  if (!alive || game.result || game.moves.length !== n) { thinking.value = false; return }
  thinking.value = false
  commit(san || (typeof uci === 'string' ? fromUci(uci) : chess.value.moves()[0]))
  if (!game.result) {
    if (chess.value.inCheck()) line.value = tx(bot.value.say.check)
    else if (game.moves.length > 4) line.value = ''
    prepare()
  }
}
function undo (n) {
  for (let i = 0; i < n && game.moves.length; i++) { chess.value.undo(); game.moves.pop() }
  view.value = game.moves.length; arrows.value = []
}
function takeback () {
  if (warn.value) return takeWarned()
  if (!vsBot.value) return undo(1)
  game.aided = true; undo(turn.value === game.color ? 2 : 1)
  if (turn.value !== game.color) reply(); else prepare()
}
async function hint () {
  busyHint.value = true; game.aided = true
  const r = await think({ fen: chess.value.fen(), time: 700 })
  busyHint.value = false
  if (r?.best && myTurn.value) { view.value = game.moves.length; arrows.value = [{ from: r.best.slice(0, 2), to: r.best.slice(2, 4), kind: 'best' }] }
}

/* endings */
const iWon = computed(() => game.result && (vsBot.value ? game.result.winner === game.color : !!game.result.winner))
const passed = computed(() => drill.value && game.result && (iWon.value || (drill.value.goal === 'draw' && !game.result.winner)))
const headline = computed(() => {
  const r = game.result
  if (!r.winner) return t('game.isDraw')
  if (!vsBot.value) return t(r.winner === 'w' ? 'game.whiteWins' : 'game.blackWins')
  return t(iWon.value ? 'game.youWin' : 'game.youLose')
})
function end (winner, reason) {
  if (game.result) return
  game.result = { winner, reason }; warn.value = null; saveClock()
  setTimeout(() => play(winner && vsBot.value && winner !== game.color ? 'bad' : 'end', settings.sound), 250)
  if (vsBot.value && !drill.value) line.value = tx(bot.value.say[!winner ? 'draw' : winner === game.color ? 'loss' : 'win'])
  if (game.counted) return
  game.counted = true
  if (drill.value) { if (passed.value) progress.endgamePassed(drill.value.id) } else if (vsBot.value && game.moves.length > 1) {
    const result = !winner ? 'draw' : winner === game.color ? 'win' : 'loss'
    progress.gameResult({ bot: bot.value, color: game.color, result, rec: { bot: game.bot, color: game.color, result, reason, date: today(), moves: [...game.moves] } })
  }
}
const ask = (title, message, ok) => $q.dialog({ title, message, cancel: { flat: true, noCaps: true, label: t('common.cancel') }, ok: { noCaps: true, unelevated: true, label: ok } })
const resign = () => ask(t('game.resign'), t('game.resignAsk'), t('game.resignYes')).onOk(() => end(vsBot.value ? (game.color === 'w' ? 'b' : 'w') : (turn.value === 'w' ? 'b' : 'w'), 'resign'))
async function offerDraw () {
  if (!vsBot.value) return ask(t('game.draw'), t('game.drawAsk'), t('game.drawYes')).onOk(() => end(null, 'agreed'))
  busyHint.value = true
  const r = await think({ fen: chess.value.fen(), time: 400 })
  busyHint.value = false
  if (game.result || !r?.lines?.length) return
  const mine = turn.value === game.color ? r.lines[0].score : -r.lines[0].score
  if (mine > 60 || (Math.abs(mine) < 45 && game.moves.length > 40)) end(null, 'agreed')
  else line.value = t('game.noDraw')
}
function rematch () {
  const { mode, bot: b, drill: d, fen, clock, ease, ret } = game
  const color = d ? game.color : game.color === 'w' && mode !== 'friend' ? 'b' : 'w'
  game.start({ mode, bot: b, drill: d, fen, ease, ret, color, minutes: clock ? clock.base / 60e3 : 0, inc: clock ? clock.inc / 1000 : 0 })
  begin()
}
function begin () {
  chess.value = replay(game.fen, game.moves); view.value = game.moves.length; warn.value = null; arrows.value = []; flipped.value = false
  live.value = { w: game.clock?.w ?? null, b: game.clock?.b ?? null }; since = Date.now()
  if (!game.moves.length) { resetEngine(); line.value = drill.value ? tx(drill.value.tip) : bot.value ? tx(bot.value.say.start) : '' }
  if (!game.result && vsBot.value) turn.value === game.color ? prepare() : reply()
}
const onKey = (e) => { if (e.target.closest?.('.cb__grid, input')) return; if (e.key === 'ArrowLeft' && view.value) view.value--; if (e.key === 'ArrowRight' && view.value < game.moves.length) view.value++ }
watch(view, () => { if (view.value !== game.moves.length) arrows.value = [] })
onMounted(() => { if (game.active) { begin(); tick = setInterval(pump, 100); window.addEventListener('keydown', onKey) } })
onBeforeUnmount(() => { alive = false; clearInterval(tick); saveClock(); window.removeEventListener('keydown', onKey) })
</script>

<style lang="scss">
.gm { @media (max-width: 899px) { padding-top: 4px; } }
.gm__board { display: grid; gap: 6px; > * { min-width: 0; } }
.gm__side { gap: 14px; align-content: start; }
.gm__say { margin: 0; padding: 10px 14px; background: var(--paper); border-radius: 3px 12px 12px 12px; box-shadow: 0 0 0 1px var(--rule); font: 500 1.05rem/1.45 var(--read); justify-self: start; }
.gm__result h2 { margin-bottom: 4px; }
.gm__tools {
  display: flex; gap: 4px; button { flex: 1; min-width: 0; min-height: 58px; border: 0; background: none; color: inherit; border-radius: 8px; display: grid; justify-items: center; align-content: center; gap: 3px; font: 600 .9rem/1 'Sofia Sans Variable', sans-serif; cursor: pointer; .q-icon { font-size: 25px; } &:hover { background: var(--paper); } &:disabled { opacity: .35; cursor: default; } }
}

@media (max-width: 899px) { .gm__moves .ml { max-height: 148px; } }
</style>
