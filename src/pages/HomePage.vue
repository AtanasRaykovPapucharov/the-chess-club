<template>
  <q-page class="page home">
    <div class="home__grid">
      <div class="stack">
        <div class="isolate">
          <section class="sheet sheet--pad home__hero">
            <ChapterPlate :name="plate" class="home__plate" />
            <div class="home__body">
              <dl class="home__fields">
                <div><dt>{{ t('home.player') }}</dt><dd>
                  <input v-model.trim="settings.name" maxlength="18" :placeholder="t('home.yourName')" :aria-label="t('home.player')">
                </dd></div>
                <div><dt>{{ t('home.date') }}</dt><dd class="num">{{ date }}</dd></div>
              </dl>
              <h1>{{ story.started ? tx(chapter) : 'The Chess Club' }}</h1>
              <p class="home__quote">{{ excerpt }}</p>
              <router-link :to="story.finished ? '/story' : '/story/read'" class="btn btn--wide">
                <q-icon :name="ico.story" />{{ story.finished ? t('home.storyDone') : story.started ? t('home.continue') : t('home.begin') }}
              </router-link>
            </div>
          </section>
        </div>

        <section>
          <h2 class="home__h">{{ t('home.free') }}</h2>
          <div class="home__bots">
            <button v-for="b in BOTS" :key="b.id" type="button" @click="quick(b)">
              <PersonFace :id="b.id" :size="76" /><b>{{ tx(b.name) }}</b><span class="num muted">≈ {{ b.elo }}</span>
            </button>
          </div>
        </section>
      </div>

      <div class="stack home__side">
        <section>
          <div class="row-between home__h">
            <h2>{{ t('home.today') }}</h2>
            <span class="chip chip--yellow" :title="t('home.streakTitle')"><q-icon :name="ico.fire" size="18px" /><span class="num">{{ t('home.streak', { n: progress.streakAlive ? progress.streak.count : 0 }) }}</span></span>
          </div>
          <ul class="rows">
            <li><router-link to="/puzzles/daily" class="rowlink">
              <span class="box" :class="{ 'box--done': progress.day.puzzle }"><q-icon v-if="progress.day.puzzle" :name="ico.check" /><q-icon v-else :name="ico.puzzle" size="20px" /></span>
              <span class="grow"><b>{{ t('home.dailyPuzzle') }}</b><br><span class="muted">{{ progress.day.puzzle ? t('home.comeBack') : t('home.dailyPuzzleSub') }}</span></span>
              <span class="num muted">+30</span>
            </router-link></li>
            <li v-for="d in progress.dailyTasks" :key="d.id"><router-link :to="d.to" class="rowlink">
              <span class="box" :class="{ 'box--done': d.done }"><q-icon v-if="d.done" :name="ico.check" /><template v-else>{{ d.count }}</template></span>
              <span class="grow"><b>{{ tx(d) }}</b><br v-if="!d.done && d.target > 1"><span v-if="!d.done && d.target > 1" class="muted num">{{ d.count }} / {{ d.target }}</span></span>
              <span class="num muted">+{{ d.xp }}</span>
            </router-link></li>
          </ul>
        </section>

        <section>
          <div class="row-between home__h">
            <h2>{{ t('nav.missions') }}</h2>
            <router-link to="/missions">{{ t('home.allMissions') }}</router-link>
          </div>
          <ul class="rows">
            <li v-for="m in nextMissions" :key="m.id">
              <div class="rowlink home__mission">
                <span class="grow"><b>{{ tx(m.name) }}</b><span class="bar" :class="{ 'bar--done': m.ready }"><i :style="{ width: m.count / m.target * 100 + '%' }" /></span></span>
                <button v-if="m.ready" class="btn btn--sm btn--yellow" type="button" @click="progress.claim(m.id)">{{ t('missions.claim', { xp: m.xp }) }}</button>
                <router-link v-else :to="m.to" class="iconbtn" :aria-label="tx(m.name)"><q-icon :name="ico.next" /></router-link>
              </div>
            </li>
          </ul>
        </section>

        <router-link to="/profile" class="home__rank">
          <span class="home__rankpiece"><ChessPiece :type="progress.rank.id" color="w" /></span>
          <span class="grow"><b>{{ tx(progress.rank) }}</b><span class="bar"><i :style="{ width: progress.rankProgress * 100 + '%' }" /></span>
            <span class="muted num">{{ progress.nextRank ? t('profile.toNext', { xp: progress.nextRank.xp - progress.xp, rank: tx(progress.nextRank) }) : t('profile.top') }}</span></span>
        </router-link>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import ChapterPlate from '@/components/ChapterPlate.vue'
import ChessPiece from '@/components/ChessPiece.vue'
import PersonFace from '@/components/PersonFace.vue'
import { BOTS } from '@/data/bots'
import { CHAPTERS, NODES, START } from '@/data/story'
import { ico } from '@/utils/icons'
import { useTx } from '@/utils/useTx'
import { useSettings } from '@/stores/settings'
import { useProgress } from '@/stores/progress'
import { useStory } from '@/stores/story'

const { t, tx, locale } = useTx()
const router = useRouter()
const settings = useSettings(), progress = useProgress(), story = useStory()

const chapter = computed(() => CHAPTERS[story.page.ch - 1])
const plate = computed(() => {
  const all = Object.values(NODES), own = story.page.plate
  return own || all.filter(n => n.ch === story.page.ch && n.plate)[0]?.plate || 'door'
})
const excerpt = computed(() => tx(story.started ? story.page.text : NODES[START].text).split('\n\n')[story.started ? 0 : 1].replaceAll('{name}', settings.name || t('home.you')))
const date = computed(() => new Intl.DateTimeFormat(locale.value === 'bg' ? 'bg-BG' : 'en-GB', { day: 'numeric', month: 'long' }).format(new Date()))
const nextMissions = computed(() => progress.missions.filter(m => !m.claimed).sort((a, b) => b.ready - a.ready || b.count / b.target - a.count / a.target).slice(0, 3))
const quick = (b) => router.push({ path: '/play', query: { with: b.id } })
</script>

<style lang="scss">
.home__grid { display: grid; gap: 30px; > * { min-width: 0; align-content: start; } @media (min-width: 900px) { grid-template-columns: minmax(0, 1.25fr) minmax(300px, 1fr); gap: 44px; } }
.home .stack { gap: 30px; }
.home__hero { padding: 0; }
.home__plate { max-height: 210px; object-fit: cover; }
.home__body { padding: 14px 18px 20px; @media (min-width: 600px) { padding: 18px 26px 26px; } h1 { margin: 18px 0 10px; } }
.home__fields {
  display: flex; gap: 18px; margin: 0; > div { flex: 1; min-width: 0; display: flex; align-items: baseline; gap: 8px; border-bottom: 1.5px dotted var(--ink-2); }
  dt { color: var(--ink-2); font-size: .92rem; } dd { margin: 0; flex: 1; min-width: 0; font: italic 500 1.05rem/1.8 var(--read); color: var(--blue-text); white-space: nowrap; }
  input { width: 100%; border: 0; background: none; font: inherit; color: inherit; padding: 0; &::placeholder { color: var(--ink-2); opacity: .8; } &:focus { outline: none; } }
  > div:focus-within { border-bottom-color: var(--blue); border-bottom-style: solid; }
}
.home__quote { font: 400 1.06rem/1.6 var(--read); margin-bottom: 18px; display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
.home__bots {
  display: flex; gap: 6px; overflow-x: auto; margin: 0 -16px; padding: 2px 16px 8px; scrollbar-width: none; scroll-snap-type: x proximity; &::-webkit-scrollbar { display: none; }
  button { flex: none; width: 92px; scroll-snap-align: start; scroll-margin-left: 16px; display: grid; justify-items: center; gap: 2px; padding: 6px 2px; border: 0; background: none; color: inherit; font: inherit; line-height: 1.25; cursor: pointer; border-radius: 8px; .face { margin-bottom: 5px; } &:hover { background: var(--soft); } }
  @media (min-width: 900px) { flex-wrap: wrap; margin: 0; padding: 0; gap: 8px; button { width: calc(25% - 6px); } }
}
.home__mission { cursor: default; &:hover { background: none; } .bar { margin-top: 7px; } }
.home__rank { display: flex; align-items: center; gap: 14px; color: inherit; text-decoration: none; .grow { flex: 1; min-width: 0; display: grid; gap: 5px; } b { font: 800 1.5rem/1 var(--head); } }
.home__rankpiece { width: 58px; flex: none; }
</style>
