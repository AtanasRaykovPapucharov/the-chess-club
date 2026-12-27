import { defineBoot } from '#q-app'
import { useSettings } from '@/stores/settings'
import { useProgress } from '@/stores/progress'

export default defineBoot(({ store }) => {
  useSettings(store).apply()
  const progress = useProgress(store)
  progress.openDay()
  document.addEventListener('visibilitychange', () => { if (!document.hidden) progress.openDay() })
})
