import { n, c } from './helpers.js'

/* Chapters 5–10 and the five endings. */
const v = (s, k) => s.vars[k] || 0
const f = (s, k) => !!s.flags[k]

/** Points the team scores in the final, out of three boards. */
export const teamScore = (s) => {
  const you = f(s, 'finalWin') ? 1 : f(s, 'finalDraw') ? 0.5 : 0
  const second = f(s, 'miraLeft') ? (f(s, 'taught') ? 0.5 : 0) : 1
  const third = v(s, 'kalin') >= 3 ? 0.5 : 0
  return you + second + third
}
const cup = (s) => teamScore(s) >= 2

export default [
n('hub', 5,
`Мазето мирише на мащерка и на мокри якета. На стената Калин е закачил график. Мира е нарисувала върху него меч.

С кого тренираш днес?`,
`The basement smells of thyme and wet jackets. Kalin has pinned a schedule to the wall. Mira has drawn a sword on it.

Who do you train with today?`,
[c('С Мира: как се удря', 'With Mira: how to hit', 'trainMira', { mira: 1, train: 1 }, { once: true, if: s => v(s, 'train') < 2 }),
 c('С Калин: как не се пада', 'With Kalin: how not to fall', 'trainKalin', { kalin: 1, train: 1 }, { once: true, if: s => v(s, 'train') < 2 }),
 c('С бай Стоян: какво иска другият', 'With Bai Stoyan: what the other one wants', 'trainStoyan', { focus: 1, train: 1 }, { once: true, if: s => v(s, 'train') < 2 }),
 c('Минават две седмици', 'Two weeks go by', 'park', {}, { if: s => v(s, 'train') >= 2 })],
{ plate: 'training' }),

n('trainMira', 5,
`– Хората пазят дамата си, все едно им е баба – казва Мира. – Затова никой не очаква да я дадеш.

Тя реди позиция. Черният цар е в ъгъла, конят ти диша във врата му.

– Два хода и край. Ама първият трябва да те заболи.`,
`"People guard their queen as if she were their grandma," says Mira. "That's why no one expects you to give her away."

She sets up a position. The black king is in the corner, your knight breathing down his neck.

"Two moves and it's over. But the first one has to hurt."`,
null, { puzzle: { fen: '5r1k/6pp/7N/8/8/1Q6/6PP/6K1 w - - 0 1', sol: ['b3g8', 'f8g8', 'h6f7'], tip: { bg: 'Накарай топа да затвори последното поле на царя.', en: 'Make the rook block the king\'s last square.' } }, solved: 'trainMiraYes', failed: 'trainMiraNo', fx: { solved: { courage: 1, mira: 1 } } }),

n('trainMiraYes', 5,
`Дамата пада, конят скача, царят се задушава сред собствените си фигури.

– Задушен мат – прошепва Мира с такава обич, с каквато други казват „палачинки“. – Знаеш ли защо играя така? Вкъщи всички говорят тихо и внимават. Тук мога да вдигам шум.

После удря часовника, макар че никой не играе.`,
`The queen falls, the knight jumps, the king suffocates among his own pieces.

"Smothered mate," Mira whispers, as lovingly as other people say "pancakes". "You know why I play like this? At home everyone talks quietly and is careful. Here I can make noise."

Then she slaps the clock, although nobody is playing.`,
[c('Удрям часовника и аз', 'Slap the clock too', 'hub', { mira: 1 })]),

n('trainMiraNo', 5,
`– Дама на g8 – показва Мира. – Топът взима, няма накъде. И сега конят на f7. Виж го. Сам се е зазидал.

Седиш и гледаш как една загуба се превръща в победа само защото някой не се е уплашил.

– Не го запомняй – казва тя. – Запомни как те заболя, като дадох дамата. Там се крият хубавите ходове.`,
`"Queen to g8," Mira shows you. "The rook has to take. And now the knight to f7. Look at him. He's walled himself in."

You sit and watch a loss turn into a win, only because someone wasn't frightened.

"Don't memorise it," she says. "Remember how it hurt when I gave up the queen. That's where the good moves hide."`,
[c('Обратно към графика', 'Back to the schedule', 'hub', { courage: 1 })]),

n('trainKalin', 5,
`Калин оставя на дъската два царя и една пешка. Толкова.

– Всички учат дебюти – казва той. – А партиите се губят тук. Когато е тихо и на човек вече му се яде.

Отваря тетрадката на страница, цялата в малки стрелки.

– Един ход печели. Всички други са реми. Не бързай. Аз донесох сандвичи.`,
`Kalin leaves two kings and one pawn on the board. That is all.

"Everybody studies openings," he says. "But games are lost here. When it's quiet and people are getting hungry."

He opens his notebook to a page covered in little arrows.

"One move wins. All the others draw. Don't rush. I brought sandwiches."`,
null, { puzzle: { fen: '8/3k4/8/8/2PK4/8/8/8 w - - 0 1', sol: ['d4d5'], tip: { bg: 'Царят върви пред пешката, не зад нея. Застани срещу черния цар.', en: 'The king walks in front of the pawn, not behind it. Stand opposite the black king.' } }, solved: 'trainKalinYes', failed: 'trainKalinNo', fx: { solved: { focus: 1, kalin: 1 } } }),

n('trainKalinYes', 5,
`Двата царя застават един срещу друг през едно поле. Черният трябва да се отмести. Твоят минава.

– Опозиция – казва Калин. – Който е длъжен да мръдне, губи.

Подава ти половин сандвич. После, без да те гледа, казва:

– На турнири ръцете ми изстиват. Знам верния ход и пак не мога да го изиграя. Не съм казвал на Мира.`,
`The two kings stand facing each other, one square apart. Black has to step aside. Yours walks through.

"The opposition," says Kalin. "Whoever is forced to move loses."

He hands you half a sandwich. Then, without looking at you, he says:

"At tournaments my hands go cold. I know the right move and I still can't play it. I haven't told Mira."`,
[c('„Няма да ѝ кажа. Но ще седна до теб.“', '"I won\'t tell her. But I\'ll sit next to you."', 'hub', { kalin: 2, set: 'kalinSecret' })]),

n('trainKalinNo', 5,
`Реми. После пак реми. На третия път Калин обръща дъската и ти показва стрелките си.

– Царят трябва да е пръв. Пешката върви след него като куче. Ако тя изтича напред, няма кой да я пази.

Подава ти половин сандвич. – И аз го научих с дванайсет ремита. Записани са.`,
`A draw. Then another draw. On the third try Kalin turns the board round and shows you his arrows.

"The king has to go first. The pawn follows him like a dog. If it runs ahead, there is no one to guard it."

He hands you half a sandwich. "It took me twelve draws to learn it too. They're all written down."`,
[c('Обратно към графика', 'Back to the schedule', 'hub', { kalin: 1 })]),

n('trainStoyan', 5,
`– Белите са на ход – казва бай Стоян. – Черната дама вече е избрала къде ще удари. Пешката ти иска да стане нещо.

Пие чай и чака. При него чакането е урок.

– Преди да ѝ кажеш какво да стане – добавя той, – попитай от какво имаш нужда.`,
`"White to move," says Bai Stoyan. "The black queen has already chosen where she will strike. Your pawn wants to become something."

He drinks tea and waits. With him, waiting is a lesson.

"Before you tell it what to become," he adds, "ask what you need."`,
null, { puzzle: { fen: '8/3q1P1k/8/8/8/8/5PPP/6K1 w - - 0 1', sol: ['f7f8n', 'h7g7', 'f8d7'], tip: { bg: 'Невинаги дамата е най-добрият избор при превръщане.', en: 'A queen is not always the best choice when you promote.' } }, solved: 'trainStoyanYes', failed: 'trainStoyanNo', fx: { solved: { focus: 1 } } }),

n('trainStoyanYes', 5,
`Кон. Не дама, а кон, и то с шах. Черната дама пада на следващия ход.

Бай Стоян се усмихва така, сякаш е получил писмо.

– Всички искат да станат дама – казва. – А понякога си нужен точно като кон.

Гледа към масата под стъклото малко по-дълго от обичайното.`,
`A knight. Not a queen but a knight, and with check. The black queen falls on the next move.

Bai Stoyan smiles as if he had received a letter.

"Everyone wants to become a queen," he says. "And sometimes you are needed exactly as a knight."

He looks towards the table under the glass a little longer than usual.`,
[c('Запомням това', 'Remember that', 'hub', { set: 'underpromo' })]),

n('trainStoyanNo', 5,
`– Дама! – и черните дават мат на последния хоризонтал. Познато.

Бай Стоян връща пешката на f7 и я превръща в кон. Шах. На следващия ход черната дама я няма.

– Всички искат да станат дама – казва той. – А понякога си нужен точно като кон. Запомни го. Може да потрябва.`,
`"Queen!" And Black mates you on the back rank. You have seen this before.

Bai Stoyan puts the pawn back on f7 and turns it into a knight. Check. One move later the black queen is gone.

"Everyone wants to become a queen," he says. "And sometimes you are needed exactly as a knight. Remember it. It may come in useful."`,
[c('Обратно към графика', 'Back to the schedule', 'hub', { set: 'underpromo' })]),

n('park', 6,
`В градинката зад театъра има дъска, нарисувана на плочите, с фигури до кръста. През ноември никой не играе там. Затова се изненадваш, когато виждаш момиче, което премества белия офицер, обикаля дъската и сяда от другата страна.

Играе срещу себе си. На суичъра ѝ пише „Гамбит“.

– Губя – казва тя, без да те погледне. – И от двете страни. Искаш ли да вземеш едната?`,
`In the little park behind the theatre there is a board painted on the paving stones, with waist-high pieces. Nobody plays there in November. So you are surprised to see a girl move the white bishop, walk round the board, and sit down on the other side.

She is playing against herself. Her hoodie says "Gambit".

"I'm losing," she says without looking at you. "On both sides. Want to take one of them?"`,
[c('Взимам черните', 'Take the black pieces', 'gameViki', { viki: 1, courage: 1 }),
 c('„От „Гамбит“ си. Не мога.“', '"You\'re from Gambit. I can\'t."', 'vikiTalk', { focus: 1 })],
{ plate: 'park' }),

n('gameViki', 6,
`Казва се Вики. Местите фигурите с две ръце, като малки шкафове, и между ходовете тичате, за да не измръзнете.

– Правило – казва тя. – Тук няма точки и рейтинг. Ако някой попита, никога не сме се виждали.`,
`Her name is Viki. You move the pieces with both arms, like small cupboards, and run about between moves so as not to freeze.

"House rule," she says. "No points here and no rating. If anyone asks, we've never met."`,
null, { match: { bot: 'viki', color: 'b' }, win: 'vikiTalk', draw: 'vikiTalk', loss: 'vikiTalk', fx: { any: { viki: 1 } } }),

n('vikiTalk', 6,
`Сядате на пейката. От устата ви излиза пара.

– Аз съм първа дъска – казва Вики. – Не бива да губя. Дядо казва, че загубата е навик. – Тя мачка ръкава си. – Той ме научи. Преди много години е играл в този град.

– Как се казва дядо ти?

– Виктор. Виктор Арнаудов. Има една позиция в стар тефтер. Бял цар, пешка, черен топ. Рисува я, когато мисли, че не го гледам.

На пейката изведнъж става много тихо.`,
`You sit down on the bench. Your breath turns to steam.

"I'm board one," says Viki. "I'm not supposed to lose. Grandpa says losing is a habit." She twists her sleeve. "He taught me. He used to play in this town, years ago."

"What's your grandpa's name?"

"Viktor. Viktor Arnaudov. There's a position in an old notebook of his. A white king, a pawn, a black rook. He draws it when he thinks I'm not watching."

The bench goes very quiet.`,
[c('Разказвам ѝ всичко за плика', 'Tell her everything about the envelope', 'tellViki', { viki: 2, courage: 1, set: 'toldViki' }),
 c('„Интересно“, казвам, и не обяснявам защо', '"Interesting," you say, and don\'t explain why', 'keepQuiet', { focus: 1 })]),

n('tellViki', 6,
`Разказваш. За мазето, за спрения часовник, за точката, която никой не е искал. Вики не те прекъсва нито веднъж.

– Дядо казва, че Стоян е запечатал победата – казва накрая. – И че му е било по-лесно да изчезне, отколкото да я гледа. Но не е изчезнал, защото е искал. Прадядо са го преместили на работа. За една нощ. Не му дали да се сбогува.

Тя става и изправя падналата черна дама.

– Ще му кажа. Не знам какво ще направи. Но ще му кажа.`,
`You tell her. About the basement, the stopped clock, the point nobody wanted. Viki doesn't interrupt once.

"Grandpa says Stoyan sealed the win," she says at last. "And that disappearing was easier than watching it. But he didn't disappear because he wanted to. They transferred my great-grandfather to another town. Overnight. They didn't let Grandpa say goodbye."

She gets up and sets the fallen black queen upright.

"I'll tell him. I don't know what he'll do. But I'll tell him."`,
[c('Тръгвам към клуба', 'Head to the club', 'crack', { viki: 1 })]),

n('keepQuiet', 6,
`Вики те гледа един ход по-дълго, отколкото е учтиво.

– Ти знаеш нещо – казва. – Няма нищо. И аз не казвам всичко.

Разделяте се до фонтана. По пътя си мислиш, че мълчанието също е ход. И че часовникът ти върви.`,
`Viki looks at you for one move longer than is polite.

"You know something," she says. "It's all right. I don't say everything either."

You part by the fountain. On the way you think that silence is a move too. And that your clock is running.`,
[c('Тръгвам към клуба', 'Head to the club', 'crack')]),

n('crack', 7,
`Мира те чака на стълбите. Шалът ѝ е в джоба, а това е лош знак.

– Видяха те в парка – казва. – С първата дъска на „Гамбит“. Калин казва, че има обяснение. Калин винаги казва, че има обяснение.

Зад нея Калин гледа в тетрадката си, но не пише.

– Показа ли ѝ какво подготвяме? Само това искам да знам.`,
`Mira is waiting for you on the stairs. Her scarf is in her pocket, and that is a bad sign.

"Somebody saw you in the park," she says. "With Gambit's board one. Kalin says there's an explanation. Kalin always says there's an explanation."

Behind her Kalin is looking at his notebook, but he isn't writing.

"Did you show her what we're preparing? That's all I want to know."`,
[c('Разказвам цялата истина, и за Виктор', 'Tell the whole truth, Viktor included', 'truth', { mira: 1, kalin: 1, courage: 1, set: 'truth' }),
 c('„Щом ме питаш така, няма какво да ти кажа“', '"If you ask me like that, I have nothing to say."', 'fight', { mira: -2 }),
 c('„Не. Но се виждахме и трябваше да ви кажа.“', '"No. But we met, and I should have told you."', 'truth', { mira: 1, focus: 1 })],
{ plate: 'crack' }),

n('truth', 7,
`Мира слуша със скръстени ръце. После ги отпуска. После сяда на стъпалото до теб.

– Аз също трябва да кажа нещо – промърморва тя. – „Гамбит“ ме викат. Втора дъска, екип, пътувания. Дадоха ми време до събота.

– И какво им каза? – пита Калин.
– Че ще помисля. – Тя вади шала. – Мисленето отнема време. Нали така казвате вие двамата.`,
`Mira listens with folded arms. Then she unfolds them. Then she sits down on the step beside you.

"I've got something to say too," she mutters. "Gambit want me. Board two, kit, travel. They gave me until Saturday."

"What did you tell them?" asks Kalin.
"That I'd think about it." She takes out the scarf. "Thinking takes time. That's what you two always say."`,
[c('„Каквото и да решиш, запазваме ти стола.“', '"Whatever you decide, we\'ll keep your chair."', 'notebook', { mira: 2 }),
 c('„Без теб нямаме шанс.“', '"Without you we don\'t stand a chance."', 'notebook', { mira: 1 })]),

n('fight', 7,
`Думите излизат по-остри, отколкото са били в главата ти. Мира кимва, сякаш е чула точно каквото е чакала.

– „Гамбит“ ме викат – казва. – Втора дъска. Мислех да откажа.

Вратата не се затръшва. Затваря се тихо и това е по-лошо.

– Можеш да я настигнеш – казва Калин. – Стъпалата са осем. Тя върви бързо, но винаги спира под стрехата.`,
`The words come out sharper than they were in your head. Mira nods as if she had heard exactly what she expected.

"Gambit want me," she says. "Board two. I was going to say no."

The door doesn't slam. It closes quietly, and that is worse.

"You can catch her," says Kalin. "There are eight steps. She walks fast, but she always stops under the eaves."`,
[c('Тичам след нея и се извинявам', 'Run after her and apologise', 'truth', { mira: 3, courage: 1 }),
 c('Оставам. Ще ѝ мине', 'Stay. She\'ll get over it', 'notebook', { set: 'miraLeft' })]),

n('notebook', 7,
`В четвъртък на спирката намираш синя тетрадка. На корицата пише „Гамбит. Подготовка за купата“. Почеркът е на Вики.

Вътре са всичките им дебюти. Срещу Мира. Срещу Калин. Срещу теб: цяла страница, с твоите слаби места, подчертани два пъти.

Автобусът идва след четири минути. Наоколо няма никого.`,
`On Thursday, at the bus stop, you find a blue notebook. The cover says "Gambit. Cup preparation". The handwriting is Viki's.

Inside are all their openings. Against Mira. Against Kalin. Against you: a whole page, your weak spots underlined twice.

The bus comes in four minutes. There is nobody around.`,
[c('Затварям я и ѝ я връщам', 'Close it and give it back to her', 'returned', { viki: 2, focus: 1, set: 'honest' }),
 c('Чета само страницата за мен', 'Read only the page about you', 'readOwn', { focus: 1 }),
 c('Снимам всичко', 'Photograph everything', 'photographed', { viki: -2, set: 'cheated' }),
 c('„Гамбит“ наистина са най-добрите. Ще им се обадя', 'Gambit really are the best. Call them', 'academy', { set: 'joinedAcademy' }, { if: s => !!s.flags.miraLeft || v(s, 'courage') >= 6 })],
{ plate: 'notebook' }),

n('returned', 7,
`Вики взима тетрадката с две ръце. Първо пребледнява, после се изчервява.

– Чете ли я?
– Корицата.

Тя те гледа дълго. После откъсва един лист и ти го дава. Твоята страница.

– Така е честно – казва. – Който играе срещу мен, да знае какво знам за него.`,
`Viki takes the notebook with both hands. First she goes pale, then red.

"Did you read it?"
"The cover."

She looks at you for a long time. Then she tears out a page and gives it to you. Your page.

"That's fair," she says. "Whoever plays me should know what I know about them."`,
[c('Към събота', 'On to Saturday', 'cup1', { focus: 1 })]),

n('readOwn', 7,
`„Бърза, когато печели. Забравя за последния хоризонтал. Играе по-добре, когато до дъската има приятел.“

Препрочиташ последното изречение три пъти. После оставяш тетрадката при касиерката и казваш чия е.

Не знаеш дали това беше подглеждане или писмо.`,
`"Rushes when winning. Forgets the back rank. Plays better with a friend beside the board."

You read the last sentence three times. Then you leave the notebook with the ticket lady and tell her whose it is.

You are not sure whether that was peeking or a letter.`,
[c('Към събота', 'On to Saturday', 'cup1')]),

n('photographed', 7,
`Трийсет и две снимки. Вечерта ги показваш на Калин. Той ги гледа, без да докосва телефона.

– Ако спечелим с това – казва бавно, – как да го запиша?

Не знаеш какво да отговориш. Той затваря своята тетрадка. За пръв път го правиш свидетел на нещо, което не иска да помни.`,
`Thirty-two photos. That evening you show them to Kalin. He looks without touching the phone.

"If we win with this," he says slowly, "how do I write it down?"

You don't know what to answer. He closes his own notebook. It is the first time you have made him witness something he doesn't want to remember.`,
[c('Изтривам снимките пред него', 'Delete the photos in front of him', 'cup1', { kalin: 1, courage: 1, set: 'deleted' }),
 c('Оставям ги', 'Keep them', 'cup1', { kalin: -2 })]),

n('cup1', 8,
`Събота. Спортната зала мирише на гума и на кафе от автомат. Осем отбора, дванайсет дъски, сто и двайсет родители, които шепнат силно.

Първи кръг. Срещу теб сяда Оги от втория отбор на „Гамбит“. Подрежда пред себе си четири химикалки и енергийна напитка.

– Предаваш ли се сега, или след десет хода? – пита той любезно.`,
`Saturday. The sports hall smells of rubber and vending-machine coffee. Eight teams, twelve boards, a hundred and twenty parents whispering loudly.

Round one. Opposite you sits Ogi from Gambit's second team. He lines up four pens and an energy drink.

"Would you like to resign now, or in ten moves?" he asks politely.`,
null, { match: { bot: 'ogi', color: 'w' }, win: 'cup1win', draw: 'cup1even', loss: 'cup1even', plate: 'cup',
  add: [{ if: s => f(s, 'miraLeft'), bg: 'На съседната маса, в чужд суичър, седи Мира. Не гледа към вас. На втората ви дъска Дани седи върху две книги.', en: 'At a nearby table, in somebody else\'s hoodie, sits Mira. She doesn\'t look your way. On your second board Dani is sitting on two books.' }] }),

n('cup1win', 8,
`Оги прибира химикалките една по една. На последната спира.

– Добра партия – казва. Звучи така, сякаш пробва думите за пръв път. – Къде сгреших?

Показваш му. Той слуша. Оказва се, че без енергийната напитка е доста приятен.`,
`Ogi puts his pens away one by one. At the last one he stops.

"Good game," he says. It sounds as though he is trying the words on for the first time. "Where did I go wrong?"

You show him. He listens. Without the energy drink he turns out to be quite nice.`,
[c('Към втория кръг', 'On to round two', 'cup2', { courage: 1 })]),

n('cup1even', 8,
`Не печелиш, но отборът ви минава напред на косъм: Калин печели на съседната дъска с крайна фаза от петдесет и три хода.

– Десет хода, а? – казваш на Оги, докато ставате. Били са четирийсет и един.

Той се замисля. – Добре де – признава. – Ти беше по-трудно от очакваното.`,
`You don't win, but your team goes through by a hair: on the next board Kalin wins an endgame that lasts fifty-three moves.

"Ten moves, huh?" you say to Ogi as you get up. It was forty-one.

He considers this. "All right," he admits. "You were harder than expected."`,
[c('Към втория кръг', 'On to round two', 'cup2', { focus: 1 })]),

n('cup2', 8,
`Втори кръг. Твоята партия свършва рано, реми. Калин още играе. Има печеливша позиция и три минути.

Ръката му виси над дъската. Не мърда. Две минути и половина. Две.

По правилник не можеш да му кажеш нищо. Дори една дума е намеса.`,
`Round two. Your game ends early, a draw. Kalin is still playing. He has a winning position and three minutes.

His hand hangs over the board. It doesn't move. Two and a half minutes. Two.

Under the rules you can't tell him anything. Even one word is interference.`,
[c('Сядам зад него, както обещах', 'Sit down behind him, as promised', 'kalinFree', { kalin: 2 }, { if: s => f(s, 'kalinSecret') }),
 c('Заставам там, където ще ме види, и дишам бавно', 'Stand where he can see you, and breathe slowly', 'kalinFree', { kalin: 1, focus: 1 }),
 c('Прошепвам хода', 'Whisper the move', 'kalinWhisper', { kalin: -1, set: 'whispered' })]),

n('kalinFree', 8,
`Калин те вижда. Раменете му падат с два сантиметра. Поема въздух, взима топа и го слага там, където топът през цялото време е искал да бъде.

Останалото е лесно. Стиска ръката на съперника, после идва и сяда до теб.

– Студени са – казва и ти показва дланите си. – Но мърдат.

Вие сте на финал.`,
`Kalin sees you. His shoulders drop two centimetres. He breathes in, picks up the rook, and puts it where the rook has wanted to be all along.

The rest is easy. He shakes his opponent's hand, then comes and sits next to you.

"They're cold," he says, showing you his palms. "But they move."

You are in the final.`,
[c('Вечерта преди финала', 'The evening before the final', 'night', { kalin: 1 })]),

n('kalinWhisper', 8,
`Две срички. Съдийката вдига глава.

– Чух – казва тя. Спират часовника. Калин получава предупреждение, съперникът – две минути отгоре.

Калин печели въпреки това. Но когато става, не те поглежда.

– Знаех хода – казва. – Исках да го намеря аз.

Вие сте на финал. Не се чувства като победа.`,
`Two syllables. The arbiter raises her head.

"I heard that," she says. They stop the clock. Kalin gets a warning, his opponent two extra minutes.

Kalin wins anyway. But when he gets up he doesn't look at you.

"I knew the move," he says. "I wanted to be the one to find it."

You are in the final. It doesn't feel like a win.`,
[c('Извинявам му се', 'Apologise to him', 'night', { kalin: 2 }), c('„Нали спечели“', '"You won, didn\'t you?"', 'night', { kalin: -1 })]),

n('night', 8,
`Вечерта мазето свети. Бай Стоян вари чай за трима, макар да не е сигурен колко ще дойдат.

– Утре може да спечелите и да загубите нещо – казва той. – Може и обратното. Аз през седемдесет и четвърта спечелих.

Гледа към плика.

– Кажи ми утре какво е пешката. Мисля, че вече имаш отговор.`,
`In the evening the basement light is on. Bai Stoyan is making tea for three, although he isn't sure how many will come.

"Tomorrow you may win and lose something," he says. "Or the other way round. In seventy-four, I won."

He looks at the envelope.

"Tell me tomorrow what the pawn is. I think you have an answer by now."`,
[c('Тръгвам си рано и спя', 'Go home early and sleep', 'finalStart', { focus: 1 }),
 c('Чакам Мира под стрехата', 'Wait for Mira under the eaves', 'eaves', { mira: 1 }, { if: s => f(s, 'miraLeft') }),
 c('Оставам за чая. Идват и двамата', 'Stay for tea. They both come', 'finalStart', { mira: 1, kalin: 1 }, { if: s => !f(s, 'miraLeft') })],
{ plate: 'night' }),

n('eaves', 8,
`Тя идва към девет. Разбира се, че идва. Винаги спира тук.

Дълго гледате дъжда.

– Когато играя в „Зора“ – казва Мира, – губя по-често. Но като загубя, някой ми връща фигурите шест хода назад. – Подсмърча. – В „Гамбит“ просто ги прибират в кутията.`,
`She comes around nine. Of course she does. She always stops here.

You watch the rain for a long time.

"When I play at Zora," says Mira, "I lose more often. But when I lose, someone puts the pieces back six moves for me." She sniffs. "At Gambit they just put them in the box."`,
[c('„Утре в девет. Куката ти е свободна.“', '"Nine tomorrow. Your hook is free."', 'finalStart', { mira: 2, unset: 'miraLeft' })]),

n('academy', 7,
`Треньорът на „Гамбит“ вдига на второто позвъняване, сякаш е чакал. Суичърът ти стои добре. В залата има климатик и нито една пукната чаша.

Никой не те пита какво е пешката. Казват ти колко струва: една точка.

В събота на финала срещу вас излиза „Зора“. Без теб. На твоето място седи Мира, с червения шал.`,
`Gambit's coach picks up on the second ring, as if he had been waiting. The hoodie suits you. The hall has air conditioning and not a single chipped cup.

No one asks you what a pawn is. They tell you what it's worth: one point.

On Saturday, in the final, you face Zora. Without you. In your seat sits Mira, in the red scarf.`,
null, { match: { bot: 'mira', color: 'b' }, win: 'endAcademy', draw: 'endAcademy', loss: 'endAcademy', plate: 'cup' }),

n('finalStart', 9,
`Финал. „Зора“ срещу „Гамбит“. Дани държи знамето наопаки. Леля Веска е донесла баница за двата отбора, „за да е честно“.

Срещу теб сяда Вики. Протяга ръка, после посочва часовника и се намръщва: на нейната страна са пуснали пет минути по-малко. Съдийката гледа другаде. Вики явно мисли, че така трябва да бъде.`,
`The final. Zora against Gambit. Dani is holding the flag upside down. Aunt Veska has brought banitsa pastry for both teams, "to keep it fair".

Viki sits down opposite you. She holds out her hand, then points at the clock and frowns: her side has been set five minutes short. The arbiter is looking elsewhere. Viki seems to think it is meant to be that way.`,
[c('Викам съдийката да поправи часовника', 'Call the arbiter to fix the clock', 'finalGame', { viki: 2, courage: 1, set: 'fairClock' }),
 c('Казвам на Вики и я оставям да реши', 'Tell Viki and let her decide', 'finalGame', { viki: 1, focus: 1, set: 'fairClock' }),
 c('Нищо не казвам. Не аз съм го нагласил', 'Say nothing. You weren\'t the one who set it', 'finalGame', { viki: -1 })],
{ plate: 'final',
  add: [{ if: s => !f(s, 'miraLeft'), bg: 'На втора дъска Мира завързва шала си. – Ако можеш да дадеш шах... – прошепва тя. – ...даваш шах – довършваш ти.', en: 'On board two Mira ties her scarf. "If you can give check..." she whispers. "...give check," you finish.' },
    { if: s => f(s, 'miraLeft'), bg: 'На втора дъска Дани сяда върху двете си книги. Срещу него е Мира, в чужд суичър. Тя първа му подава ръка.', en: 'On board two Dani climbs onto his two books. Opposite him is Mira, in somebody else\'s hoodie. She is the first to hold out her hand.' }] }),

n('finalGame', 9,
`Залата притихва. Чува се само как часовниците дишат.

Вики мести първия си ход и записва. Почеркът ѝ е същият като в синята тетрадка.

– Без точки и рейтинг? – прошепва тя.

– Само днес с точки – отвръщаш.`,
`The hall goes quiet. All you can hear is the clocks breathing.

Viki makes her first move and writes it down. Her handwriting is the same as in the blue notebook.

"No points and no rating?" she whispers.

"Just for today, with points," you answer.`,
null, { match: { bot: 'viki', color: 'b' }, win: 'finalResult', draw: 'finalResult', loss: 'finalResult', fx: { win: { set: 'finalWin' }, draw: { set: 'finalDraw' } } }),

n('finalResult', 9,
`Подавате си ръце над дъската. Вики обръща бланката си и ти подава химикалката, за да се подпишеш.`,
`You shake hands over the board. Viki turns her score sheet round and gives you the pen to sign it.`,
[c('Вдигам поглед към вратата', 'Look up at the door', 'viktor', {}, { if: s => f(s, 'toldViki') && v(s, 'viki') >= 3 }),
 c('Прибирам се с отбора', 'Go home with the team', s => cup(s) ? 'endCup' : (v(s, 'mira') + v(s, 'kalin') >= 5 ? 'endOpen' : 'endPark'), {}, { if: s => !(f(s, 'toldViki') && v(s, 'viki') >= 3) })],
{ add: [
  { if: s => f(s, 'finalWin'), bg: '– Дядо греши – казва тя. – Загубата не е навик. Просто е тежка. – И се усмихва, малко накриво.', en: '"Grandpa is wrong," she says. "Losing isn\'t a habit. It\'s just heavy." And she smiles, a little crookedly.' },
  { if: s => f(s, 'finalDraw'), bg: '– Реми – казва тя, сякаш опитва нов вкус. – Не знаех, че може да е толкова хубаво.', en: '"A draw," she says, as if tasting something new. "I didn\'t know it could be this good."' },
  { if: s => !f(s, 'finalWin') && !f(s, 'finalDraw'), bg: '– Беше най-трудната ми партия тази година – казва тя. Не от учтивост. Вики не умее да бъде учтива.', en: '"That was my hardest game this year," she says. Not out of politeness. Viki doesn\'t know how to be polite.' },
  { if: s => cup(s), bg: 'На таблото съдийката изписва резултата. Първо не го разбираш. После Дани изкрещява. Купата е на „Зора“.', en: 'The arbiter writes the result on the board. At first you don\'t take it in. Then Dani screams. The cup belongs to Zora.' },
  { if: s => !cup(s), bg: 'На таблото съдийката изписва резултата. „Гамбит“ печели купата на косъм. А косъмът е по-тънък и от кора за баница.', en: 'The arbiter writes the result on the board. Gambit win the cup by a whisker. And a whisker is thinner than a sheet of banitsa pastry.' }] }),

n('viktor', 10,
`До вратата стои висок старец с шапка в ръка. Гледа не теб, а някого зад теб.

Бай Стоян е слязъл от трибуната. Двамата спират на две крачки един от друг. Точно едно поле разстояние.

– Закъсня – казва бай Стоян.
– С петдесет и две години – казва Виктор. – Часовникът ми сигурно е паднал.
– Спрях го.`,
`By the door stands a tall old man, hat in hand. He isn't looking at you but at someone behind you.

Bai Stoyan has come down from the stands. The two of them stop two paces apart. Exactly one square between them.

"You're late," says Bai Stoyan.
"By fifty-two years," says Viktor. "My flag must have fallen."
"I stopped the clock."`,
[c('Слизаме всички в мазето', 'Everyone goes down to the basement', 'sealed')], { plate: 'sealed' }),

n('sealed', 10,
`Осем стъпала надолу. Стъкленият похлупак е вдигнат за пръв път, откакто се помниш. Виктор сяда от страната на черните, без да пита коя е.

– Преди да отворим – казва бай Стоян, – нека някой млад каже кой е ходът.

Всички поглеждат към теб. Бял цар, една пешка, черен топ, черен цар в ъгъла. Белите са на ход и могат да спечелят. По един-единствен начин.`,
`Eight steps down. The glass dome is lifted for the first time anyone can remember. Viktor sits down on Black's side without asking which it is.

"Before we open it," says Bai Stoyan, "let someone young tell us the move."

Everybody looks at you. A white king, one pawn, a black rook, a black king in the corner. White to move and win. In one way only.`,
null, { puzzle: { fen: '8/2P5/8/8/3r4/8/2K5/k7 w - - 0 1', sol: ['c7c8r', 'd4a4', 'c2b3'], tip: { bg: 'Ако стане дама, черният топ ще се жертва и ще е пат. От какво имаш нужда?', en: 'If it becomes a queen, the black rook sacrifices itself and it is stalemate. What do you need?' } }, solved: 'envelopeYes', failed: 'envelopeNo', fx: { solved: { focus: 2 } } }),

n('envelopeYes', 10,
`– Топ – казваш. – Пешката става топ. Ако стане дама, черните си жертват топа и е пат. Ако е топ, няма спасение.

Виктор затваря очи. – Сааведра – казва тихо. – Прочетохме я заедно в библиотеката. Знаех, че я знаеш, Стояне. Затова не ми се гледаше.

Бай Стоян чупи восъка. На листчето пише „c8Т“. А до хода, със същия избледнял молив, има малък знак в скоби: (=).`,
`"A rook," you say. "The pawn becomes a rook. If it becomes a queen, Black gives up the rook and it's stalemate. With a rook there's no escape."

Viktor closes his eyes. "Saavedra," he says softly. "We read about it together in the library. I knew you knew it, Stoyan. That's why I didn't want to watch."

Bai Stoyan breaks the wax. The slip says "c8=R". And next to the move, in the same faded pencil, there is a small sign in brackets: (=).`,
[c('„Какво значи (=)?“', '"What does (=) mean?"', 'endDraw', { set: 'solvedSealed' })]),

n('envelopeNo', 10,
`Опитваш с дама. Виктор кротко жертва топа си и черният цар остава без нито един ход. Пат.

– И аз на това се надявах – признава той. – Но Стоян не го пропусна. Прочетохме я заедно в библиотеката, прочутата позиция на Сааведра. Пешката трябва да стане топ.

Бай Стоян чупи восъка. На листчето пише „c8Т“. А до хода, със същия избледнял молив, има малък знак в скоби: (=).`,
`You try a queen. Viktor calmly sacrifices his rook, and the black king is left without a single move. Stalemate.

"That's what I was hoping for," he admits. "But Stoyan wouldn't miss it. We read about it together in the library, Saavedra's famous position. The pawn has to become a rook."

Bai Stoyan breaks the wax. The slip says "c8=R". And next to the move, in the same faded pencil, there is a small sign in brackets: (=).`,
[c('„Какво значи (=)?“', '"What does (=) mean?"', 'endDraw')]),

/* ---- Endings ---- */
n('endDraw', 10,
`– Така се записва предложение за реми – казва Калин. Гласът му трепери.

– Намерих печелившия ход – казва бай Стоян. – И до него ти предложих реми. Защото точката не ми трябваше. Трябваше ми да дойдеш на сутринта.

Виктор дълго гледа листчето. После протяга ръка над дъската.

– Приемам – казва.

Бай Стоян изважда от джоба си пешката от първата вечер. – Е? Какво е това?

– Избор – отговаряш.

Той я слага в дланта ти и за пръв път, откакто го познаваш, часовникът на шестата маса тръгва.`,
`"That's how you write down a draw offer," says Kalin. His voice is shaking.

"I found the winning move," says Bai Stoyan. "And next to it I offered you a draw. Because I didn't need the point. I needed you to come in the morning."

Viktor looks at the slip for a long time. Then he reaches across the board.

"I accept," he says.

Bai Stoyan takes the pawn from that first evening out of his pocket. "Well? What is this?"

"A choice," you say.

He puts it in your palm, and for the first time since you have known him, the clock on the sixth table starts to tick.`,
null, { ending: 'draw', plate: 'draw', add: [
  { if: s => cup(s), bg: 'Купата стои на рафта до чая. Помещението остава за клуба. Но когато някой попита за нея, всички първо показват плика.', en: 'The cup stands on the shelf next to the tea. The club keeps the room. But when anyone asks about it, everybody shows them the envelope first.' },
  { if: s => !cup(s), bg: 'Купата я няма. Но Виктор отива лично в общината с плика и с двайсет и четири деца зад гърба си. Помещението остава за клуба. На входа вече има две имена.', en: 'There is no cup. But Viktor goes to the town hall in person, with the envelope and twenty-four children behind him. The club keeps the room. There are two names on the door now.' }] }),

n('endCup', 10,
`Купата е по-лека, отколкото изглежда. Дани спи с нея две нощи, после я връща с извинение и две драскотини.

Писмото от общината вече е друго: помещението остава. На закачалката има дванайсет куки.

Само масата в ъгъла е същата. Стъклото, часовникът, пликът. Понякога бай Стоян спира до нея и сякаш се ослушва.

Спечелихте всичко, за което играхте. Остана една партия, за която никой не те попита навреме. Или ти не попита.`,
`The cup is lighter than it looks. Dani sleeps with it for two nights, then returns it with an apology and two scratches.

There is a new letter from the town hall: the club keeps the room. There are twelve hooks on the wall.

Only the table in the corner is the same. The glass, the clock, the envelope. Sometimes Bai Stoyan stops beside it and seems to listen.

You won everything you played for. One game is left, and either nobody asked you about it in time, or you didn't ask.`,
null, { ending: 'cup', plate: 'cup' }),

n('endOpen', 10,
`На косъм. Носите този косъм у дома и тежи повече от купа.

В понеделник Мира отваря вратата на мазето и я подпира с тухла. Калин изнася масите на тротоара. Ти пишеш на картон: „Играем с всеки. Безплатно. Чай има.“

Идва пощальонът. Идват двете учителки по математика. Идва и кметът, за да види защо улицата е затворена, и губи от Дани за седемнайсет хода.

Дейност с обществено значение. Записва го лично.`,
`A whisker. You carry it home and it is heavier than any cup.

On Monday Mira opens the basement door and props it with a brick. Kalin carries the tables out to the pavement. You write on a piece of cardboard: "We play anyone. Free. There is tea."

The postman comes. Both maths teachers come. The mayor comes to see why the street is blocked, and loses to Dani in seventeen moves.

Activity of public importance. He writes it down himself.`,
null, { ending: 'open', plate: 'door' }),

n('endPark', 10,
`Мазето го дават под наем на магазин за мобилни телефони. Осемте стъпала остават, но надолу вече свети синьо.

Една събота виждаш бай Стоян в градинката зад театъра, пред голямата дъска на плочите. Подредил е само своята страна.

– Липсват ми противници – казва. – И отбор.

Взимаш бялата пешка с две ръце и я местиш две полета напред. Някъде зад теб се чуват стъпки. Може да е всеки.

Някои клубове не са помещение.`,
`The basement is rented to a mobile phone shop. The eight steps are still there, but the light at the bottom is blue now.

One Saturday you see Bai Stoyan in the little park behind the theatre, at the big board on the paving stones. He has set up only his own side.

"I'm short of opponents," he says. "And a team."

You take the white pawn in both arms and move it two squares forward. Somewhere behind you there are footsteps. It could be anyone.

Some clubs are not a room.`,
null, { ending: 'park', plate: 'park' }),

n('endAcademy', 10,
`След партията Мира прибира фигурите в кутията. Бавно, една по една, сякаш ги брои.

– Знаеш ли – казва, – щяхме да ти пазим стола.

Имаш суичър, рейтинг и място на първа дъска. Залата е топла. Когато губиш, никой не връща позицията шест хода назад, защото треньорът бърза за паркинга.

Във вторник минаваш покрай читалището. Вратата още е там. Отвътре се чува тракане, бързо и равномерно.

Табелката не се е променила: „Влизай, без да чукаш.“`,
`After the game Mira puts the pieces away. Slowly, one by one, as if she were counting them.

"You know," she says, "we would have kept your chair."

You have a hoodie, a rating and a seat on board one. The hall is warm. When you lose, nobody puts the position back six moves, because the coach is in a hurry to get to the car park.

On Tuesday you walk past the community house. The door is still there. Something is clattering inside, fast and even.

The sign hasn't changed: "Come in without knocking."`,
null, { ending: 'academy', plate: 'door' })
]
