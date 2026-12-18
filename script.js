// NEXPLAY — 30 playable browser games. No backend, packages or paid services.
"use strict";

const $ = id => document.getElementById(id);
const gameList = [
  ["iq", "🧠", "IQ Challenge", "Mind", "Test logic, patterns, numbers and reasoning"],
  ["wordsearch", "🔎", "Word Search Grid", "Word", "Find hidden words in a large letter grid"],
  ["connectword", "🔤", "Connect the Letters", "Word", "Link letters in order to build hidden words"],
  [
    "tic",
    "⭕",
    "Tic Tac Toe",
    "Board",
    "Play with a friend"
  ],
  [
    "rps",
    "✊",
    "Rock Paper Scissors",
    "Fun",
    "Beat the computer"
  ],
  [
    "snake",
    "🐍",
    "Snake",
    "Arcade",
    "Guide the snake and collect food"
  ],
  [
    "memory",
    "🧩",
    "Memory Match",
    "Puzzle",
    "Find matching picture pairs"
  ],
  [
    "mole",
    "🔨",
    "Whack-a-Mole",
    "Arcade",
    "Test your speed"
  ],
  [
    "simon",
    "🎨",
    "Simon Says",
    "Memory",
    "Repeat the colour sequence"
  ],
  [
    "guess",
    "🔢",
    "Number Guessing",
    "Puzzle",
    "Guess the secret number"
  ],
  [
    "2048",
    "🔷",
    "2048",
    "Puzzle",
    "Join matching number tiles"
  ],
  [
    "tetris",
    "🧱",
    "Tetris",
    "Arcade",
    "Fit the falling blocks"
  ],
  [
    "word",
    "🔠",
    "Word Scramble",
    "Word",
    "Put the mixed-up letters in order"
  ],
  [
    "connect",
    "🔴",
    "Connect Four",
    "Board",
    "Connect four pieces to win"
  ],
  [
    "brick",
    "🧱",
    "Brick Breaker",
    "Arcade",
    "Bounce the ball to break the bricks"
  ],
  [
    "pong",
    "🏓",
    "Pong",
    "Arcade",
    "Keep the ball in play"
  ],
  [
    "quiz",
    "❓",
    "Quiz Master",
    "Quiz",
    "Answer general-knowledge questions"
  ],
  [
    "lights",
    "💡",
    "Lights Out",
    "Puzzle",
    "Turn off all the lights"
  ],
  [
    "sudoku",
    "🔢",
    "Sudoku",
    "Puzzle",
    "Complete the number grid"
  ],
  [
    "typing",
    "⌨️",
    "Typing Speed",
    "Skill",
    "Test your typing speed"
  ],
  [
    "hang",
    "🎯",
    "Hangman",
    "Word",
    "Guess the hidden word"
  ],
  [
    "math",
    "➗",
    "Math Challenge",
    "Quiz",
    "Solve quick equations"
  ],
  [
    "reaction",
    "⚡",
    "Reaction Test",
    "Skill",
    "Test your reflexes"
  ],
  [
    "color",
    "🎨",
    "Color Match",
    "Puzzle",
    "Find the matching colour"
  ],
  [
    "click",
    "🖱️",
    "Click Counter",
    "Skill",
    "Click as many times as you can"
  ],
  [
    "mine",
    "💣",
    "Minesweeper",
    "Puzzle",
    "Avoid the hidden mines"
  ],
  [
    "tap",
    "👆",
    "Reaction Tap",
    "Skill",
    "Tap when the signal appears"
  ],
  [
    "colormemory",
    "🌈",
    "Color Memory",
    "Memory",
    "Remember colour patterns"
  ],
  [
    "dodge",
    "🚀",
    "Rock Dodge",
    "Arcade",
    "Avoid incoming obstacles"
  ],
  [
    "wheel",
    "🎡",
    "Lucky Wheel",
    "Fun",
    "Spin the wheel"
  ]
];

let currentGame = null, gameInterval = null, gameTimer = null, gameData = {};
const grid = $("gamesGrid");

function clearGameTimers() {
  clearInterval(gameInterval); clearInterval(gameTimer); clearTimeout(gameTimer);
  gameInterval = null; gameTimer = null; document.onkeydown = null;
}
function body(html) { $("gameBody").innerHTML = html; }
function result(message) { const el = $("result"); if (el) el.textContent = message; }
function shuffle(arr) { return [...arr].sort(() => Math.random() - .5); }
function stopGame() { clearGameTimers(); }

function createParticles() {
  const host = $("particles");
  for (let i=0;i<35;i++) {
    const p=document.createElement("span");
    p.style.cssText=`position:absolute;width:${Math.random()*4+2}px;height:${Math.random()*4+2}px;background:#dc2626;border-radius:50%;left:${Math.random()*100}%;top:${Math.random()*100}%;opacity:${Math.random()*.6};animation:particleFloat ${Math.random()*8+4}s infinite alternate`;
    host.appendChild(p);
  }
}
const particleStyle=document.createElement("style");
particleStyle.textContent="@keyframes particleFloat{to{transform:translate(25px,-35px);opacity:.1}}";
document.head.appendChild(particleStyle);

window.addEventListener("load",()=>{
  createParticles();
  setTimeout(()=>{$("intro").classList.add("exit");setTimeout(()=>{$("intro").style.display="none";$("landing").classList.remove("hidden");},800);},2800);
});
$("enterBtn").addEventListener("click",()=>{
  $("landing").classList.add("leaving");
  setTimeout(()=>{$("landing").classList.add("hidden");$("landing").classList.remove("leaving");$("dashboard").classList.remove("hidden");renderGames();},350);
});

function updateThemeButtons(){
  const light=document.body.classList.contains("light");
  document.querySelectorAll(".theme-btn").forEach(b=>b.textContent=light?"🌙 Dark Mode":"☀️ Light Mode");
}
function toggleTheme(){
  document.body.classList.toggle("light");
  localStorage.setItem("nexplay-theme",document.body.classList.contains("light")?"light":"dark");
  updateThemeButtons();
}
if(localStorage.getItem("nexplay-theme")==="light")document.body.classList.add("light");
document.querySelectorAll(".theme-btn").forEach(b=>b.addEventListener("click",toggleTheme));
updateThemeButtons();

function renderGames(){
  const query=$("search").value.toLowerCase(), cat=$("category").value;
  const filtered=gameList.filter(g=>g[2].toLowerCase().includes(query)&&(cat==="All"||g[3]===cat));
  $("gameCount").textContent=filtered.length+" GAMES";
  grid.innerHTML=filtered.map(g=>`
    <article class="game-card">
      <span class="game-icon">${g[1]}</span><h3>${g[2]}</h3><p>${g[4]}</p>
      <span class="game-category">${g[3].toUpperCase()}</span>
      <button class="play-btn" data-game="${g[0]}">PLAY NOW →</button>
    </article>`).join("")||'<p class="empty">No games found. Try another search!</p>';
}
$("search").addEventListener("input",renderGames);
$("category").addEventListener("change",renderGames);
grid.addEventListener("click",e=>{const b=e.target.closest("[data-game]");if(b)openGame(b.dataset.game);});
function returnToArcade(){
  clearGameTimers();
  $("gameScreen").classList.add("hidden");
  $("dashboard").classList.remove("hidden");
  currentGame=null;
  gameData={};
  window.scrollTo({top:0,behavior:"smooth"});
  renderGames();
}
$("backBtn").addEventListener("click",returnToArcade);

function openGame(id){
  clearGameTimers();currentGame=id;gameData={};
  const game=gameList.find(g=>g[0]===id);if(!game)return;
  $("dashboard").classList.add("hidden");$("gameScreen").classList.remove("hidden");
  $("gameContent").innerHTML=`<div class="game-box"><h1>${game[1]} ${game[2]}</h1><div id="gameBody"></div><div id="result" class="game-result">LET'S PLAY!</div></div>`;
  const launch={
    iq:iqChallengeGame,wordsearch:wordSearchGame,connectword:connectLettersGame,
    tic:ticTacToe,rps:rockPaperScissors,guess:numberGuess,snake:snakeGame,memory:memoryGame,
    "2048":game2048,mole:whackMole,dice:diceRoll,coin:coinFlip,hang:hangman,math:mathChallenge,
    reaction:reactionTest,color:colorMatch,simon:simonGame,click:clickCounter,tetris:tetrisGame,
    mine:minesweeperGame,sudoku:sudokuGame,word:wordScrambleGame,typing:typingGame,tap:reactionTapGame,
    colormemory:colorMemoryGame,mathsprint:mathsprintGame,dodge:dodgeGame,brick:brickBreakerGame,
    pong:pongGame,connect:connectFourGame,lights:lightsOutGame,quiz:quizMasterGame,wheel:luckyWheelGame
  };
  try { launch[id](); } catch(err) { console.error("NEXPLAY game error:",id,err); body(`<p>This game could not start.</p><button onclick="openGame('${id}')">TRY AGAIN</button>`); result("Game error — please retry."); }
}
function button(text,fn){const b=document.createElement("button");b.textContent=text;b.addEventListener("click",fn);return b;}



// IQ Challenge: mixed reasoning test with a scored result (not a clinical IQ measurement).
function iqChallengeGame(){
 const qs=[
  {q:'What number comes next? 2, 4, 8, 16, __',a:['18','24','32','36'],c:2,e:'Each number is doubled.'},
  {q:'Which item does not belong?',a:['Triangle','Square','Circle','Carrot'],c:3,e:'Carrot is food; the others are shapes.'},
  {q:'If all Bloops are Razzies and all Razzies are Lazzies, are all Bloops Lazzies?',a:['Yes','No','Cannot tell'],c:0,e:'The relationship carries through both groups.'},
  {q:'Find the missing number: 3, 6, 11, 18, 27, __',a:['36','38','40','42'],c:1,e:'The differences are 3, 5, 7, 9, then 11.'},
  {q:'Book is to Reading as Fork is to…',a:['Drawing','Eating','Writing','Running'],c:1,e:'A fork is used for eating.'},
  {q:'A clock shows 3:00. What is the angle between its hands?',a:['45°','60°','90°','180°'],c:2,e:'At 3:00 the hands form a right angle.'},
  {q:'Which letter comes next? A, C, F, J, O, __',a:['S','T','U','V'],c:2,e:'The gaps increase by 1: +2, +3, +4, +5, +6.'},
  {q:'You pass the person in second place in a race. What place are you in?',a:['First','Second','Third','Fourth'],c:1,e:'You take the place of the person you passed.'},
  {q:'Which number is the odd one out?',a:['16','25','36','48'],c:3,e:'16, 25 and 36 are perfect squares.'},
  {q:'If yesterday was Monday, what day is the day after tomorrow?',a:['Tuesday','Wednesday','Thursday','Friday'],c:2,e:'Today is Tuesday, so the day after tomorrow is Thursday.'}
 ];
 let i=0,score=0,locked=false;
 body('<div class="mind-game"><p>10 questions · Logic · Patterns · Number reasoning · Verbal reasoning</p><div class="progress-track"><div id="iqProgress" style="width:0%"></div></div><p id="iqStep">QUESTION 1 / 10</p><h2 id="iqQuestion"></h2><div id="iqOptions" class="mind-options"></div><p id="iqExplain" aria-live="polite"></p><button id="iqNext" disabled>NEXT QUESTION →</button></div>');
 function show(){locked=false;const q=qs[i];$('iqStep').textContent=`QUESTION ${i+1} / ${qs.length}`;$('iqProgress').style.width=(i/qs.length*100)+'%';$('iqQuestion').textContent=q.q;$('iqExplain').textContent='';$('iqNext').disabled=true;$('iqNext').textContent=i===qs.length-1?'VIEW RESULT':'NEXT QUESTION →';$('iqOptions').innerHTML='';q.a.forEach((a,n)=>$('iqOptions').append(button(a,()=>{if(locked)return;locked=true;if(n===q.c)score++;$('iqExplain').textContent=(n===q.c?'Correct. ':'Not quite. ')+q.e;$('iqNext').disabled=false;[...$('iqOptions').children].forEach((b,j)=>{b.disabled=true;if(j===q.c)b.classList.add('correct-answer');else if(j===n)b.classList.add('wrong-answer');});})));}
 $('iqNext').onclick=()=>{i++;if(i<qs.length)show();else{const pct=Math.round(score/qs.length*100);body(`<div class="mind-result"><p>YOUR REASONING SCORE</p><h2>${score} / ${qs.length}</h2><h3>${pct}%</h3><p>${pct>=80?'Excellent reasoning!':pct>=60?'Good work. Keep challenging your brain.':'Keep practising. Every puzzle helps you improve.'}</p><p class="small-note">This is a fun reasoning quiz, not a standardised or clinical IQ test.</p><button id="iqAgain">TRY AGAIN</button></div>`);$('iqAgain').onclick=iqChallengeGame;result('CHALLENGE COMPLETED');}};show();
}

// Large word-search puzzle. Click letters in sequence; words may run horizontally, vertically or diagonally.
function wordSearchGame(){
 const words=['BRAIN','LOGIC','PUZZLE','FOCUS','MEMORY','REASON','PATTERN','NUMBER','THINK','RIDDLE'];
 const N=12,grid=Array.from({length:N},()=>Array(N).fill(''));const placements=[];
 const dirs=[[0,1],[1,0],[1,1],[-1,1]];
 for(const word of words){let placed=false;for(let tries=0;tries<500&&!placed;tries++){const [dr,dc]=dirs[Math.floor(Math.random()*dirs.length)],r=Math.floor(Math.random()*N),c=Math.floor(Math.random()*N),er=r+dr*(word.length-1),ec=c+dc*(word.length-1);if(er<0||er>=N||ec<0||ec>=N)continue;let ok=true;for(let k=0;k<word.length;k++)if(grid[r+dr*k][c+dc*k]&&grid[r+dr*k][c+dc*k]!==word[k])ok=false;if(!ok)continue;for(let k=0;k<word.length;k++)grid[r+dr*k][c+dc*k]=word[k];placements.push({word,cells:Array.from({length:word.length},(_,k)=>(r+dr*k)*N+c+dc*k)});placed=true;}}
 for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(!grid[r][c])grid[r][c]='ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random()*26)];
 let selected=[],found=[];
 body(`<div class="mind-game"><p>Find all 10 hidden words. Select letters in order. Words can run across, down or diagonally.</p><div class="word-search-layout"><div id="wordGrid" class="word-grid" style="--grid-size:${N}"></div><aside><h3>FIND THESE</h3><div id="wordTargets" class="word-targets"></div><p id="wordProgress">0 / 10 FOUND</p><button id="wordClear">CLEAR SELECTION</button></aside></div></div>`);
 $('wordGrid').innerHTML=grid.flat().map((ch,i)=>`<button class="word-cell" data-cell="${i}">${ch}</button>`).join('');$('wordTargets').innerHTML=words.map(w=>`<span data-word="${w}">${w}</span>`).join('');
 $('wordGrid').onclick=e=>{const b=e.target.closest('[data-cell]');if(!b)return;const id=+b.dataset.cell;if(selected.includes(id)){selected=[];}else selected.push(id);const word=selected.map(x=>grid[Math.floor(x/N)][x%N]).join('');const match=placements.find(p=>p.word===word&&!found.includes(p.word));if(match){found.push(match.word);match.cells.forEach(x=>$(`wordGrid`).querySelector(`[data-cell="${x}"]`).classList.add('found-cell'));$(`wordTargets`).querySelector(`[data-word="${match.word}"]`).classList.add('found-word');selected=[];if(found.length===words.length)result('ALL WORDS FOUND — EXCELLENT FOCUS!');} [...$('wordGrid').children].forEach(x=>x.classList.toggle('selected-cell',selected.includes(+x.dataset.cell)));$('wordProgress').textContent=`${found.length} / ${words.length} FOUND`;};
 $('wordClear').onclick=()=>{selected=[];[...$('wordGrid').children].forEach(x=>x.classList.remove('selected-cell'));};
}

// Connect letters to build the target word in the correct order.
function connectLettersGame(){
 const levels=[{word:'PLANET',hint:'A world that orbits a star.'},{word:'PUZZLE',hint:'A game that tests your thinking.'},{word:'GARDEN',hint:'A place where flowers grow.'},{word:'MEMORY',hint:'Your brain uses this to remember.'},{word:'LOGICAL',hint:'Thinking based on clear reasons.'},{word:'RAINBOW',hint:'Seven-colour arc in the sky.'},{word:'MYSTERY',hint:'Something difficult to explain or solve.'},{word:'PATTERN',hint:'A repeated design or sequence.'}];let level=0,answer='';
 function show(){const item=levels[level];answer='';const letters=shuffle(item.word.split(''));body(`<div class="mind-game"><p>CONNECT THE LETTERS</p><h2 id="connectHint">${item.hint}</h2><div id="connectAnswer" class="connect-answer"></div><div id="letterBank" class="letter-bank"></div><p id="connectFeedback">Tap letters in the correct order to form the word.</p><button id="connectClear">CLEAR</button><button id="connectCheck">CHECK WORD</button></div>`);$('letterBank').innerHTML=letters.map((ch,i)=>`<button class="letter-tile" data-letter="${ch}" data-index="${i}">${ch}</button>`).join('');$('letterBank').onclick=e=>{const b=e.target.closest('[data-index]');if(!b||b.disabled)return;b.disabled=true;answer+=b.dataset.letter;$('connectAnswer').textContent=answer.split('').join(' ');};$('connectClear').onclick=()=>{answer='';[...$('letterBank').children].forEach(b=>b.disabled=false);$('connectAnswer').textContent='';$('connectFeedback').textContent='Try again.';};$('connectCheck').onclick=()=>{if(answer===item.word){$('connectFeedback').textContent='Correct! Word completed.';result('LEVEL '+(level+1)+' COMPLETED');$('connectCheck').textContent=level===levels.length-1?'PLAY AGAIN':'NEXT WORD →';$('connectCheck').onclick=()=>{level=level===levels.length-1?0:level+1;show();};}else $('connectFeedback').textContent='Not quite. Rearrange your choices and try again.';};}
 show();
}

// 1. Tic Tac Toe — two players
function ticTacToe(){
  gameData.board=Array(9).fill("");gameData.turn="X";gameData.done=false;
  body('<p>Two players take turns. Get three in a row.</p><div class="board" id="ticBoard"></div>');
  drawTic();
}
function drawTic(){
  const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const win=wins.find(([a,b,c])=>gameData.board[a]&&gameData.board[a]===gameData.board[b]&&gameData.board[b]===gameData.board[c]);
  if(win){gameData.done=true;result(gameData.turn==="X"?"PLAYER X WINS!":"PLAYER O WINS!");}
  else if(gameData.board.every(Boolean)){gameData.done=true;result("IT'S A DRAW!");}
  else result("PLAYER "+gameData.turn+"'S TURN");
  $("ticBoard").innerHTML=gameData.board.map((v,i)=>`<button data-cell="${i}">${v}</button>`).join("");
}
$("gameContent").addEventListener("click",e=>{
  const cell=e.target.closest("[data-cell]");if(!cell||currentGame!=="tic"||gameData.done)return;
  const i=Number(cell.dataset.cell);if(gameData.board[i])return;
  gameData.board[i]=gameData.turn;gameData.turn=gameData.turn==="X"?"O":"X";drawTic();
});

// 2. Rock Paper Scissors
function rockPaperScissors(){gameData.score=0;body('<p>Choose your move.</p><div id="rpsChoices"></div><h2 id="rpsScore">Wins: 0</h2>');["Rock ✊","Paper ✋","Scissors ✌️"].forEach((v,i)=>$("rpsChoices").append(button(v,()=>playRPS(["Rock","Paper","Scissors"][i]))));}
function playRPS(p){const c=["Rock","Paper","Scissors"],b=c[Math.floor(Math.random()*3)],win=(p==="Rock"&&b==="Scissors")||(p==="Paper"&&b==="Rock")||(p==="Scissors"&&b==="Paper");if(win)gameData.score++;$("rpsScore").textContent="Wins: "+gameData.score;result(p===b?"DRAW!":win?`YOU WIN — ${p} beats ${b}`:`COMPUTER WINS — ${b} beats ${p}`);}

// 3. Number Guessing
function numberGuess(){gameData.secret=1+Math.floor(Math.random()*100);gameData.tries=0;body('<p>Guess a number between 1 and 100.</p><input id="guessInput" type="number" min="1" max="100" placeholder="Your guess"><button id="guessBtn">GUESS</button><button id="guessReset">NEW NUMBER</button><p id="tries">Attempts: 0</p>');$("guessBtn").onclick=checkNumber;$("guessReset").onclick=numberGuess;}
function checkNumber(){const v=Number($("guessInput").value);if(!Number.isInteger(v)||v<1||v>100){result("ENTER A NUMBER FROM 1 TO 100");return;}gameData.tries++;$("tries").textContent="Attempts: "+gameData.tries;result(v===gameData.secret?"🎉 CORRECT! YOU WON!":v<gameData.secret?"TRY HIGHER!":"TRY LOWER!");if(v===gameData.secret)$("guessBtn").disabled=true;}

// 4. Snake
function snakeGame(){body('<p>Use arrow keys to move and eat the red food.</p><canvas id="snakeCanvas" width="300" height="300"></canvas><p>Score: <b id="snakeScore">0</b></p><button id="snakeStart">START / RESTART</button>');$("snakeStart").onclick=startSnake;}
function startSnake(){
  clearGameTimers();const c=$("snakeCanvas"),ctx=c.getContext("2d");gameData.snake=[{x:7,y:7}];gameData.dir={x:1,y:0};gameData.food={x:3,y:3};gameData.score=0;gameData.over=false;
  document.onkeydown=e=>{const d={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}}[e.key];if(d&&!(d.x===-gameData.dir.x&&d.y===-gameData.dir.y)){gameData.dir=d;e.preventDefault();}};
  gameInterval=setInterval(()=>{
    const h={x:gameData.snake[0].x+gameData.dir.x,y:gameData.snake[0].y+gameData.dir.y};
    const ate=h.x===gameData.food.x&&h.y===gameData.food.y;
    const bodyParts=ate?gameData.snake:gameData.snake.slice(0,-1);
    if(h.x<0||h.x>=15||h.y<0||h.y>=15||bodyParts.some(p=>p.x===h.x&&p.y===h.y)){clearGameTimers();result("GAME OVER — SCORE "+gameData.score);return;}
    gameData.snake.unshift(h);if(ate){gameData.score+=10;$("snakeScore").textContent=gameData.score;do{gameData.food={x:Math.floor(Math.random()*15),y:Math.floor(Math.random()*15)};}while(gameData.snake.some(p=>p.x===gameData.food.x&&p.y===gameData.food.y));}else gameData.snake.pop();
    ctx.fillStyle="#080808";ctx.fillRect(0,0,300,300);ctx.fillStyle="#dc2626";ctx.fillRect(gameData.food.x*20,gameData.food.y*20,18,18);ctx.fillStyle="#22c55e";gameData.snake.forEach(p=>ctx.fillRect(p.x*20,p.y*20,18,18));
  },130);
}

// 5. Memory Match
function memoryGame(){gameData.cards=shuffle(["🍎","🍌","🍇","🍒","🍕","🎮", "🍎","🍌","🍇","🍒","🍕","🎮"]);gameData.open=[];gameData.matched=[];gameData.lock=false;gameData.moves=0;body('<p>Find all six matching pairs.</p><div class="memory-board" id="memoryBoard"></div><p id="memoryMoves">Moves: 0</p><button id="memoryRestart">RESTART</button>');$("memoryRestart").onclick=memoryGame;drawMemory();}
function drawMemory(){$("memoryBoard").innerHTML=gameData.cards.map((c,i)=>`<button data-card="${i}">${gameData.open.includes(i)||gameData.matched.includes(i)?c:"?"}</button>`).join("");}
$("gameContent").addEventListener("click",e=>{const b=e.target.closest("[data-card]");if(!b||currentGame!=="memory"||gameData.lock)return;const i=+b.dataset.card;if(gameData.open.includes(i)||gameData.matched.includes(i))return;gameData.open.push(i);drawMemory();if(gameData.open.length===2){gameData.moves++;$("memoryMoves").textContent="Moves: "+gameData.moves;const [a,c]=gameData.open;if(gameData.cards[a]===gameData.cards[c]){gameData.matched.push(a,c);gameData.open=[];drawMemory();if(gameData.matched.length===12)result("🎉 ALL PAIRS MATCHED!");}else{gameData.lock=true;gameTimer=setTimeout(()=>{gameData.open=[];gameData.lock=false;drawMemory();},750);}}});

// 6. 2048
function game2048(){gameData.b=Array(16).fill(0);gameData.score=0;add2048();add2048();body('<p>Use arrow keys or buttons to combine equal numbers.</p><div class="number-board" id="numberBoard"></div><p>Score: <b id="score2048">0</b></p><div id="move2048"></div><button id="restart2048">RESTART</button>');["↑","←","↓","→"].forEach((v,i)=>$("move2048").append(button(v,()=>move2048(["up","left","down","right"][i]))));$("restart2048").onclick=game2048;draw2048();document.onkeydown=e=>{const d={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"}[e.key];if(d){e.preventDefault();move2048(d);}};}
function add2048(){const e=gameData.b.map((v,i)=>v?null:i).filter(v=>v!==null);if(e.length)gameData.b[e[Math.floor(Math.random()*e.length)]]=Math.random()<.9?2:4;}
function draw2048(){$("numberBoard").innerHTML=gameData.b.map(v=>`<div>${v||""}</div>`).join("");$("score2048").textContent=gameData.score;}
function move2048(dir){const old=[...gameData.b],b=[...old];for(let i=0;i<4;i++){const ix=Array.from({length:4},(_,j)=>dir==="left"?i*4+j:dir==="right"?i*4+3-j:dir==="up"?j*4+i:(3-j)*4+i);let a=ix.map(k=>b[k]).filter(Boolean);for(let j=0;j<a.length-1;j++)if(a[j]===a[j+1]){a[j]*=2;gameData.score+=a[j];a.splice(j+1,1);}while(a.length<4)a.push(0);ix.forEach((k,j)=>b[k]=a[j]);}if(b.some((v,i)=>v!==old[i])){gameData.b=b;add2048();}draw2048();if(!gameData.b.includes(0)&&!gameData.b.some((v,i)=>i%4<3&&v===gameData.b[i+1]||i<12&&v===gameData.b[i+4]))result("NO MORE MOVES — GAME OVER");}

// 7. Whack A Mole
function whackMole(){gameData.score=0;gameData.time=20;body('<p>Hit the mole before it moves. 20 seconds!</p><h2>Score: <span id="moleScore">0</span> · <span id="moleTime">20</span>s</h2><div class="memory-board" id="moleBoard"></div><button id="moleStart">START</button>');$("moleStart").onclick=startMole;drawMole();}
function drawMole(){if(!$("moleBoard"))return;const active=gameData.mole; $("moleBoard").innerHTML=Array.from({length:9},(_,i)=>`<button data-mole="${i}">${i===active?"🐹":"·"}</button>`).join("");}
function startMole(){clearGameTimers();gameData.score=0;gameData.time=20;gameData.mole=-1;$("moleScore").textContent=0;$("moleTime").textContent=20;const tick=()=>{gameData.mole=Math.floor(Math.random()*9);drawMole();};tick();gameInterval=setInterval(tick,650);gameTimer=setInterval(()=>{gameData.time--;$("moleTime").textContent=gameData.time;if(gameData.time<=0){clearGameTimers();gameData.mole=-1;drawMole();result("TIME UP — SCORE "+gameData.score);}},1000);}
$("gameContent").addEventListener("click",e=>{const b=e.target.closest("[data-mole]");if(!b||currentGame!=="mole")return;if(+b.dataset.mole===gameData.mole){gameData.score++;$("moleScore").textContent=gameData.score;gameData.mole=-1;drawMole();}});

// 8. Dice Roll
function diceRoll(){body('<p>Roll a dice and try your luck.</p><div class="big-dice" id="diceFace">🎲</div><button id="rollDice">ROLL DICE</button>');$("rollDice").onclick=()=>{const n=1+Math.floor(Math.random()*6);$("diceFace").textContent=["⚀","⚁","⚂","⚃","⚄","⚅"][n-1];result("YOU ROLLED "+n);};}

// 9. Coin Flip
function coinFlip(){body('<p>Choose heads or tails, then flip.</p><div class="big-dice" id="coinFace">🪙</div><div id="coinChoices"></div>');["HEADS","TAILS"].forEach(v=>$("coinChoices").append(button(v,()=>{const r=Math.random()<.5?"HEADS":"TAILS";$("coinFace").textContent=r==="HEADS"?"🟡":"⚪";result("IT'S "+r+" — "+(r===v?"YOU WIN!":"TRY AGAIN!"));})));}

// 10. Hangman
function hangman(){gameData.words=["JAVASCRIPT","ARCADE","PYTHON","BROWSER","PUZZLE","GAMING"];gameData.word=gameData.words[Math.floor(Math.random()*gameData.words.length)];gameData.used=[];gameData.misses=0;body('<h2 id="hangWord"></h2><p id="hangMiss">Wrong guesses: 0 / 6</p><div id="hangKeys"></div><button id="hangReset">NEW WORD</button>');$("hangReset").onclick=hangman;drawHangman();}
function drawHangman(){$("hangWord").textContent=[...gameData.word].map(c=>gameData.used.includes(c)?c:"_").join(" ");$("hangMiss").textContent="Wrong guesses: "+gameData.misses+" / 6";$("hangKeys").innerHTML="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(c=>`<button data-letter="${c}" ${gameData.used.includes(c)?"disabled":""}>${c}</button>`).join("");if([...gameData.word].every(c=>gameData.used.includes(c)))result("YOU WON!");if(gameData.misses>=6)result("GAME OVER — "+gameData.word);}
$("gameContent").addEventListener("click",e=>{const b=e.target.closest("[data-letter]");if(!b||currentGame!=="hang"||gameData.misses>=6)return;const c=b.dataset.letter;gameData.used.push(c);if(!gameData.word.includes(c))gameData.misses++;drawHangman();});

// 11. Math Challenge
function mathChallenge(){gameData.score=0;gameData.round=0;body('<h2 id="mathQ"></h2><input id="mathA" type="number" placeholder="Answer"><button id="mathCheck">CHECK</button><button id="mathNext">NEXT QUESTION</button><p id="mathScore">Score: 0 / 10</p>');$("mathNext").onclick=nextMath;$("mathCheck").onclick=checkMath;nextMath();}
function nextMath(){if(gameData.round>=10){result("FINISHED! SCORE "+gameData.score+"/10");return;}gameData.a=1+Math.floor(Math.random()*20);gameData.b=1+Math.floor(Math.random()*20);gameData.op=["+","−","×"][Math.floor(Math.random()*3)];gameData.answer=gameData.op==="+"?gameData.a+gameData.b:gameData.op==="−"?gameData.a-gameData.b:gameData.a*gameData.b;$("mathQ").textContent=`${gameData.a} ${gameData.op} ${gameData.b} = ?`;$("mathA").value="";gameData.round++;$("mathScore").textContent=`Score: ${gameData.score} / ${gameData.round-1}`;}
function checkMath(){if(Number($("mathA").value)===gameData.answer){gameData.score++;result("CORRECT!");}else result("NOT QUITE — ANSWER: "+gameData.answer);$("mathScore").textContent=`Score: ${gameData.score} / ${gameData.round}`;}

// 12. Reaction Test
function reactionTest(){body('<p>Wait until the box turns green, then click immediately.</p><div id="reactionBox">CLICK TO START</div>');gameData.state="idle";$("reactionBox").onclick=()=>{const box=$("reactionBox");if(gameData.state==="idle"){gameData.state="waiting";box.textContent="WAIT FOR GREEN";box.classList.remove("ready");gameTimer=setTimeout(()=>{if(currentGame==="reaction"){gameData.state="ready";gameData.started=performance.now();box.textContent="CLICK NOW!";box.classList.add("ready");}},1000+Math.random()*3000);}else if(gameData.state==="waiting"){clearTimeout(gameTimer);gameData.state="idle";box.textContent="TOO EARLY — CLICK TO TRY AGAIN";}else{const ms=Math.round(performance.now()-gameData.started);gameData.state="idle";box.classList.remove("ready");box.textContent=ms+" ms — CLICK TO RETRY";result("REACTION TIME: "+ms+" MS");}};}

// 13. Color Match
function colorMatch(){gameData.score=0;gameData.time=30;gameData.colors=["RED","BLUE","GREEN","YELLOW"];body('<h2 id="colorName"></h2><p>Choose the matching color.</p><div id="colorOptions" class="color-options"></div><p>Score: <span id="colorScore">0</span> · Time: <span id="colorTime">30</span>s</p><button id="colorStart">START</button>');$("colorStart").onclick=startColor;}
function startColor(){clearGameTimers();gameData.score=0;gameData.time=30;nextColor();gameInterval=setInterval(()=>{gameData.time--;$("colorTime").textContent=gameData.time;if(gameData.time<=0){clearGameTimers();result("TIME UP — SCORE "+gameData.score);}},1000);}
function nextColor(){gameData.correct=gameData.colors[Math.floor(Math.random()*4)];$("colorName").textContent=gameData.correct;$("colorOptions").innerHTML=shuffle(gameData.colors).map(c=>`<button data-color="${c}">${c}</button>`).join("");}
$("gameContent").addEventListener("click",e=>{const b=e.target.closest("[data-color]");if(!b||currentGame!=="color"||gameData.time<=0)return;if(b.dataset.color===gameData.correct){gameData.score++;result("CORRECT!");}else result("WRONG!");$("colorScore").textContent=gameData.score;nextColor();});

// 14. Simon Says
function simonGame(){gameData.seq=[];gameData.index=0;gameData.busy=false;body('<p>Watch the sequence, then repeat it.</p><h2 id="simonLevel">Level 0</h2><div id="simonButtons"></div><button id="simonStart">START / RESTART</button>');[["R","RED"],["B","BLUE"],["G","GREEN"],["Y","YELLOW"]].forEach(([v,n])=>{const b=button(n,()=>simonClick(v));b.style.background=({R:"#dc2626",B:"#2563eb",G:"#16a34a",Y:"#eab308"})[v];$("simonButtons").append(b);});$("simonStart").onclick=()=>{gameData.seq=[];nextSimon();};}
function nextSimon(){gameData.seq.push("RBGY"[Math.floor(Math.random()*4)]);gameData.index=0;gameData.busy=true;$("simonLevel").textContent="Level "+gameData.seq.length;let i=0;clearInterval(gameInterval);gameInterval=setInterval(()=>{if(i>=gameData.seq.length){clearInterval(gameInterval);gameData.busy=false;result("YOUR TURN!");return;}result(({R:"RED",B:"BLUE",G:"GREEN",Y:"YELLOW"})[gameData.seq[i++]]);},650);}
function simonClick(c){if(gameData.busy||!gameData.seq.length)return;if(c!==gameData.seq[gameData.index]){gameData.seq=[];result("GAME OVER — RESTART TO TRY AGAIN");return;}gameData.index++;if(gameData.index===gameData.seq.length){result("CORRECT!");gameTimer=setTimeout(()=>{if(currentGame==="simon")nextSimon();},700);}}

// 15. Click Counter
function clickCounter(){gameData.score=0;gameData.time=10;body('<h2>Score: <span id="clickScore">0</span></h2><h3>Time: <span id="clickTime">10</span>s</h3><button id="clickStart">START</button><button id="clickMe" style="font-size:28px;padding:25px 45px">CLICK ME!</button>');$("clickStart").onclick=startClick;$("clickMe").onclick=()=>{if(gameData.active){gameData.score++;$("clickScore").textContent=gameData.score;}};}
function startClick(){clearGameTimers();gameData.score=0;gameData.time=10;gameData.active=true;$("clickScore").textContent=0;gameInterval=setInterval(()=>{gameData.time--;$("clickTime").textContent=gameData.time;if(gameData.time<=0){clearGameTimers();gameData.active=false;result("TIME UP — SCORE "+gameData.score);}},1000);}

// 16. Tetris (compact falling-block game)
function tetrisGame(){body('<p>Arrow keys move. Up rotates. Down drops.</p><canvas id="gameCanvas" width="240" height="400"></canvas><p>Score: <span id="tetrisScore">0</span></p><button id="tetrisStart">START / RESTART</button>');$("tetrisStart").onclick=startTetris;}
function startTetris(){
  clearGameTimers();const c=$("gameCanvas"),ctx=c.getContext("2d"),W=12,H=20,S=20;
  const shapes=[[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]],[[1,1,0],[0,1,1]]];
  gameData.board=Array.from({length:H},()=>Array(W).fill(0));gameData.score=0;gameData.piece=shuffle(shapes)[0];gameData.x=5;gameData.y=0;gameData.over=false;
  function hit(x,y,p){return p.some((r,dy)=>r.some((v,dx)=>v&&(x+dx<0||x+dx>=W||y+dy>=H||(y+dy>=0&&gameData.board[y+dy][x+dx]))));}
  function spawn(){gameData.piece=shuffle(shapes)[0];gameData.x=5;gameData.y=0;if(hit(gameData.x,0,gameData.piece)){clearGameTimers();gameData.over=true;result("GAME OVER — SCORE "+gameData.score);}}
  function draw(){ctx.fillStyle="#080808";ctx.fillRect(0,0,c.width,c.height);gameData.board.forEach((r,y)=>r.forEach((v,x)=>{if(v){ctx.fillStyle="#dc2626";ctx.fillRect(x*S,y*S,S-2,S-2);}}));gameData.piece.forEach((r,y)=>r.forEach((v,x)=>{if(v){ctx.fillStyle="#ff7777";ctx.fillRect((gameData.x+x)*S,(gameData.y+y)*S,S-2,S-2);}}));$("tetrisScore").textContent=gameData.score;}
  function lock(){gameData.piece.forEach((r,y)=>r.forEach((v,x)=>{if(v&&gameData.y+y>=0)gameData.board[gameData.y+y][gameData.x+x]=1;}));for(let y=H-1;y>=0;y--)if(gameData.board[y].every(Boolean)){gameData.board.splice(y,1);gameData.board.unshift(Array(W).fill(0));gameData.score+=10;y++;}spawn();}
  function drop(){if(!hit(gameData.x,gameData.y+1,gameData.piece))gameData.y++;else lock();draw();}
  document.onkeydown=e=>{if(gameData.over)return;if(e.key==="ArrowLeft"&&!hit(gameData.x-1,gameData.y,gameData.piece))gameData.x--;if(e.key==="ArrowRight"&&!hit(gameData.x+1,gameData.y,gameData.piece))gameData.x++;if(e.key==="ArrowDown")drop();if(e.key==="ArrowUp"){const p=gameData.piece[0].map((_,i)=>gameData.piece.map(r=>r[i]).reverse());if(!hit(gameData.x,gameData.y,p))gameData.piece=p;}e.preventDefault();draw();};
  gameInterval=setInterval(drop,500);draw();
}

// 17. Minesweeper
function minesweeperGame(){gameData.mines=new Set();while(gameData.mines.size<10)gameData.mines.add(Math.floor(Math.random()*64));gameData.revealed=new Set();gameData.done=false;body('<p>Reveal safe cells. Avoid the ten mines.</p><div id="mineBoard"></div><button id="mineRestart">NEW GAME</button>');$("mineRestart").onclick=minesweeperGame;drawMine();}
function mineCount(i){let n=0;for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){if(!x&&!y)continue;const r=Math.floor(i/8)+y,c=i%8+x;if(r>=0&&r<8&&c>=0&&c<8&&gameData.mines.has(r*8+c))n++;}return n||"·";}
function drawMine(){$("mineBoard").innerHTML=Array.from({length:64},(_,i)=>`<button data-mine="${i}" ${gameData.revealed.has(i)?"disabled":""}>${gameData.revealed.has(i)?gameData.mines.has(i)?"💣":mineCount(i):"?"}</button>`).join("");}
$("gameContent").addEventListener("click",e=>{const b=e.target.closest("[data-mine]");if(!b||currentGame!=="mine"||gameData.done)return;const i=+b.dataset.mine;gameData.revealed.add(i);if(gameData.mines.has(i)){gameData.done=true;gameData.mines.forEach(n=>gameData.revealed.add(n));result("💥 MINE! GAME OVER");}else if(gameData.revealed.size===54){gameData.done=true;result("YOU CLEARED THE BOARD!");}drawMine();});

// 18. Sudoku — playable 4x4 mini Sudoku for simple mobile-friendly play
function sudokuGame(){gameData.solution=[[1,2,3,4],[3,4,1,2],[2,1,4,3],[4,3,2,1]];gameData.puzzle=gameData.solution.map(r=>[...r]);[[0,1],[0,3],[1,0],[1,2],[2,1],[2,3],[3,0],[3,2]].forEach(([r,c])=>gameData.puzzle[r][c]=0);body('<p>Complete the 4 × 4 mini Sudoku. Each row, column and 2 × 2 box needs 1–4.</p><div id="sudokuBoard"></div><button id="sudokuCheck">CHECK</button><button id="sudokuReset">NEW PUZZLE</button>');$("sudokuCheck").onclick=checkSudoku;$("sudokuReset").onclick=sudokuGame;drawSudoku();}
function drawSudoku(){$("sudokuBoard").innerHTML=gameData.puzzle.flatMap((r,y)=>r.map((v,x)=>`<input data-sud="${y*4+x}" type="number" min="1" max="4" value="${v||""}" ${v?"disabled":""}>`)).join("");}
function checkSudoku(){let ok=true;document.querySelectorAll("[data-sud]").forEach(el=>{const i=+el.dataset.sud,v=Number(el.value);if(v!==gameData.solution[Math.floor(i/4)][i%4])ok=false;});result(ok?"🎉 PUZZLE COMPLETE!":"SOME CELLS ARE INCORRECT.");}

// 19. Word Scramble
function wordScrambleGame(){gameData.words=["PLANET","GAMING","ORANGE","PUZZLE","CODING","ARCADE","BROWSER","JAVASCRIPT"];gameData.answer=gameData.words[Math.floor(Math.random()*gameData.words.length)];let scrambled=shuffle([...gameData.answer]).join("");if(scrambled===gameData.answer)scrambled=scrambled.slice(1)+scrambled[0];body(`<h2 class="word-letter" id="scrambledWord">${scrambled.split("").join(" ")}</h2><p>Unscramble the letters.</p><input id="wordAnswer" placeholder="Your answer"><button id="wordCheck">SUBMIT</button><button id="wordNew">NEW WORD</button>`);$("wordCheck").onclick=()=>result($("wordAnswer").value.trim().toUpperCase()===gameData.answer?"🎉 CORRECT!":"TRY AGAIN!");$("wordNew").onclick=wordScrambleGame;}

// 20. Typing Speed
function typingGame(){gameData.sentence="Practice makes perfect. Keep learning and keep playing.";body(`<p id="typingSentence">${gameData.sentence}</p><textarea id="typingInput" rows="4" style="width:90%" placeholder="Start typing here..." disabled></textarea><p>Time: <span id="typingTime">30</span>s</p><button id="typingStart">START</button>`);$("typingStart").onclick=startTyping;}
function startTyping(){clearGameTimers();gameData.time=30;$("typingInput").disabled=false;$("typingInput").value="";$("typingInput").focus();gameInterval=setInterval(()=>{gameData.time--;$("typingTime").textContent=gameData.time;if(gameData.time<=0){clearGameTimers();$("typingInput").disabled=true;const words=$("typingInput").value.trim().split(/\s+/).filter(Boolean).length;result("TIME UP — "+words+" WORDS TYPED");}},1000);}

// 21. Reaction Tap
function reactionTapGame(){gameData.score=0;gameData.time=15;gameData.active=false;body('<h2>Score: <span id="tapScore">0</span></h2><p>Time: <span id="tapTime">15</span>s</p><button id="tapStart">START</button><button id="tapMe" style="font-size:28px;padding:28px">TAP ME!</button>');$("tapStart").onclick=startTap;$("tapMe").onclick=()=>{if(gameData.active){$("tapScore").textContent=++gameData.score;}};}
function startTap(){clearGameTimers();gameData.score=0;gameData.time=15;gameData.active=true;$("tapScore").textContent=0;gameInterval=setInterval(()=>{gameData.time--;$("tapTime").textContent=gameData.time;if(gameData.time<=0){clearGameTimers();gameData.active=false;result("TIME UP — SCORE "+gameData.score);}},1000);}

// 22. Color Memory
function colorMemoryGame(){gameData.colors=["🔴","🔵","🟢","🟡"];gameData.seq=[];gameData.index=0;gameData.busy=false;body('<p>Remember the color sequence and repeat it.</p><h2 id="colorLevel">Level 0</h2><div id="memoryColors"></div><button id="colorMemoryStart">START</button>');gameData.colors.forEach((c,i)=>{const b=button(c,()=>chooseMemoryColor(i));b.style.fontSize="25px";$("memoryColors").append(b);});$("colorMemoryStart").onclick=()=>{gameData.seq=[];nextColorMemory();};}
function nextColorMemory(){gameData.seq.push(Math.floor(Math.random()*4));gameData.index=0;gameData.busy=true;$("colorLevel").textContent="Level "+gameData.seq.length;let i=0;clearInterval(gameInterval);gameInterval=setInterval(()=>{if(i>=gameData.seq.length){clearInterval(gameInterval);gameData.busy=false;result("YOUR TURN!");return;}result(gameData.colors[gameData.seq[i++]]);},650);}
function chooseMemoryColor(i){if(gameData.busy||!gameData.seq.length)return;if(i!==gameData.seq[gameData.index]){gameData.seq=[];result("GAME OVER — START AGAIN");return;}gameData.index++;if(gameData.index===gameData.seq.length){result("CORRECT!");gameTimer=setTimeout(()=>{if(currentGame==="colormemory")nextColorMemory();},650);}}

// 23. Math Sprint
function mathsprintGame(){gameData.score=0;gameData.time=30;body('<h2 id="sprintQuestion"></h2><input id="sprintAnswer" type="number" placeholder="Answer"><button id="sprintSubmit">SUBMIT</button><p>Score: <span id="sprintScore">0</span> · Time: <span id="sprintTime">30</span>s</p><button id="sprintStart">START / RESTART</button>');$("sprintSubmit").onclick=checkSprint;$("sprintStart").onclick=startSprint;nextSprint();}
function startSprint(){clearGameTimers();gameData.score=0;gameData.time=30;$("sprintScore").textContent=0;$("sprintTime").textContent=30;nextSprint();gameInterval=setInterval(()=>{gameData.time--;$("sprintTime").textContent=gameData.time;if(gameData.time<=0){clearGameTimers();result("TIME UP — SCORE "+gameData.score);}},1000);}
function nextSprint(){const a=1+Math.floor(Math.random()*20),b=1+Math.floor(Math.random()*20);gameData.answer=a+b;$("sprintQuestion").textContent=`${a} + ${b} = ?`;$("sprintAnswer").value="";}
function checkSprint(){if(gameData.time<=0)return;if(Number($("sprintAnswer").value)===gameData.answer){gameData.score++;result("CORRECT!");}else result("WRONG!");$("sprintScore").textContent=gameData.score;nextSprint();}

// 24. Rock Dodge
function dodgeGame(){body('<p>Use the left and right arrow keys to avoid falling rocks.</p><canvas id="gameCanvas" width="300" height="350"></canvas><p>Score: <span id="dodgeScore">0</span></p><button id="dodgeStart">START / RESTART</button>');$("dodgeStart").onclick=startDodge;}
function startDodge(){clearGameTimers();const c=$("gameCanvas"),ctx=c.getContext("2d");gameData.player=135;gameData.rocks=[];gameData.score=0;document.onkeydown=e=>{if(e.key==="ArrowLeft")gameData.player=Math.max(0,gameData.player-20);if(e.key==="ArrowRight")gameData.player=Math.min(270,gameData.player+20);};gameInterval=setInterval(()=>{if(Math.random()<.08)gameData.rocks.push({x:Math.random()*280,y:-20});gameData.rocks.forEach(r=>r.y+=4);gameData.rocks=gameData.rocks.filter(r=>r.y<350);if(gameData.rocks.some(r=>r.y>305&&r.y<345&&Math.abs(r.x-gameData.player)<25)){clearGameTimers();result("GAME OVER — SCORE "+gameData.score);return;}gameData.score++;$("dodgeScore").textContent=gameData.score;ctx.fillStyle="#080808";ctx.fillRect(0,0,300,350);ctx.fillStyle="#22c55e";ctx.fillRect(gameData.player,315,25,22);ctx.fillStyle="#dc2626";gameData.rocks.forEach(r=>ctx.fillRect(r.x,r.y,20,20));},70);}

// 25. Brick Breaker
function brickBreakerGame(){body('<p>Move your paddle with the mouse or arrow keys.</p><canvas id="gameCanvas" width="320" height="300"></canvas><p>Bricks: <span id="brickScore">0</span>/15</p><button id="brickStart">START / RESTART</button>');$("brickStart").onclick=startBrick;}
function startBrick(){clearGameTimers();const c=$("gameCanvas"),ctx=c.getContext("2d");gameData.paddle=130;gameData.x=160;gameData.y=230;gameData.dx=3;gameData.dy=-3;gameData.score=0;gameData.bricks=Array.from({length:15},(_,i)=>({x:8+i%5*63,y:20+Math.floor(i/5)*30,alive:true}));c.onmousemove=e=>{const r=c.getBoundingClientRect();gameData.paddle=(e.clientX-r.left)*c.width/r.width-30;};document.onkeydown=e=>{if(e.key==="ArrowLeft")gameData.paddle=Math.max(0,gameData.paddle-20);if(e.key==="ArrowRight")gameData.paddle=Math.min(260,gameData.paddle+20);};gameInterval=setInterval(()=>{gameData.x+=gameData.dx;gameData.y+=gameData.dy;if(gameData.x<6||gameData.x>314)gameData.dx*=-1;if(gameData.y<6)gameData.dy*=-1;if(gameData.y>268&&gameData.y<286&&gameData.x>gameData.paddle&&gameData.x<gameData.paddle+60)gameData.dy=-Math.abs(gameData.dy);gameData.bricks.forEach(b=>{if(b.alive&&gameData.x>b.x&&gameData.x<b.x+55&&gameData.y>b.y&&gameData.y<b.y+20){b.alive=false;gameData.dy*=-1;gameData.score++;}});ctx.fillStyle="#080808";ctx.fillRect(0,0,320,300);gameData.bricks.forEach(b=>{if(b.alive){ctx.fillStyle="#dc2626";ctx.fillRect(b.x,b.y,55,20);}});ctx.fillStyle="#22c55e";ctx.fillRect(gameData.paddle,280,60,9);ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(gameData.x,gameData.y,6,0,Math.PI*2);ctx.fill();$("brickScore").textContent=gameData.score;if(gameData.score===15){clearGameTimers();result("YOU WIN!");}if(gameData.y>300){clearGameTimers();result("GAME OVER");}},20);}

// 26. Pong
function pongGame(){body('<p>Use ↑ and ↓ to move your paddle. Play against the computer.</p><canvas id="gameCanvas" width="320" height="250"></canvas><p>Score: <span id="pongScore">0</span></p><button id="pongStart">START / RESTART</button>');$("pongStart").onclick=startPong;}
function startPong(){clearGameTimers();const c=$("gameCanvas"),ctx=c.getContext("2d");gameData.py=100;gameData.x=160;gameData.y=125;gameData.dx=3;gameData.dy=2;gameData.score=0;document.onkeydown=e=>{if(e.key==="ArrowUp")gameData.py=Math.max(0,gameData.py-20);if(e.key==="ArrowDown")gameData.py=Math.min(200,gameData.py+20);};gameInterval=setInterval(()=>{gameData.x+=gameData.dx;gameData.y+=gameData.dy;if(gameData.y<5||gameData.y>245)gameData.dy*=-1;if(gameData.x<20&&Math.abs(gameData.y-gameData.py-25)<35){gameData.dx=Math.abs(gameData.dx);gameData.score++;}if(gameData.x>300){gameData.dx=-Math.abs(gameData.dx);}if(gameData.x<0){clearGameTimers();result("GAME OVER — SCORE "+gameData.score);return;}ctx.fillStyle="#080808";ctx.fillRect(0,0,320,250);ctx.fillStyle="#dc2626";ctx.fillRect(5,gameData.py,10,50);ctx.fillStyle="#fff";ctx.fillRect(305,gameData.y-25,10,50);ctx.beginPath();ctx.arc(gameData.x,gameData.y,7,0,Math.PI*2);ctx.fill();$("pongScore").textContent=gameData.score;},25);}

// 27. Connect Four
function connectFourGame(){gameData.board=Array(42).fill("");gameData.turn="R";gameData.done=false;body('<p>Two players. Connect four tokens in a row.</p><div id="connectBoard" class="connect-board"></div><button id="connectRestart">RESTART</button>');$("connectRestart").onclick=connectFourGame;drawConnect();}
function drawConnect(){$("connectBoard").innerHTML=Array.from({length:42},(_,i)=>`<button data-col="${i%7}" style="background:${gameData.board[i]==="R"?"#dc2626":gameData.board[i]==="Y"?"#eab308":"#444"}"></button>`).join("");}
$("gameContent").addEventListener("click",e=>{const b=e.target.closest("[data-col]");if(!b||currentGame!=="connect"||gameData.done)return;const col=+b.dataset.col;let row=-1;for(let r=5;r>=0;r--)if(!gameData.board[r*7+col]){row=r;break;}if(row<0)return;gameData.board[row*7+col]=gameData.turn;const dirs=[[0,1],[1,0],[1,1],[1,-1]];let won=false;for(const [dr,dc] of dirs){let count=1;for(const s of [-1,1]){let r=row+dr*s,c=col+dc*s;while(r>=0&&r<6&&c>=0&&c<7&&gameData.board[r*7+c]===gameData.turn){count++;r+=dr*s;c+=dc*s;}}if(count>=4)won=true;}if(won){gameData.done=true;result("PLAYER "+gameData.turn+" WINS!");}else if(gameData.board.every(Boolean)){gameData.done=true;result("DRAW!");}else{gameData.turn=gameData.turn==="R"?"Y":"R";result("PLAYER "+gameData.turn+"'S TURN");}drawConnect();});

// 28. Lights Out
function lightsOutGame(){gameData.lights=Array.from({length:25},()=>Math.random()>.5);gameData.moves=0;body('<p>Turn off all lights by toggling a cell and its neighbours.</p><div id="lightsBoard"></div><p>Moves: <span id="lightMoves">0</span></p><button id="lightsRestart">RESTART</button>');$("lightsRestart").onclick=lightsOutGame;drawLights();}
function drawLights(){$("lightsBoard").innerHTML=gameData.lights.map((v,i)=>`<button data-light="${i}" style="background:${v?"#dc2626":"#292929"}">${v?"●":"○"}</button>`).join("");}
$("gameContent").addEventListener("click",e=>{const b=e.target.closest("[data-light]");if(!b||currentGame!=="lights")return;const i=+b.dataset.light,[r,c]=[Math.floor(i/5),i%5];[[r,c],[r-1,c],[r+1,c],[r,c-1],[r,c+1]].forEach(([y,x])=>{if(y>=0&&y<5&&x>=0&&x<5){const k=y*5+x;gameData.lights[k]=!gameData.lights[k];}});$("lightMoves").textContent=++gameData.moves;drawLights();if(gameData.lights.every(v=>!v))result("🎉 ALL LIGHTS OFF!");});

// 29. Quiz Master
function quizMasterGame(){gameData.questions=shuffle([["Capital of France?","Paris",["London","Paris","Rome"]],["Days in a week?","7",["5","6","7"]],["Red Planet?","Mars",["Earth","Mars","Venus"]],["5 × 5?","25",["10","20","25"]],["Web styling language?","CSS",["HTML","CSS","SQL"]],["King of the Jungle?","Lion",["Tiger","Lion","Elephant"]],["Rainbow colors?","7",["5","6","7"]],["Largest ocean?","Pacific",["Indian","Atlantic","Pacific"]]]);gameData.index=0;gameData.score=0;body('<h2 id="quizQuestion"></h2><div id="quizOptions"></div><p id="quizProgress"></p><button id="quizRestart">RESTART QUIZ</button>');$("quizRestart").onclick=quizMasterGame;drawQuiz();}
function drawQuiz(){if(gameData.index>=gameData.questions.length){$("quizQuestion").textContent="QUIZ COMPLETED!";$("quizOptions").innerHTML="";$("quizProgress").textContent=`Your score: ${gameData.score}/8`;result("WELL DONE!");return;}const q=gameData.questions[gameData.index];$("quizQuestion").textContent=q[0];$("quizOptions").innerHTML=shuffle(q[2]).map(v=>`<button data-answer="${v}">${v}</button>`).join("");$("quizProgress").textContent=`Question ${gameData.index+1} of 8`;}
$("gameContent").addEventListener("click",e=>{const b=e.target.closest("[data-answer]");if(!b||currentGame!=="quiz")return;if(b.dataset.answer===gameData.questions[gameData.index][1])gameData.score++;gameData.index++;drawQuiz();});

// 30. Lucky Wheel
function luckyWheelGame(){gameData.spinning=false;body('<div id="wheel" style="font-size:100px;display:inline-block;transition:transform 3s cubic-bezier(.2,.8,.2,1)">🎡</div><br><button id="spinWheel">SPIN THE WHEEL</button>');$("spinWheel").onclick=spinWheel;}
function spinWheel(){if(gameData.spinning)return;gameData.spinning=true;const w=$("wheel");w.style.transform=`rotate(${1440+Math.random()*360}deg)`;gameTimer=setTimeout(()=>{if(currentGame!=="wheel")return;result(["BETTER LUCK NEXT TIME!","YOU WIN!","BONUS POINTS!","JACKPOT!"][Math.floor(Math.random()*4)]);gameData.spinning=false;},3000);}
