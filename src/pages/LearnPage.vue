<template>
  <q-page class="page">
    <h1>{{ t('learn.title') }}</h1>
    <p class="lead">{{ t('learn.lead', { n: LESSONS.length }) }}</p>
    <div class="btns lr__quick">
      <router-link v-if="nextLesson" :to="'/learn/' + nextLesson.id" class="btn"><q-icon :name="ico.start" />{{ tx(nextLesson.title) }}</router-link>
      <router-link to="/openings" class="btn btn--line"><q-icon :name="ico.explore" />{{ t('openings.title') }}</router-link>
      <router-link to="/glossary" class="btn btn--line"><q-icon :name="ico.dict" />{{ t('glossary.title') }}</router-link>
    </div>
    <div class="lr__cats">
      <section v-for="c in CATS" :key="c.id">
        <div class="row-between home__h"><h2>{{ tx(c) }}</h2><span class="muted num">{{ count(c.id) }}</span></div>
        <ul class="rows">
          <li v-for="l in LESSONS.filter(x => x.cat === c.id)" :key="l.id"><router-link :to="'/learn/' + l.id" class="rowlink">
            <span class="grow"><b>{{ tx(l.title) }}</b></span>
            <q-icon v-if="progress.lessons[l.id]" :name="ico.check" size="24px" style="color: var(--green)" /><q-icon v-else :name="ico.next" size="24px" class="muted" />
          </router-link></li>
        </ul>
      </section>
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { CATS, LESSONS } from '@/data/guide'
import { ico } from '@/utils/icons'
import { useTx } from '@/utils/useTx'
import { useProgress } from '@/stores/progress'
const { t, tx } = useTx()
const progress = useProgress()
const nextLesson = computed(() => LESSONS.find(l => !progress.lessons[l.id]))
const count = (id) => { const x = LESSONS.filter(l => l.cat === id); return `${x.filter(l => progress.lessons[l.id]).length} / ${x.length}` }
</script>

<style lang="scss">
.lr__quick { margin: 18px 0 30px; }
.lr__cats { columns: 1; column-gap: 48px; @media (min-width: 900px) { columns: 2; } section { break-inside: avoid; margin-bottom: 32px; } .rowlink { min-height: 50px; } }
</style>
