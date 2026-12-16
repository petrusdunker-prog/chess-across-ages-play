// Chess Across Ages v1.0.1: playable chess, six history armies, online play (room code or quick match), history challenges.
(function () {
  'use strict';
  // ---------- text (EN / PT) ----------
  const STR = {
    card: ['Battle card', 'Cartão'], cardMoves: ['{n} moves', '{n} lances'], cardSaved: ['Battle card saved to your downloads', 'Cartão salvo nos seus downloads'], cardFail: ['Could not save the picture here. Try the online version of the game.', 'Não deu para salvar a imagem aqui. Tente a versão online do jogo.'],
    undo: ['Undo', 'Desfazer'], flip: ['Flip board', 'Virar tabuleiro'], symOn: ['♞ Symbols: on', '♞ Símbolos: sim'], symOff: ['♞ Symbols: off', '♞ Símbolos: não'], symTip: ['Show a small chess symbol next to each piece', 'Mostrar um pequeno símbolo de xadrez ao lado de cada peça'], newgame: ['New game', 'Novo jogo'],
    m_botw: ['Vs bot, I play white', 'Contra o bot, jogo de brancas'], m_botb: ['Vs bot, I play black', 'Contra o bot, jogo de pretas'],
    m_pass: ['Two players, one device', 'Dois jogadores, um aparelho'], beginner: ['Beginner', 'Iniciante'], easy: ['Easy', 'Fácil'], medium: ['Medium', 'Médio'],
    autoflip: ['Turn the board each move', 'Virar o tabuleiro a cada lance'], start: ['Start', 'Começar'], moves: ['Moves', 'Lances'],
    promote: ['Promote your pawn to:', 'Promover o peão para:'], armies: ['Armies', 'Exércitos'], nordic: ['Nordic', 'Nórdico'], roman: ['Roman', 'Romano'],
    white: ['White', 'Brancas'], black: ['Black', 'Pretas'],
    yourMove: ['Your move', 'Sua vez'], toMove: ['{s} to move', 'Vez das {s}'], thinking: ['The bot is thinking…', 'O bot está pensando…'],
    check: ['Check!', 'Xeque!'], mate: ['Checkmate. {s} wins!', 'Xeque-mate. {s} vencem!'],
    youWin: ['Checkmate. You win!', 'Xeque-mate. Você venceu!'], youLose: ['Checkmate. The bot wins.', 'Xeque-mate. O bot venceu.'],
    stalemate: ['Stalemate: a draw.', 'Afogamento: empate.'], threefold: ['Draw by repetition.', 'Empate por repetição.'],
    fifty: ['Draw: 50 moves without a capture or pawn move.', 'Empate: 50 lances sem captura ou movimento de peão.'],
    material: ['Draw: not enough pieces to checkmate.', 'Empate: material insuficiente para dar mate.'],
    tapHint: ['Tap a piece, then a square. Or drag it.', 'Toque numa peça e depois numa casa. Ou arraste.'],
    vsBot: ['Vs bot ({l})', 'Contra o bot ({l})'], pass: ['Two players', 'Dois jogadores'],
    online: ['Play online', 'Jogar online'], myArmy: ['My army', 'Meu exército'], myColour: ['My colour (as host)', 'Minha cor (anfitrião)'],
    random: ['Random', 'Aleatória'], create: ['Create room', 'Criar sala'], join: ['Join', 'Entrar'], codePh: ['Code', 'Código'],
    roomCode: ['Room code', 'Código da sala'], shareHint: ['Tell your friend to tap Join and type this code.', 'Peça ao seu amigo para tocar em Entrar e digitar este código.'],
    copyLink: ['Copy invite link', 'Copiar link de convite'], copied: ['Link copied!', 'Link copiado!'],
    creating: ['Creating the room…', 'Criando a sala…'], waiting: ['Waiting for your opponent…', 'Esperando o adversário…'], connecting: ['Connecting…', 'Conectando…'],
    leave: ['Leave', 'Sair'], onlineVs: ['Online · you play {s}', 'Online · você joga de {s}'], theirMove: ["Opponent's move", 'Vez do adversário'],
    resign: ['Resign', 'Desistir'], offerDraw: ['Offer a draw', 'Propor empate'], drawOffered: ['Draw offered. Waiting for an answer…', 'Empate proposto. Esperando resposta…'],
    theyOffer: ['Your opponent offers a draw.', 'O adversário propõe empate.'], accept: ['Accept', 'Aceitar'], decline: ['Decline', 'Recusar'],
    rematch: ['Rematch (swap colours)', 'Revanche (troca de cores)'], rematchAsked: ['Rematch asked. Waiting…', 'Revanche pedida. Esperando…'], theyRematch: ['Your opponent wants a rematch.', 'O adversário quer revanche.'],
    youResigned: ['You resigned.', 'Você desistiu.'], theyResigned: ['Your opponent resigned. You win!', 'O adversário desistiu. Você venceu!'],
    drawAgreed: ['Draw agreed.', 'Empate combinado.'], oppMates: ['Checkmate. Your opponent wins.', 'Xeque-mate. O adversário venceu.'],
    oppAway: ['Your opponent lost connection. Waiting for them to come back…', 'O adversário perdeu a conexão. Esperando a volta…'],
    reconnecting: ['Connection lost. Reconnecting…', 'Conexão perdida. Reconectando…'], oppLeft: ['Your opponent left the game.', 'O adversário saiu do jogo.'],
    quick: ['Quick match', 'Partida rápida'], orFriend: ['Or play a friend with a room code:', 'Ou jogue com um amigo usando um código:'],
    searching: ['Looking for an opponent…', 'Procurando um adversário…'],
    waitingQuick: ['Nobody else is waiting yet. Play the bot while you wait: when someone joins, you switch over to them.', 'Ninguém mais esperando ainda. Jogue contra o bot enquanto espera: quando alguém entrar, você muda para essa partida.'],
    found: ['Opponent found!', 'Adversário encontrado!'], cancel: ['Cancel', 'Cancelar'],
    quickVs: ['Quick match · you play {s}', 'Partida rápida · você joga de {s}'],
    theyHave: ['Opponent has {t} to move', 'O adversário tem {t} para jogar'], youHave: ['You have {t} to move', 'Você tem {t} para jogar'],
    theyOut: ['Your opponent is out of time.', 'O tempo do adversário acabou.'], claim: ['Claim the win', 'Reivindicar a vitória'],
    timeoutWin: ['Your opponent ran out of time. You win!', 'O tempo do adversário acabou. Você venceu!'],
    timeoutLose: ['You ran out of time. Your opponent claimed the win.', 'Seu tempo acabou. O adversário ficou com a vitória.'],
    leftWin: ['Your opponent left. You win!', 'O adversário saiu. Você venceu!'],
    leaveResign: ['Leave (counts as resigning)', 'Sair (conta como desistência)'], again: ['New opponent', 'Novo adversário'],
    err_busy: ['Matchmaking is busy right now. Try again in a moment.', 'A busca está ocupada agora. Tente de novo daqui a pouco.'],
    challenges: ['History challenges', 'Desafios históricos'], play: ['Play', 'Jogar'], replay: ['Replay', 'Jogar de novo'],
    youPlay: ['You play: {s}', 'Você joga com: {s}'], startBattle: ['Start the battle', 'Começar a batalha'], yourGoal: ['Your goal', 'Seu objetivo'],
    hint: ['Hint', 'Dica'], hint2: ['Hint: show the square', 'Dica: mostrar a casa'], restart: ['Restart', 'Recomeçar'], story: ['Story', 'História'],
    leaveChallenge: ['Leave the challenge', 'Sair do desafio'], movesPar: ['Your moves: {n} · 3 stars in {p}', 'Seus lances: {n} · 3 estrelas em {p}'],
    survived: ['Moves survived: {n} of {p}', 'Lances aguentados: {n} de {p}'],
    victory: ['Victory!', 'Vitória!'], whatHappened: ['What really happened', 'O que aconteceu de verdade'],
    next: ['Next battle', 'Próxima batalha'], close: ['Close', 'Fechar'], tryAgain: ['Try again', 'Tentar de novo'],
    failMated: ['Your king was checkmated.', 'Seu rei levou xeque-mate.'], failDraw: ['The game ended in a draw.', 'O jogo terminou empatado.'],
    failMoves: ['Out of moves: the moment has passed.', 'Acabaram os lances: o momento passou.'], failBehind: ['You lost more pieces than the enemy.', 'Você perdeu mais peças que o inimigo.'],
    tipHint: ['Tip: the Hint button shows a good move (it costs one star).', 'Dica: o botão Dica mostra um bom lance (custa uma estrela).'],
    challengeSub: ['Challenge · {t}', 'Desafio · {t}'], starsLine: ['{n} of {m} stars', '{n} de {m} estrelas'],
    carthage: ['Carthage', 'Cartago'], ottoman: ['Ottomans', 'Otomanos'], france: ['Napoleonic France', 'França napoleônica'], britain: ['Britain', 'Grã-Bretanha'], prussia: ['Prussia', 'Prússia'],
    sig_hello: ['Hello!', 'Olá!'], sig_goodluck: ['Good luck!', 'Boa sorte!'], sig_nicemove: ['Nice move!', 'Belo lance!'],
    sig_wellplayed: ['Well played!', 'Bem jogado!'], sig_thanks: ['Thanks!', 'Obrigado!'], sig_oops: ['Oops!', 'Ops!'],
    signals: ['Quick messages', 'Mensagens rápidas'], hideSignals: ["Hide the opponent's messages", 'Esconder as mensagens do adversário'],
    sigThem: ['Opponent: {s}', 'Adversário: {s}'], sigMe: ['You: {s}', 'Você: {s}'],
    soundOn: ['Sound on', 'Som ligado'], soundOff: ['Sound off', 'Som desligado'],
    collection: ['Collection', 'Coleção'], boards: ['Boards', 'Tabuleiros'], styles: ['Army colours', 'Cores dos exércitos'],
    progress: ['Wins: {w} · Challenge stars: {s}', 'Vitórias: {w} · Estrelas nos desafios: {s}'],
    boardX: ['{x} board', 'Tabuleiro {x}'],
    menu: ['Menu', 'Menu'], tagline: ['Play chess with the armies of history.', 'Jogue xadrez com os exércitos da história.'],
    continueGame: ['Continue your game', 'Continuar a partida'], moveN: ['move {n}', 'lance {n}'], onlineGame: ['Online game', 'Partida online'],
    home_bot: ['Play the bot', 'Jogar contra o bot'], home_bot_s: ['Beginner, Easy or Medium', 'Iniciante, Fácil ou Médio'],
    home_online_s: ["Quick match with a stranger, or a friend's room code", 'Partida rápida com um desconhecido, ou o código de um amigo'],
    home_pass_s: ['Take turns on one device', 'Revezem num só aparelho'],
    home_col_s: ['Boards and army colours · {w} wins', 'Tabuleiros e cores · {w} vitórias'],
    about: ['About this game', 'Sobre o jogo'], home_about_s: ['Still growing: new empires and campaigns on the way', 'Ainda crescendo: novos impérios e campanhas a caminho'],
    about1: ['Chess Across Ages is normal chess, played with the armies of history. Every piece is a hand-made miniature: Viking jarls and longships, Roman legionaries, Hannibal and his war elephants.',
             'Chess Across Ages é xadrez normal, jogado com os exércitos da história. Cada peça é uma miniatura feita à mão: jarls vikings e drakares, legionários romanos, Aníbal e seus elefantes de guerra.'],
    about2h: ['Still expanding', 'Ainda em expansão'],
    about2: ['The game keeps growing. On the way: more empires and countries (Russia, Poland, Japan, China and others), each with its own pieces, colours and sounds, and new history campaigns: small real battles you play out on the board.',
             'O jogo continua crescendo. A caminho: mais impérios e países (a Rússia, a Polônia, o Japão, a China e outros), cada um com suas próprias peças, cores e sons, e novas campanhas históricas: pequenas batalhas reais que você joga no tabuleiro.'],
    about3h: ['Ideas are welcome', 'Ideias são bem-vindas'],
    about3: ['Which empire, country or battle would you like to see next? Leave your idea in the comments on the game\'s itch.io page. Every suggestion is read.',
             'Qual império, país ou batalha você gostaria de ver depois? Deixe sua ideia nos comentários da página do jogo no itch.io. Toda sugestão é lida.'],
    about4: ['The game is free. If you enjoy it, you can support it with a small donation on itch.io. Everything you can unlock is earned by playing, never sold.',
             'O jogo é gratuito. Se você gostar, pode apoiar com uma pequena doação no itch.io. Tudo o que dá para desbloquear é conquistado jogando, nunca vendido.'],
    nowIn: ['In the game now: {a} armies · {b} history battles · online play', 'No jogo agora: {a} exércitos · {b} batalhas históricas · jogo online'],
    iPlay: ['I play', 'Eu jogo de'], botLevel: ['Bot level', 'Nível do bot'],
    unlockedX: ['Unlocked: {x}!', 'Desbloqueado: {x}!'], chosen: ['In use', 'Em uso'],
    b_walnut: ['Walnut', 'Nogueira'], b_marble: ['Marble', 'Mármore'], b_birch: ['Birch & pine', 'Bétula e pinho'],
    b_sandstone: ['Sandstone', 'Arenito'], b_slate: ['Slate', 'Ardósia'], b_tyrian: ['Tyrian purple', 'Púrpura de Tiro'],
    st_std: ['Standard', 'Padrão'], st_frost: ['Frost & iron', 'Gelo e ferro'], st_bronze: ['Bronze legion', 'Legião de bronze'], st_sea: ['Sea traders', 'Mercadores do mar'], st_crimson: ['Topkapı crimson', 'Carmesim de Topkapı'], st_imperial: ['Imperial red', 'Vermelho imperial'], st_parade: ['Parade scarlet', 'Escarlate de desfile'], st_potsdam: ['Potsdam silver', 'Prata de Potsdam'],
    altPieces: ['Pieces', 'Peças'], pc_vizier: ['Grand Vizier (queen)', 'Grão-Vizir (rainha)'], pc_sultana: ['Sultana (queen)', 'Sultana (rainha)'],
    req_wins1: ['Win a game (bot or online)', 'Vença uma partida (bot ou online)'], req_wins: ['Win {n} games (bot or online)', 'Vença {n} partidas (bot ou online)'],
    req_stars: ['Earn {n} challenge stars', 'Ganhe {n} estrelas nos desafios'], req_medium: ['Beat the Medium bot', 'Vença o bot Médio'],
    req_army: ['Win {n} games as {a}', 'Vença {n} partidas como {a}'],
    err_notfound: ['No room with that code. Check the letters.', 'Nenhuma sala com esse código. Confira as letras.'],
    err_offline: ['No internet connection.', 'Sem conexão com a internet.'], err_server: ['Could not reach the online server. Try again.', 'Não foi possível conectar ao servidor. Tente de novo.'],
    err_taken: ['Could not reopen the room. Create a new one.', 'Não foi possível reabrir a sala. Crie uma nova.'], err_full: ['That room already has two players.', 'Essa sala já tem dois jogadores.'],
  };
  const SAVE = 'caa.v01';
  let lang = 'en';
  const t = (k, vars) => { let s = (STR[k] || [k, k])[lang === 'pt' ? 1 : 0]; for (const v in vars || {}) s = s.replace('{' + v + '}', vars[v]); return s; };

  // ---------- art ----------
  const NAME = { k: 'king', q: 'queen', r: 'rook', b: 'bishop', n: 'knight', p: 'pawn' };
  const SKIN = { w: 'light', b: 'dark' };
  const UNIT = 1 / 2.3, GROUND = 0.8647;            // shared camera framing of every render
  const ARMIES = ['nordic', 'roman', 'carthage', 'ottoman', 'france', 'britain', 'prussia'];                // folder names under armies/
  const shown = a => (ARMIES.includes(a) ? a : 'nordic');      // an army whose pictures aren't made yet borrows the Nordic set
  // an unlocked alternative colour set for an army is drawn from <piece>-light2.png / -dark2.png
  // alternative pieces a player can pick instead of the standard one (free, no unlock): army -> { piece letter: [standard id, alt id, alt file name] }
  const ALT_PIECES = { ottoman: { q: ['vizier', 'sultana', 'sultana'] } };
  const pieceFile = (army, type) => (S.alt && S.alt[army] && ALT_PIECES[army] && ALT_PIECES[army][type] ? ALT_PIECES[army][type][2] : NAME[type]);
  const styleOf = army => (S.style && S.style[army] === 'alt' && unlocked('style-' + army) ? '2' : '');
  const src = (type, color) => `armies/${shown(S.army[color])}/${pieceFile(shown(S.army[color]), type)}-${SKIN[color]}${styleOf(shown(S.army[color]))}.png`;

  // ---------- state ----------
  const S = { scn: null, army: { w: 'roman', b: 'nordic' }, onlineArmy: 'roman', onlineColour: 'random', mode: 'bot-w', level: 'beginner', autoFlip: false, flipped: false, sel: null, pending: null, thinking: false, botTimer: 0, anim: null, board: 'walnut', style: {}, alt: {}, hideSig: false, ended: false, view: 'home', sym: true };
  let game = new Chess();
  const $ = id => document.getElementById(id);
  const boardEl = $('board'), piecesEl = $('pieces'), wrap = $('wrap');
  let sq = 56;

  // O: the online game, or null when playing on this device (see "online" below)
  let O = null;
  const opp = c => (c === 'w' ? 'b' : 'w');
  const human = () => O ? O.me : S.scn ? 'w' : S.mode === 'pass' ? game.turn() : (S.mode === 'bot-w' ? 'w' : 'b');
  const over = () => game.game_over() || !!(O && O.result) || !!(S.scn && S.scn.done);
  const isHumanTurn = () => !over() && !S.thinking && game.turn() === human() && (!O || O.phase === 'playing');
  const orientation = () => {
    let o = O ? O.me : S.mode === 'bot-b' ? 'b' : 'w';
    if (S.mode === 'pass' && S.autoFlip) o = game.turn();
    return S.flipped ? (o === 'w' ? 'b' : 'w') : o;
  };
  // square name <-> screen position
  const files = 'abcdefgh';
  function xy(name) {
    const f = files.indexOf(name[0]), r = +name[1] - 1, o = orientation();
    return o === 'w' ? { x: f, y: 7 - r } : { x: 7 - f, y: r };
  }
  function nameAt(x, y) { const o = orientation(); return o === 'w' ? files[x] + (8 - y) : files[7 - x] + (y + 1); }

  // ---------- layout ----------
  function size() {
    const w = Math.min(window.innerWidth - 28, 640);
    const h = window.innerWidth > 720 ? window.innerHeight - 120 : 9999;
    sq = Math.max(34, Math.floor(Math.min(w, h) / 8));
    boardEl.style.width = boardEl.style.height = sq * 8 + 'px';
    const top = Math.round(sq * 0.75);          // the back rank stands taller than its squares
    wrap.style.paddingTop = top + 'px';
    piecesEl.style.top = top + 'px';
    piecesEl.style.width = piecesEl.style.height = sq * 8 + 'px';
  }

  // ---------- drawing ----------
  function drawBoard() {
    boardEl.innerHTML = '';
    const hist = game.history({ verbose: true }), last = hist[hist.length - 1];
    let checkSq = null;
    if (game.in_check()) {
      const b = game.board();
      for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) { const p = b[r][f]; if (p && p.type === 'k' && p.color === game.turn()) checkSq = files[f] + (8 - r); }
    }
    const targets = S.sel ? game.moves({ square: S.sel, verbose: true }) : [];
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const n = nameAt(x, y), f = files.indexOf(n[0]), r = +n[1] - 1;
      const d = document.createElement('div');
      d.className = 'sq ' + ((f + r) % 2 ? 'lt' : 'dk');
      if (last && (n === last.from || n === last.to)) d.classList.add('last');
      if (n === S.sel) d.classList.add('sel');
      if (n === checkSq) d.classList.add('check');
      if (S.hintSq && S.hintSq.includes(n)) d.classList.add('hint');
      Object.assign(d.style, { left: x * sq + 'px', top: y * sq + 'px', width: sq + 'px', height: sq + 'px' });
      const tg = targets.find(m => m.to === n);
      if (tg) { const m = document.createElement('div'); m.className = tg.captured ? 'ring' : 'dot'; d.appendChild(m); }
      if (y === 7) d.insertAdjacentHTML('beforeend', `<span class="coord" style="right:3px;bottom:2px">${n[0]}</span>`);
      if (x === 0) d.insertAdjacentHTML('beforeend', `<span class="coord" style="left:3px;top:3px">${n[1]}</span>`);
      d.dataset.sq = n;
      boardEl.appendChild(d);
    }
  }
  function pieceBox(name) {
    const { x, y } = xy(name), px = sq * 0.82 / UNIT;
    const gx = x * sq + sq / 2, gy = y * sq + sq * 0.74;
    return { left: gx - px / 2, top: gy - GROUND * px, size: px, y };
  }
  const SYM = { k: '♚', q: '♛', b: '♝', n: '♞', r: '♜', p: '♟' };
  function drawPieces(hide) {
    piecesEl.innerHTML = '';
    const b = game.board(), list = [];
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) { const p = b[r][f]; if (p) list.push({ p, n: files[f] + (8 - r) }); }
    list.forEach(o => o.box = pieceBox(o.n));
    list.sort((a, c) => a.box.y - c.box.y);       // back rows first: front pieces overlap them
    for (const { p, n, box } of list) {
      if (n === hide) continue;
      const img = new Image(); img.src = src(p.type, p.color); img.className = 'pc'; img.alt = '';
      Object.assign(img.style, { width: box.size + 'px', height: box.size + 'px', left: box.left + 'px', top: box.top + 'px' });
      if (S.anim && S.anim.to === n) {           // slide the piece that just moved
        const from = pieceBox(S.anim.from);
        img.style.left = from.left + 'px'; img.style.top = from.top + 'px';
        requestAnimationFrame(() => requestAnimationFrame(() => { img.classList.add('anim'); img.style.left = box.left + 'px'; img.style.top = box.top + 'px'; }));
      }
      piecesEl.appendChild(img);
    }
    if (S.sym) for (const { p, n } of list) {          // ♚♛♝♞♜♟ badges, drawn last so no piece covers them
      if (n === hide) continue;
      const { x, y } = xy(n), d = Math.round(sq * 0.34), s = document.createElement('span');
      s.className = 'sym ' + (p.color === 'w' ? 'sw' : 'sb'); s.textContent = SYM[p.type] + '\uFE0E';
      Object.assign(s.style, { width: d + 'px', height: d + 'px', fontSize: Math.round(d * 0.78) + 'px', left: (x * sq + sq - d - 1) + 'px', top: (y * sq + sq - d - 1) + 'px' });
      piecesEl.appendChild(s);
    }
    S.anim = null;
  }
  function drawPanel() {
    const st = $('status'), sub = $('substatus'); st.classList.remove('end');
    const side = c => t(c === 'w' ? 'white' : 'black');
    if (O && (O.phase === 'creating' || O.phase === 'waiting' || O.phase === 'joining')) st.textContent = t(O.phase === 'joining' ? 'connecting' : O.phase);
    else if (O && O.result) {
      st.classList.add('end');
      const r = O.result, mine = r.by === O.me;
      st.textContent = r.type === 'draw' ? t('drawAgreed') : r.type === 'timeout' ? t(mine ? 'timeoutLose' : 'timeoutWin')
        : r.type === 'left' ? t('leftWin') : t(mine ? 'youResigned' : 'theyResigned');
    } else if (game.in_checkmate()) {
      const winner = game.turn() === 'w' ? 'b' : 'w'; st.classList.add('end');
      st.textContent = O ? (winner === O.me ? t('youWin') : t('oppMates')) : S.mode === 'pass' ? t('mate', { s: side(winner) }) : (winner === human() ? t('youWin') : t('youLose'));
    } else if (game.in_draw() || game.in_stalemate()) {
      st.classList.add('end');
      st.textContent = game.in_stalemate() ? t('stalemate') : game.in_threefold_repetition() ? t('threefold') : game.insufficient_material() ? t('material') : t('fifty');
    } else if (S.thinking) st.textContent = t('thinking');
    else {
      const who = O ? (game.turn() === O.me ? t('yourMove') : t('theirMove')) : S.mode === 'pass' ? t('toMove', { s: side(game.turn()) }) : t('yourMove');
      st.textContent = game.in_check() ? `${t('check')} ${who}` : who;
    }
    drawSub();
    // move list
    const h = game.history(); let html = '';
    for (let i = 0; i < h.length; i += 2) {
      html += `<span class="pair"><span class="n">${i / 2 + 1}.</span><span class="m${i === h.length - 1 ? ' cur' : ''}">${h[i]}</span>`;
      if (h[i + 1]) html += `<span class="m${i + 1 === h.length - 1 ? ' cur' : ''}">${h[i + 1]}</span>`;
      html += '</span> ';
    }
    const mv = $('moves'); mv.innerHTML = html; mv.scrollTop = mv.scrollHeight;
    $('undo').disabled = !game.history().length || S.thinking || !!O || !!S.scn;
    $('undo').style.display = O ? 'none' : '';          // online games have no take-backs
    $('cardBtn').style.display = over() ? '' : 'none';
    // promotion picker (in the panel, never on top of the board)
    const pr = $('promo'), row = $('promoRow');
    pr.classList.toggle('on', !!S.pending);
    row.innerHTML = '';
    if (S.pending) for (const ty of ['q', 'r', 'b', 'n']) {
      const btn = document.createElement('button'); btn.className = 'b'; btn.title = NAME[ty];
      btn.innerHTML = `<img src="${src(ty, game.turn())}" alt="${NAME[ty]}">`;
      btn.onclick = () => { const p = S.pending; S.pending = null; doMove({ from: p.from, to: p.to, promotion: ty }); };
      row.appendChild(btn);
    }
    for (const c of 'wb') { $('army' + c).value = shown(S.army[c]); $('army' + c).disabled = (!!O && O.me !== c) || !!S.scn; }
    drawOnline(); drawChallenges(); drawCollection();
    document.querySelectorAll('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
    $('lang').textContent = lang === 'en' ? 'PT' : 'EN';
    $('snd').textContent = soundOn ? '🔊' : '🔇'; $('snd').title = t(soundOn ? 'soundOn' : 'soundOff');
    $('symBtn').textContent = t(S.sym ? 'symOn' : 'symOff'); $('symBtn').title = t('symTip'); $('symBtn').setAttribute('aria-pressed', S.sym);
  }
  // the line under the status: also redrawn alone every second for the quick-match clock
  function drawSub() {
    const sub = $('substatus'), side = c => t(c === 'w' ? 'white' : 'black');
    if (O) {
      const note = O.phase === 'away' ? t('oppAway') : O.phase === 'reconnecting' ? t('reconnecting') : O.phase === 'left' ? t('oppLeft') : '';
      let clock = '';
      if (O.quick && O.phase === 'playing' && !over()) {
        const left = Math.max(0, moveLimit() - (Date.now() - O.turnStart) / 1000), mm = Math.floor(left / 60), ss = String(Math.floor(left % 60)).padStart(2, '0');
        clock = left <= 0 && game.turn() !== O.me ? t('theyOut') : t(game.turn() === O.me ? 'youHave' : 'theyHave', { t: mm + ':' + ss });
      }
      sub.textContent = O.me && O.phase !== 'creating' && O.phase !== 'waiting' && O.phase !== 'joining'
        ? t(O.quick ? 'quickVs' : 'onlineVs', { s: side(O.me) }) + (clock ? ' · ' + clock : '') + (note ? ' · ' + note : '') : '';
      sub.classList.toggle('warn', !!note);
    } else if (S.scn) { const b = battle(); sub.textContent = t('challengeSub', { t: L(b.title) }) + ' · ' + t('tapHint'); sub.classList.remove('warn'); }
    else { sub.textContent = (S.mode === 'pass' ? t('pass') : t('vsBot', { l: t(S.level) })) + ' · ' + t('tapHint'); sub.classList.remove('warn'); }
  }
  function render(hide) { applyBoard(); drawBoard(); drawPieces(hide); drawPanel(); applyView(); noteEnd(); }

  // ---------- sound (made in code with Web Audio: no sound files, nothing to download) ----------
  const SND = 'caa.sound';
  let soundOn = true; try { soundOn = localStorage.getItem(SND) !== 'off'; } catch (e) { /* private mode */ }
  let actx = null;
  function ac() {
    if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
    if (actx.state === 'suspended') actx.resume();
    return actx;
  }
  document.addEventListener('pointerdown', () => { if (soundOn) ac(); }, { passive: true });   // browsers only allow sound after a tap
  function tone(x, o) {
    const s = x.currentTime + (o.t0 || 0), dur = o.dur || 0.2, osc = x.createOscillator(), g = x.createGain();
    osc.type = o.type || 'sine'; osc.frequency.setValueAtTime(o.f, s);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, s + dur);
    g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(o.vol || 0.2, s + (o.attack || 0.005)); g.gain.exponentialRampToValueAtTime(0.0001, s + dur);
    let node = osc;
    if (o.filter) { const fl = x.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = o.filter; osc.connect(fl); node = fl; }
    node.connect(g).connect(x.destination); osc.start(s); osc.stop(s + dur + 0.03);
  }
  function noise(x, o) {
    const dur = o.dur || 0.06, n = Math.floor(x.sampleRate * dur), buf = x.createBuffer(1, n, x.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
    const src_ = x.createBufferSource(), fl = x.createBiquadFilter(), g = x.createGain();
    src_.buffer = buf; fl.type = o.type || 'bandpass'; fl.frequency.value = o.freq || 1800; fl.Q.value = o.q || 1; g.gain.value = o.vol || 0.3;
    src_.connect(fl).connect(g).connect(x.destination); src_.start(x.currentTime + (o.t0 || 0));
  }
  // each army has its own voice: the click of its pieces, its capture and its call when it gives check
  const VOICE = {
    nordic: {   // wooden thud, shield boss ring, low war horn
      move: 820,
      capture: x => { noise(x, { type: 'lowpass', freq: 320, dur: 0.18, vol: 0.55 }); tone(x, { f: 170, f2: 85, dur: 0.25, vol: 0.25 }); tone(x, { f: 1240, dur: 0.4, vol: 0.04, type: 'triangle', t0: 0.01 }); },
      check: x => { tone(x, { f: 98, f2: 110, type: 'sawtooth', dur: 1.0, vol: 0.13, attack: 0.15, filter: 650 }); tone(x, { f: 147, f2: 165, type: 'sawtooth', dur: 1.0, vol: 0.06, attack: 0.18, filter: 650 }); },
    },
    roman: {    // sharp clack, clash of metal, brass cornu
      move: 1150,
      capture: x => { noise(x, { freq: 4200, q: 0.8, dur: 0.09, vol: 0.35 }); [523, 1347, 2211].forEach((f, i) => tone(x, { f, dur: 0.45 - i * 0.1, vol: 0.06, type: 'triangle' })); },
      check: x => { tone(x, { f: 233, f2: 262, type: 'sawtooth', dur: 0.32, vol: 0.12, attack: 0.03, filter: 1600 }); tone(x, { f: 349, type: 'sawtooth', dur: 0.5, vol: 0.12, attack: 0.03, filter: 1600, t0: 0.3 }); },
    },
    carthage: { // soft knock, war drum, bright trumpet
      move: 700,
      capture: x => { tone(x, { f: 150, f2: 55, dur: 0.32, vol: 0.5 }); noise(x, { type: 'lowpass', freq: 220, dur: 0.12, vol: 0.5 }); noise(x, { type: 'highpass', freq: 6000, dur: 0.08, vol: 0.06, t0: 0.02 }); },
      check: x => { tone(x, { f: 196, type: 'square', dur: 0.18, vol: 0.07, filter: 1400 }); tone(x, { f: 294, type: 'square', dur: 0.5, vol: 0.08, filter: 1400, t0: 0.17 }); },
    },
    ottoman: {  // Mehter band: kos kettle drum, cymbal crash, reedy zurna
      move: 950,
      capture: x => { tone(x, { f: 110, f2: 62, dur: 0.4, vol: 0.5 }); noise(x, { type: 'highpass', freq: 5200, dur: 0.35, vol: 0.12, t0: 0.02 }); },
      check: x => { tone(x, { f: 440, f2: 466, type: 'sawtooth', dur: 0.22, vol: 0.07, filter: 2600 }); tone(x, { f: 523, f2: 494, type: 'sawtooth', dur: 0.45, vol: 0.08, filter: 2600, t0: 0.2 }); tone(x, { f: 98, f2: 70, dur: 0.3, vol: 0.35, t0: 0.2 }); },
    },
    france: {   // Grande Armée: crisp boot step, cannon boom, snare roll + bugle call
      move: 1300,
      capture: x => { noise(x, { type: 'lowpass', freq: 180, dur: 0.5, vol: 0.7 }); tone(x, { f: 70, f2: 38, dur: 0.55, vol: 0.45 }); noise(x, { type: 'highpass', freq: 3000, dur: 0.06, vol: 0.1 }); },
      check: x => { for (let i = 0; i < 5; i++) noise(x, { freq: 2600, q: 1.2, dur: 0.04, vol: 0.22, t0: i * 0.045 }); tone(x, { f: 392, type: 'triangle', dur: 0.16, vol: 0.12, t0: 0.24 }); tone(x, { f: 523, type: 'triangle', dur: 0.42, vol: 0.13, t0: 0.4 }); },
    },
    britain: {  // redcoats: firm drum tap, musket volley, Highland bagpipes
      move: 1000,
      capture: x => { for (let i = 0; i < 3; i++) noise(x, { type: 'highpass', freq: 1500 + i * 400, dur: 0.09, vol: 0.32, t0: i * 0.035 }); noise(x, { type: 'lowpass', freq: 300, dur: 0.25, vol: 0.3, t0: 0.03 }); },
      check: x => { tone(x, { f: 110, type: 'sawtooth', dur: 0.9, vol: 0.05, filter: 900, attack: 0.05 }); tone(x, { f: 440, type: 'square', dur: 0.2, vol: 0.05, filter: 2400 }); tone(x, { f: 494, type: 'square', dur: 0.2, vol: 0.05, filter: 2400, t0: 0.2 }); tone(x, { f: 587, type: 'square', dur: 0.45, vol: 0.05, filter: 2400, t0: 0.4 }); },
    },
    prussia: {  // drill: crisp side-drum, rolling volley, fife call
      move: 1200,
      capture: x => { for (let i = 0; i < 5; i++) noise(x, { type: 'highpass', freq: 1300 + i * 250, dur: 0.08, vol: 0.28, t0: i * 0.05 }); noise(x, { type: 'lowpass', freq: 260, dur: 0.3, vol: 0.28, t0: 0.05 }); },
      check: x => { [784, 880, 988, 1175].forEach((f, i) => tone(x, { f, type: 'triangle', dur: i === 3 ? 0.4 : 0.13, vol: 0.07, t0: i * 0.13 })); noise(x, { type: 'bandpass', freq: 2200, dur: 0.45, vol: 0.12 }); },
    },
  };
  function sfx(kind, army) {
    if (!soundOn) return;
    const x = ac(); if (!x) return;
    const v = VOICE[army] || VOICE.nordic;
    try {
      if (kind === 'move') noise(x, { freq: v.move, q: 2, dur: 0.05, vol: 0.4 });
      else if (kind === 'capture' || kind === 'check') v[kind](x);
      else if (kind === 'win') [523, 659, 784, 1047].forEach((f, i) => tone(x, { f, t0: i * 0.12, dur: 0.4, vol: 0.11, type: 'triangle' }));
      else if (kind === 'lose') [392, 330, 262].forEach((f, i) => tone(x, { f, t0: i * 0.18, dur: 0.5, vol: 0.09, type: 'triangle' }));
      else if (kind === 'draw') [440, 440].forEach((f, i) => tone(x, { f, t0: i * 0.2, dur: 0.3, vol: 0.08, type: 'triangle' }));
      else if (kind === 'signal') tone(x, { f: 988, dur: 0.12, vol: 0.06 });
      else if (kind === 'unlock') [784, 988, 1175, 1568].forEach((f, i) => tone(x, { f, t0: i * 0.08, dur: 0.3, vol: 0.07, type: 'triangle' }));
    } catch (e) { /* no sound */ }
  }
  function moveSound(r) {
    const army = shown(S.army[r.color]);
    sfx(r.captured ? 'capture' : 'move', army);
    if (game.in_check() && !game.in_checkmate()) setTimeout(() => sfx('check', army), 140);
  }

  // ---------- unlocks: cosmetic only, earned by playing (never bought) ----------
  const STATS = 'caa.stats', SEEN = 'caa.seenUnlocks';
  const BOARDS = [
    { id: 'walnut', lt: '#e3cfa6', dk: '#9c7448' },
    { id: 'marble', lt: '#ece8e1', dk: '#8d998f', need: { wins: 1 } },
    { id: 'birch', lt: '#f1e7d2', dk: '#6f8069', need: { wins: 3 } },
    { id: 'sandstone', lt: '#f2dcaa', dk: '#b98149', need: { stars: 5 } },
    { id: 'slate', lt: '#cfd3d8', dk: '#5d6773', need: { medium: 1 } },
    { id: 'tyrian', lt: '#eadbd0', dk: '#7b5568', need: { stars: 15 } },
  ];
  const STYLES = { nordic: 'frost', roman: 'bronze', carthage: 'sea', ottoman: 'crimson', france: 'imperial', britain: 'parade', prussia: 'potsdam' };         // each army's unlockable colour set
  const STYLE_NEED = 3;                                                            // wins with that army
  function getStats() { try { return JSON.parse(localStorage.getItem(STATS) || '{}') || {}; } catch (e) { return {}; } }
  const totalStars = () => Object.values(getStars()).reduce((x, n) => x + (+n || 0), 0);
  function needOf(id) { if (id.startsWith('style-')) return { army: id.slice(6), n: STYLE_NEED }; const b = BOARDS.find(x => 'board-' + x.id === id); return b && b.need; }
  function unlocked(id) {
    const n = needOf(id); if (!n) return true;
    const st = getStats();
    if (n.wins) return (st.wins || 0) >= n.wins;
    if (n.stars) return totalStars() >= n.stars;
    if (n.medium) return (st.medium || 0) >= n.medium;
    if (n.army) return ((st.army || {})[n.army] || 0) >= n.n;
    return false;
  }
  function needText(id) {
    const n = needOf(id); if (!n) return '';
    if (n.wins) return n.wins === 1 ? t('req_wins1') : t('req_wins', { n: n.wins });
    if (n.stars) return t('req_stars', { n: n.stars });
    if (n.medium) return t('req_medium');
    return t('req_army', { n: n.n, a: t(n.army) });
  }
  const allUnlockIds = () => BOARDS.filter(b => b.need).map(b => 'board-' + b.id).concat(Object.keys(STYLES).map(a => 'style-' + a));
  const unlockName = id => id.startsWith('style-') ? `${t(id.slice(6))}: ${t('st_' + STYLES[id.slice(6)])}` : t('boardX', { x: t('b_' + id.slice(6)) });
  function checkUnlocks(quiet) {
    let seen = []; try { seen = JSON.parse(localStorage.getItem(SEEN) || '[]') || []; } catch (e) { /* none */ }
    const now = allUnlockIds().filter(unlocked), fresh = now.filter(id => !seen.includes(id));
    if (!fresh.length) return;
    try { localStorage.setItem(SEEN, JSON.stringify(now)); } catch (e) { /* private mode */ }
    if (!quiet) { toast(t('unlockedX', { x: fresh.map(unlockName).join(', ') })); setTimeout(() => sfx('unlock'), 500); }
  }
  function addWin(kind, army) {
    const st = getStats();
    st.wins = (st.wins || 0) + 1; st[kind] = (st[kind] || 0) + 1;
    st.army = st.army || {}; st.army[army] = (st.army[army] || 0) + 1;
    try { localStorage.setItem(STATS, JSON.stringify(st)); } catch (e) { /* private mode */ }
    checkUnlocks();
  }
  let toastTimer = 0;
  function toast(msg) {
    const el = $('toast'); el.textContent = msg; el.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on'), 4200);
  }
  // when a game finishes: a sound, and a win against the bot or online counts toward unlocks (challenges count by stars)
  function noteEnd() {
    if (!over()) { S.ended = false; return; }
    if (S.ended) return;
    S.ended = true; save();
    let res;
    if (S.scn) res = S.scn.done === 'win' ? 'win' : 'lose';
    else if (O) { const r = O.result; res = r ? (r.type === 'draw' ? 'draw' : r.by === O.me ? 'lose' : 'win') : game.in_checkmate() ? (game.turn() === O.me ? 'lose' : 'win') : 'draw'; }
    else if (S.mode === 'pass') res = game.in_checkmate() ? 'win' : 'draw';
    else res = game.in_checkmate() ? (game.turn() === human() ? 'lose' : 'win') : 'draw';
    setTimeout(() => sfx(res), 250);
    if (res === 'win' && !S.scn && (O || S.mode !== 'pass')) addWin(O ? 'online' : S.level, shown(S.army[human()]));
  }
  // ---------- battle card: a picture of the finished game to keep or share ----------
  async function battleCard(download = true) {
    const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'), cs = getComputedStyle(document.documentElement);
    x.fillStyle = '#1d1813'; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#c9a45c'; x.lineWidth = 6; x.strokeRect(24, 24, W - 48, H - 48);
    x.textAlign = 'center'; x.fillStyle = '#c9a45c'; x.font = '700 64px Georgia, serif'; x.fillText('Chess Across Ages', W / 2, 115);
    const b = S.scn && battle();
    x.fillStyle = '#efe6d6'; x.font = '40px Georgia, serif';
    x.fillText(b ? `${L(b.title)} · ${L(b.year)}` : `${t(shown(S.army.w))}  vs  ${t(shown(S.army.b))}`, W / 2, 180, W - 120);
    x.fillStyle = '#c9a45c'; x.font = '700 50px Georgia, serif'; x.fillText($('status').textContent, W / 2, 250, W - 120);
    const B = 860, bx = (W - B) / 2, by = 375, q = B / 8;
    const lt = cs.getPropertyValue('--lt').trim() || '#e8d5b0', dk = cs.getPropertyValue('--dk').trim() || '#a87b50';
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) { x.fillStyle = (r + f) % 2 ? dk : lt; x.fillRect(bx + f * q, by + r * q, q, q); }
    const list = []; game.board().forEach((row, r) => row.forEach((pc, f) => { if (pc) list.push({ pc, name: 'abcdefgh'[f] + (8 - r) }); }));
    const imgs = await Promise.all(list.map(o => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src(o.pc.type, o.pc.color); })));
    const px = q * 0.82 / UNIT;
    list.map((o, i) => Object.assign({ img: imgs[i] }, xy(o.name))).sort((a, z) => a.y - z.y)
      .forEach(o => { if (o.img) x.drawImage(o.img, bx + o.x * q + q / 2 - px / 2, by + o.y * q + q * 0.74 - GROUND * px, px, px); });
    x.fillStyle = '#a89a84'; x.font = '30px Georgia, serif';
    x.fillText(`${new Date().toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-AU')}  ·  ${t('cardMoves', { n: Math.ceil(game.history().length / 2) })}`, W / 2, by + B + 50);
    window.CAA_lastCard = c;
    if (!download) return c;
    try {
      c.toBlob(bl => {
        if (!bl) { toast(t('cardFail')); return; }
        const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = 'chess-across-ages-battle.png';
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast(t('cardSaved'));
      }, 'image/png');
    } catch (e) { toast(t('cardFail')); }   // a page opened straight from a file can't export pictures
    return c;
  }
  function applyBoard() {
    const b = BOARDS.find(x => x.id === S.board && unlocked('board-' + x.id)) || BOARDS[0];
    document.documentElement.style.setProperty('--lt', b.lt); document.documentElement.style.setProperty('--dk', b.dk);
  }
  let lastColKey = '', colArmy = '';   // which army's colours the Collection shows (starts on White's army)
  function drawCollection() {
    const box = $('collection');
    const st = getStats(), key = JSON.stringify([lang, S.board, S.style, S.alt, colArmy, S.army.w, st, totalStars()]);
    if (key === lastColKey) return; lastColKey = key;
    const item = (kind, id, label, sw, on, open, need) =>
      `<button class="col-item${on ? ' on' : ''}" data-col="${kind}" data-id="${id}"${open ? '' : ' disabled'}>${sw}<span class="col-name">${esc(label)}<small>${esc(on ? t('chosen') : open ? '' : '🔒 ' + need)}</small></span></button>`;
    let h = `<div class="sub">${esc(t('progress', { w: st.wins || 0, s: totalStars() }))}</div>`;
    h += `<div class="col-h">${esc(t('boards'))}</div><div class="col-grid">`;
    for (const b of BOARDS) {
      const sw = `<span class="sw"><i style="background:${b.lt}"></i><i style="background:${b.dk}"></i><i style="background:${b.dk}"></i><i style="background:${b.lt}"></i></span>`;
      h += item('board', b.id, t('b_' + b.id), sw, S.board === b.id, unlocked('board-' + b.id), needText('board-' + b.id));
    }
    // army colours (and alternative pieces): one army at a time, picked from a list, so the page stays the same height however many armies there are
    const ca = ARMIES.includes(colArmy) ? colArmy : shown(S.army.w);
    const opts = ARMIES.map(a => `<option value="${a}"${a === ca ? ' selected' : ''}>${esc(t(a))}${unlocked('style-' + a) ? '' : ' 🔒'}</option>`).join('');
    h += `</div><div class="col-h col-hrow">${esc(t('styles'))}<select id="colArmy" aria-label="${esc(t('styles'))}">${opts}</select></div><div class="col-grid">`;
    {
      const army = ca, alt = S.style[army] === 'alt' && unlocked('style-' + army), open = unlocked('style-' + army);
      const pic = v => `<img class="sw-pc" src="armies/${army}/king-light${v}.png" alt=""><img class="sw-pc" src="armies/${army}/king-dark${v}.png" alt="">`;
      h += item('style', army + ':std', t('st_std'), `<span class="sw2">${pic('')}</span>`, !alt, true, '');
      h += item('style', army + ':alt', t('st_' + STYLES[army]), `<span class="sw2">${pic('2')}</span>`, alt, open, needText('style-' + army));
      for (const ty in (ALT_PIECES[army] || {})) {
        const [std, altId, file] = ALT_PIECES[army][ty], on = !!(S.alt[army]);
        const pp = f => `<img class="sw-pc" src="armies/${army}/${f}-light.png" alt=""><img class="sw-pc" src="armies/${army}/${f}-dark.png" alt="">`;
        h += item('alt', 'pc-' + army + ':std', t('pc_' + std), `<span class="sw2">${pp(NAME[ty])}</span>`, !on, true, '');
        h += item('alt', 'pc-' + army + ':alt', t('pc_' + altId), `<span class="sw2">${pp(file)}</span>`, on, true, '');
      }
    }
    box.innerHTML = h + '</div>';
  }
  $('collection').addEventListener('change', e => { if (e.target.id === 'colArmy') { colArmy = e.target.value; drawCollection(); } }, true);
  $('collection').addEventListener('click', e => {
    const b = e.target.closest('[data-col]'); if (!b || b.disabled) return;
    if (b.dataset.col === 'board') S.board = b.dataset.id;
    else if (b.dataset.col === 'alt') { const [army, v] = b.dataset.id.slice(3).split(':'); S.alt = { ...S.alt, [army]: v === 'alt' }; preload(); }
    else { const [army, v] = b.dataset.id.split(':'); S.style = { ...S.style, [army]: v }; preload(); }
    save(); render();
  });
  $('snd').onclick = () => { soundOn = !soundOn; try { localStorage.setItem(SND, soundOn ? 'on' : 'off'); } catch (e) { /* private mode */ } if (soundOn) { ac(); sfx('move', 'roman'); } drawPanel(); };

  // ---------- quick messages (online): fixed phrases only, so nobody can type anything unkind ----------
  const SIGNALS = ['hello', 'goodluck', 'nicemove', 'wellplayed', 'thanks', 'oops'];
  let bubbleTimer = 0;
  function showBubble(who, id) {
    const el = $('bubble'); el.textContent = t(who === 'me' ? 'sigMe' : 'sigThem', { s: t('sig_' + id) });
    el.className = 'bubble on ' + who;
    clearTimeout(bubbleTimer); bubbleTimer = setTimeout(() => { el.className = 'bubble'; }, 3500);
  }
  function sendSignal(id) {
    const o = O; if (!o || o.phase !== 'playing' || !SIGNALS.includes(id) || Date.now() < (o.sigUntil || 0)) return;
    o.sigUntil = Date.now() + 3000; netSend({ t: 'sig', id }); showBubble('me', id); drawOnline();
    setTimeout(() => { lastOnlineKey = ''; drawOnline(); }, 3100);
  }
  function gotSignal(id) {
    const o = O; if (!o || S.hideSig || !SIGNALS.includes(id) || Date.now() - (o.sigGot || 0) < 1500) return;
    o.sigGot = Date.now(); showBubble('them', id); sfx('signal');
  }

  // ---------- screens ----------
  // home: the menu · bot / pass: set up a game · online, challenges, collection: their own page · game: the board
  function goView(v) {
    if (v === 'bot' && $('mode').value === 'pass') $('mode').value = S.mode === 'bot-b' ? 'bot-b' : 'bot-w';
    if (v === 'pass') $('mode').value = 'pass';
    S.view = v; window.scrollTo(0, 0); size(); render();
    if (v === 'game') maybeBot();
  }
  const canContinue = () => !!(O || Q || (S.scn && !S.scn.done) || (game.history().length && !over()));
  function applyView() {
    if ((O || Q) && S.view === 'online') S.view = 'game';         // a room or a search runs on the game screen
    const v = S.view; document.body.dataset.view = v;
    document.querySelectorAll('[data-views]').forEach(el => {
      let on = el.dataset.views.split(' ').includes(v);
      if (v === 'game' && el.id === 'online') on = !!(O || Q);
      if (v === 'game' && el.id === 'challenges') on = !!S.scn;
      el.style.display = on ? '' : 'none';
    });
    const title = { bot: 'home_bot', pass: 'pass', online: 'online', challenges: 'challenges', collection: 'collection', about: 'about' }[v];
    if (v === 'about') {
      const nb = CAMPS.reduce((x, cp) => x + cp.battles.length, 0);
      $('about').innerHTML = `<p>${esc(t('about1'))}</p><p class="sub">${esc(t('nowIn', { a: ARMIES.length, b: nb }))}</p>
        <h3>${esc(t('about2h'))}</h3><p>${esc(t('about2'))}</p><h3>${esc(t('about3h'))}</h3><p>${esc(t('about3'))}</p><p class="sub">${esc(t('about4'))}</p>`;
    }
    $('screenTitle').textContent = title ? t(title) : '';
    $('modeWrap').style.display = $('levelWrap').style.display = v === 'pass' ? 'none' : '';
    $('autoFlipWrap').style.display = v === 'pass' ? '' : 'none';
    $('optPass').hidden = v !== 'pass';
    if (v === 'home') {
      const c = $('continue'); c.style.display = canContinue() ? '' : 'none';
      const what = O ? t('onlineGame') : S.scn ? t('challengeSub', { t: L(battle().title) })
        : (S.mode === 'pass' ? t('pass') : t('vsBot', { l: t(S.level) })) + ' · ' + t('moveN', { n: Math.floor(game.history().length / 2) + 1 });
      c.innerHTML = `${esc(t('continueGame'))}<small>${esc(what)}</small>`;
      const got = CAMPS.reduce((x, cp) => x + cp.battles.length * 3, 0);
      $('homeChSub').textContent = t('starsLine', { n: totalStars(), m: got });
      $('homeColSub').textContent = t('home_col_s', { w: getStats().wins || 0 });
    }
  }
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-go]'); if (!g) return;
    goView(g.dataset.go);
  });
  $('continue').onclick = () => goView('game');

  // ---------- moves ----------
  function doMove(m) {
    if (O && !isHumanTurn()) return false;
    const r = game.move(m);
    if (!r) return false;
    S.sel = null; S.anim = { from: r.from, to: r.to }; moveSound(r);
    if (O) { O.drawOffer = null; O.turnStart = Date.now(); netSend({ t: 'move', ply: game.history().length - 1, san: r.san }); }
    S.hintSq = null;
    if (S.scn && r.color === 'w') S.scn.myMoves++;
    if (S.scn) checkGoal();
    save(); render();
    maybeBot();
    return true;
  }
  function tryMove(from, to) {
    const legal = game.moves({ square: from, verbose: true }).filter(m => m.to === to);
    if (!legal.length) return false;
    if (legal.some(m => m.promotion)) { S.pending = { from, to }; S.sel = null; render(); return true; }
    return doMove({ from, to });
  }
  function maybeBot() {
    if (O || (S.mode === 'pass' && !S.scn) || over() || game.turn() === human()) return;
    S.thinking = true; drawPanel();
    clearTimeout(S.botTimer);
    S.botTimer = setTimeout(() => {      // let the "thinking" text paint before the search runs
      const m = CAA_BOT.chooseMove(game, S.scn ? battle().bot : S.level);
      S.thinking = false;
      if (m) doMove({ from: m.from, to: m.to, promotion: m.promotion }); else render();
    }, 350);
  }

  // ---------- input: tap and drag ----------
  let drag = null;
  function squareFromPoint(cx, cy) {
    const r = boardEl.getBoundingClientRect();
    const x = Math.floor((cx - r.left) / sq), y = Math.floor((cy - r.top) / sq);
    return x >= 0 && x < 8 && y >= 0 && y < 8 ? nameAt(x, y) : null;
  }
  const own = n => { const p = game.get(n); return p && p.color === game.turn(); };
  boardEl.addEventListener('pointerdown', e => {
    if (!isHumanTurn() || S.pending) return;
    const n = squareFromPoint(e.clientX, e.clientY); if (!n) return;
    if (S.sel && S.sel !== n && !own(n)) { tryMove(S.sel, n) || (S.sel = null, render()); return; }
    if (!own(n)) { S.sel = null; render(); return; }
    const wasSel = S.sel === n;
    S.sel = n; render(n);
    const p = game.get(n), box = pieceBox(n), g = new Image();
    g.src = src(p.type, p.color); g.className = 'ghost';
    Object.assign(g.style, { width: box.size + 'px', height: box.size + 'px' });
    document.body.appendChild(g);
    drag = { from: n, ghost: g, size: box.size, moved: false, wasSel, x0: e.clientX, y0: e.clientY };
    moveGhost(e.clientX, e.clientY, true);
    boardEl.setPointerCapture(e.pointerId);
  });
  function moveGhost(cx, cy, start) {
    if (!drag) return;
    const s = drag.size;
    if (start) { const b = pieceBox(drag.from), r = boardEl.getBoundingClientRect(); drag.ghost.style.left = r.left + b.left + 'px'; drag.ghost.style.top = r.top + b.top + 'px'; return; }
    drag.ghost.style.left = cx - s / 2 + 'px'; drag.ghost.style.top = cy - GROUND * s + sq * 0.2 + 'px';
  }
  boardEl.addEventListener('pointermove', e => {
    if (!drag) return;
    if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 6) drag.moved = true;
    if (drag.moved) moveGhost(e.clientX, e.clientY);
  });
  function endDrag(e, cancel) {
    if (!drag) return;
    const d = drag; drag = null; d.ghost.remove();
    const n = cancel ? null : squareFromPoint(e.clientX, e.clientY);
    if (d.moved && n && n !== d.from && tryMove(d.from, n)) return;
    if (!d.moved && d.wasSel) S.sel = null;     // tapping a selected piece again deselects it
    render();
  }
  boardEl.addEventListener('pointerup', e => endDrag(e));
  boardEl.addEventListener('pointercancel', e => endDrag(e, true));

  // ---------- controls ----------
  $('undo').onclick = () => {
    if (S.thinking || O || S.scn) return;
    clearTimeout(S.botTimer); S.pending = null; S.sel = null;
    game.undo();
    if (S.mode !== 'pass' && game.turn() !== human() && game.history().length) game.undo();  // take back the bot's move too
    save(); render(); maybeBot();
  };
  $('flipBtn').onclick = () => { S.flipped = !S.flipped; render(); };
  $('symBtn').onclick = () => { S.sym = !S.sym; save(); render(); };
  $('cardBtn').onclick = () => battleCard();
  $('new').onclick = () => {
    exitChallenge(true);
    clearTimeout(S.botTimer); S.thinking = false;
    S.mode = $('mode').value; S.level = $('level').value; S.autoFlip = $('autoFlip').checked;
    S.flipped = false; S.sel = null; S.pending = null; game = new Chess();
    save(); goView('game');
  };
  $('mode').onchange = () => drawPanel();
  // armies change the look straight away, even mid-game
  for (const c of 'wb') $('army' + c).onchange = e => {
    S.army[c] = e.target.value;
    if (O && c === O.me) { O.myArmy = S.army[c]; S.onlineArmy = O.myArmy; netSend({ t: 'army', army: O.myArmy }); }
    preload(); save(); render();
  };
  // preload so the first move doesn't flicker
  function preload() { for (const ty in NAME) for (const c of 'wb') { const i = new Image(); i.src = src(ty, c); } }
  $('lang').onclick = () => { lang = lang === 'en' ? 'pt' : 'en'; document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'; save(); drawPanel(); };
  window.addEventListener('resize', () => { size(); render(); });


  // ---------- online ----------
  // One player hosts: their page keeps the true game and sends it ('state') whenever the other page joins,
  // rejoins or disagrees. Both pages check every move with chess.js. Messages:
  //   guest → host: hello {token, army}, sync      both ways: move {ply, san}, army, resign, draw {a}, rematch, bye, sig {id} (a fixed phrase)
  //   host → guest: state {moves, guestColour, hostArmy, result}, full
  // O = { role, code, me, phase: creating|waiting|joining|playing|away|reconnecting|left, myArmy, result, drawOffer, rematch, h, guestId, guestToken, token }
  const SESS = 'caa.online';
  const okArmy = a => (ARMIES.includes(a) ? a : 'nordic');
  let onlineErr = '', lastOnlineKey = '';
  function netSend(msg) {
    if (!O || !O.h) return;
    msg.v = 1;
    if (O.role === 'host') { if (O.guestId) O.h.send(O.guestId, msg); } else O.h.send(msg);
  }
  function saveSess() {
    try {
      if (O && O.code && O.phase !== 'left') sessionStorage.setItem(SESS, JSON.stringify({ role: O.role, code: O.code, me: O.me, token: O.token, guestToken: O.guestToken, result: O.result, myArmy: O.myArmy, quick: O.quick, gameNo: O.gameNo, turnStart: O.turnStart }));
      else sessionStorage.removeItem(SESS);
    } catch (e) { /* private mode */ }
  }
  function setArmies() { if (O && O.me) { S.army[O.me] = O.myArmy; if (O.oppArmy) S.army[opp(O.me)] = O.oppArmy; preload(); } }
  const stateMsg = () => ({ t: 'state', moves: game.history(), guestColour: opp(O.me), hostArmy: O.myArmy, result: O.result, game: O.gameNo, age: Date.now() - O.turnStart });
  function resetBoardState() { clearTimeout(S.botTimer); S.thinking = false; S.sel = null; S.pending = null; S.flipped = false; }

  function hostRoom(resume, opts = {}) {
    closeOnline(); exitChallenge(true); S.view = 'game';
    const pick = opts.quick ? 'random' : S.onlineColour;
    const me = resume ? resume.me : pick === 'w' || pick === 'b' ? pick : (Math.random() < 0.5 ? 'w' : 'b');
    const o = O = { role: 'host', code: resume ? resume.code : null, me, phase: resume ? 'away' : 'creating', myArmy: resume ? okArmy(resume.myArmy) : S.onlineArmy,
      oppArmy: resume ? S.army[opp(me)] : null, result: resume ? resume.result : null, drawOffer: null, rematch: null, guestId: null, guestToken: resume ? resume.guestToken : null,
      quick: resume ? !!resume.quick : !!opts.quick, turnStart: resume && resume.turnStart > 0 ? Math.min(resume.turnStart, Date.now()) : Date.now(),
      awaySince: resume ? Date.now() : 0, gameNo: resume ? resume.gameNo || 1 : 1, lastSync: 0 };
    resetBoardState();
    if (!resume) game = new Chess();
    setArmies(); onlineErr = '';
    o.h = CAANet.host({
      onReady(code) {
        if (O !== o) return; o.code = code; if (o.phase === 'creating') o.phase = 'waiting'; saveSess(); render();
        if (opts.onCode) { const f = opts.onCode; opts.onCode = null; f(code); }      // quick match: hand the code to the stranger
      },
      onJoin() { /* wait for their hello */ },
      onData(id, msg) {
        if (O !== o || !msg || typeof msg !== 'object') return;
        if (msg.t === 'hello') {
          const busy = o.guestId && o.guestId !== id;
          const badToken = typeof msg.token !== 'string' || msg.token.length < 6 || msg.token.length > 40;
          const stranger = badToken || (o.guestToken && msg.token !== o.guestToken);
          if (busy || stranger) { o.h.send(id, { t: 'full', v: 1 }); setTimeout(() => o.h.drop(id), 400); return; }
          if (o.phase === 'waiting') o.turnStart = Date.now();
          o.guestId = id; o.guestToken = msg.token; o.oppArmy = okArmy(msg.army); o.phase = 'playing'; o.awaySince = 0;
          setArmies(); netSend(stateMsg()); saveSess(); save(); render(); return;
        }
        if (id !== o.guestId) return;
        if (msg.t === 'sync') { if (Date.now() - o.lastSync > 2000) { o.lastSync = Date.now(); netSend(stateMsg()); } return; }
        onMessage(msg);
      },
      onLeave(id) { if (O !== o || id !== o.guestId) return; o.guestId = null; if (o.phase !== 'left') { o.phase = 'away'; o.awaySince = Date.now(); } render(); },
      onError(kind) {
        if (O !== o) return;
        if (opts.onCode) { const f = opts.onCode; opts.onCode = null; f(null); }      // quick match: free the waiting spot, the stranger tries again
        if (o.phase === 'creating' || kind === 'taken') { onlineErr = kind; O = null; S.view = 'online'; try { o.h.close(); } catch (e) { /* gone */ } saveSess(); render(); }
      },
    }, resume ? resume.code : undefined);
    save(); render();
  }

  function joinRoom(code, resume, opts = {}) {
    code = CAANet.cleanCode(code);
    if (code.length !== 4) { onlineErr = 'notfound'; S.view = 'online'; render(); return; }
    closeOnline(); exitChallenge(true); S.view = 'game';
    O = { role: 'guest', code, me: resume ? resume.me : null, phase: resume ? 'reconnecting' : 'joining', myArmy: resume ? okArmy(resume.myArmy) : S.onlineArmy,
      oppArmy: null, result: resume ? resume.result : null, drawOffer: null, rematch: null, token: resume ? resume.token : Math.random().toString(36).slice(2, 12), tries: 0,
      quick: resume ? !!resume.quick : !!opts.quick, turnStart: Date.now(), awaySince: 0, gameNo: resume ? resume.gameNo || 0 : 0 };
    resetBoardState(); onlineErr = '';
    connectGuest(O); render();
  }
  function connectGuest(o) {
    o.h = CAANet.join(o.code, {
      onOpen() { if (O !== o) return; o.tries = 0; netSend({ t: 'hello', token: o.token, army: o.myArmy }); },
      onData(msg) {
        if (O !== o || !msg || typeof msg !== 'object') return;
        if (msg.t === 'state') {
          const g = new Chess();
          for (const m of Array.isArray(msg.moves) ? msg.moves.slice(0, 600) : []) if (!g.move(String(m).slice(0, 12))) break;
          const fresh = !o.gameNo || (+msg.game || 0) > o.gameNo;       // first sight of this game, or a rematch
          const guestColour = msg.guestColour === 'b' ? 'b' : 'w';
          if (!fresh && !hostStateFits(o, g, guestColour, msg.result)) return;   // a host may not rewrite what both saw
          const age = Math.min(Math.max(+msg.age || 0, 0), moveLimit() * 2000);
          o.turnStart = Date.now() - age;
          o.awaySince = 0; o.gameNo = +msg.game || 1;
          game = g; o.me = guestColour; o.oppArmy = okArmy(msg.hostArmy); o.result = msg.result || null;
          o.phase = 'playing'; o.drawOffer = null; o.rematch = null; S.sel = null; S.pending = null;
          setArmies(); saveSess(); save(); render(); return;
        }
        if (msg.t === 'full') { onlineErr = 'full'; closeOnline(); S.view = 'online'; render(); return; }
        onMessage(msg);
      },
      onClose() { if (O !== o) return; o.h = null; if (o.phase === 'left') return; o.phase = 'reconnecting'; o.awaySince = o.awaySince || Date.now(); render(); retryGuest(o); },
      onError(kind) {
        if (O !== o) return;
        o.h = null;
        if (o.phase === 'joining' && !(o.quick && o.tries < 4)) { onlineErr = kind; O = null; S.view = 'online'; saveSess(); render(); return; }
        if (o.phase === 'joining') { o.tries++; setTimeout(() => { if (O === o && !o.h) connectGuest(o); }, 1200); return; }
        retryGuest(o);
      },
    });
  }
  function retryGuest(o) {
    if (o.tries++ > 120) { o.phase = 'left'; render(); return; }       // about five minutes of trying
    setTimeout(() => { if (O === o && !o.h && o.phase !== 'left') connectGuest(o); }, 2500);
  }

  // A cheating host could send a made-up game. Within one game, only accept a state that extends the moves we
  // both saw (or drops just our own last move, which the host may not have received), and only accept a result
  // against us when it makes sense from our side of the board.
  function hostStateFits(o, g, guestColour, result) {
    if (guestColour !== o.me) return false;
    const ours = game.history(), theirs = g.history();
    const prefix = (a, b) => a.length <= b.length && a.every((m, i) => m === b[i]);
    const oursPending = ours.length === theirs.length + 1 && prefix(theirs, ours) && game.turn() !== o.me;
    if (!prefix(ours, theirs) && !oursPending) return false;
    if (!result) return !o.result || o.result.type === 'draw' ? true : o.result.by === o.me ? false : true;
    const same = o.result && o.result.type === result.type && o.result.by === result.by;
    if (same || (result.by && result.by !== o.me)) return true;                       // host admits it lost: fine
    if (result.type === 'timeout') return g.turn() === o.me;                         // could only time out on our turn
    if (result.type === 'draw') return o.drawOffer === 'me';
    return false;
  }

  // messages both sides understand
  function onMessage(msg) {
    const o = O;
    if (msg.t === 'move') {
      if (typeof msg.san !== 'string' || msg.san.length > 12) return;
      const h = game.history();
      if (msg.ply === h.length - 1 && h[h.length - 1] === msg.san) return;             // already have it
      const r = msg.ply === h.length && game.turn() !== o.me && !o.result ? game.move(String(msg.san)) : null;
      if (!r) { netSend(o.role === 'host' ? stateMsg() : { t: 'sync' }); return; }      // we disagree: the host's game wins
      S.sel = null; S.anim = { from: r.from, to: r.to }; o.drawOffer = null; o.turnStart = Date.now(); moveSound(r);
      save(); render(); return;
    }
    if (msg.t === 'sig') { gotSignal(msg.id); return; }
    if (msg.t === 'army') { const a = okArmy(msg.army); if (a !== o.oppArmy) { o.oppArmy = a; setArmies(); save(); render(); } return; }
    if (msg.t === 'resign' && !over()) { o.result = { type: 'resign', by: opp(o.me) }; saveSess(); render(); return; }
    if (msg.t === 'draw') {
      if (msg.a === 'offer' && !over()) o.drawOffer = 'them';
      else if (msg.a === 'accept' && o.drawOffer === 'me' && !over()) { o.result = { type: 'draw' }; o.drawOffer = null; saveSess(); }
      else if (msg.a === 'decline' && o.drawOffer === 'me') o.drawOffer = null;
      render(); return;
    }
    if (msg.t === 'rematch') {
      if (o.rematch === 'me' && o.role === 'host') startRematch(); else o.rematch = 'them';
      render(); return;
    }
    if (msg.t === 'claim') {
      // only believed when OUR OWN clock agrees: it's our turn and we really have used up the time (10 s grace for lag)
      const fair = o.quick && !over() && o.phase === 'playing' && game.turn() === o.me && (Date.now() - o.turnStart) / 1000 >= moveLimit() - 10;
      if (fair) { o.result = { type: 'timeout', by: o.me }; saveSess(); render(); }
      else if (o.role === 'host') netSend(stateMsg());                              // put the guest back on the real game
      return;
    }
    if (msg.t === 'bye') {
      if (o.quick && !over()) o.result = { type: 'left', by: opp(o.me) };          // walking out on a stranger counts as resigning
      o.phase = 'left'; saveSess(); render();
    }
  }
  function startRematch() {     // host only: swap colours, fresh board, tell the guest
    O.gameNo = (O.gameNo || 1) + 1; O.me = opp(O.me); game = new Chess(); O.result = null; O.rematch = null; O.drawOffer = null; O.turnStart = Date.now();
    resetBoardState(); setArmies(); netSend(stateMsg()); saveSess(); save(); render();
  }
  function closeOnline() {
    if (!O) return;
    const o = O; O = null;
    try { if (o.h) o.h.close(); } catch (e) { /* gone */ }
    saveSess();
  }
  function leaveOnline() {
    if (!O) return;
    netSend({ t: 'bye' });
    const o = O; O = null; saveSess();
    setTimeout(() => { try { if (o.h) o.h.close(); } catch (e) { /* gone */ } }, 300);
    resetBoardState(); game = new Chess(); S.mode = $('mode').value === 'pass' ? 'pass' : S.mode; S.view = 'home'; save(); render();
  }
  // ---------- quick match ----------
  // Q: looking for a stranger (null when not). While waiting, the player keeps playing the bot on this board.
  let Q = null;
  const moveLimit = () => +sessionStorage.getItem('caa.testMoveLimit') || 120;      // seconds per move against strangers
  const awayLimit = () => moveLimit() / 2;
  let audio = null;
  function startQuick() {
    if (O || Q) return;
    exitChallenge(true);
    try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { /* no sound */ }
    onlineErr = '';
    if (S.mode === 'pass' || over()) { S.mode = 'bot-w'; $('mode').value = 'bot-w'; resetBoardState(); game = new Chess(); save(); }
    const q = Q = { phase: 'searching' }; S.view = 'game';
    q.h = CAANet.quick({ army: S.onlineArmy }, {
      onWaiting() { if (Q !== q) return; q.phase = 'waiting'; render(); maybeBot(); },
      onHost(hello, accept) {
        if (Q !== q) return; Q = null; found();
        hostRoom(null, { quick: true, onCode: accept });
      },
      onGuest(code) { if (Q !== q) return; Q = null; found(); joinRoom(code, null, { quick: true }); },
      onError(kind) { if (Q !== q) return; Q = null; onlineErr = kind; S.view = 'online'; render(); },
    });
    render();
  }
  function cancelQuick() { if (!Q) return; try { Q.h.cancel(); } catch (e) { /* gone */ } Q = null; render(); }
  function found() {                      // a little chime + tab title so a player in another tab notices
    clearTimeout(S.botTimer); S.thinking = false;
    try {
      const a = audio; if (a) { a.resume(); [660, 880].forEach((f, i) => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0.0001, a.currentTime + i * 0.15); g.gain.exponentialRampToValueAtTime(0.15, a.currentTime + i * 0.15 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + i * 0.15 + 0.3); o.connect(g).connect(a.destination); o.start(a.currentTime + i * 0.15); o.stop(a.currentTime + i * 0.15 + 0.32); }); }
    } catch (e) { /* no sound */ }
    const old = document.title; document.title = '♞ ' + t('found'); setTimeout(() => { document.title = old; }, 6000);
  }
  function claimable() {
    const o = O; if (!o || !o.quick || over()) return false;
    if (o.phase === 'playing') return game.turn() !== o.me && (Date.now() - o.turnStart) / 1000 >= moveLimit();
    return (o.phase === 'away' || o.phase === 'reconnecting') && o.awaySince && (Date.now() - o.awaySince) / 1000 >= awayLimit();
  }
  setInterval(() => { if (O && O.quick && O.phase !== 'left' && !over()) { drawSub(); drawOnline(); } }, 1000);

  function onlineAct(act) {
    const o = O;
    if (act === 'quick') return startQuick();
    if (act === 'cancelQuick') return cancelQuick();
    if (act === 'create') return hostRoom();
    if (act === 'join') return joinRoom($('oCode').value);
    if (act === 'copy') {
      const link = location.href.split('#')[0] + '#join=' + o.code;
      if (navigator.clipboard) navigator.clipboard.writeText(link).then(() => { o.copied = true; render(); }, () => {});
      return;
    }
    if (!o) return;
    if (act === 'leave') return leaveOnline();
    if (act === 'again') { leaveOnline(); return startQuick(); }
    if (act === 'claim' && claimable()) {
      o.result = { type: 'timeout', by: opp(o.me) };
      if (o.phase === 'playing') netSend({ t: 'claim' });
      else if (o.role === 'guest') { const hh = o.h; o.h = null; o.phase = 'left'; try { if (hh) hh.close(); } catch (e) { /* gone */ } }  // host gone: stop knocking
      saveSess();
    }
    if (act === 'resign' && !over() && o.phase === 'playing') { o.result = { type: 'resign', by: o.me }; netSend({ t: 'resign' }); saveSess(); }
    if (act === 'draw' && !over() && o.phase === 'playing' && !o.drawOffer) { o.drawOffer = 'me'; netSend({ t: 'draw', a: 'offer' }); }
    if (act === 'accept' && o.drawOffer === 'them' && !over()) { o.result = { type: 'draw' }; o.drawOffer = null; netSend({ t: 'draw', a: 'accept' }); saveSess(); }
    if (act === 'decline' && o.drawOffer === 'them') { o.drawOffer = null; netSend({ t: 'draw', a: 'decline' }); }
    if (act === 'rematch' && over() && o.phase === 'playing' && o.rematch !== 'me') {
      if (o.rematch === 'them' && o.role === 'host') startRematch();
      else { o.rematch = o.rematch === 'them' ? 'them-me' : 'me'; netSend({ t: 'rematch' }); }
    }
    render();
  }
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function drawOnline() {
    const box = $('online'), o = O;
    const key = JSON.stringify([lang, onlineErr, Q && Q.phase, o && [o.phase, o.code, o.me, o.result, o.drawOffer, o.rematch, o.copied, over(), claimable(), Date.now() < (o.sigUntil || 0)], !o && [S.onlineArmy, S.onlineColour], S.hideSig]);
    if (key === lastOnlineKey) return;              // keep what the player is typing in the code box
    lastOnlineKey = key;
    const btn = (act, label, cls = '') => `<button class="b ${cls}" data-act="${act}">${esc(t(label))}</button>`;
    const armyOpts = ARMIES.map(a => `<option value="${a}"${a === S.onlineArmy ? ' selected' : ''}>${esc(t(a))}</option>`).join('');
    const colOpts = [['random', 'random'], ['w', 'white'], ['b', 'black']].map(([v, l]) => `<option value="${v}"${v === S.onlineColour ? ' selected' : ''}>${esc(t(l))}</option>`).join('');
    let h = `<div class="sub card-h" style="margin-bottom:8px">${esc(t('online'))}</div>`;
    if (Q) {
      h += `<div class="note" style="margin-top:0">${esc(t('searching'))}</div>${Q.phase === 'waiting' ? `<div class="sub" style="margin-top:4px">${esc(t('waitingQuick'))}</div>` : ''}
            <div class="row" style="margin-top:10px">${btn('cancelQuick', 'cancel')}</div>`;
    } else if (!o) {
      h += `<div class="row"><label class="arm"><span>${esc(t('myArmy'))}</span><select id="oArmy">${armyOpts}</select></label></div>
            <div class="row" style="margin-top:10px">${btn('quick', 'quick', 'primary')}</div>
            <div class="sub" style="margin-top:12px">${esc(t('orFriend'))}</div>
            <div class="row" style="margin-top:6px"><label class="arm"><span>${esc(t('myColour'))}</span><select id="oColour">${colOpts}</select></label></div>
            <div class="row" style="margin-top:8px">${btn('create', 'create')}</div>
            <div class="row" style="margin-top:10px"><input id="oCode" class="code-in" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${esc(t('codePh'))}">${btn('join', 'join')}</div>`;
      if (onlineErr) h += `<div class="err">${esc(t('err_' + onlineErr))}</div>`;
    } else if (o.phase === 'creating' || o.phase === 'joining' || (o.quick && o.phase === 'waiting')) {
      if (o.quick) h += `<div class="note" style="margin-top:0">${esc(t('found'))} ${esc(t('connecting'))}</div>`;
      h += `<div class="row">${btn('leave', 'leave')}</div>`;
    } else if (o.phase === 'waiting') {
      h += `<div class="sub">${esc(t('roomCode'))}</div><div class="code" id="roomCode">${esc(o.code)}</div><div class="sub">${esc(t('shareHint'))}</div>
            <div class="row" style="margin-top:10px">${/^https?:/.test(location.protocol) ? btn('copy', o.copied ? 'copied' : 'copyLink') : ''}${btn('leave', 'leave')}</div>`;
    } else {
      if (o.code && !o.quick) h += `<div class="sub">${esc(t('roomCode'))}: <b class="code-sm">${esc(o.code)}</b></div>`;
      const row = [];
      if (claimable()) h += `<div class="note">${esc(t(o.phase === 'playing' ? 'theyOut' : 'oppAway'))}</div>`, row.push(btn('claim', 'claim', 'primary'));
      if (o.drawOffer === 'them' && !over()) h += `<div class="note">${esc(t('theyOffer'))}</div>`, row.push(btn('accept', 'accept', 'primary'), btn('decline', 'decline'));
      else if (o.drawOffer === 'me' && !over()) h += `<div class="note">${esc(t('drawOffered'))}</div>`;
      if (over() && o.phase === 'playing') {
        if (o.rematch === 'them') h += `<div class="note">${esc(t('theyRematch'))}</div>`;
        if (o.rematch === 'me' || o.rematch === 'them-me') h += `<div class="note">${esc(t('rematchAsked'))}</div>`;
        else row.push(btn('rematch', 'rematch', 'primary'));
      }
      if (o.quick && over()) row.push(btn('again', 'again', o.phase === 'left' ? 'primary' : ''));
      if (!over() && o.phase === 'playing' && o.drawOffer !== 'them') { if (!o.drawOffer) row.push(btn('draw', 'offerDraw')); row.push(btn('resign', 'resign')); }
      row.push(btn('leave', o.quick && !over() && o.phase !== 'left' ? 'leaveResign' : 'leave'));
      h += `<div class="row" style="margin-top:8px">${row.join('')}</div>`;
      if (o.phase === 'playing') {
        const cool = Date.now() < (o.sigUntil || 0);
        h += `<div class="sub" style="margin-top:12px">${esc(t('signals'))}</div><div class="sigs">${SIGNALS.map(id => `<button class="b sig" data-sig="${id}"${cool ? ' disabled' : ''}>${esc(t('sig_' + id))}</button>`).join('')}</div>
              <label class="chk" style="margin-top:8px"><input type="checkbox" id="hideSig"${S.hideSig ? ' checked' : ''}> <span>${esc(t('hideSignals'))}</span></label>`;
      }
    }
    box.innerHTML = h;
    if ($('hideSig')) $('hideSig').onchange = e => { S.hideSig = e.target.checked; save(); };
    if ($('oArmy')) $('oArmy').onchange = e => { S.onlineArmy = e.target.value; save(); };
    if ($('oColour')) $('oColour').onchange = e => { S.onlineColour = e.target.value; save(); };
    if ($('oCode')) $('oCode').onkeydown = e => { if (e.key === 'Enter') onlineAct('join'); };
  }
  $('online').addEventListener('click', e => { const s = e.target.closest('[data-sig]'); if (s) return sendSignal(s.dataset.sig); const b = e.target.closest('[data-act]'); if (b) onlineAct(b.dataset.act); });


  // ---------- history challenges ----------
  // S.scn = { cid, id, myMoves, hints, hintTurn, done: null | 'win' | 'fail', why, stars, base: piece balance at the start, armyBefore }
  const CAMPS = window.CAA_SCENARIOS || [];
  const L = pair => (Array.isArray(pair) ? pair[lang === 'pt' ? 1 : 0] : pair);
  const STARS = 'caa.stars';
  const findBattle = (cid, id) => { const c = CAMPS.find(x => x.id === cid); return c && c.battles.find(b => b.id === id); };
  const battle = () => S.scn && findBattle(S.scn.cid, S.scn.id);
  const VALUE = { p: 0, n: 3, b: 3, r: 5, q: 9, k: 0 };
  const pieceBalance = () => game.board().flat().reduce((a, p) => a + (p ? (p.color === 'w' ? 1 : -1) * VALUE[p.type] : 0), 0);
  function getStars() { try { return JSON.parse(localStorage.getItem(STARS) || '{}') || {}; } catch (e) { return {}; } }
  function setStars(id, n) { const st = getStars(); if ((st[id] || 0) < n) { st[id] = n; try { localStorage.setItem(STARS, JSON.stringify(st)); } catch (e) { /* private mode */ } } }

  function startChallenge(cid, id, replayMoves) {
    const b = findBattle(cid, id); if (!b || O || Q) return;
    const before = S.scn && S.scn.armyBefore ? S.scn.armyBefore : { ...S.army };
    resetBoardState();
    game = new Chess(b.fen);
    S.scn = { cid, id, myMoves: 0, hints: 0, hintTurn: -1, done: null, why: '', stars: 0, base: pieceBalance(), armyBefore: before };
    S.army = { ...b.armies }; S.hintSq = null; preload();
    for (const m of replayMoves || []) { const r = game.move(m); if (!r) break; if (r.color === 'w') S.scn.myMoves++; }
    if (!replayMoves) openModal('intro');
    save(); render(); maybeBot();
  }
  function exitChallenge(quiet) {
    if (!S.scn) return;
    S.army = { ...S.scn.armyBefore }; S.scn = null; S.hintSq = null; closeModal();
    resetBoardState(); game = new Chess(); preload();
    if (!quiet) { S.view = 'challenges'; save(); render(); }
  }
  function checkGoal() {
    const sc = S.scn, b = battle(); if (!sc || sc.done) return;
    const g = b.goal, whiteJustMoved = game.turn() === 'b';
    let win = false, why = '';
    if (g.type === 'capture') win = !game.board().flat().some(p => p && p.color === 'b' && p.type === g.piece);
    if (g.type === 'mate') win = game.in_checkmate() && game.turn() === 'b';
    if (!win) {
      if (game.in_checkmate()) why = 'failMated';
      else if (game.game_over()) why = 'failDraw';
      else if (g.type === 'survive' && !whiteJustMoved && sc.myMoves >= g.moves) { if (pieceBalance() >= sc.base) win = true; else why = 'failBehind'; }
      else if (g.type !== 'survive' && !whiteJustMoved && sc.myMoves >= b.maxMoves) why = 'failMoves';
    }
    if (win) {
      sc.done = 'win';
      sc.stars = Math.max(1, 3 - (g.type !== 'survive' && sc.myMoves > b.par ? 1 : 0) - (sc.hints ? 1 : 0));
      setStars(b.id, sc.stars); checkUnlocks();
      clearTimeout(S.botTimer); S.thinking = false;
      setTimeout(() => openModal('win'), 700);
    } else if (why) { sc.done = 'fail'; sc.why = why; clearTimeout(S.botTimer); S.thinking = false; setTimeout(() => openModal('fail'), 700); }
  }
  function giveHint() {
    const sc = S.scn; if (!sc || sc.done || !isHumanTurn()) return;
    const ply = game.history().length;
    const m = CAA_BOT.chooseMove(game, 'hint'); if (!m) return;
    if (sc.hintTurn !== ply) { sc.hintTurn = ply; sc.hints++; S.hintSq = [m.from]; }
    else S.hintSq = [m.from, m.to];          // second press: show where it goes too
    save(); render();
  }
  function nextBattle() {
    const c = CAMPS.find(x => x.id === S.scn.cid), i = c.battles.findIndex(b => b.id === S.scn.id);
    const nb = c.battles[i + 1]; closeModal();
    if (nb) startChallenge(c.id, nb.id); else exitChallenge();
  }
  // the pop-up card: intro story, victory, or try again (never a browser alert)
  function openModal(kind) {
    const b = battle(); if (!b) return;
    const m = $('modal'), sc = S.scn;
    const btn = (act, label, cls = '') => `<button class="b ${cls}" data-mact="${act}">${esc(t(label))}</button>`;
    let h = `<div class="m-year">${esc(L(b.year))}</div><h2>${esc(L(b.title))}</h2>`;
    if (kind === 'intro') {
      h += `<div class="m-you">${esc(t('youPlay', { s: L(b.you) }))}</div><p>${esc(L(b.intro))}</p>
            <div class="m-goal"><b>${esc(t('yourGoal'))}:</b> ${esc(L(b.task))}</div>
            <div class="row" style="margin-top:14px">${btn('close', 'startBattle', 'primary')}</div>`;
    } else if (kind === 'win') {
      h += `<div class="m-stars">${'★'.repeat(sc.stars)}<span>${'★'.repeat(3 - sc.stars)}</span></div><div class="m-win">${esc(t('victory'))}</div>
            <div class="m-sub">${esc(t('whatHappened'))}</div><p>${esc(L(b.after))}</p>
            <div class="row" style="margin-top:14px">${btn('next', 'next', 'primary')}${btn('retry', 'replay')}${btn('leave', 'close')}</div>`;
    } else {
      h += `<p class="m-fail">${esc(t(sc.why))}</p><p class="sub">${esc(t('tipHint'))}</p>
            <div class="row" style="margin-top:14px">${btn('retry', 'tryAgain', 'primary')}${btn('leave', 'leaveChallenge')}</div>`;
    }
    m.querySelector('.sheet').innerHTML = h; m.classList.add('on'); m.dataset.kind = kind;
  }
  function closeModal() { $('modal').classList.remove('on'); }
  $('modal').addEventListener('click', e => {
    const a = e.target.closest('[data-mact]');
    if (!a) { if (e.target === $('modal') && $('modal').dataset.kind === 'intro') closeModal(); return; }
    const act = a.dataset.mact;
    if (act === 'close') closeModal();
    if (act === 'next') nextBattle();
    if (act === 'retry') { closeModal(); startChallenge(S.scn.cid, S.scn.id, []); }
    if (act === 'leave') exitChallenge();
  });
  let lastChKey = '';
  function drawChallenges() {
    const box = $('challenges'), sc = S.scn, b = battle();
    const stars = getStars();
    const openC = (CAMPS.find(c => c.id === S.openCamp) || CAMPS[0] || {}).id;
    const key = JSON.stringify([lang, sc && [sc.id, sc.myMoves, sc.done, sc.hintTurn === game.history().length, isHumanTurn()], stars, openC]);
    if (key !== lastChKey) {
      lastChKey = key;
      const btn = (act, label, cls = '', extra = '') => `<button class="b ${cls}" data-cact="${act}" ${extra}>${esc(t(label))}</button>`;
      let h = '';
      if (sc && b) {
        const g = b.goal;
        const prog = g.type === 'survive' ? t('survived', { n: sc.myMoves, p: g.moves }) : t('movesPar', { n: sc.myMoves, p: b.par });
        h = `<div class="sub">${esc(L(b.year))}</div><div class="ch-title">${esc(L(b.title))}</div>
             <div class="m-goal" style="margin-top:6px">${esc(L(b.task))}</div><div class="sub" style="margin-top:6px">${esc(prog)}</div>
             <div class="row" style="margin-top:10px">${btn('hint', sc.hintTurn === game.history().length ? 'hint2' : 'hint', 'primary', sc.done || !isHumanTurn() ? 'disabled' : '')}${btn('restart', 'restart')}${btn('story', 'story')}${btn('leave', 'leaveChallenge')}</div>`;
      } else {
        h = '';
        for (const c of CAMPS) {
          const got = c.battles.reduce((a, x) => a + (stars[x.id] || 0), 0);
          if (CAMPS.length > 1 && c.id !== openC) {        // other campaigns fold into one tappable line, so the screen never scrolls
            h += `<button class="ch-fold" data-cact="camp" data-cid="${c.id}"><span class="ch-name">${esc(L(c.title))}<small>${esc(c.years)} · ${esc(t('starsLine', { n: got, m: c.battles.length * 3 }))}</small></span><span class="ch-open">›</span></button>`;
            continue;
          }
          h += `<div class="ch-camp">${esc(L(c.title))}</div><div class="sub">${esc(c.years)} · ${esc(t('starsLine', { n: got, m: c.battles.length * 3 }))}</div><div class="ch-list">`;
          c.battles.forEach((x, i) => {
            const n = stars[x.id] || 0;
            h += `<button class="ch-item" data-cact="play" data-cid="${c.id}" data-bid="${x.id}"><span class="ch-n">${i + 1}</span>
                  <span class="ch-name">${esc(L(x.title))}<small>${esc(L(x.year))}</small></span>
                  <span class="ch-stars">${'★'.repeat(n)}<i>${'★'.repeat(3 - n)}</i></span></button>`;
          });
          h += '</div>';
        }
      }
      box.innerHTML = h;
    }
  }
  $('challenges').addEventListener('click', e => {
    const a = e.target.closest('[data-cact]'); if (!a || a.disabled) return;
    const act = a.dataset.cact;
    if (act === 'camp') { S.openCamp = a.dataset.cid; drawChallenges(); return; }
    if (act === 'play') { S.view = 'game'; S.openCamp = a.dataset.cid; startChallenge(a.dataset.cid, a.dataset.bid); }
    if (act === 'hint') giveHint();
    if (act === 'restart') startChallenge(S.scn.cid, S.scn.id, []);
    if (act === 'story') openModal('intro');
    if (act === 'leave') exitChallenge();
  });

  // ---------- save / resume ----------
  function save() {
    try { localStorage.setItem(SAVE, JSON.stringify({ scn: S.scn && { cid: S.scn.cid, id: S.scn.id, hints: S.scn.hints, done: S.scn.done, armyBefore: S.scn.armyBefore }, army: S.army, onlineArmy: S.onlineArmy, onlineColour: S.onlineColour, mode: S.mode, level: S.level, autoFlip: S.autoFlip, lang, moves: game.history(), board: S.board, style: S.style, alt: S.alt, hideSig: S.hideSig, ended: S.ended, sym: S.sym })); } catch (e) { /* private mode: fine */ }
  }
  function load() {
    try {
      const d = JSON.parse(localStorage.getItem(SAVE) || 'null'); if (!d) return;
      if (d.army) for (const c of 'wb') if (ARMIES.includes(d.army[c])) S.army[c] = d.army[c];
      if (ARMIES.includes(d.onlineArmy)) S.onlineArmy = d.onlineArmy;
      if (['random', 'w', 'b'].includes(d.onlineColour)) S.onlineColour = d.onlineColour;
      S.mode = d.mode || S.mode; S.level = d.level || S.level; S.autoFlip = !!d.autoFlip; if (d.sym === false) S.sym = false; lang = d.lang === 'pt' ? 'pt' : 'en';
      if (BOARDS.some(b => b.id === d.board)) S.board = d.board;
      if (d.style && typeof d.style === 'object') for (const k of ARMIES) if (d.style[k] === 'alt') S.style[k] = 'alt';
      if (d.alt && typeof d.alt === 'object') for (const k in ALT_PIECES) if (d.alt[k] === true) S.alt[k] = true;
      S.hideSig = !!d.hideSig; S.ended = !!d.ended;
      if (d.scn && findBattle(d.scn.cid, d.scn.id) && !d.scn.done) {
        S.scn = { armyBefore: d.scn.armyBefore || { ...S.army } };          // startChallenge keeps where we came from
        startChallenge(d.scn.cid, d.scn.id, d.moves || []);
        S.scn.hints = d.scn.hints || 0;
        return;
      }
      for (const m of d.moves || []) if (!game.move(m)) break;
    } catch (e) { game = new Chess(); S.scn = null; }
  }
  load(); checkUnlocks(true);
  // test hook: index.html#play=e4,e5,Qh5&mode=pass&sel=f3  (used for screenshots; harmless for players)
  if (location.hash.startsWith('#play=')) {
    const q = new URLSearchParams(location.hash.slice(1));
    game = new Chess(); S.mode = q.get('mode') || 'pass'; S.view = 'game';
    for (const m of (q.get('play') || '').split(',').filter(Boolean)) game.move(m);
    if (q.get('sel')) S.sel = q.get('sel');
    if (q.get('promo')) { const [f, to] = q.get('promo').split('-'); S.pending = { from: f, to }; }
    if (q.get('lang')) lang = q.get('lang');
    for (const c of 'wb') if (ARMIES.includes(q.get('army' + c))) S.army[c] = q.get('army' + c);
  }
  $('mode').value = S.mode; $('level').value = S.level; $('autoFlip').checked = S.autoFlip;
  for (const c of 'wb') $('army' + c).value = S.army[c];
  preload(); size(); render();
  // back into an online game after a reload, or straight into a room from an invite link (#join=ABCD)
  (function resumeOnline() {
    let sess = null; try { sess = JSON.parse(sessionStorage.getItem(SESS) || 'null'); } catch (e) { /* none */ }
    const invite = /^#join=([A-Za-z]{4})$/.exec(location.hash);
    if (sess && sess.role === 'host') hostRoom(sess);
    else if (sess && sess.role === 'guest') joinRoom(sess.code, sess);
    else if (invite) joinRoom(invite[1]);
    else maybeBot();
  })();
  window.CAA_APP = { game: () => game, S, doMove, tryMove, online: () => O, view: v => goView(v), _send: m => netSend(m), _addWin: addWin, unlocked, card: battleCard };   // _send: lets tests act like a cheating client   // handy for tests
})();
