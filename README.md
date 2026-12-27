# The Chess Club

Книга-игра за шах, приятелство и един запечатан ход. Quasar (Vue 3) + Pinia + vue-i18n, само на български и английски.
A chess gamebook about friendship and one sealed move, in Bulgarian and English only.

## Старт

```bash
npm install
npm run dev      # локално
npm test         # проверява двигателя и цялото съдържание
npm run build    # PWA в dist/pwa
```

Нужен е Node 22.22 или по-нов.

## Vercel

Конфигурацията е в `vercel.js` (програмният вариант на `vercel.json`). Не добавяй `vercel.json` до нея: Vercel приема само един конфигурационен файл.

```bash
npx vercel          # пробно качване
npx vercel --prod   # публично
```

Или свържи хранилището във Vercel. Команда за билд, папка, пренасочвания и кеш идват от `vercel.js`.

## Какво има вътре

| Част | Къде |
| --- | --- |
| История: 10 глави, 64 страници, 5 финала | `src/data/story/` |
| Ръководство: 42 урока | `src/data/guide1.js`, `guide2.js` |
| Дебюти, ендшпили, речник | `src/data/openings.js`, `endgames.js`, `glossary.js` |
| Задачи | `src/data/puzzles.json` |
| Ботове (сила и характер) | `src/data/bots.js` |
| Мисии и дневни задачи | `src/data/missions.js` |
| Шахматен двигател (Web Worker) | `src/engine/` |
| Състояние (Pinia, пази се в localStorage) | `src/stores/` |
| Текстове на интерфейса | `src/i18n/bg.js`, `en.js` |
| Цветове и шрифтове | `src/css/app.scss` |

## Как се добавя

**Страница в историята.** В `src/data/story/part1.js` или `part2.js`:

```js
n('id', 3, `Текст на български`, `English text`, [
  c('Избор', 'Choice', 'следващо-id', { courage: 1, mira: 1, set: 'флаг' })
])
```

Вместо избори страницата може да има `puzzle` (с `solved` и `failed`) или `match` (с `win`, `draw`, `loss`).

**Урок.** `L(id, раздел, заглавие bg, en, текст bg, en, { fen, arrows, marks, try, stars })`.

**Текст в интерфейса.** Добави ключа и в `bg.js`, и в `en.js`.

След промяна пусни `npm test`. Той намира липсващ превод, прекъсната връзка в историята, непозволен ход, грешно решение и финал, до който не се стига.

## Бележки

- Няма сървър и акаунти. Напредъкът е в браузъра; от „Профил“ се сваля и зарежда копие.
- Рейтингите на ботовете са ориентир за сравнение между тях, не официално Ело.
- Фигурите, портретите и илюстрациите са нарисувани за проекта като SVG.
- Позицията със запечатания ход е класическият етюд на Барбие и Сааведра (1895).
- Библиотеки: chess.js (BSD-2) за правилата, Sofia Sans и Literata (OFL) за текста.
