import { n, c } from './helpers.js'

/* Chapters 1–4. Text is second person, present tense, and never assumes the reader's gender. */
export default [
n('door', 1,
`Октомври е, а Речен мирише на дъжд и печени чушки. Тук си от девет дни. Знаеш пътя до училище, двете кучета на ъгъла и името на точно никого.

На връщане минаваш покрай читалище „Зора“. Ниско до земята, до водосточната тръба, има врата с ръкописна табелка: „Шахматен клуб. Вторник и петък. Влизай, без да чукаш.“

Отвътре се чува тракане. Бързо и равномерно, сякаш някой шие на машина.`,
`It is October, and Rechen smells of rain and roasted peppers. You have been here nine days. You know the way to school, the two dogs on the corner, and the names of exactly no one.

On the way home you pass the Zora community house. Low down, next to the drainpipe, there is a door with a handwritten sign: "Chess club. Tuesdays and Fridays. Come in without knocking."

Something is clattering inside. Fast and even, as if someone were running a sewing machine.`,
[c('Влизам, без да чукам', 'Go in without knocking', 'enter', { courage: 1 }),
 c('Първо надниквам през прозорчето', 'Look through the little window first', 'window', { focus: 1 })],
{ plate: 'door' }),

n('enter', 1,
`Осем стъпала надолу, една гола крушка и шест маси. На най-близката момиче с червен шал удря шахматния часовник така, че чашите подскачат. Това е шевната машина.

– Падна ти флагът, Калине! – обявява тя, без да се обръща. – А ти на вратата, или вътре, или вън, че пешките настиват.

Срещу нея слабо момче спокойно записва нещо в тетрадка. После вдига очи, оглежда те и премества раницата си от свободния стол. Това прилича на покана.`,
`Eight steps down, one bare bulb and six tables. At the nearest one a girl in a red scarf hits the chess clock so hard that the cups jump. There is your sewing machine.

"Your flag fell, Kalin!" she announces without turning round. "And you at the door, in or out, the pawns are catching cold."

Opposite her a thin boy calmly writes something in a notebook. Then he looks up, studies you, and moves his backpack off the empty chair. It looks a lot like an invitation.`,
[c('Сядам на свободния стол', 'Take the empty chair', 'question', { kalin: 1 }),
 c('„Пешките имат ли си шалчета?“', '"Do the pawns have scarves too?"', 'question', { mira: 1 })]),

n('window', 1,
`Клякаш до прозорчето. Вътре има шест маси, но се играе само на пет.

Шестата е в ъгъла, под стъклен похлупак, като сирене в магазин. На нея има дъска с пет-шест фигури, спрян часовник и пожълтял плик. Всички я заобикалят, без да я гледат, както се заобикаля дупка, за която отдавна знаеш.

Момче с тетрадка те забелязва. Не маха. Само посочва вратата и вдига рамене: отворено е.`,
`You crouch by the little window. There are six tables inside, but people are playing on only five.

The sixth stands in the corner under a glass dome, like cheese in a shop. On it are a board with a handful of pieces, a stopped clock and a yellowed envelope. Everyone walks around it without looking, the way you walk around a pothole you have known for years.

A boy with a notebook notices you. He doesn't wave. He just points at the door and shrugs: it's open.`,
[c('Влизам', 'Go in', 'question', { kalin: 1, set: 'sawTable' })]),

n('question', 1,
`От дъното идва възрастен мъж с жилетка и чаша чай от мащерка. Всички му казват бай Стоян. Подава ти една бяла пешка, все едно е визитка.

– Един въпрос и после играеш с когото искаш. Какво е това?

Тракането спира. Червеният шал се обръща. Тетрадката също.`,
`An old man in a cardigan comes over from the back with a glass of thyme tea. Everyone calls him Bai Stoyan; "bai" is what you say here to an older man you respect. He hands you a white pawn as if it were a business card.

"One question, and then you play whoever you like. What is this?"

The clattering stops. The red scarf turns round. So does the notebook.`,
[c('„Най-слабата фигура.“', '"The weakest piece."', 'answered', { set: 'ansWeak' }),
 c('„Бъдеща дама.“', '"A future queen."', 'answered', { courage: 1, set: 'ansQueen' }),
 c('„Още не знам.“', '"I don\'t know yet."', 'answered', { focus: 1, set: 'ansOpen' })]),

n('answered', 1,
`– Аха – казва бай Стоян и отпива от чая.

Това е всичко. Нито „вярно“, нито „грешно“. Само прибира пешката в джоба на жилетката си и добавя:

– Запомни какво каза днес. Някой ден ще те питам пак.

После нарежда седем-осем фигури на свободната дъска. – А сега ми покажи как гледаш. Черният цар се чувства в безопасност зад пешките си. Белите са на ход.`,
`"Aha," says Bai Stoyan, and sips his tea.

That is all. Not "right", not "wrong". He just drops the pawn into his cardigan pocket and adds:

"Remember what you said today. One day I'll ask you again."

Then he sets up a handful of pieces on the free board. "Now show me how you look at things. The black king feels safe behind his pawns. White to move."`,
null,
{ puzzle: { fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', sol: ['d1d8'], tip: { bg: 'Царят няма прозорче, през което да избяга.', en: 'The king has no little window to escape through.' } }, solved: 'pick', failed: 'pickSoft', fx: { solved: { focus: 1 } } }),

n('pickSoft', 1,
`Бай Стоян плъзга топа до края и царят остава зад собствената си ограда.

– Мат на последния хоризонтал. Всеки го пропуска веднъж. Важното е да ти е за последно.

Момичето с шала се казва Мира. Момчето с тетрадката е Калин. И двамата те чакат, всеки по своя начин: тя барабани с пръсти, той подрежда фигурите ти така, че конете да гледат напред.`,
`Bai Stoyan slides the rook all the way up, and the king is stuck behind his own fence.

"Back-rank mate. Everybody misses it once. The trick is to make it the only time."

The girl in the scarf is Mira. The boy with the notebook is Kalin. They are both waiting for you, each in their own way: she drums her fingers, he sets up your pieces so that the knights face forward.`,
[c('Играя с Мира', 'Play Mira', 'gameMira', { mira: 1 }), c('Играя с Калин', 'Play Kalin', 'gameKalin', { kalin: 1 })]),

n('pick', 1,
`Плъзгаш топа до края. Царят остава зад собствената си ограда.

– Мат – казва тихо момчето с тетрадката и го записва.
– За четири секунди – казва момичето с шала. – Аз го намерих за три.
– Ти го намери за единайсет, Мира. Имам го тук.

Така научаваш две имена: Мира и Калин. И двамата те чакат, всеки по своя начин: тя барабани с пръсти, той подрежда фигурите ти така, че конете да гледат напред.`,
`You slide the rook all the way up. The king is stuck behind his own fence.

"Mate," the boy with the notebook says quietly, and writes it down.
"In four seconds," says the girl in the scarf. "I found it in three."
"You found it in eleven, Mira. I have it here."

That is how you learn two names: Mira and Kalin. They are both waiting for you, each in their own way: she drums her fingers, he sets up your pieces so that the knights face forward.`,
[c('Играя с Мира', 'Play Mira', 'gameMira', { mira: 1 }), c('Играя с Калин', 'Play Kalin', 'gameKalin', { kalin: 1 })]),

n('gameMira', 2,
`– При мен правилата са прости – казва Мира. – Ако можеш да дадеш шах, даваш шах. Ако не можеш, жертваш нещо и пак даваш шах.
– Това не са правила – обажда се Калин.
– Затова печеля.

Тя ти подава белите. Дланта ѝ вече е над часовника.`,
`"My rules are simple," says Mira. "If you can give check, give check. If you can't, sacrifice something and then give check."
"Those aren't rules," Kalin puts in.
"That's why I win."

She gives you White. Her palm is already hovering over the clock.`,
null, { match: { bot: 'mira', color: 'w' }, win: 'afterWin', draw: 'afterDraw', loss: 'afterLoss', plate: 'duel' }),

n('gameKalin', 2,
`Калин отваря тетрадката на нова страница и изписва датата с равни букви. После името ти. После спира.

– Записвам всички партии. Не за да помня кой е спечелил. За да помня кое сме мислили.

Подава ти белите фигури и бутилка вода, сякаш ви чака поход. Може би е точно така.`,
`Kalin opens his notebook to a fresh page and writes the date in even letters. Then your name. Then he pauses.

"I write down every game. Not to remember who won. To remember what we were thinking."

He gives you the white pieces and a bottle of water, as if you were setting off on a hike. Maybe you are.`,
null, { match: { bot: 'kalin', color: 'w' }, win: 'afterWin', draw: 'afterDraw', loss: 'afterLoss', plate: 'duel' }),

n('afterWin', 2,
`Мат. Или поне така изглежда, защото никой не казва нищо цели пет секунди.

– Добре – обявява Мира. – Ново правило. Новите не печелят първата вечер.
– Няма такова правило – казва Калин, който вече пише.
– От утре има.

Бай Стоян не коментира. Само на закачалката, където има шест куки с имена, той забива седма. Празна. Засега.`,
`Mate. Or so it seems, because for five whole seconds nobody says a thing.

"Fine," Mira announces. "New rule. New people don't win on their first night."
"There's no such rule," says Kalin, already writing.
"There is from tomorrow."

Bai Stoyan makes no comment. But next to the six coat hooks with names on them, he hammers in a seventh. Empty. For now.`,
[c('Обещавам реванш', 'Promise a rematch', 'dani', { mira: 1, set: 'firstWin' }), c('Питам къде е можело да сгреша', 'Ask where it could have gone wrong', 'dani', { focus: 1, kalin: 1, set: 'firstWin' })]),

n('afterDraw', 2,
`Накрая на дъската остават двама царе и малко недоумение. Реми.

– Реми първата вечер – казва Калин и подчертава нещо в тетрадката. – Това е рядко. Повечето хора бързат или да спечелят, или да загубят.
– Повечето хора са нормални – казва Мира.

Бай Стоян забива нова кука на закачалката, до шестте с имена. Празна. Засега.`,
`In the end there are two kings on the board and a certain amount of confusion. A draw.

"A draw on the first night," says Kalin, underlining something. "That's rare. Most people are in a hurry either to win or to lose."
"Most people are normal," says Mira.

Bai Stoyan hammers a new coat hook next to the six with names on them. Empty. For now.`,
[c('Подреждам фигурите за още една', 'Set up the pieces for another', 'dani', { courage: 1 }), c('Искам да видя записа на Калин', 'Ask to see Kalin\'s notes', 'dani', { kalin: 1, focus: 1 })]),

n('afterLoss', 2,
`Губиш. Не бавно и не драматично, а както се губи шапка от вятъра: в един момент я имаш, в следващия тя вече е през улицата.

Чакаш някой да се засмее. Никой не го прави. Мира връща фигурите шест хода назад.

– Ето тук ме хвана страх – казва тя. – Ти не го видя, но мен ме хвана страх. Другия път го виж.

Бай Стоян забива нова кука на закачалката, до шестте с имена. Празна. Засега.`,
`You lose. Not slowly and not dramatically, but the way you lose a hat to the wind: one moment you have it, the next it is across the street.

You wait for someone to laugh. No one does. Mira puts the pieces back six moves.

"Right here I got scared," she says. "You didn't see it, but I got scared. Next time, see it."

Bai Stoyan hammers a new coat hook next to the six with names on them. Empty. For now.`,
[c('„Другия път ще го видя.“', '"Next time I\'ll see it."', 'dani', { courage: 1, mira: 1 }), c('Преписвам си позицията', 'Copy the position down', 'dani', { focus: 1, kalin: 1 })]),

n('dani', 2,
`Към седем някой дърпа ръкава ти. На нивото на лакътя ти стои момче с липсващ преден зъб и дъска, по-голяма от него.

– Аз съм Дани. На осем съм. Знам как се движат всички без коня, защото конят лъже.

Мира вече си облича якето. Навън пак вали. Масата под стъкления похлупак свети бледо в ъгъла и чака някой да я попита нещо.`,
`Around seven someone tugs at your sleeve. At elbow height stands a boy with a missing front tooth and a board bigger than he is.

"I'm Dani. I'm eight. I know how they all move except the knight, because the knight lies."

Mira is already putting her jacket on. It is raining again outside. The table under the glass dome glows faintly in the corner, waiting for somebody to ask it something.`,
[c('Показвам на Дани, че конят не лъже', 'Show Dani that the knight doesn\'t lie', 'teach', { set: 'taught' }),
 c('Отивам при масата под стъклото', 'Walk over to the table under the glass', 'glass', { courage: 1 })]),

n('teach', 2,
`– Две напред и една встрани – казваш. – Като буквата Г. И винаги сменя цвета.
– Винаги?
– Пробвай да го хванеш в лъжа.

Дани мести коня из цялата дъска, все по-бързо, и шепне: бяло, черно, бяло, черно. На двайсетия скок вдига глава с широко отворени очи.

– Той не лъже – казва. – Той просто не върви направо.

От бара за чай бай Стоян ви гледа и за пръв път тази вечер забравя да отпие.`,
`"Two forward and one to the side," you say. "Like the letter L. And it always changes colour."
"Always?"
"Try to catch it lying."

Dani hops the knight all over the board, faster and faster, whispering: white, black, white, black. On the twentieth jump he looks up, eyes wide.

"It doesn't lie," he says. "It just doesn't go straight."

By the kettle, Bai Stoyan is watching you both, and for the first time tonight he forgets to drink his tea.`,
[c('Едва сега поглеждам към стъклото', 'Only now look towards the glass', 'glass', { focus: 1 })]),

n('glass', 3,
`Отблизо е още по-странно. Бял цар, една бяла пешка, на крачка от последния хоризонтал. Черен топ. Черен цар в ъгъла. Часовникът е спрял на седем и четирийсет и две.

Пликът е запечатан с восък. Отгоре пише с избледняло мастило: „Запечатан ход. 14 юни 1974“.

– Не пипай – казва Калин зад теб. – Не защото е забранено. Просто никой не го прави.
– Петдесет и две години – казва Мира. – Кой чака петдесет и две години да види един ход?`,
`Up close it is even stranger. A white king, one white pawn a step away from the last rank. A black rook. A black king in the corner. The clock has stopped at seven forty-two.

The envelope is sealed with wax. On it, in faded ink: "Sealed move. 14 June 1974".

"Don't touch it," says Kalin behind you. "Not because it's forbidden. It's just that no one does."
"Fifty-two years," says Mira. "Who waits fifty-two years to see one move?"`,
[c('Питам направо бай Стоян', 'Ask Bai Stoyan straight out', 'askStoyan', { courage: 1 }),
 c('Питам Мира и Калин какво знаят', 'Ask Mira and Kalin what they know', 'askFriends', { mira: 1, kalin: 1 }),
 c('Нищо не питам. Гледам позицията', 'Ask nothing. Study the position', 'studyGlass', { focus: 2 })],
{ plate: 'sealed' }),

n('askStoyan', 3,
`Бай Стоян оставя чая. Дълго бърше очилата си, макар че са чисти.

– Едно време дългите партии се прекъсваха. Който е на ход, записва хода си тайно, слага го в плик и на сутринта се доиграва. Така никой не печели от нощта.

– Аз бях на ход. Срещу мен седеше Виктор. Най-добрият ми приятел. Записах, запечатах. А на сутринта столът му беше празен. Семейството му се беше изнесло през нощта. Съдията ми писа точка.

Слага си очилата.

– Никога не съм я искал тази точка.`,
`Bai Stoyan puts his tea down. He spends a long time wiping his glasses, though they are clean.

"In the old days, long games were adjourned. Whoever was to move wrote it down in secret and sealed it in an envelope, and in the morning you played on. That way nobody profited from the night."

"It was my move. Across from me sat Viktor. My best friend. I wrote it, I sealed it. And in the morning his chair was empty. His family had moved away overnight. The arbiter gave me the point."

He puts his glasses back on.

"I never wanted that point."`,
[c('„А защо не отворихте плика?“', '"Why didn\'t you open the envelope?"', 'whyNot', { courage: 1 }),
 c('Не питам повече', 'Ask nothing more', 'whyNot', { focus: 1 })]),

n('askFriends', 3,
`Мира знае всичко, но половината си измисля. Калин знае половината, но е проверил.

– Партия за първенството на града – казва той. – Бай Стоян срещу Виктор Арнаудов. Били най-добри приятели. Прекъснали я вечерта, а на сутринта Виктор не дошъл. Цялото семейство се изнесло през нощта.
– Точно така – казва Мира. – Избягал с цирка.
– Няма цирк.
– Би било по-добре с цирк.

Бай Стоян ви чува. Разбира се, че ви чува. Мазето е шест на осем метра.`,
`Mira knows everything but makes up half of it. Kalin knows half but has checked.

"A game for the town championship," he says. "Bai Stoyan against Viktor Arnaudov. They were best friends. They adjourned in the evening, and in the morning Viktor didn't come. The whole family had moved away overnight."
"Exactly," says Mira. "He ran off with the circus."
"There is no circus."
"It would be better with a circus."

Bai Stoyan hears you. Of course he hears you. The basement is six metres by eight.`,
[c('Отивам при него', 'Go over to him', 'whyNot', { courage: 1 }), c('Оставям го на мира за тази вечер', 'Leave him in peace for tonight', 'whyNot', { focus: 1 })]),

n('studyGlass', 3,
`Броиш полетата. Пешката е на една крачка от превръщането. Всеки на твое място би я направил дама, без да мисли. Но черният цар стои в ъгъла, без нито едно свободно поле, и това те тревожи, макар че не можеш да кажеш защо.

– Две минути без да мигнеш – чува се гласът на бай Стоян. – Повечето питат кой е спечелил. Ти гледаш.

Сяда до теб. Столът скърца като стара врата.

– Срещу мен седеше Виктор. Най-добрият ми приятел. Запечатах хода си, а на сутринта столът му беше празен. Изнесли се през нощта. Съдията ми писа точка. Никога не съм я искал.`,
`You count the squares. The pawn is one step from promotion. Anyone in your place would make a queen without thinking. But the black king stands in the corner with not a single free square, and that bothers you, although you couldn't say why.

"Two minutes without blinking," says Bai Stoyan's voice. "Most people ask who won. You look."

He sits down next to you. The chair creaks like an old door.

"Across from me sat Viktor. My best friend. I sealed my move, and in the morning his chair was empty. They had moved away overnight. The arbiter gave me the point. I never wanted it."`,
[c('„Какво пише в плика?“', '"What does the envelope say?"', 'whyNot', { set: 'sawTrap', courage: 1 })]),

n('whyNot', 3,
`– Защо не съм го отворил ли? – казва бай Стоян. – Защото ходът е за двама. Ако го отворя сам, партията свършва. А така още се играе.

Той духа праха от стъклото, макар че няма прах.

– Виктор реши, че съм записал печелившия ход и че не е искал да гледа. Така поне ми предадоха. Петдесет и две години мисля какво да му отговоря.

Тримата се качвате мълчаливо по осемте стъпала. Горе Мира спира под стрехата.

– Трябва да го намерим – казва тя. И за пръв път не се шегува.`,
`"Why haven't I opened it?" says Bai Stoyan. "Because the move is for two. If I open it alone, the game is over. This way it's still being played."

He blows the dust off the glass, though there isn't any.

"Viktor decided I had sealed the winning move, and that he didn't care to watch. That's what I was told, anyway. I've been thinking about my answer for fifty-two years."

The three of you climb the eight steps in silence. At the top Mira stops under the eaves.

"We have to find him," she says. And for once she isn't joking.`,
[c('„Заедно“', '"Together."', 'letter', { mira: 1, kalin: 1, set: 'pact' }),
 c('„Може би той не иска да бъде намерен“', '"Maybe he doesn\'t want to be found."', 'letter', { focus: 1, kalin: 1 })]),

n('letter', 4,
`Две седмици по-късно на твоята кука вече виси якето ти, а отдолу пише {name}.

В петък леля Веска от библиотеката слиза с писмо. Държи го с два пръста, като нещо, намерено в мивката. От общината: помещението се отдава под наем. „Освен ако клубът докаже дейност с обществено значение до края на ноември.“

– Какво ще рече „обществено значение“? – пита Дани.
– Купа – казва Мира. – Купата на Речен за отбори. След три седмици.
– Печели я „Гамбит“ – казва Калин. – Всяка година. Имат зала, треньор и суичъри.`,
`Two weeks later your jacket hangs on your own hook, and under it is written {name}.

On Friday Aunt Veska from the library comes down with a letter. She holds it with two fingers, like something found in a sink. From the town hall: the room is to be rented out. "Unless the club demonstrates activity of public importance by the end of November."

"What does 'public importance' mean?" asks Dani.
"A cup," says Mira. "The Rechen Team Cup. In three weeks."
"Gambit Academy wins it," says Kalin. "Every year. They have a hall, a coach and hoodies."`,
[c('„Тогава ще ги победим“', '"Then we\'ll beat them."', 'team', { courage: 1, mira: 1 }),
 c('„Колко часа тренировка са три седмици?“', '"How many hours of practice is three weeks?"', 'team', { focus: 1, kalin: 1 })],
{ plate: 'letter' }),

n('team', 4,
`Отборът е от трима. Мира, Калин и ти. Дани е резерва и вече си шие номер на пуловера.

Бай Стоян окачва демонстрационната дъска, онази със зеленото платно и джобчетата.

– Имате време за две неща, ако искате да ги направите добре. Мира ще ви учи да удряте. Калин да не падате. Аз ще ви уча да мислите какво иска другият.

– А ако опитаме и трите? – пита Мира.
– Тогава ще се научите да бързате.`,
`A team is three people. Mira, Kalin and you. Dani is the reserve and is already sewing a number onto his jumper.

Bai Stoyan hangs up the demonstration board, the one with the green cloth and the little pockets.

"You have time for two things if you want to do them well. Mira will teach you to hit. Kalin will teach you not to fall. I will teach you to think about what the other person wants."

"And if we try all three?" asks Mira.
"Then you'll learn to rush."`,
[c('Към тренировките', 'Start training', 'hub')])
]
