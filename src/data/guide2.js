const L = (id, cat, bg, en, tbg, ten, x = {}) => ({ id, cat, title: { bg, en }, text: { bg: tbg, en: ten }, ...x })

export default [
L('principles', 'opening', 'Първите десет хода', 'The first ten moves',
`Не е нужно да учиш варианти наизуст. Нужни са ти четири навика:

• заеми центъра с пешка: e4 или d4;
• развий конете и офицерите, всеки с по един ход;
• рокирай;
• свържи топовете, като отместиш дамата.

Преди всеки ход в дебюта питай: помага ли това на някоя фигура, която още спи?`,
`You don't need to memorise variations. You need four habits:

• take the centre with a pawn: e4 or d4;
• develop knights and bishops, one move each;
• castle;
• connect your rooks by moving the queen off the back rank.

Before every opening move, ask: does this help a piece that is still asleep?`,
{ fen: 'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7', marks: 'e4 d4 e5 d5' }),

L('mistakes', 'opening', 'Капани и чести грешки', 'Traps and common mistakes',
`Най-честите грешки в началото:

• три хода с една и съща фигура;
• ранна дама;
• ходове с крайните пешки a и h „за всеки случай“;
• забравена рокада;
• гонене на пешка, докато другият развива.

И детският мат: Дh5, Оc4 и Дxf7. Полето f7 (и f2) е най-слабото в началото, защото го пази само царят. Познавай го, за да не се хванеш. Не разчитай на него, за да печелиш.`,
`The most common early mistakes:

• three moves with the same piece;
• an early queen;
• moving the edge pawns a and h "just in case";
• forgetting to castle;
• chasing a pawn while the other side develops.

And scholar's mate: Qh5, Bc4 and Qxf7. The square f7 (and f2) is the weakest at the start because only the king guards it. Know it so you don't fall for it. Don't rely on it to win.`,
{ fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3', arrows: 'h5f7 c4f7', try: { sol: ['g7g6'], accept: ['d8e7', 'd8f6', 'g8h6'], free: true, q: { bg: 'Черните са на ход. Спри мата на f7.', en: 'Black to move. Stop the mate on f7.' } } }),

L('choose', 'opening', 'Как да избереш дебют', 'How to choose an opening',
`Избери по един дебют за белите и по един срещу e4 и d4. Играй ги половин година. Ще ги научиш от собствените си грешки, а това не се забравя.

Ако обичаш атака като Мира: шотландска партия или виенска. Ако обичаш сигурност като Калин: Лондонска система, Каро-Кан. Ако искаш да мислиш като бай Стоян: испанска партия и отказан дамски гамбит.

В „Дебюти“ ще намериш ходовете и идеята зад всеки.`,
`Pick one opening for White and one each against e4 and d4. Play them for half a year. You will learn them from your own mistakes, and that sticks.

If you like attacking, as Mira does: the Scotch or the Vienna. If you like safety, as Kalin does: the London System, the Caro-Kann. If you want to think like Bai Stoyan: the Ruy Lopez and the Queen's Gambit Declined.

In "Openings" you will find the moves and the idea behind each one.`,
{ fen: 'r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3' }),

L('plan', 'strategy', 'Как се прави план', 'How to make a plan',
`Когато няма тактика, повечето хора местят нещо и чакат. Вместо това задай три въпроса:

1. Коя е най-лошо поставената ми фигура? Подобри нея.
2. Какво иска противникът? Може ли да му попреча евтино?
3. Къде ми сочат пешките? Играй натам, където имаш повече място.

Лош план е по-добър от никакъв. Сменяй го само ако позицията се е променила, а не настроението ти.`,
`When there is no tactic, most people move something and wait. Instead, ask three questions:

1. Which is my worst-placed piece? Improve that one.
2. What does my opponent want? Can I stop it cheaply?
3. Which way do my pawns point? Play where you have more space.

A bad plan is better than none. Change it only if the position has changed, not your mood.`,
{ fen: 'r2q1rk1/pp2bppp/2n1pn2/3p4/3P4/2NBPN2/PP3PPP/R2Q1RK1 w - - 0 12', arrows: 'a1c1 f3e5' }),

L('structure', 'strategy', 'Пешечна структура', 'Pawn structure',
`Пешките са скелетът на позицията. Три слабости, които да познаваш:

• изолирана пешка: няма съседки, които да я пазят;
• удвоени пешки: две на един вертикал, пречат си;
• изостанала пешка: съседките ѝ са отишли напред, а тя не може.

И една сила: проходна пешка. Няма чужди пешки пред нея и встрани. Тя връзва фигурите на противника, защото някой винаги трябва да я гледа.`,
`Pawns are the skeleton of the position. Three weaknesses to know:

• isolated pawn: no neighbours to guard it;
• doubled pawns: two on one file, in each other's way;
• backward pawn: its neighbours have moved on and it can't follow.

And one strength: a passed pawn. No enemy pawns stand in front of it or beside its path. It ties down your opponent's pieces, because someone always has to watch it.`,
{ fen: '4k3/pp3ppp/8/3p4/P7/8/1P3PPP/4K3 w - - 0 1', marks: 'd5' }),

L('squares', 'strategy', 'Силни полета', 'Strong squares',
`Силно поле е място, от което чужда пешка вече не може да те прогони. Кон на такова поле в центъра, пазен от пешка, често струва колкото топ.

Как се създават: когато противникът мести пешка, погледни какво е спряла да пази. Всяка пешка оставя следа зад себе си.`,
`A strong square is one from which no enemy pawn can chase you any more. A knight on such a square in the centre, guarded by a pawn, is often worth as much as a rook.

How they appear: when your opponent moves a pawn, look at what it has stopped guarding. Every pawn leaves a trace behind it.`,
{ fen: 'r2q1rk1/pp3pp1/3p3p/3Np3/4P3/8/PPP2PPP/R2Q1RK1 w - - 0 1', marks: 'd5', arrows: 'd5e7 d5f6 d5c7 d5b6' }),

L('bishops', 'strategy', 'Добър и лош офицер', 'Good and bad bishops',
`Офицер, чиито пешки стоят на полета с неговия цвят, е лош: собствените му хора са стена. Ако пешките ти са на другия цвят, той е добър.

Правило за всеки ден: поставяй пешките си на цвят, различен от този на офицера ти. Ако вече е лош, извади го пред пешките или го размени.

Разноцветните офицери (единият бял, другият черен) често водят до реми в ендшпила, но помагат на атакуващия, докато има дами.`,
`A bishop whose pawns stand on its own colour is bad: its own people are the wall. If your pawns are on the other colour, it is good.

An everyday rule: put your pawns on the opposite colour from your bishop. If it is already bad, get it outside the pawns or trade it.

Opposite-coloured bishops often lead to a draw in the endgame, but they help the attacker while queens are still on.`,
{ fen: '6k1/pp1b1ppp/4p3/3pP3/3P4/3B4/PP3PPP/6K1 w - - 0 1', arrows: 'd3h7 d3a6', marks: 'd7 e6 d5' }),

L('files', 'strategy', 'Отворени линии и седми хоризонтал', 'Open files and the seventh rank',
`Топът иска вертикал без пешки. Заеми го пръв, после удвои топовете на него. Целта е да влезеш на седмия хоризонтал (за черните на втория): там са пешките и там царят е отрязан.

Два топа на седмия хоризонтал старите майстори наричат „слепите прасета“, защото изяждат всичко.`,
`A rook wants a file with no pawns. Take it first, then double your rooks on it. The aim is to get to the seventh rank (the second for Black): the pawns live there, and the king is cut off there.

The old masters called two rooks on the seventh "blind pigs", because they eat everything.`,
{ fen: '6k1/pp3ppp/8/8/8/8/PP3PPP/2R3K1 w - - 0 1', arrows: 'c1c7', try: { sol: ['c1c7'], accept: ['c1c8'], free: true, first: true, q: { bg: 'Вкарай топа на седмия хоризонтал.', en: 'Bring the rook to the seventh rank.' } } }),

L('kingsafety', 'strategy', 'Атака срещу царя', 'Attacking the king',
`Атака се прави с повече фигури, отколкото пазят. Брой: колко мои сочат към царя и колко негови го пазят? Ако имаш поне с една повече, търси удар.

Най-честата цел е h7 (или h2). Офицер на d3, дама на h5 и кон на g5 са класическият отряд. Преди да жертваш, намери два конкретни хода след жертвата. „Все нещо ще има“ не е вариант.`,
`You attack with more pieces than defend. Count: how many of mine point at the king and how many of his guard him? If you have at least one more, look for a strike.

The most common target is h7 (or h2). A bishop on d3, a queen on h5 and a knight on g5 are the classic squad. Before you sacrifice, find two concrete moves after it. "There must be something" is not a variation.`,
{ fen: 'r1bq1rk1/pp1nbppp/2p1p3/3p2N1/3P4/3BP3/PPP2PPP/R2QK2R w KQ - 0 9', arrows: 'd1h5 d3h7 g5h7' }),

L('prophylaxis', 'strategy', 'Какво иска другият', 'What the other side wants',
`Любимият въпрос на бай Стоян. След всеки чужд ход спри и кажи наум: „Той мести това, защото иска...“

Ако намериш отговора, имаш три възможности: да го спреш, да го игнорираш, ако твоята заплаха е по-голяма, или да го оставиш и да му подготвиш капан.

Повечето груби грешки не са от незнание. Те са от непрочетен чужд ход.`,
`Bai Stoyan's favourite question. After each of your opponent's moves, stop and say to yourself: "He moved that because he wants..."

Once you find the answer you have three options: stop it, ignore it if your own threat is bigger, or let it happen and have a trap ready.

Most blunders don't come from not knowing. They come from an opponent's move that nobody read.`,
{ fen: '3r2k1/5ppp/8/8/8/2N5/1q3PPP/3R2K1 b - - 0 1', arrows: 'b2c3 d1d8', try: { sol: ['d8d1'], free: true, q: { bg: 'Черните са на ход. Конят е безплатен, но белите заплашват Тxd8 с мат. Какво играеш?', en: 'Black to move. The knight is free, but White threatens Rxd8 mate. What do you play?' } } }),

L('kq', 'endgame', 'Мат с дама', 'Mate with a queen',
`Цар и дама срещу цар е най-важният мат. Методът:

1. С дамата затваряй царя в правоъгълник, все по-малък, на скок на кон от него.
2. Щом стигне ръба, спри дамата и доведи своя цар.
3. Матирай отблизо.

Най-честата грешка е пат. Когато чуждият цар е на ръба, винаги му оставяй по едно поле, докато царят ти дойде. Упражни го в „Ендшпили“.`,
`King and queen against king is the most important mate of all. The method:

1. Use the queen to box the king into a smaller and smaller rectangle, a knight's move away from him.
2. Once he reaches the edge, stop the queen and bring your own king.
3. Mate from close up.

The most common mistake is stalemate. When the enemy king is on the edge, always leave him one square until your king arrives. Practise it in "Endgames".`,
{ fen: '3k4/8/3K4/8/8/8/8/6Q1 w - - 0 1', try: { sol: ['g1g8'], q: { bg: 'Мат с един ход.', en: 'Mate in one.' } } }),

L('kr', 'endgame', 'Мат с топ', 'Mate with a rook',
`Топът реже дъската на две. Царят ти застава срещу чуждия, през едно поле. Тогава шах отстрани го принуждава да отстъпи с един ред. Повтаряш, докато стигне ръба.

Ако чуждият цар нападне топа, премести топа далеч по същата линия. Ако царете не са един срещу друг, изчакай с топа едно поле. Изчакването е ход.`,
`The rook cuts the board in two. Your king stands opposite the enemy king, one square apart. Then a check from the side forces him back a row. Repeat until he reaches the edge.

If the enemy king attacks the rook, slide it far away along the same line. If the kings aren't facing each other, wait one square with the rook. Waiting is a move.`,
{ fen: '3k4/8/3K4/8/8/8/8/7R w - - 0 1', arrows: 'h1h8', try: { sol: ['h1h8'], q: { bg: 'Царете са един срещу друг. Дай мат.', en: 'The kings face each other. Give mate.' } } }),

L('square', 'endgame', 'Правилото на квадрата', 'The rule of the square',
`Ще хване ли царят тичащата пешка? Не брой ходове. Начертай квадрат от пешката до последния хоризонтал и настрани на същото разстояние. Ако царят може да влезе в квадрата, хваща я. Ако не може, пешката става дама.

Внимавай: пешка на началното си място може да скочи с две, затова смятай квадрата от следващото поле.`,
`Will the king catch the running pawn? Don't count moves. Draw a square from the pawn to the last rank and the same distance sideways. If the king can step into the square, he catches it. If not, the pawn becomes a queen.

Careful: a pawn on its starting square may jump two, so draw the square from the next one.`,
{ fen: '8/8/8/P4k2/8/8/8/6K1 b - - 0 1', marks: 'a5 a8 d8 d5', try: { sol: ['f5e6'], free: true, q: { bg: 'Черните са на ход. Влез в квадрата на пешката.', en: 'Black to move. Step into the pawn\'s square.' } } }),

L('opposition', 'endgame', 'Опозиция', 'The opposition',
`Двата царя са един срещу друг през едно поле. Който е на ход, трябва да отстъпи. Другият има опозицията.

В ендшпила с една пешка това решава всичко: царят трябва да е пред пешката и да вземе опозицията. Тогава чуждият цар се отмества и пешката минава.

Правило: ако царят ти стигне шестия хоризонтал пред пешката си, печелиш винаги (освен с крайна пешка).`,
`The two kings face each other with one square between them. Whoever has to move must give way. The other side has the opposition.

In an endgame with one pawn this decides everything: the king must be in front of the pawn and take the opposition. Then the enemy king steps aside and the pawn goes through.

Rule: if your king reaches the sixth rank in front of his pawn, you always win (except with an edge pawn).`,
{ fen: '8/3k4/8/8/2PK4/8/8/8 w - - 0 1', try: { sol: ['d4d5'], q: { bg: 'Един ход печели, всички други са реми.', en: 'One move wins, all the others draw.' } } }),

L('rookend', 'endgame', 'Топовни ендшпили', 'Rook endgames',
`Най-честите ендшпили изобщо. Три неща, които ще ти спестят десетки точки:

• топовете стоят зад проходните пешки, и своите, и чуждите;
• отрежи чуждия цар с топа си по вертикал;
• в защита бъди активен: по-добре пешка по-малко и жив топ, отколкото вързан топ.

Две имена за запомняне: позиция на Лусена (печели, строиш „мост“ с топа на четвъртия хоризонтал) и позиция на Филидор (реми, държиш топа на шестия хоризонтал, докато пешката тръгне, после даваш шахове отзад).`,
`The most common endgames of all. Three things that will save you dozens of points:

• rooks belong behind passed pawns, your own and your opponent's;
• cut off the enemy king with your rook along a file;
• when defending, stay active: better a pawn down with a lively rook than a rook tied up.

Two names to remember: the Lucena position (winning, you "build a bridge" with the rook on the fourth rank) and the Philidor position (a draw, you hold the rook on the sixth rank until the pawn advances, then check from behind).`,
{ fen: '3K4/3P1k2/8/8/8/8/2r5/4R3 w - - 0 1', arrows: 'e1e4', marks: 'e4', try: { sol: ['e1e4'], free: true, q: { bg: 'Лусена: започни да строиш моста. Топът отива на четвъртия хоризонтал.', en: 'Lucena: start building the bridge. The rook goes to the fourth rank.' } } }),

L('think', 'club', 'Какво да мислиш при всеки ход', 'What to think at every move',
`Калин го е написал на гърба на тетрадката си:

1. Какво заплашва последният ход?
2. Има ли шахове, взимания, заплахи? За мен и за него.
3. Избери два-три хода и виж докрай най-добрия отговор на всеки.
4. Преди да пуснеш фигурата: безопасно ли е полето?

Четвъртата точка трае две секунди и спасява повече партии от всички книги.`,
`Kalin has written it on the back of his notebook:

1. What does the last move threaten?
2. Are there checks, captures, threats? For me and for him.
3. Pick two or three moves and find the best reply to each.
4. Before you let go of the piece: is that square safe?

Point four takes two seconds and saves more games than all the books.`,
{ fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p1N1/2B1P3/8/PPPP1PPP/RNBQK2R b KQkq - 5 4', arrows: 'c4f7 g5f7' }),

L('clock', 'club', 'Часовникът', 'The clock',
`Всеки играч има свое време. Местиш и натискаш с ръката, с която си местил. Свърши ли времето ти, губиш, освен ако противникът няма с какво да матира.

Форматите: блиц (до 10 минути), ускорен шах (между 10 и 60), класически (час и повече). „5+3“ значи пет минути и по три секунди добавка на ход.

Разпредели времето си: малко за дебюта, повече за средата, резерв за края. И не бързай, защото другият бърза.`,
`Each player has their own time. You move, then press with the same hand you moved with. If your time runs out you lose, unless your opponent has nothing to mate with.

The formats: blitz (up to 10 minutes), rapid (between 10 and 60), classical (an hour or more). "5+3" means five minutes plus three seconds per move.

Budget your time: little for the opening, more for the middle, a reserve for the end. And don't hurry because the other person is hurrying.`),

L('etiquette', 'club', 'Правила и добър тон', 'Rules and good manners',
`На турнир:

• пипнато е играно: докоснеш ли фигура, местиш я. Ако само я наместваш, кажи първо „наместям“;
• подаваш ръка преди и след партията;
• телефонът е изключен и далеч от дъската;
• не говориш и никой не ти помага, дори с поглед;
• предлагаш реми, след като изиграеш хода си и преди да натиснеш часовника;
• при спор спираш часовника и викаш съдия.

Когато губиш, предай се или играй докрай, но без въздишки. Когато печелиш, помогни на другия да намери къде е сгрешил, ако поиска.`,
`At a tournament:

• touch-move: if you touch a piece, you move it. If you are only straightening it, say "I adjust" first;
• shake hands before and after the game;
• your phone is off and away from the board;
• you don't talk, and nobody helps you, not even with a glance;
• you offer a draw after making your move and before pressing the clock;
• in a dispute, stop the clock and call the arbiter.

When you are losing, resign or play on, but without the sighing. When you win, help the other person find where it went wrong, if they would like that.`),

L('analyse', 'club', 'Как да разбираш загубите си', 'How to learn from a loss',
`Веднага след партията, преди да пуснеш компютъра:

1. Къде се почувства несигурно? Отбележи го.
2. Кой беше ходът, след който всичко се обърна?
3. Какво не видя: чужда заплаха, своя възможност или края на варианта?

Едва тогава виж анализа. Търси една повтаряща се грешка, не двайсет случайни. Поправиш ли нея, рейтингът ти сам ще се вдигне.

Всяка партия тук може да бъде разгледана ход по ход след края.`,
`Right after the game, before you switch on the computer:

1. Where did you feel unsure? Mark it.
2. Which move turned everything around?
3. What did you miss: a threat, your own chance, or the end of a line?

Only then look at the analysis. Search for one mistake that repeats, not twenty random ones. Fix that one and your rating will rise by itself.

Every game here can be reviewed move by move when it is over.`),

L('rating', 'club', 'Рейтинг Ело', 'The Elo rating',
`Рейтингът казва с какъв резултат се очаква да играеш срещу някого. Разлика от 200 точки значи, че по-силният взима около три от четири точки.

Печелиш ли срещу по-силен, качваш много. Губиш ли от по-слаб, падаш много. Затова рейтингът мърда всеки ден и не казва кой си.

В „Инструменти“ има калкулатор, с който да видиш колко ще донесе следващата партия.`,
`A rating predicts the score you should expect against someone. A difference of 200 points means the stronger player takes about three points out of four.

Beat someone stronger and you gain a lot. Lose to someone weaker and you drop a lot. So the number moves every day and doesn't tell you who you are.

In "Tools" there is a calculator that shows what your next game could bring.`),

L('train', 'club', 'План за тренировки', 'A training plan',
`Половин час на ден стига. Един добър ден в клуба:

• 10 минути задачи, бавно, без да налучкваш;
• 15 минути една партия, в която мислиш;
• 5 минути поглед назад: една грешка и една добра идея.

Веднъж седмично добави един ендшпил. Почивай, когато сгрешиш три поредни задачи: умората учи на лоши навици.

И играй с хора. Никой не е обикнал шаха заради рейтинг.`,
`Half an hour a day is enough. A good day at the club:

• 10 minutes of puzzles, slowly, without guessing;
• 15 minutes for one game in which you actually think;
• 5 minutes looking back: one mistake and one good idea.

Once a week add an endgame. Take a break after three wrong puzzles in a row: tiredness teaches bad habits.

And play with people. Nobody ever fell in love with chess because of a rating.`)
]
