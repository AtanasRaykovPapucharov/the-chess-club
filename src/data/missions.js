import { LESSONS } from './guide.js'
import { ENDGAMES } from './endgames.js'

const basics = LESSONS.filter(l => l.cat === 'basics')
const M = (id, bg, en, target, value, xp, to) => ({ id, name: { bg, en }, target, value, xp, to })
const wins = (s, ...ids) => ids.filter(i => s.beaten[i]).length

/** Long missions. `value` reads the progress store, so they fill up by playing normally. */
export const MISSIONS = [
  M('basics', 'Научи всички първи стъпки', 'Learn all the first steps', basics.length, s => basics.filter(l => s.lessons[l.id]).length, 80, '/learn'),
  M('guide', 'Прочети цялото ръководство', 'Read the whole guide', LESSONS.length, s => Object.keys(s.lessons).length, 200, '/learn'),
  M('solve25', 'Реши 25 задачи', 'Solve 25 puzzles', 25, s => s.stats.solved, 60, '/puzzles'),
  M('solve100', 'Реши 100 задачи', 'Solve 100 puzzles', 100, s => s.stats.solved, 160, '/puzzles'),
  M('rush', 'Стигни 12 в блиц серия', 'Reach 12 in a puzzle rush', 12, s => s.stats.rushBest, 90, '/puzzles/rush'),
  M('dani', 'Победи Дани и леля Веска', 'Beat Dani and Aunt Veska', 2, s => wins(s, 'dani', 'veska'), 50, '/play'),
  M('friends', 'Победи Калин и Мира', 'Beat Kalin and Mira', 2, s => wins(s, 'kalin', 'mira'), 100, '/play'),
  M('gambit', 'Победи Оги и Вики от „Гамбит“', 'Beat Ogi and Viki from Gambit', 2, s => wins(s, 'ogi', 'viki'), 180, '/play'),
  M('elders', 'Победи Виктор и бай Стоян', 'Beat Viktor and Bai Stoyan', 2, s => wins(s, 'viktor', 'stoyan'), 320, '/play'),
  M('black', 'Спечели 3 партии с черните', 'Win 3 games as Black', 3, s => s.stats.blackWins, 80, '/play'),
  M('review', 'Разгледай 5 свои партии с анализ', 'Review 5 of your games', 5, s => s.stats.reviews, 80, '/profile'),
  M('story', 'Стигни до края на историята', 'Reach the end of the story', 1, s => Math.min(1, s.endings.length), 120, '/story'),
  M('sealed', 'Намери запечатания ход сам', 'Find the sealed move on your own', 1, s => s.stats.sealed, 100, '/story'),
  M('endings', 'Открий и петте финала', 'Discover all five endings', 5, s => s.endings.length, 250, '/story'),
  M('endgames', 'Издържи всички упражнения по ендшпил', 'Pass every endgame drill', ENDGAMES.length, s => Object.keys(s.endgames).length, 180, '/tools/endgames'),
  M('knight', 'Обиколи дъската 6×6 с коня', 'Tour the 6×6 board with the knight', 1, s => s.stats.tour6, 90, '/tools/knight'),
  M('coords', 'Намери 20 полета за 30 секунди', 'Find 20 squares in 30 seconds', 20, s => s.stats.coordsBest, 80, '/tools/coordinates'),
  M('streak', 'Седем поредни дни в клуба', 'Seven days in a row at the club', 7, s => s.streak.best, 150, '/')
]

/** Pool for the three daily tasks. `event` is matched against progress.track(). */
export const DAILY = [
  { id: 'p5', event: 'solve', target: 5, xp: 25, to: '/puzzles/train', bg: 'Реши 5 задачи', en: 'Solve 5 puzzles' },
  { id: 'p3clean', event: 'solveClean', target: 3, xp: 25, to: '/puzzles/train', bg: 'Реши 3 задачи без грешка и подсказка', en: 'Solve 3 puzzles with no mistakes or hints' },
  { id: 'g1', event: 'game', target: 1, xp: 20, to: '/play', bg: 'Изиграй една партия докрай', en: 'Play one game to the end' },
  { id: 'w1', event: 'win', target: 1, xp: 30, to: '/play', bg: 'Победи някого от клуба', en: 'Beat someone from the club' },
  { id: 'black', event: 'gameBlack', target: 1, xp: 25, to: '/play', bg: 'Изиграй партия с черните', en: 'Play a game as Black' },
  { id: 'l1', event: 'lesson', target: 1, xp: 15, to: '/learn', bg: 'Прочети един урок', en: 'Read one lesson' },
  { id: 'c10', event: 'coords', target: 10, best: true, xp: 20, to: '/tools/coordinates', bg: 'Намери 10 полета за 30 секунди', en: 'Find 10 squares in 30 seconds' },
  { id: 'r6', event: 'rush', target: 6, best: true, xp: 25, to: '/puzzles/rush', bg: 'Стигни 6 в блиц серия', en: 'Reach 6 in a puzzle rush' },
  { id: 'eg', event: 'endgame', target: 1, xp: 25, to: '/tools/endgames', bg: 'Премини едно упражнение по ендшпил', en: 'Pass one endgame drill' },
  { id: 'rv', event: 'review', target: 1, xp: 20, to: '/profile', bg: 'Разгледай една своя партия', en: 'Review one of your games' },
  { id: 'op', event: 'opening', target: 1, xp: 15, to: '/openings', bg: 'Изиграй един дебют докрай', en: 'Play through one opening' }
]

export const RANKS = [
  { id: 'p', xp: 0, bg: 'Пешка', en: 'Pawn' },
  { id: 'n', xp: 150, bg: 'Кон', en: 'Knight' },
  { id: 'b', xp: 450, bg: 'Офицер', en: 'Bishop' },
  { id: 'r', xp: 1000, bg: 'Топ', en: 'Rook' },
  { id: 'q', xp: 2000, bg: 'Дама', en: 'Queen' },
  { id: 'k', xp: 3500, bg: 'Цар', en: 'King' }
]
