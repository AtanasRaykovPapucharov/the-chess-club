<template>
  <q-page class="page rd">
    <article :key="story.node" class="sheet rd__sheet">
      <ChapterPlate v-if="page.plate" :name="page.plate" />
      <div class="rd__in">
        <header class="rd__head">
          <span>{{ t('story.chapter', { n: page.ch }) }}</span>
          <h1 v-if="first">{{ tx(chapter) }}</h1>
          <span v-else class="muted">{{ tx(chapter) }}</span>
        </header>

        <div class="rd__text"><p v-for="(p, i) in paragraphs" :key="i">{{ p }}</p></div>

        <PuzzleSolver v-if="page.puzzle" :puzzle="page.puzzle" @done="onPuzzle">
          <template #done><button class="btn btn--wide" type="button" @click="story.resolve(outcome); top()">{{ t('story.goOn') }}</button></template>
        </PuzzleSolver>
        <button v-if="page.puzzle && !outcome" class="rd__skip" type="button" @click="story.resolve('failed'); top()">{{ t('story.skipPuzzle') }}</button>

        <div v-else-if="page.match" class="rd__match">
          <div class="rd__vs"><PersonFace :id="page.match.bot" :size="68" /><div><h3>{{ tx(botById[page.match.bot].name) }}</h3><span class="muted">{{ t(page.match.color === 'w' ? 'game.youWhite' : 'game.youBlack') }}</span></div></div>
          <span class="label">{{ t('story.howStrong') }}</span>
          <div class="seg"><button v-for="i in [2, 1, 0]" :key="i" type="button" :aria-pressed="story.ease === i" @click="story.ease = i">{{ t('story.ease.' + i) }}</button></div>
          <button class="btn btn--wide" type="button" @click="startMatch"><q-icon :name="ico.play" />{{ resumable ? t('story.resume') : t('story.sitDown') }}</button>
          <button class="btn btn--line btn--wide" type="button" @click="fate"><q-icon :name="ico.dice" />{{ t('story.fate') }}</button>
        </div>

        <div v-else-if="page.ending" class="rd__end">
          <h2>{{ t('story.endingIs', { name: tx(ending) }) }}</h2>
          <p>{{ t('story.endingCount', { n: progress.endings.length }) }}</p>
          <div class="btns">
            <button class="btn" type="button" @click="story.restart(); top()"><q-icon :name="ico.restart" />{{ t('story.another') }}</button>
            <router-link class="btn btn--line" to="/story">{{ t('story.seeSheet') }}</router-link>
          </div>
        </div>

        <nav v-else class="rd__choices" :aria-label="t('story.yourMove')">
          <button v-for="c in story.choices" :key="c.key" type="button" @click="story.choose(c); top()">
            <span>{{ tx(c.t).replaceAll('{name}', name) }}</span><q-icon :name="ico.next" />
          </button>
        </nav>
      </div>
    </article>
    <p class="rd__foot muted">{{ t('story.saved') }}</p>
  </q-page>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import ChapterPlate from '@/components/ChapterPlate.vue'
import PersonFace from '@/components/PersonFace.vue'
import PuzzleSolver from '@/components/PuzzleSolver.vue'
import { botById } from '@/data/bots'
import { CHAPTERS, ENDINGS } from '@/data/story'
import { ico } from '@/utils/icons'
import { useTx } from '@/utils/useTx'
import { useSettings } from '@/stores/settings'
import { useProgress } from '@/stores/progress'
import { useStory } from '@/stores/story'
import { useGame } from '@/stores/game'

const { t, tx } = useTx()
const router = useRouter()
const story = useStory(), settings = useSettings(), game = useGame(), progress = useProgress()
story.started = true

const page = computed(() => story.page)
const chapter = computed(() => CHAPTERS[page.value.ch - 1])
const first = computed(() => !!page.value.plate && !page.value.ending && !story.log.some(l => l.ch === page.value.ch && l.node !== page.value.id))
const name = computed(() => settings.name || t('home.you'))
const paragraphs = computed(() => tx(story.text).replaceAll('{name}', name.value).split('\n\n'))
const ending = computed(() => ENDINGS.find(e => e.id === page.value.ending))
const outcome = ref(null)
watch(() => story.node, () => { outcome.value = null })
const onPuzzle = ({ solved }) => { outcome.value = solved ? 'solved' : 'failed' }
const top = () => window.scrollTo({ top: 0 })

const mine = computed(() => game.active && game.mode === 'story' && game.ret === '/story/read' && game.node === story.node)
const resumable = computed(() => mine.value && !game.result)
function startMatch () {
  if (!resumable.value) game.start({ mode: 'story', node: story.node, bot: page.value.match.bot, color: page.value.match.color, ease: story.ease, ret: '/story/read' })
  router.push('/game')
}
function fate () {
  const r = Math.random()
  story.resolve(r < 0.4 ? 'win' : r < 0.65 ? 'draw' : 'loss'); top()
}
// Coming back from a finished story game: turn its result into the next page.
if (mine.value && game.result) {
  const w = game.result.winner
  story.resolve(!w ? 'draw' : w === game.color ? 'win' : 'loss')
  game.clear()
}
</script>

<style lang="scss">
.rd { max-width: 760px; }
.rd__sheet { padding: 0; animation: turn .28s ease-out; transform-origin: 0 50%; }
@keyframes turn { from { transform: translateX(14px); opacity: 0; } }
.rd__in { padding: 20px 18px 24px; display: grid; gap: 20px; > * { min-width: 0; } @media (min-width: 600px) { padding: 28px 44px 40px; } }
.rd__head { font-weight: 700; display: flex; flex-wrap: wrap; column-gap: 10px; h1 { width: 100%; margin-top: 8px; } .muted { font-weight: 500; } }
.rd__text { font: 400 1.14rem/1.68 var(--read); p { margin: 0 0 1em; white-space: pre-line; max-width: 62ch; hyphens: auto; } p:last-child { margin: 0; } }
.rd__choices { display: grid; border-top: 2px solid var(--ink); margin-top: 4px;
  button { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 60px; padding: 13px 6px; border: 0; border-bottom: 1px solid var(--rule); background: none; color: var(--blue-text); font: 700 1.12rem/1.35 'Sofia Sans Variable', sans-serif; text-align: left; cursor: pointer; .q-icon { flex: none; font-size: 1.5rem; } &:hover { background: var(--soft); } }
}
.rd__match { display: grid; gap: 12px; padding-top: 18px; border-top: 2px solid var(--ink); .label { margin: 0; } .seg { margin-bottom: 6px; } }
.rd__vs { display: flex; align-items: center; gap: 14px; }
.rd__skip { border: 0; background: none; color: var(--ink-2); text-decoration: underline; font: 500 1rem 'Sofia Sans Variable'; min-height: 44px; justify-self: start; padding: 0; cursor: pointer; }
.rd__end { border-top: 2px solid var(--ink); padding-top: 18px; }
.rd__foot { text-align: center; margin: 14px 0 0; font-size: .92rem; }
</style>
