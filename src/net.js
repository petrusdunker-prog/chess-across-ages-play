// Chess Across Ages: phone-to-phone online play (adapted from Truco Run's net.js).
// One player hosts (their page keeps the true game); the other joins with a 4-letter room code.
// Transport is PeerJS (WebRTC + the free PeerJS cloud for the handshake), loaded only when online play starts.
// The page talks to window.CAANet only, so tests can swap in a fake.
(function (root) {
  'use strict';
  const PEERJS_URL = 'https://cdnjs.cloudflare.com/ajax/libs/peerjs/1.5.4/peerjs.min.js';
  const PREFIX = 'chessacrossages-v1-';
  const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // no I or O: easy to read out loud
  const JOIN_TIMEOUT = 12000;

  // drop messages from a peer that sends more than 40 in 10 seconds (a modified client trying to freeze the page)
  function limiter() {
    let n = 0, since = Date.now();
    return () => { const now = Date.now(); if (now - since > 10000) { n = 0; since = now; } return ++n <= 40; };
  }

  function newCode() {
    let s = '';
    for (let i = 0; i < 4; i++) s += LETTERS[Math.floor(Math.random() * LETTERS.length)];
    return s;
  }
  const cleanCode = (c) => String(c || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);

  let loading = null;
  function loadPeer() {
    if (root.Peer) return Promise.resolve(root.Peer);
    if (loading) return loading;
    loading = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = PEERJS_URL;
      s.onload = () => (root.Peer ? resolve(root.Peer) : reject(new Error('peerjs')));
      s.onerror = () => { loading = null; reject(new Error('offline')); };
      document.head.appendChild(s);
    });
    return loading;
  }

  // Host a room. h = { onReady(code), onJoin(id), onData(id, msg), onLeave(id), onError(kind) }
  // fixedCode: re-open the same room after a reload (the old page's id can take a few seconds to free up).
  function host(h, fixedCode) {
    let peer = null; let closed = false; let tries = 0;
    const conns = {};
    function open() {
      const code = fixedCode || newCode();
      peer = new root.Peer(PREFIX + code);
      peer.on('open', () => { if (!closed) h.onReady(code); });
      peer.on('connection', (c) => {
        c.on('open', () => { conns[c.peer] = c; h.onJoin(c.peer); });
        const ok = limiter();
        c.on('data', (d) => { if (conns[c.peer] === c && ok()) h.onData(c.peer, d); });
        c.on('close', () => { if (conns[c.peer] === c) { delete conns[c.peer]; h.onLeave(c.peer); } });
        c.on('error', () => {});
      });
      peer.on('error', (e) => {
        if (closed) return;
        if (e && e.type === 'unavailable-id' && fixedCode) { // our own old page still holds it: wait and retry the same code
          peer.destroy();
          if (tries++ < 15) { setTimeout(() => { if (!closed) open(); }, 2000); return; }
          h.onError('taken'); return;
        }
        if (e && e.type === 'unavailable-id' && tries++ < 5) { peer.destroy(); open(); return; } // code taken: pick another
        if (e && e.type === 'peer-unavailable') return; // a joiner left mid-handshake
        h.onError(e && e.type === 'network' ? 'offline' : 'server');
      });
      // The handshake server drops idle hosts; reconnect so the opponent can still (re)join.
      peer.on('disconnected', () => { if (!closed && !peer.destroyed) try { peer.reconnect(); } catch (e) { /* retry next time */ } });
    }
    loadPeer().then(open, () => h.onError('offline'));
    return {
      send(id, msg) { const c = conns[id]; if (c && c.open) try { c.send(msg); } catch (e) { /* dropped */ } },
      drop(id) { const c = conns[id]; delete conns[id]; if (c) try { c.close(); } catch (e) { /* gone */ } },
      close() { closed = true; if (peer) try { peer.destroy(); } catch (e) { /* gone */ } },
    };
  }

  // Join a room. h = { onOpen(), onData(msg), onClose(), onError(kind) }  kind: 'notfound' | 'offline' | 'server'
  function join(code, h) {
    let peer = null; let conn = null; let closed = false; let opened = false; let timer = null;
    const fail = (kind) => { if (closed) return; closed = true; clearTimeout(timer); if (peer) try { peer.destroy(); } catch (e) { /* gone */ } h.onError(kind); };
    loadPeer().then(() => {
      if (closed) return;
      peer = new root.Peer();
      peer.on('open', () => {
        if (closed) return;
        conn = peer.connect(PREFIX + cleanCode(code), { reliable: true });
        conn.on('open', () => { opened = true; clearTimeout(timer); h.onOpen(); });
        const ok = limiter();
        conn.on('data', (d) => { if (!closed && ok()) h.onData(d); });
        conn.on('close', () => { if (closed) return; closed = true; try { peer.destroy(); } catch (e) { /* gone */ } h.onClose(); });
        conn.on('error', () => {});
      });
      peer.on('error', (e) => {
        if (opened) return;
        fail(e && e.type === 'peer-unavailable' ? 'notfound' : e && e.type === 'network' ? 'offline' : 'server');
      });
      timer = setTimeout(() => { if (!opened) fail('notfound'); }, JOIN_TIMEOUT);
    }, () => fail('offline'));
    return {
      send(msg) { if (conn && conn.open) try { conn.send(msg); } catch (e) { /* dropped */ } },
      close() { closed = true; clearTimeout(timer); if (peer) try { peer.destroy(); } catch (e) { /* gone */ } },
    };
  }


  // ---------- quick match: pair up with whoever else is waiting, no server of our own ----------
  // A few public "waiting spots" (peer ids) exist. A seeker first knocks on every spot; a waiting player there
  // answers. If nobody is waiting, the seeker takes the lowest free spot and waits. Once two players meet, the
  // waiting one opens a normal private room and hands over its code, which frees the spot for the next pair.
  // h = { onWaiting(), onHost(hello, accept(code)), onGuest(code), onError(kind) }   kind: 'offline' | 'server' | 'busy'
  // Ghost spots: when a waiting player's tab dies, the PeerJS server keeps its id for a minute or two. A knock on it
  // gets no answer, and the id can't be claimed. Spots that stay silent are remembered as ghosts and skipped.
  // A player waiting on spot k > 0 also keeps "scouting" every lower spot (ghost or not: a "ghost" can be someone who
  // claimed the spot a moment after we knocked), so two people who both ended up waiting
  // still find each other (only lower spots, so two scouts can never knock on each other at once).
  const SLOTS = 6;
  const KNOCK_MS = 6500;   // a real connection can take 4-6 s to open, so don't give up sooner
  const slotId = (k) => PREFIX + 'qm' + k;
  function quick(hello, h) {
    let peer = null; let scout = null; let closed = false; let rounds = 0; let target = -1; let timer = null; let scoutTimer = null; let conn = null;
    const ghosts = new Set();
    const dbg = (...a) => { if (root.CAA_QMLOG) root.CAA_QMLOG.push(((Date.now() / 1000) % 1000).toFixed(1) + ' ' + a.join(' ')); };
    const kill = (p) => { if (p) try { p.destroy(); } catch (e) { /* gone */ } };
    const stop = () => { clearTimeout(timer); clearTimeout(scoutTimer); kill(peer); kill(scout); peer = null; scout = null; };
    const fail = (kind) => { if (closed) return; closed = true; stop(); h.onError(kind); };
    function seek() {                                   // knock on every spot as a visitor
      stop(); if (closed) return;
      if (rounds++ > 6) return fail('busy');
      peer = new root.Peer();
      const me = peer;
      me.on('open', () => knock(me, 0, -1));
      me.on('error', (e) => {
        if (closed || peer !== me) return;
        dbg('seek-err', e && e.type, target);
        if (e && e.type === 'peer-unavailable') { const k = target; target = -1; return knock(me, k + 1, firstFree < 0 ? k : firstFree); }
        fail(e && e.type === 'network' ? 'offline' : 'server');
      });
    }
    let firstFree = -1;
    function knock(me, k, free) {
      clearTimeout(timer); if (closed || peer !== me) return;
      firstFree = free;
      while (k < SLOTS && ghosts.has(k)) k++;
      if (k >= SLOTS) {
        let c = firstFree; if (c < 0) { c = 0; while (c < SLOTS - 1 && ghosts.has(c)) c++; }
        return claim(c);
      }
      target = k; dbg('knock', k);
      const c = me.connect(slotId(k), { reliable: true }); conn = c;
      let answered = false;
      c.on('open', () => c.send(Object.assign({ t: 'qm-hello', v: 1 }, hello)));
      c.on('data', (m) => {
        dbg('reply', k, m && m.t);
        if (closed || answered || !m) return;
        if (m.t === 'qm-go' && m.code) { answered = true; closed = true; clearTimeout(timer); h.onGuest(String(m.code)); setTimeout(stop, 1500); return; }
        if (m.t === 'qm-retry') { answered = true; closed = false; target = -1; return seek(); }
        if (m.t === 'qm-full') { answered = true; target = -1; try { c.close(); } catch (e) { /* gone */ } knock(me, k + 1, free); }
      });
      // a spot whose owner went quiet: remember it as a ghost and move on
      timer = setTimeout(() => { if (!answered && target === k) { dbg('ghost', k); target = -1; ghosts.add(k); try { c.close(); } catch (e) { /* gone */ } knock(me, k + 1, free); } }, KNOCK_MS);
    }
    function claim(k) {                                 // nobody waiting: take spot k and wait there
      stop(); if (closed) return;
      dbg('claim', k); peer = new root.Peer(slotId(k));
      const me = peer; let matched = false; let asking = false; let sj = -1;
      me.on('open', () => { if (!closed && peer === me) { h.onWaiting(); if (k > 0) scoutTimer = setTimeout(startScout, 1000); } });
      me.on('connection', (c) => {
        c.on('data', (m) => {
          if (closed || !m || m.t !== 'qm-hello') return;
          if (matched || asking) { try { c.send({ t: 'qm-full', v: 1 }); } catch (e) { /* gone */ } return; }
          matched = true; clearTimeout(scoutTimer); kill(scout); scout = null;
          h.onHost(m, (code) => {                        // the app opened a private room: send its code, free the spot
            try { c.send(code ? { t: 'qm-go', v: 1, code } : { t: 'qm-retry', v: 1 }); } catch (e) { /* gone */ }
            closed = true; setTimeout(stop, 1500);
          });
        });
        c.on('error', () => {});
      });
      me.on('error', (e) => {
        if (closed || peer !== me) return;
        dbg('claim-err', e && e.type);
        if (e && e.type === 'unavailable-id') return seek();   // someone took it a moment ago: go and meet them
        if (e && e.type === 'peer-unavailable') return;
        fail(e && e.type === 'network' ? 'offline' : 'server');
      });
      me.on('disconnected', () => { if (!closed && peer === me && !me.destroyed) try { me.reconnect(); } catch (e) { /* next time */ } });

      function startScout() {                           // look for someone waiting on a lower spot
        if (closed || matched || peer !== me) return;
        const s = scout = new root.Peer();
        s.on('open', () => probe(s, 0));
        s.on('error', (e) => {
          if (closed || scout !== s) return;
          if (e && e.type === 'peer-unavailable') { asking = false; return probe(s, sj + 1); }
          kill(s); scout = null; scoutTimer = setTimeout(startScout, 8000);
        });
      }
      function probe(s, j) {
        clearTimeout(scoutTimer); if (closed || matched || scout !== s) return;
        if (j >= k) { sj = -1; scoutTimer = setTimeout(() => probe(s, 0), 6000); return; }
        sj = j; let answered = false; dbg('probe', j);
        const c = s.connect(slotId(j), { reliable: true });
        c.on('open', () => {
          if (closed || matched || answered || scout !== s) { try { c.close(); } catch (e) { /* gone */ } return; }
          asking = true; c.send(Object.assign({ t: 'qm-hello', v: 1 }, hello));
        });
        c.on('data', (m) => {
          if (answered || !m || scout !== s) return;
          if (m.t === 'qm-go' && m.code) {
            answered = true; asking = false; if (closed || matched) return;
            closed = true; clearTimeout(scoutTimer); kill(peer); peer = null; h.onGuest(String(m.code)); setTimeout(stop, 1500); return;
          }
          if (m.t === 'qm-full' || m.t === 'qm-retry') { answered = true; asking = false; try { c.close(); } catch (e) { /* gone */ } probe(s, j + 1); }
        });
        scoutTimer = setTimeout(() => { if (!answered && sj === j) { answered = true; asking = false; try { c.close(); } catch (e) { /* gone */ } probe(s, j + 1); } }, KNOCK_MS + 1500);
      }
    }
    loadPeer().then(seek, () => fail('offline'));
    return { cancel() { closed = true; stop(); } };
  }

  root.CAANet = root.CAANet || { host, join, quick, cleanCode, newCode };
})(typeof window !== 'undefined' ? window : globalThis);
