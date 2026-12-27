const page = (path, name, load, meta) => ({ path, name, component: load, meta })

export default [
  {
    path: '/', component: () => import('@/layouts/ClubLayout.vue'),
    children: [
      page('', 'home', () => import('@/pages/HomePage.vue'), { tab: 'home' }),
      page('story', 'story', () => import('@/pages/StoryPage.vue'), { tab: 'story' }),
      page('story/read', 'read', () => import('@/pages/StoryRead.vue'), { tab: 'story', back: '/story' }),
      page('play', 'play', () => import('@/pages/PlayPage.vue'), { tab: 'play' }),
      page('game', 'game', () => import('@/pages/GamePage.vue'), { tab: 'play', back: '/play', focus: true }),
      page('review/:i', 'review', () => import('@/pages/ReviewPage.vue'), { tab: 'play', back: '/profile' }),
      page('puzzles', 'puzzles', () => import('@/pages/PuzzlesPage.vue'), { tab: 'puzzles' }),
      page('puzzles/rush', 'rush', () => import('@/pages/RushPage.vue'), { tab: 'puzzles', back: '/puzzles' }),
      page('puzzles/:mode', 'puzzle', () => import('@/pages/PuzzlePage.vue'), { tab: 'puzzles', back: '/puzzles' }),
      page('learn', 'learn', () => import('@/pages/LearnPage.vue'), { tab: 'learn' }),
      page('learn/:id', 'lesson', () => import('@/pages/LessonPage.vue'), { tab: 'learn', back: '/learn' }),
      page('openings', 'openings', () => import('@/pages/OpeningsPage.vue'), { tab: 'learn', back: '/learn' }),
      page('openings/:id', 'opening', () => import('@/pages/OpeningPage.vue'), { tab: 'learn', back: '/openings' }),
      page('glossary', 'glossary', () => import('@/pages/GlossaryPage.vue'), { tab: 'learn', back: '/learn' }),
      page('tools', 'tools', () => import('@/pages/ToolsPage.vue'), { tab: 'tools' }),
      page('tools/analysis', 'analysis', () => import('@/pages/tools/AnalysisTool.vue'), { tab: 'tools', back: '/tools' }),
      page('tools/coordinates', 'coordinates', () => import('@/pages/tools/CoordinatesTool.vue'), { tab: 'tools', back: '/tools' }),
      page('tools/knight', 'knight', () => import('@/pages/tools/KnightTool.vue'), { tab: 'tools', back: '/tools' }),
      page('tools/endgames', 'endgames', () => import('@/pages/tools/EndgamesTool.vue'), { tab: 'tools', back: '/tools' }),
      page('tools/elo', 'elo', () => import('@/pages/tools/EloTool.vue'), { tab: 'tools', back: '/tools' }),
      page('tools/tournament', 'tournament', () => import('@/pages/tools/TournamentTool.vue'), { tab: 'tools', back: '/tools' }),
      page('missions', 'missions', () => import('@/pages/MissionsPage.vue'), { tab: 'home', back: '/' }),
      page('profile', 'profile', () => import('@/pages/ProfilePage.vue'), { tab: 'profile', back: '/' }),
      page(':rest(.*)*', 'lost', () => import('@/pages/LostPage.vue'), { back: '/' })
    ]
  },
  page('/clock', 'clock', () => import('@/pages/tools/ClockTool.vue'))
]
