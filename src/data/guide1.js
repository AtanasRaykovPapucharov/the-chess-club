const L = (id, cat, bg, en, tbg, ten, x = {}) => ({ id, cat, title: { bg, en }, text: { bg: tbg, en: ten }, ...x })

export const CATS = [
  { id: 'basics', bg: 'Първи стъпки', en: 'First steps' },
  { id: 'tactics', bg: 'Тактика', en: 'Tactics' },
  { id: 'opening', bg: 'Дебют', en: 'The opening' },
  { id: 'strategy', bg: 'Стратегия', en: 'Strategy' },
  { id: 'endgame', bg: 'Ендшпил', en: 'The endgame' },
  { id: 'club', bg: 'В клуба и на турнир', en: 'Club and tournament' }
]

export default [
L('board', 'basics', 'Дъската', 'The board',
`Дъската има 64 полета: 8 вертикала (от a до h) и 8 хоризонтала (от 1 до 8). Всяко поле има име, например e4: вертикал e, хоризонтал 4.

Постави дъската така, че долу вдясно всеки играч да има светло поле. Дамите застават на своя цвят: бялата на светлото d1, черната на тъмното d8. Белите винаги започват.

Диагоналите нямат имена, но са също толкова важни. Най-дългите са a1–h8 и h1–a8.`,
`The board has 64 squares: 8 files (a to h) and 8 ranks (1 to 8). Every square has a name, for example e4: the e-file, the fourth rank.

Place the board so that each player has a light square in the bottom right corner. Queens start on their own colour: the white one on the light square d1, the black one on the dark square d8. White always moves first.

Diagonals have no names but matter just as much. The longest are a1–h8 and h1–a8.`,
{ fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', marks: 'e4 h1' }),

L('rook', 'basics', 'Топът', 'The rook',
`Топът върви направо: по вертикал или хоризонтал, колкото полета иска. Не прескача фигури. Взима, като застане на мястото на чуждата фигура.

В началото топовете са затворени в ъглите. Силата им идва по-късно, когато се отворят линии. Празен вертикал е магистрала за топ.`,
`The rook moves in straight lines along a file or a rank, as many squares as it likes. It can't jump over pieces. It captures by landing on the enemy piece's square.

At first the rooks are shut in the corners. Their power comes later, when lines open up. An empty file is a motorway for a rook.`,
{ fen: '8/8/8/3R4/8/8/8/8 w - - 0 1', arrows: 'd5d8 d5d1 d5a5 d5h5', stars: { piece: 'R', from: 'a1', to: 'a6 f6 f2 c2' } }),

L('bishop', 'basics', 'Офицерът', 'The bishop',
`Офицерът се движи по диагонал, колкото полета иска, но никога не сменя цвета на полетата си. Всеки играч има един белополен и един чернополен.

Двата офицера заедно покриват цялата дъска. Затова опитните играчи не ги разменят без причина. Офицерът обича дълги, свободни диагонали и мрази собствените си пешки на пътя.`,
`The bishop moves diagonally, as far as it likes, but never changes the colour of its squares. Each player has one light-squared and one dark-squared bishop.

Together the two bishops cover the whole board. That is why experienced players don't trade them without a reason. A bishop loves long open diagonals and hates its own pawns in the way.`,
{ fen: '8/8/8/3B4/8/8/8/8 w - - 0 1', arrows: 'd5a8 d5g8 d5a2 d5h1', stars: { piece: 'B', from: 'c1', to: 'h6 f8 b4 e1' } }),

L('queen', 'basics', 'Дамата', 'The queen',
`Дамата съчетава топ и офицер: движи се направо и по диагонал. Тя е най-силната фигура.

Точно затова не бързай да я изкарваш. Ако излезе рано, противникът ще развива фигурите си, като я гони, а ти ще губиш ходове.`,
`The queen combines rook and bishop: she moves in straight lines and diagonally. She is the strongest piece.

That is exactly why you shouldn't rush her out. If she comes out early, your opponent develops pieces by chasing her while you lose moves.`,
{ fen: '8/8/8/3Q4/8/8/8/8 w - - 0 1', arrows: 'd5d8 d5d1 d5a5 d5h5 d5a8 d5g8 d5a2 d5h1', stars: { piece: 'Q', from: 'd1', to: 'h5 e8 b5 b1 g6' } }),

L('knight', 'basics', 'Конят', 'The knight',
`Конят прави Г: две полета направо и едно встрани. Само той прескача други фигури. При всеки ход сменя цвета на полето си.

В центъра конят вижда осем полета, в ъгъла само две. Затова старото правило казва: „Кон в края на дъската е срам.“ Конят е най-опасен отблизо и в затворени позиции.`,
`The knight moves in an L: two squares straight and one to the side. It is the only piece that jumps over others. With every move it changes the colour of its square.

In the centre a knight sees eight squares, in the corner only two. Hence the old saying: "A knight on the rim is dim." It is most dangerous at close range and in closed positions.`,
{ fen: '8/8/8/3N4/8/8/8/8 w - - 0 1', arrows: 'd5e7 d5f6 d5f4 d5e3 d5c3 d5b4 d5b6 d5c7', stars: { piece: 'N', from: 'b1', to: 'c3 e4 f6 g8' } }),

L('king', 'basics', 'Царят', 'The king',
`Царят върви по едно поле във всички посоки. Той е единствената фигура, която не може да бъде взета: целта на играта е да го притиснеш така, че да няма изход.

Царят не може да стъпва на поле, което чужда фигура напада. Затова двата царя никога не застават един до друг.

В началото го крием. В края на партията, когато дъската се изпразни, той се превръща в силна фигура.`,
`The king moves one square in any direction. He is the only piece that can't be captured: the aim of the game is to trap him with no way out.

The king may not step onto a square attacked by an enemy piece. That is why the two kings never stand side by side.

Early on we hide him. Late in the game, when the board empties, he becomes a strong piece.`,
{ fen: '8/8/8/3K4/8/8/8/8 w - - 0 1', arrows: 'd5d6 d5e6 d5e5 d5e4 d5d4 d5c4 d5c5 d5c6', stars: { piece: 'K', from: 'e1', to: 'e2 f3 g4 g5' } }),

L('pawn', 'basics', 'Пешката', 'The pawn',
`Пешката върви само напред с по едно поле, а от началното си място може да тръгне с две. Взима иначе: по диагонал напред, с едно поле.

Пешките никога не се връщат. Затова всеки ход с пешка е решение, което остава. Те оформят „терена“ на партията: къде има път и къде има стена.`,
`The pawn moves only forward, one square at a time, but may start with two squares from its first position. It captures differently: one square diagonally forward.

Pawns never go back. So every pawn move is a decision that stays. They shape the terrain of the game: where there is a road and where there is a wall.`,
{ fen: '4k3/8/8/3p1p2/4P3/8/P7/4K3 w - - 0 1', arrows: 'a2a4 e4d5 e4f5 e4e5' }),

L('promotion', 'basics', 'Превръщане на пешката', 'Promotion',
`Стигне ли пешка до последния хоризонтал, тя веднага се превръща в дама, топ, офицер или кон. По избор и без значение какво вече има на дъската. Може да имаш и две дами.

Почти винаги избираме дама. Но понякога кон дава шах, който дамата не може, а понякога топ спестява пат. В историята на клуба това има значение.`,
`When a pawn reaches the last rank it immediately becomes a queen, rook, bishop or knight. You choose, whatever is already on the board. You can have two queens.

We nearly always choose a queen. But sometimes a knight gives a check a queen can't, and sometimes a rook avoids stalemate. In the story of the club, that matters.`,
{ fen: '8/3q1P1k/8/8/8/8/5PPP/6K1 w - - 0 1', arrows: 'f7f8', try: { sol: ['f7f8n', 'h7g7', 'f8d7'], q: { bg: 'Белите са на ход. В какво трябва да се превърне пешката?', en: 'White to move. What should the pawn become?' } } }),

L('check', 'basics', 'Шах, мат и пат', 'Check, mate and stalemate',
`Шах е, когато царят е нападнат. Има точно три начина да се защитиш: да избягаш, да вземеш нападателя или да поставиш фигура помежду им. Срещу кон третото не помага.

Мат е шах, от който няма спасение. Партията свършва.

Пат е друго: играчът на ход не е в шах, но няма нито един позволен ход. Това е реми. Когато печелиш, преди всеки ход се питай: оставям ли му ход?`,
`Check means the king is attacked. There are exactly three ways to answer: run away, capture the attacker, or put a piece in between. Against a knight the third one doesn't help.

Mate is a check with no escape. The game ends.

Stalemate is different: the player to move is not in check but has no legal move at all. That is a draw. When you are winning, ask before every move: am I leaving him a move?`,
{ fen: '7k/8/5K2/6Q1/8/8/8/8 w - - 0 1', try: { sol: ['g5g7'], q: { bg: 'Дай мат с един ход. Пази се от пат!', en: 'Give mate in one. Beware of stalemate!' } } }),

L('castling', 'basics', 'Рокада', 'Castling',
`Рокадата е единственият ход с две фигури: царят отива две полета към топа, а топът го прескача и застава до него. Така царят се прибира, а топът излиза.

Може само ако: нито царят, нито този топ са местени; между тях няма фигури; царят не е в шах, не минава през нападнато поле и не стига до такова.

Рокирай рано, обикновено до десетия ход. В повечето партии това е най-добрият подарък за царя ти.`,
`Castling is the only move with two pieces: the king goes two squares towards the rook, and the rook hops over and lands beside him. The king gets home and the rook gets out.

It is allowed only if neither the king nor that rook has moved, there are no pieces between them, and the king is not in check, doesn't pass through an attacked square and doesn't land on one.

Castle early, usually by move ten. In most games it is the best present you can give your king.`,
{ fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 5', arrows: 'e1g1 h1f1', try: { sol: ['e1g1'], q: { bg: 'Направи къса рокада: премести царя две полета надясно.', en: 'Castle short: move the king two squares to the right.' }, free: true } }),

L('enpassant', 'basics', 'Ан пасан', 'En passant',
`Ако пешка мине с две полета и застане до чужда пешка, чуждата може да я вземе, сякаш е минала само с едно. Това се нарича ан пасан, „пътьом“.

Правото важи само веднага, на следващия ход. После изчезва. Не е грешка на програмата, а правило отпреди няколко века: пешката не може да избяга от среща.`,
`If a pawn moves two squares and lands next to an enemy pawn, that enemy may capture it as if it had moved only one. This is called en passant, "in passing".

The right exists only immediately, on the very next move. Then it is gone. It isn't a bug in the program but a rule several centuries old: a pawn can't dodge a meeting.`,
{ fen: '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1', marks: 'd6', try: { sol: ['e5d6'], q: { bg: 'Черните току-що изиграха d7–d5. Вземи пешката пътьом.', en: 'Black has just played d7–d5. Capture the pawn in passing.' }, free: true } }),

L('draws', 'basics', 'Кога е реми', 'When it is a draw',
`Партията завършва реми при:

• пат;
• взаимно съгласие;
• трикратно повторение на една и съща позиция;
• 50 хода без взета фигура и без ход с пешка;
• недостатъчно материал, например цар и кон срещу сам цар.

Вечният шах е честа спасителна котва: ако можеш да даваш шах безкрай, позицията се повтаря и спасяваш половин точка.`,
`A game is drawn by:

• stalemate;
• agreement;
• the same position occurring three times;
• 50 moves without a capture or a pawn move;
• insufficient material, such as king and knight against a lone king.

Perpetual check is a common lifeline: if you can keep giving check for ever, the position repeats and you save half a point.`,
{ fen: '8/8/4k3/8/3N4/3K4/8/8 w - - 0 1' }),

L('values', 'basics', 'Колко струва всяка фигура', 'What the pieces are worth',
`Ориентир при размяна:

• пешка: 1
• кон: 3
• офицер: 3, често малко повече
• топ: 5
• дама: 9
• цар: безценен

Кон и офицер са леки фигури, топ и дама са тежки. Топ срещу лека фигура се нарича „качество“.

Числата са ориентир, не закон. Кон, който дава мат, струва повече от дама в ъгъла.`,
`A guide for trades:

• pawn: 1
• knight: 3
• bishop: 3, often a little more
• rook: 5
• queen: 9
• king: priceless

Knights and bishops are minor pieces, rooks and queens are major pieces. A rook for a minor piece is called "the exchange".

The numbers are a guide, not a law. A knight that gives mate is worth more than a queen in the corner.`,
{ fen: '4k3/8/8/2n1r3/3P4/8/8/4K3 w - - 0 1', try: { sol: ['d4e5'], q: { bg: 'Можеш да вземеш коня или топа. Кое е по-добро?', en: 'You can take the knight or the rook. Which is better?' } } }),

L('notation', 'basics', 'Шахматна нотация', 'Chess notation',
`Всеки ход се записва с буква на фигурата и поле: Кf3 значи „кон на f3“. Пешката няма буква: e4.

По български: Ц цар, Д дама, Т топ, О офицер, К кон. На английски: K, Q, R, B, N.

• x взимане: Оxf7
• + шах, # мат
• 0-0 къса рокада, 0-0-0 дълга
• e8Д превръщане
• ! добър ход, ? грешка, !! блестящ, ?? груба грешка
• (=) предложено реми

Записвай партиите си. След месец ще се смееш на някои и ще се гордееш с други.`,
`Each move is written with the piece letter and a square: Nf3 means "knight to f3". Pawns have no letter: e4.

In English: K king, Q queen, R rook, B bishop, N knight. In Bulgarian: Ц, Д, Т, О, К.

• x capture: Bxf7
• + check, # mate
• O-O castle short, O-O-O castle long
• e8=Q promotion
• ! good move, ? mistake, !! brilliant, ?? blunder
• (=) draw offered

Write down your games. A month later you will laugh at some and be proud of others.`,
{ fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2', arrows: 'g1f3' }),

/* ---- Tactics ---- */
L('fork', 'tactics', 'Вилица', 'The fork',
`Една фигура напада две наведнъж. Противникът може да спаси само едната.

Конят е царят на вилиците, защото напада, без да може да бъде нападнат обратно от дама, топ или офицер. Но вилица може да направи всяка фигура, дори пешка.

Търси чужди фигури на полета с еднакъв цвят, които конят може да достигне с един скок.`,
`One piece attacks two at once. Your opponent can save only one of them.

The knight is the king of forks, because it attacks queens, rooks and bishops without being attacked back. But any piece can fork, even a pawn.

Look for enemy pieces on squares of the same colour that a knight could reach in one hop.`,
{ fen: 'r3k3/ppp2ppp/8/3N4/8/8/PPP2PPP/4K3 w - - 0 1', try: { sol: ['d5c7'], q: { bg: 'Намери вилицата на коня.', en: 'Find the knight fork.' } } }),

L('pin', 'tactics', 'Свръзка', 'The pin',
`Свързаната фигура не може да се помести, защото зад нея стои нещо по-ценно. Ако зад нея е царят, свръзката е абсолютна: ходът е забранен. Ако е друга фигура, е относителна: ходът е позволен, но скъп.

Свързва се по линия или диагонал: с дама, топ или офицер. А щом веднъж си свързал фигура, нападни я още веднъж, най-добре с пешка.`,
`A pinned piece can't move because something more valuable stands behind it. If that is the king, the pin is absolute: moving is illegal. If it is another piece, the pin is relative: moving is legal but expensive.

You pin along a line or a diagonal, with a queen, rook or bishop. And once a piece is pinned, attack it again, ideally with a pawn.`,
{ fen: '4k3/8/8/4n3/8/3P1P2/8/R5K1 w - - 0 1', arrows: 'e1e8', try: { sol: ['a1e1'], q: { bg: 'Свържи коня за царя.', en: 'Pin the knight to the king.' }, free: true } }),

L('skewer', 'tactics', 'Рентген (шиш)', 'The skewer',
`Свръзка наопаки: по-ценната фигура е отпред. Нападаш я, тя се дръпва и ти взимаш онази зад нея.

Най-често се случва в ендшпила: топ или офицер дава шах, царят отстъпва, дамата или топът зад него остават без защита.`,
`A pin turned round: the more valuable piece is in front. You attack it, it steps aside, and you take the one behind.

It happens most often in the endgame: a rook or bishop gives check, the king moves away, and the queen or rook behind him is left undefended.`,
{ fen: '4r3/8/8/4k3/8/8/5PPP/R5K1 w - - 0 1', arrows: 'a1e1 e5e8', try: { sol: ['a1e1', 'e5f6', 'e1e8'], q: { bg: 'Дай шах, който печели топ.', en: 'Give a check that wins a rook.' } } }),

L('discovered', 'tactics', 'Откриващо нападение', 'Discovered attack',
`Една фигура се отмества и отваря линия за друга зад нея. Две заплахи с един ход.

Най-страшен е откритият шах: противникът трябва да пази царя си, а отместената фигура взима каквото пожелае. При двоен шах и двете фигури дават шах и само царят може да се спасява.`,
`One piece steps aside and opens a line for another behind it. Two threats in one move.

The most frightening is the discovered check: your opponent must look after the king while the moving piece takes whatever it likes. In a double check both pieces give check, and only the king can respond.`,
{ fen: '4k3/2q5/8/8/4B3/8/4R3/6K1 w - - 0 1', arrows: 'e2e8', try: { sol: ['e4c6'], accept: ['e4g6'], q: { bg: 'Премести офицера така, че да дадеш двоен шах.', en: 'Move the bishop so that you give double check.' }, free: true } }),

L('defender', 'tactics', 'Отстраняване на защитника', 'Removing the defender',
`Ако една фигура пази всичко, удари нея. Три начина:

• вземи я, дори с жертва;
• отвлечи я с нещо, което не може да откаже;
• претовари я с втора задача.

Питай се: кой пази това поле? И какво ще стане, ако го няма?`,
`If one piece is guarding everything, hit that piece. Three ways:

• capture it, even at a cost;
• lure it away with something it can't refuse;
• overload it with a second task.

Ask yourself: who guards this square? And what happens if it is gone?`,
{ fen: '3r2k1/5ppp/8/8/8/8/1Q3PPP/3R2K1 w - - 0 1', arrows: 'd1d8', try: { sol: ['d1d8'], q: { bg: 'Последният хоризонтал има само един пазач. Действай.', en: 'The back rank has a single guard. Act.' } } }),

L('backrank', 'tactics', 'Последният хоризонтал', 'The back rank',
`Царят зад трите си пешки е в безопасност, докато топ или дама не стигне последния хоризонтал. Тогава собствените му пешки са стена.

Лекарството е „прозорче“: ход като h3 или h6 в спокоен момент. Един темпо сега спестява цяла партия после.`,
`A king behind three pawns is safe until a rook or queen reaches the back rank. Then his own pawns are a wall.

The cure is a little window: a move like h3 or h6 at a quiet moment. One tempo now saves a whole game later.`,
{ fen: '2r3k1/R4ppp/8/8/8/8/5PPP/6K1 w - - 0 1', arrows: 'c8c1', try: { sol: ['h2h3'], accept: ['h2h4', 'g2g3', 'g2g4'], free: true, q: { bg: 'Черните заплашват Тc1 с мат. Отвори прозорче за царя си.', en: 'Black threatens Rc1 mate. Open a window for your king.' } } }),

L('mates', 'tactics', 'Матови картини', 'Mating patterns',
`Силните играчи не смятат всичко. Те разпознават картини:

• задушен мат: конят дава мат, а царят е ограден от своите;
• целувка: дамата до царя, пазена от друга фигура;
• стълба: два топа се редуват по хоризонталите;
• арабски мат: топ и кон в ъгъла;
• мат на Легал: жертва на дама и три леки фигури.

Реши по двайсет задачи от всеки вид и ще започнеш да ги виждаш сами да идват.`,
`Strong players don't calculate everything. They recognise pictures:

• smothered mate: a knight mates a king fenced in by his own men;
• the kiss: a queen next to the king, guarded by another piece;
• the ladder: two rooks take turns along the ranks;
• the Arabian mate: rook and knight in the corner;
• Légal's mate: a queen sacrifice and three minor pieces.

Solve twenty puzzles of each kind and you will start to see them coming on their own.`,
{ fen: '7k/1R6/5N2/p7/8/8/8/6K1 w - - 0 1', try: { sol: ['b7h7'], q: { bg: 'Арабски мат: дай мат с един ход.', en: 'The Arabian mate: give mate in one.' } } })
]
