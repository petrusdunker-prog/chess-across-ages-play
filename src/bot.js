// Chess Across Ages: our own bot (no GPL engine).
// It thinks on its own small, fast 0x88 board (chess.js is too slow for search because it builds
// notation for every move). chess.js stays the referee: the chosen move is checked against
// chess.js's legal moves before it is played, so a bug here can only make the bot play worse,
// never break the rules. Works in the browser (window.CAA_BOT) and in node (module.exports).
(function (root) {
  const VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
  const MATE = 100000;
  // piece-square tables from White's side, index 0 = a8 ... 63 = h1
  const PST = {
    p: [0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5,
        0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],
    n: [-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30, -30,5,15,20,20,15,5,-30,
        -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30, -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50],
    b: [-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10, -10,5,5,10,10,5,5,-10,
        -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10, -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20],
    r: [0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5,
        -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0],
    q: [-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10, -5,0,5,5,5,5,0,-5,
        0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10, -20,-10,-10,-5,-5,-10,-10,-20],
    k: [-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30,
        -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10, 20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20],
  };
  const LEVELS = {
    beginner: { depth: 1, noise: 220, blunder: 0.4, qdepth: 0, anyBlunder: true, missMate: 0.5 },
    easy:   { depth: 1, noise: 90, blunder: 0.15, qdepth: 3 },
    medium: { depth: 3, noise: 20, blunder: 0.03, qdepth: 6 },
    hint:   { depth: 'auto', noise: 0, blunder: 0, qdepth: 6 },     // the Hint button: best move, no randomness; deeper when few pieces are left
  };
  const N_OFF = [33, 31, 18, 14, -33, -31, -18, -14], K_OFF = [16, -16, 1, -1, 15, 17, -15, -17];
  const B_DIR = [15, 17, -15, -17], R_DIR = [16, -16, 1, -1];
  const isW = p => p === p.toUpperCase();
  const sqName = s => 'abcdefgh'[s & 7] + ((s >> 4) + 1);

  // ---- tiny board -------------------------------------------------------------------------
  function fromFen(fen) {
    const [rows, side, cast, ep] = fen.split(' ');
    const B = { sq: new Array(128).fill(null), w: side === 'w', c: 0, ep: -1, hist: [] };
    rows.split('/').forEach((row, i) => {
      let f = 0; const r = 7 - i;
      for (const ch of row) { if (/\d/.test(ch)) f += +ch; else { B.sq[r * 16 + f] = ch; f++; } }
    });
    if (cast.includes('K')) B.c |= 1; if (cast.includes('Q')) B.c |= 2; if (cast.includes('k')) B.c |= 4; if (cast.includes('q')) B.c |= 8;
    if (ep !== '-') B.ep = (+ep[1] - 1) * 16 + (ep.charCodeAt(0) - 97);
    return B;
  }
  function attacked(B, s, byW) {
    const sq = B.sq;
    if (byW) { if (sq[s - 15] === 'P' && !((s - 15) & 0x88)) return true; if (sq[s - 17] === 'P' && !((s - 17) & 0x88)) return true; }
    else { if (sq[s + 15] === 'p' && !((s + 15) & 0x88)) return true; if (sq[s + 17] === 'p' && !((s + 17) & 0x88)) return true; }
    const N = byW ? 'N' : 'n', K = byW ? 'K' : 'k', Bp = byW ? 'B' : 'b', R = byW ? 'R' : 'r', Q = byW ? 'Q' : 'q';
    for (const o of N_OFF) { const t = s + o; if (!(t & 0x88) && sq[t] === N) return true; }
    for (const o of K_OFF) { const t = s + o; if (!(t & 0x88) && sq[t] === K) return true; }
    for (const d of B_DIR) for (let t = s + d; !(t & 0x88); t += d) { const p = sq[t]; if (p) { if (p === Bp || p === Q) return true; break; } }
    for (const d of R_DIR) for (let t = s + d; !(t & 0x88); t += d) { const p = sq[t]; if (p) { if (p === R || p === Q) return true; break; } }
    return false;
  }
  function kingSq(B, white) { const k = white ? 'K' : 'k'; for (let s = 0; s < 128; s++) if (!(s & 0x88) && B.sq[s] === k) return s; return -1; }
  function pseudo(B, capsOnly) {
    const out = [], sq = B.sq, w = B.w;
    const enemy = t => sq[t] && isW(sq[t]) !== w;
    const add = (f, t, x) => out.push(Object.assign({ f, t, cap: sq[t] }, x));
    for (let s = 0; s < 128; s++) {
      if (s & 0x88) { s += 7; continue; }
      const p = sq[s]; if (!p || isW(p) !== w) continue;
      const t0 = p.toLowerCase();
      if (t0 === 'p') {
        const dir = w ? 16 : -16, startR = w ? 1 : 6, lastR = w ? 7 : 0, one = s + dir;
        const push = (f, t, cap, flag) => {
          if ((t >> 4) === lastR) for (const pr of ['q', 'n']) out.push({ f, t, cap, pr: w ? pr.toUpperCase() : pr, flag });
          else out.push({ f, t, cap, flag });
        };
        if (!capsOnly && !(one & 0x88) && !sq[one]) {
          push(s, one, null);
          const two = one + dir; if ((s >> 4) === startR && !sq[two]) out.push({ f: s, t: two, cap: null, flag: 'dbl' });
        } else if (capsOnly && !(one & 0x88) && !sq[one] && (one >> 4) === lastR) push(s, one, null);
        for (const d of (w ? [15, 17] : [-15, -17])) {
          const t = s + d; if (t & 0x88) continue;
          if (enemy(t)) push(s, t, sq[t]);
          else if (t === B.ep) out.push({ f: s, t, cap: w ? 'p' : 'P', flag: 'ep' });
        }
      } else if (t0 === 'n' || t0 === 'k') {
        for (const o of (t0 === 'n' ? N_OFF : K_OFF)) {
          const t = s + o; if (t & 0x88) continue;
          if (!sq[t]) { if (!capsOnly) add(s, t); } else if (enemy(t)) add(s, t);
        }
        if (t0 === 'k' && !capsOnly) {
          const r = w ? 0 : 112, them = !w;
          if (B.c & (w ? 1 : 4) && !sq[r + 5] && !sq[r + 6] && sq[r + 7] === (w ? 'R' : 'r') && !attacked(B, r + 4, them) && !attacked(B, r + 5, them) && !attacked(B, r + 6, them))
            out.push({ f: s, t: r + 6, cap: null, flag: 'O-O' });
          if (B.c & (w ? 2 : 8) && !sq[r + 3] && !sq[r + 2] && !sq[r + 1] && sq[r] === (w ? 'R' : 'r') && !attacked(B, r + 4, them) && !attacked(B, r + 3, them) && !attacked(B, r + 2, them))
            out.push({ f: s, t: r + 2, cap: null, flag: 'O-O-O' });
        }
      } else {
        const dirs = t0 === 'b' ? B_DIR : t0 === 'r' ? R_DIR : K_OFF;
        for (const d of dirs) for (let t = s + d; !(t & 0x88); t += d) {
          if (!sq[t]) { if (!capsOnly) add(s, t); continue; }
          if (enemy(t)) add(s, t); break;
        }
      }
    }
    return out;
  }
  const CORNER = { 0: 2, 7: 1, 112: 8, 119: 4 };
  function make(B, m) {
    const sq = B.sq, p = sq[m.f];
    B.hist.push({ m, c: B.c, ep: B.ep, moved: p });
    sq[m.t] = m.pr || p; sq[m.f] = null;
    if (m.flag === 'ep') sq[m.t + (B.w ? -16 : 16)] = null;
    if (m.flag === 'O-O') { sq[m.t - 1] = sq[m.t + 1]; sq[m.t + 1] = null; }
    if (m.flag === 'O-O-O') { sq[m.t + 1] = sq[m.t - 2]; sq[m.t - 2] = null; }
    if (p === 'K') B.c &= ~3; if (p === 'k') B.c &= ~12;
    if (CORNER[m.f]) B.c &= ~CORNER[m.f]; if (CORNER[m.t]) B.c &= ~CORNER[m.t];
    B.ep = m.flag === 'dbl' ? (m.f + m.t) >> 1 : -1;
    B.w = !B.w;
  }
  function unmake(B) {
    const h = B.hist.pop(), m = h.m, sq = B.sq;
    B.w = !B.w; B.c = h.c; B.ep = h.ep;
    sq[m.f] = h.moved; sq[m.t] = m.flag === 'ep' ? null : m.cap;
    if (m.flag === 'ep') sq[m.t + (B.w ? -16 : 16)] = m.cap;
    if (m.flag === 'O-O') { sq[m.t + 1] = sq[m.t - 1]; sq[m.t - 1] = null; }
    if (m.flag === 'O-O-O') { sq[m.t - 2] = sq[m.t + 1]; sq[m.t + 1] = null; }
  }
  function legal(B, capsOnly) {
    const out = [], me = B.w;
    for (const m of pseudo(B, capsOnly)) { make(B, m); if (!attacked(B, kingSq(B, me), !me)) out.push(m); unmake(B); }
    return out;
  }

  // ---- search -----------------------------------------------------------------------------
  function evaluate(B) {
    let s = 0, wk = -1, bk = -1, wMen = 0, bMen = 0;
    for (let i = 0; i < 128; i++) {
      if (i & 0x88) { i += 7; continue; }
      const p = B.sq[i]; if (!p) continue;
      const t = p.toLowerCase(), r = i >> 4, f = i & 7;
      const v = VAL[t] + PST[t][isW(p) ? (7 - r) * 8 + f : r * 8 + f];
      s += isW(p) ? v : -v;
      if (t === 'k') { if (isW(p)) wk = i; else bk = i; } else if (isW(p)) wMen++; else bMen++;
    }
    // mop-up: against a lone king, drive it to the edge and bring our own king close (finds long mates)
    if ((bMen === 0) !== (wMen === 0) && wk >= 0 && bk >= 0) {
      const lone = bMen === 0 ? bk : wk, hunter = bMen === 0 ? wk : bk;
      const lr = lone >> 4, lf = lone & 7, edge = Math.max(3 - lr, lr - 4) + Math.max(3 - lf, lf - 4);
      const near = Math.abs(lr - (hunter >> 4)) + Math.abs(lf - (hunter & 7));
      const bonus = 10 * edge + 4 * (14 - near);
      s += bMen === 0 ? bonus : -bonus;
    }
    return B.w ? s : -s;
  }
  const mvv = m => (m.cap ? 10 * VAL[m.cap.toLowerCase()] : 0) + (m.pr ? 800 : 0);
  function quiesce(B, a, b, qd, st) {
    st.nodes++;
    const stand = evaluate(B);
    if (stand >= b) return stand; if (stand > a) a = stand; if (qd <= 0) return stand;
    const caps = legal(B, true).sort((x, y) => mvv(y) - mvv(x));
    for (const m of caps) { make(B, m); const v = -quiesce(B, -b, -a, qd - 1, st); unmake(B); if (v >= b) return v; if (v > a) a = v; }
    return a;
  }
  function negamax(B, depth, a, b, ply, L, st) {
    st.nodes++;
    const moves = legal(B, false);
    if (!moves.length) return attacked(B, kingSq(B, B.w), !B.w) ? -MATE + ply : 0;
    if (depth <= 0) return quiesce(B, a, b, L.qdepth, st);
    let best = -Infinity;
    for (const m of moves.sort((x, y) => mvv(y) - mvv(x))) {
      make(B, m); const v = -negamax(B, depth - 1, -b, -a, ply + 1, L, st); unmake(B);
      if (v > best) best = v; if (v > a) a = v; if (a >= b) break;
    }
    return best;
  }

  // chess: a chess.js game. Returns { from, to, promotion, san, score, nodes } or null.
  // quick checkmate finder for the Hint button: only checking moves for the attacker, every reply for the defender
  function checkMate(B, n) {
    const me = B.w;
    for (const m of legal(B, false)) {
      make(B, m);
      let win = false;
      if (attacked(B, kingSq(B, !me), me)) {                     // it's a check
        const replies = legal(B, false);
        if (!replies.length) win = true;                          // checkmate
        else if (n > 1) { win = true; for (const r of replies) { make(B, r); const sub = checkMate(B, n - 1); unmake(B); if (!sub) { win = false; break; } } }
      }
      unmake(B);
      if (win) return m;
    }
    return null;
  }
  function chooseMove(chess, level, rng) {
    rng = rng || Math.random;
    let L = LEVELS[level] || LEVELS.easy; const st = { nodes: 0 };
    const B = fromFen(chess.fen());
    if (L.depth === 'auto') {      // hints: first look for a checkmate made only of checks, then search normally
      let men = 0; for (let i = 0; i < 128; i++) { if (i & 0x88) { i += 7; continue; } if (B.sq[i]) men++; }
      const mate = men <= 16 ? checkMate(B, 3) : checkMate(B, 2);
      if (mate) {
        const real = chess.moves({ verbose: true }).find(r => r.from === sqName(mate.f) && r.to === sqName(mate.t) && (r.promotion || undefined) === (mate.pr ? mate.pr.toLowerCase() : undefined));
        if (real) return { from: real.from, to: real.to, promotion: real.promotion, san: real.san, score: MATE, nodes: 0 };
      }
      L = { ...L, depth: men <= 20 ? 4 : 3 };
    }
    const moves = legal(B, false).sort((x, y) => mvv(y) - mvv(x));
    if (!moves.length) return null;
    const scored = moves.map(m => { make(B, m); const v = -negamax(B, L.depth - 1, -Infinity, Infinity, 1, L, st); unmake(B); return { m, v }; });
    const top = Math.max(...scored.map(x => x.v));
    let pick;
    if (top >= MATE - 10 && !(L.missMate && rng() < L.missMate)) pick = scored.find(x => x.v === top);   // mates are taken (beginner misses half)
    else if (rng() < L.blunder) {
      // casual move: easy/medium never drop more than about a pawn; beginner can play anything
      const ok = L.anyBlunder ? scored : scored.filter(x => x.v > top - 120);
      pick = ok[Math.floor(rng() * ok.length)];
    }
    else pick = scored.map(x => ({ ...x, n: x.v + (rng() * 2 - 1) * L.noise })).sort((a, b) => b.n - a.n)[0];
    // referee check with chess.js
    const real = chess.moves({ verbose: true });
    const want = { from: sqName(pick.m.f), to: sqName(pick.m.t), promotion: pick.m.pr ? pick.m.pr.toLowerCase() : undefined };
    let hit = real.find(r => r.from === want.from && r.to === want.to && (r.promotion || undefined) === want.promotion);
    if (!hit) hit = real[Math.floor(rng() * real.length)];   // should never happen; stay legal regardless
    return { from: hit.from, to: hit.to, promotion: hit.promotion, san: hit.san, score: pick.v, nodes: st.nodes };
  }

  const api = { chooseMove, LEVELS, _fromFen: fromFen, _legal: legal, _make: make, _unmake: unmake };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CAA_BOT = api;
})(typeof window !== 'undefined' ? window : globalThis);
