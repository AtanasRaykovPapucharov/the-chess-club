/**
 * Club members you can play. Strength comes from three dials:
 *  depth: how far the shallow scorer looks; noise: how often good moves are misjudged (centipawns);
 *  time: when set, the full search is used instead (milliseconds).
 * style adds small bonuses, so opponents feel different at the same level.
 * Ratings are approximate and only meant for comparing club members with each other.
 */
export const BOTS = [
  { id: 'dani', elo: 400, depth: 1, noise: 210, slip: 0.22, style: { attack: 10, cap: 45 }, book: [],
    name: { bg: 'Дани', en: 'Dani' }, role: { bg: 'На осем, без преден зъб', en: 'Eight years old, one tooth missing' },
    about: { bg: 'Взима всичко, което може да вземе. Понякога забравя да провери дали и ти можеш.', en: 'Takes everything that can be taken. Sometimes forgets to check whether you can too.' },
    say: { start: { bg: 'Аз съм с голямата дъска!', en: 'I brought the big board!' }, win: { bg: 'Чакай, това мат ли е? МАТ Е!', en: 'Wait, is that mate? IT IS MATE!' }, loss: { bg: 'Още една? Още ЕДНА?', en: 'One more? Just ONE more?' }, draw: { bg: 'И двамата печелим!', en: 'We both win!' }, check: { bg: 'Шах! Нали така се казва?', en: 'Check! That\'s what you say, right?' } } },
  { id: 'veska', elo: 700, depth: 2, noise: 150, slip: 0.12, style: { pawn: 22, attack: -4 }, book: ['london'],
    name: { bg: 'Леля Веска', en: 'Aunt Veska' }, role: { bg: 'Библиотекарката отгоре', en: 'The librarian from upstairs' },
    about: { bg: 'Обича пешки. Нарежда ги като книги по рафт и се сърди, когато някой ги размести.', en: 'Loves pawns. Lines them up like books on a shelf and minds when anyone disturbs them.' },
    say: { start: { bg: 'Тихо, моля. Това е култура.', en: 'Quiet, please. This is culture.' }, win: { bg: 'Връща се до петък.', en: 'Due back by Friday.' }, loss: { bg: 'Просрочих се.', en: 'I am overdue.' }, draw: { bg: 'Хубаво четиво.', en: 'A good read.' }, check: { bg: 'Шах, миличко.', en: 'Check, dear.' } } },
  { id: 'kalin', elo: 1000, depth: 2, noise: 75, slip: 0.05, style: { attack: -6, cap: -4, trade: 12 }, book: ['caro', 'london', 'qgd', 'petrov'],
    name: { bg: 'Калин', en: 'Kalin' }, role: { bg: 'Тетрадката на клуба', en: 'The club\'s notebook' },
    about: { bg: 'Играе сигурно и записва всичко. Обича ендшпила, защото там е тихо.', en: 'Plays it safe and writes everything down. Loves endgames because they are quiet.' },
    say: { start: { bg: 'Записвам те.', en: 'I\'m writing you down.' }, win: { bg: 'Ход двайсет и две. Ето там.', en: 'Move twenty-two. Right there.' }, loss: { bg: 'Това отива на нова страница.', en: 'This goes on a fresh page.' }, draw: { bg: 'Реми. Точно по план.', en: 'A draw. Exactly as planned.' }, check: { bg: 'Шах. Без бързане.', en: 'Check. No hurry.' } } },
  { id: 'mira', elo: 1200, depth: 3, noise: 62, slip: 0.05, style: { attack: 26, cap: 10, check: 34 }, book: ['vienna', 'kinggambit', 'scotch', 'sicilian'],
    name: { bg: 'Мира', en: 'Mira' }, role: { bg: 'Червеният шал', en: 'The red scarf' },
    about: { bg: 'Ако може да даде шах, дава шах. Ако не може, жертва нещо и пак дава шах.', en: 'If she can give check, she does. If she can\'t, she sacrifices something and then does.' },
    say: { start: { bg: 'Пускам часовника. Дишай.', en: 'Clock\'s running. Breathe.' }, win: { bg: 'Това беше красиво. Признай си!', en: 'That was beautiful. Admit it!' }, loss: { bg: 'Реванш. Веднага.', en: 'Rematch. Now.' }, draw: { bg: 'Реми? С мен? Уау.', en: 'A draw? With me? Wow.' }, check: { bg: 'Шах!', en: 'Check!' } } },
  { id: 'ogi', elo: 1400, depth: 3, noise: 26, slip: 0.02, style: { cap: 8 }, book: ['italian', 'sicilian', 'kid', 'english'],
    name: { bg: 'Оги', en: 'Ogi' }, role: { bg: 'Академия „Гамбит“, втори отбор', en: 'Gambit Academy, second team' },
    about: { bg: 'Четири химикалки, една енергийна напитка и много самочувствие. Заслужено, до известна степен.', en: 'Four pens, one energy drink and plenty of confidence. Deserved, up to a point.' },
    say: { start: { bg: 'Ще го направим бързо.', en: 'Let\'s make this quick.' }, win: { bg: 'Очаквано.', en: 'As expected.' }, loss: { bg: 'Къде сгреших?', en: 'Where did I go wrong?' }, draw: { bg: 'Добре де, добре.', en: 'All right, all right.' }, check: { bg: 'Шах. Естествено.', en: 'Check. Naturally.' } } },
  { id: 'viki', elo: 1600, time: 220, maxDepth: 5, noise: 14, style: { attack: 8 }, book: ['ruy', 'french', 'nimzo', 'qgd'],
    name: { bg: 'Вики', en: 'Viki' }, role: { bg: 'Първа дъска на „Гамбит“', en: 'Board one for Gambit' },
    about: { bg: 'Точна, спокойна, без излишни ходове. Играе най-добре, когато никой не гледа.', en: 'Precise, calm, no wasted moves. Plays best when nobody is watching.' },
    say: { start: { bg: 'Без точки, без рейтинг.', en: 'No points, no rating.' }, win: { bg: 'Играхме добре. И двете страни.', en: 'We played well. Both sides.' }, loss: { bg: 'Загубата не е навик. Просто е тежка.', en: 'Losing isn\'t a habit. It\'s just heavy.' }, draw: { bg: 'Хубаво е.', en: 'This is nice.' }, check: { bg: 'Шах.', en: 'Check.' } } },
  { id: 'viktor', elo: 1800, time: 500, maxDepth: 8, noise: 6, style: {}, book: ['ruy', 'french', 'nimzo', 'english'],
    name: { bg: 'Виктор', en: 'Viktor' }, role: { bg: 'Закъснял с петдесет и две години', en: 'Fifty-two years late' },
    about: { bg: 'Старата школа. Притиска бавно и не забравя нито една твоя слабост.', en: 'The old school. Squeezes slowly and never forgets a weakness of yours.' },
    say: { start: { bg: 'Едно време играехме по пет часа.', en: 'We used to play for five hours.' }, win: { bg: 'Търпението е ход.', en: 'Patience is a move.' }, loss: { bg: 'Стоян те е учил добре.', en: 'Stoyan has taught you well.' }, draw: { bg: 'Приемам.', en: 'I accept.' }, check: { bg: 'Шах, млади приятелю.', en: 'Check, my young friend.' } } },
  { id: 'stoyan', elo: 2000, time: 1300, maxDepth: 30, noise: 0, style: {}, book: ['ruy', 'qgd', 'caro', 'nimzo', 'italian'],
    name: { bg: 'Бай Стоян', en: 'Bai Stoyan' }, role: { bg: 'Пази клуба и един плик', en: 'Keeper of the club and one envelope' },
    about: { bg: 'Чака да сбъркаш и после ти показва къде. Пие чай през цялото време.', en: 'Waits for you to slip and then shows you where. Drinks tea throughout.' },
    say: { start: { bg: 'Какво иска другият? Мисли за това.', en: 'What does the other one want? Think about that.' }, win: { bg: 'Връщаме шест хода назад и гледаме.', en: 'Let\'s go back six moves and look.' }, loss: { bg: 'Аха. Забивам ти още една кука.', en: 'Aha. That earns you another coat hook.' }, draw: { bg: 'Добра партия е тази, която не свършва.', en: 'A good game is one that never ends.' }, check: { bg: 'Шах. Чай?', en: 'Check. Tea?' } } }
]
export const botById = Object.fromEntries(BOTS.map(b => [b.id, b]))
