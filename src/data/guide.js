import first, { CATS } from './guide1.js'
import second from './guide2.js'

export { CATS }
export const LESSONS = [...first, ...second]
export const lessonById = Object.fromEntries(LESSONS.map(l => [l.id, l]))
