import part1 from './part1.js'
import part2, { teamScore } from './part2.js'

export { teamScore }
export const START = 'door'
export const NODES = Object.fromEntries([...part1, ...part2].map(x => [x.id, x]))

export const CHAPTERS = [
  { n: 1, bg: 'Вратата в мазето', en: 'The basement door' },
  { n: 2, bg: 'Първа партия', en: 'First game' },
  { n: 3, bg: 'Масата под стъклото', en: 'The table under the glass' },
  { n: 4, bg: 'Писмо от общината', en: 'A letter from the town hall' },
  { n: 5, bg: 'Три седмици', en: 'Three weeks' },
  { n: 6, bg: 'Момичето от „Гамбит“', en: 'The girl from Gambit' },
  { n: 7, bg: 'Пукнатината', en: 'The crack' },
  { n: 8, bg: 'Купата на Речен', en: 'The Rechen Cup' },
  { n: 9, bg: 'Финалът', en: 'The final' },
  { n: 10, bg: 'Запечатаният ход', en: 'The sealed move' }
]

export const ENDINGS = [
  { id: 'draw', bg: 'Реми', en: 'A draw', hint: { bg: 'Някой трябва да разбере за плика.', en: 'Someone has to hear about the envelope.' } },
  { id: 'cup', bg: 'Купата', en: 'The cup', hint: { bg: 'Спечели финала, но остави един въпрос без отговор.', en: 'Win the final but leave one question unanswered.' } },
  { id: 'open', bg: 'Отворена врата', en: 'An open door', hint: { bg: 'Загуби купата, но не и приятелите си.', en: 'Lose the cup but not your friends.' } },
  { id: 'park', bg: 'Дъската в парка', en: 'The board in the park', hint: { bg: 'Какво остава, ако изгубиш почти всичко?', en: 'What is left if you lose nearly everything?' } },
  { id: 'academy', bg: 'Другият отбор', en: 'The other team', hint: { bg: 'Има и друг телефонен номер.', en: 'There is another phone number.' } }
]
