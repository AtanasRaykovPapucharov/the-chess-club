export default {
  common: { cancel: 'Cancel' },
  nav: { main: 'Main menu', home: 'Club', story: 'Story', play: 'Play', puzzles: 'Puzzles', learn: 'Learn', tools: 'Tools', profile: 'Profile', missions: 'Missions', back: 'Back', language: 'Language' },
  home: {
    player: 'Player', yourName: 'your name', date: 'Date', you: 'You', begin: 'Begin the story', continue: 'Continue the story', storyDone: 'Look for other endings',
    free: 'Who is free for a game', today: 'Today', streak: '{n} in a row', streakTitle: 'Days in a row with at least one activity', dailyPuzzle: 'Puzzle of the day', dailyPuzzleSub: 'Easy on Monday, hard on Sunday', comeBack: 'Solved. A new one tomorrow', allMissions: 'See all'
  },
  daily: { done: 'Done: {task} (+{xp} points)' },
  story: {
    title: 'The sealed move', lead: 'A club in a basement, a cup in three weeks, and an envelope that has been waiting since 1974. Your choices and your games decide how it ends.', restart: 'Start over', restartAsk: 'Your current path will be erased. Endings you have found stay.', restartYes: 'Start over',
    friends: 'Friendships', bond: { cold: 'Not on speaking terms right now', new: 'Just getting to know each other', warm: 'You can count on each other', close: 'Friends for life' }, traits: 'Courage {courage}, focus {focus}',
    endings: 'Endings: {n} of 5', sheet: 'Your score sheet', sheetSub: '{name} against the circumstances', no: 'Move', yourMove: 'Your choice', empty: 'No moves yet. The first one is to open the door.',
    chapter: 'Chapter {n}', goOn: 'Continue', skipPuzzle: 'Continue without the puzzle', howStrong: 'How strong should they play?', ease: { 0: 'Full strength', 1: 'Club style', 2: 'Go easy' }, sitDown: 'Sit down at the board', resume: 'Return to the game', fate: 'Let fate decide the game',
    endingIs: 'Ending: {name}', endingCount: 'Endings found: {n} of 5.', another: 'Try another path', seeSheet: 'See your score sheet', saved: 'Your place is saved automatically on this device.'
  },
  board: { label: 'Chessboard' },
  piece: {
    q: 'queen', n: 'knight', r: 'rook', b: 'bishop', wk: 'white king', wq: 'white queen', wr: 'white rook', wb: 'white bishop', wn: 'white knight', wp: 'white pawn',
    bk: 'black king', bq: 'black queen', br: 'black rook', bb: 'black bishop', bn: 'black knight', bp: 'black pawn'
  },
  puzzle: {
    title: 'Puzzles', lead: '{n} positions from computer games. Each one has a single best move.', themes: 'By theme', train: 'Training', trainSub: 'Puzzles around your level', rush: 'Puzzle rush', rushSub: 'Three minutes, three lives', mistakes: 'Repeat mistakes', mistakesSub: 'Puzzles you didn\'t get the first time', noMistakes: 'No mistakes to repeat. Solve a few new puzzles.',
    rated: 'Rating {n}', whiteMoves: 'White to move', blackMoves: 'Black to move', wrong: 'Not that one. Try again', goon: 'That\'s it. Keep going', solved: 'Solved', solvedClean: 'Solved first time!', shown: 'That was the solution', thisPiece: 'Look at this piece',
    hint: 'Hint', moreHint: 'Another hint', reveal: 'Show solution', next: 'Next', again: 'Try again', analyse: 'Analyse', dailyDone: 'Puzzle of the day solved. Days in a row: {n}.', dailyRetry: 'Try again to tick off the day.'
  },
  rush: { how: 'Solve as many puzzles as you can in three minutes. They get harder. Three mistakes and it is over.', start: 'Start', best: 'Best: {n}', lives: 'Mistakes left: {n}', over: 'Score: {n}', record: 'New personal best!' },
  play: {
    title: 'Who will you play?', resume: 'Return to your unfinished game', friend: 'Two on one device', friendSub: 'You and the person next to you', friendAbout: 'Pass the phone or put it between you. Full rules apply.',
    color: 'Your colour', colors: { w: 'White', b: 'Black', r: 'Random' }, time: 'Time', noClock: 'No clock', start: 'Start the game', eloNote: 'The numbers compare club members with each other. They are not official ratings.'
  },
  game: {
    none: 'No game in progress', pick: 'Choose an opponent', youWhite: 'You play White', youBlack: 'You play Black', white: 'White', black: 'Black', noMoves: 'No moves yet.',
    warn: 'Is that move safe?', warnSub: 'The arrow shows how they will answer.', takeIt: 'Take it back', keepIt: 'Keep it', hint: 'Idea', undo: 'Undo', flip: 'Flip', draw: 'Draw', resign: 'Resign', first: 'Start', prev: 'Previous move', next: 'Next move', last: 'End',
    resignAsk: 'The game will be recorded as a loss.', resignYes: 'Resign the game', drawAsk: 'Do you both agree?', drawYes: 'Yes, a draw', noDraw: 'Not yet. There is still something to play for.',
    toStory: 'Back to the story', rematch: 'Rematch', review: 'Review the game', isDraw: 'A draw', whiteWins: 'White wins', blackWins: 'Black wins', youWin: 'You win!', youLose: 'You lose',
    reason: { mate: 'Checkmate.', stalemate: 'Stalemate: no legal move, but no check either.', material: 'Not enough pieces left to give mate.', repetition: 'The same position for the third time.', fifty: '50 moves without a capture or a pawn move.', time: 'Time ran out.', timeDraw: 'Time ran out, but the other side has nothing to mate with.', resign: 'By resignation.', agreed: 'By agreement.' }
  },
  review: {
    title: 'Review', none: 'This game isn\'t here', graph: 'Evaluation graph, move by move', nextMistake: 'Next mistake', versus: 'Against: {name}. Result: {result}', win: 'Win', draw: 'Draw', loss: 'Loss', working: 'Going through the moves...', accuracy: 'accuracy',
    tag: { great: 'strong', slip: 'inaccurate', mistake: 'mistakes', blunder: 'blunders' }, tag1: { slip: 'Inaccuracy', mistake: 'Mistake', blunder: 'Blunder' }, better: '{tag}. Better was {move}. Evaluation: {score}', fine: 'A good move. Evaluation: {score}', startHere: 'Starting position. Step forward with the buttons or pick a move.', copy: 'Copy PGN', copied: 'Game copied'
  },
  learn: { title: 'The complete guide', lead: '{n} lessons from the first square to the tournament hall. Almost every one has a board to try things on.' },
  lesson: { look: 'Look', collect: 'Collect the stars', try: 'Try it', stars: 'Stars left: {n}', starsDone: 'All stars in {n} moves!', next: 'Next: {name}', finish: 'To all lessons' },
  openings: { title: 'Openings', lead: 'Sixteen starts you will meet most often. Look at the idea, then play them from memory.', side: { all: 'All', w: 'For White', b: 'For Black' }, look: 'Look through', drill: 'Play from memory', nextMove: 'Next move', follow: 'Step through the moves one by one.', yourTurn: 'Your turn.', wrong: 'This opening goes another way. Follow the arrow.', done: 'You know it!' },
  glossary: { title: 'Glossary', search: 'Search for a word', none: 'No word matches "{q}". Try part of it.' },
  tools: {
    title: 'Tools', lead: 'For the club, for the tournament and for home.',
    analysis: { name: 'Analysis', sub: 'Set up a position, paste FEN or PGN, see the best moves' }, clock: { name: 'Chess clock', sub: 'Put your phone next to the board' },
    endgames: { name: 'Endgames', sub: 'Finish eight important positions' }, coordinates: { name: 'Coordinates', sub: 'How many squares can you find in 30 seconds?' }, knight: { name: 'Knight\'s tour', sub: 'Visit every square exactly once' },
    tournament: { name: 'Club tournament', sub: 'Pairings and standings, everyone plays everyone' }, elo: { name: 'Elo calculator', sub: 'What your next game could bring' }, glossary: { name: 'Glossary', sub: 'The words you hear around the board' }
  },
  analysis: { analyse: 'Analyse', edit: 'Set up position', pieces: 'Pieces', thinking: 'Thinking...', depth: 'Depth {n}', editHow: 'Pick a piece and tap a square. Tap again to remove it.', turn: 'To move', clear: 'Empty board', start: 'Starting position', illegal: 'You need one king of each colour, no pawns on the last ranks, and the side not to move must not be in check.', paste: 'Paste FEN or PGN', load: 'Load', badText: 'This doesn\'t look like FEN or PGN. Check the text and try again.', loaded: 'Position loaded', copied: 'Copied' },
  clock: { tap: 'Tap your side after your move', flag: 'Flag fell', moves: '{n} moves', pause: 'Pause', go: 'Resume', reset: 'Reset' },
  coords: { how: 'You will see the name of a square. Tap it on the board as fast as you can. The letters and numbers on the edge are hidden.', score: 'Found: {n}', over: 'You found {n} squares' },
  knight: { how: 'Start on any square. The knight has to land on every square exactly once.', count: '{n} of {all}', done: 'A full tour!', stuck: 'Nowhere to go: {n} of {all}. Take a few moves back.' },
  endgames: { title: 'Endgames', lead: 'Bai Stoyan plays the strongest moves he can. Reach the goal to pass.', win: 'Win', draw: 'Hold the draw', level: { 1: 'easy', 2: 'medium', 3: 'hard' }, passed: 'Drill passed.', failed: 'Not quite. Try again.', again: 'Try again' },
  elo: { how: 'Enter both ratings and see how yours would change.', you: 'Your rating', them: 'Their rating', k: 'K-factor', ks: { 40: 'New player (40)', 20: 'Standard (20)', 10: 'Above 2400 (10)' }, expect: 'Expected score: {n}%' },
  tour: { how: 'Enter the players and the app makes the rounds. Everyone plays everyone.', players: 'Players, one per line', placeholder: 'Mira\nKalin\nDani', single: 'Single round', double: 'Double, colours swapped', make: 'Make pairings for {n}', min: 'You need at least three players, at most 16.', table: 'Standings', played: 'Games', points: 'Points', round: 'Round {n}', bye: '{name} sits this round out', new: 'New tournament' },
  missions: { title: 'Missions', lead: 'Long goals that fill up as you play. Collect the points when one is ready.', claim: 'Collect {xp}', done: 'Complete, +{xp} points', go: 'Go to mission' },
  profile: { xp: '{n} points', toNext: '{xp} more points to "{rank}"', top: 'The highest rank in the club', newRank: 'New rank: {rank}', stats: 'So far', month: 'Puzzle of the day, last 4 weeks', games: 'Recent games', moves: '{n} moves', noGames: 'No games played yet.', s: { games: 'Games', wdl: 'Wins / draws / losses', rating: 'Puzzle rating', solved: 'Puzzles solved', rush: 'Puzzle rush', streak: 'Longest streak', lessons: 'Lessons read', endings: 'Endings' } },
  settings: {
    title: 'Settings', theme: 'Appearance', themes: { auto: 'Match device', light: 'Light', dark: 'Dark' }, board: 'Board', boards: { felt: 'Green felt', ink: 'Ink', rose: 'Pink copy', wood: 'Wood' }, notation: 'Move notation', notations: { letters: 'Letters (Nf3)', figurine: 'Figurines (♘f3)' },
    sound: 'Sounds', coach: 'Warn me about blunders', coords: 'Letters and numbers on the board', coachSub: 'Warnings appear only in games without a clock.', data: 'Your data', dataSub: 'Everything is kept only on this device. Download a copy to move it to another one.', export: 'Download copy', import: 'Load copy', reset: 'Erase progress', imported: 'Copy loaded', badFile: 'This file is not a copy from the club.', resetAsk: 'The story, points and games will be erased from this device for good.', resetYes: 'Erase everything'
  },
  lost: { title: 'No such square', text: 'This page has moved or never existed.', home: 'To the club' }
}
