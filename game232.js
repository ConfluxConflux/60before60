/* 232: Connect Four where every turn is two drops,
   except the second player's first turn, which is three. */
(function (root) {
  const ROWS = 6, COLS = 7;
  const EMPTY = 0, HUMAN = 1, AI = 2;
  const DIRS = [[0, 1], [1, 0], [1, 1], [1, -1]];
  const ORDER = [3, 2, 4, 1, 5, 0, 6];
  const SLOPPY = 0.3; // chance per turn the AI overlooks a two-drop threat (0 = full strength)

  // Every 4-in-a-row window on the board, as cell indices (idx = r*COLS + c, r=0 is the bottom).
  const WINDOWS = [];
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++)
      for (const [dr, dc] of DIRS) {
        const er = r + 3 * dr, ec = c + 3 * dc;
        if (er < 0 || er >= ROWS || ec < 0 || ec >= COLS) continue;
        WINDOWS.push([0, 1, 2, 3].map(k => (r + k * dr) * COLS + (c + k * dc)));
      }

  function newBoard() {
    return { cells: new Array(ROWS * COLS).fill(EMPTY), h: new Array(COLS).fill(0) };
  }

  function place(b, c, p) {
    const r = b.h[c];
    b.cells[r * COLS + c] = p;
    b.h[c]++;
    return r;
  }
  function undo(b, c) {
    b.h[c]--;
    b.cells[b.h[c] * COLS + c] = EMPTY;
  }
  function full(b) { return b.h.every(x => x >= ROWS); }

  // Returns the winning cells through (r,c), or null.
  function winLine(b, r, c) {
    const p = b.cells[r * COLS + c];
    for (const [dr, dc] of DIRS) {
      const line = [[r, c]];
      for (const s of [1, -1]) {
        let rr = r + dr * s, cc = c + dc * s;
        while (rr >= 0 && rr < ROWS && cc >= 0 && cc < COLS && b.cells[rr * COLS + cc] === p) {
          line.push([rr, cc]);
          rr += dr * s; cc += dc * s;
        }
      }
      if (line.length >= 4) return line;
    }
    return null;
  }

  // Number of ways (up to cap) player p can make four within `drops` drops from here.
  function countWins(b, p, drops, cap) {
    let n = 0;
    (function rec(d) {
      if (n >= cap) return;
      for (let c = 0; c < COLS && n < cap; c++) {
        if (b.h[c] >= ROWS) continue;
        const r = place(b, c, p);
        if (winLine(b, r, c)) n++;
        else if (d > 1) rec(d - 1);
        undo(b, c);
      }
    })(drops);
    return n;
  }

  function heuristic(b, me) {
    const opp = me === AI ? HUMAN : AI;
    let s = 0;
    for (const w of WINDOWS) {
      let m = 0, o = 0;
      for (const i of w) {
        const v = b.cells[i];
        if (v === me) m++; else if (v === opp) o++;
      }
      if (m && o) continue;
      if (m === 3) s += 25; else if (m === 2) s += 6; else if (m === 1) s += 1;
      if (o === 3) s -= 30; else if (o === 2) s -= 7;
    }
    for (let r = 0; r < ROWS; r++) if (b.cells[r * COLS + 3] === me) s += 3;
    return s;
  }

  // Choose the full sequence of columns for an AI turn of `drops` drops.
  // oppDrops: how many drops the human gets next turn.
  function plan(b, drops, oppDrops, me, sloppy = 0) {
    const opp = me === AI ? HUMAN : AI;
    // On a sloppy turn the AI only looks one drop ahead for the opponent,
    // so it can miss setups that need both of their drops.
    const look = Math.random() < sloppy ? 1 : oppDrops;
    let best = null, bestScore = -Infinity;
    const seq = [];

    function consider(score) {
      score += Math.random() * 4; // a little personality
      if (score > bestScore) { bestScore = score; best = seq.slice(); }
    }

    (function rec(d) {
      let moved = false;
      for (const c of ORDER) {
        if (bestScore >= 1e9) return;
        if (b.h[c] >= ROWS) continue;
        moved = true;
        seq.push(c);
        const r = place(b, c, me);
        if (winLine(b, r, c)) {
          consider(1e9);
        } else if (d > 1) {
          rec(d - 1);
        } else {
          const theirWins = countWins(b, opp, look, 12);
          const myThreats = countWins(b, me, 2, 12);
          let score = heuristic(b, me) + myThreats * 15;
          if (theirWins) score -= 1e6 + theirWins * 1000;
          consider(score);
        }
        undo(b, c);
        seq.pop();
      }
      if (!moved) consider(heuristic(b, me)); // board filled mid-turn
    })(drops);

    return best || [];
  }

  /* ---------------- UI ---------------- */
  function Game232(mount, { onHumanWin } = {}) {
    const el = document.createElement('div');
    el.className = 'g232';
    el.innerHTML = `
      <div class="g232-status"></div>
      <div class="g232-drops"></div>
      <div class="g232-board"></div>
      <div class="g232-controls">
        <button class="btn small ghost" data-act="new-me">New game · I go first</button>
        <button class="btn small ghost" data-act="new-ai">New game · AI goes first</button>
      </div>
      <p class="g232-rules">
        <span class="legend"><i style="background:var(--red)"></i>You</span>
        <span class="legend"><i style="background:var(--gold)"></i>AI</span><br>
        Like Connect Four, but every turn you drop <b>two</b> discs (same column or different).
        The second player's very first turn gets <b>three</b>. First to four in a row wins, even mid-turn.
      </p>`;
    mount.appendChild(el);

    const statusEl = el.querySelector('.g232-status');
    const dropsEl = el.querySelector('.g232-drops');
    const boardEl = el.querySelector('.g232-board');

    const cols = [];
    for (let c = 0; c < COLS; c++) {
      const col = document.createElement('div');
      col.className = 'g232-col';
      const cells = [];
      for (let r = 0; r < ROWS; r++) {
        const cell = document.createElement('div');
        cell.className = 'g232-cell';
        col.appendChild(cell);
        cells.push(cell);
      }
      col.addEventListener('click', () => humanDrop(c));
      boardEl.appendChild(col);
      cols.push(cells);
    }

    let b, first, turn, dropsLeft, turnsTaken, over, busy, gen = 0;

    function dropsFor(p) {
      // second player's first turn = 3, everything else = 2
      return p !== first && turnsTaken[p] === 0 ? 3 : 2;
    }

    function start(whoFirst) {
      gen++;
      b = newBoard();
      first = whoFirst;
      turnsTaken = { [HUMAN]: 0, [AI]: 0 };
      over = false;
      busy = false;
      cols.forEach(cs => cs.forEach(cell => { cell.className = 'g232-cell'; }));
      beginTurn(whoFirst);
    }

    function render() {
      const color = turn === HUMAN ? 'var(--red)' : 'var(--gold)';
      const total = dropsFor(turn);
      dropsEl.innerHTML = over ? '' : Array.from({ length: total }, (_, i) =>
        `<i style="background:${color}" class="${i < total - dropsLeft ? 'used' : ''}"></i>`).join('');
      boardEl.classList.toggle('locked', over || busy || turn !== HUMAN);
    }

    function setStatus(t) { statusEl.textContent = t; }

    function beginTurn(p) {
      turn = p;
      dropsLeft = dropsFor(p);
      if (p === HUMAN) {
        setStatus(`Your turn · ${dropsLeft} drops`);
        render();
      } else {
        setStatus('AI is thinking…');
        busy = true;
        render();
        const myGen = gen;
        setTimeout(() => { if (myGen === gen) aiTurn(myGen); }, 500);
      }
    }

    function show(r, c, p) {
      const cell = cols[c][r];
      cell.className = 'g232-cell p' + p;
      cell.style.setProperty('--fall', `${(ROWS - r) * 115}%`);
      void cell.offsetWidth;
      cell.classList.add('drop');
    }

    function drop(c, p) {
      const r = place(b, c, p);
      show(r, c, p);
      const line = winLine(b, r, c);
      if (line) {
        over = true;
        setTimeout(() => line.forEach(([rr, cc]) => cols[cc][rr].classList.add('win')), 400);
        return 'win';
      }
      if (full(b)) { over = true; return 'draw'; }
      return null;
    }

    function finish(result, p) {
      render();
      if (result === 'draw') { setStatus("It's a draw. Again!"); return; }
      if (p === HUMAN) {
        setStatus('You beat the AI!');
        if (onHumanWin) setTimeout(onHumanWin, 1400);
      } else {
        setStatus('The AI wins. Try again!');
      }
    }

    function humanDrop(c) {
      if (over || busy || turn !== HUMAN || b.h[c] >= ROWS) return;
      const res = drop(c, HUMAN);
      dropsLeft--;
      if (res) return finish(res, HUMAN);
      if (dropsLeft > 0) {
        setStatus(`Your turn · ${dropsLeft} more drop${dropsLeft > 1 ? 's' : ''}`);
        render();
        return;
      }
      turnsTaken[HUMAN]++;
      beginTurn(AI);
    }

    function aiTurn(myGen) {
      const drops = dropsFor(AI);
      // human's next turn: 3 if they're second and haven't moved yet
      const oppDrops = (first === AI && turnsTaken[HUMAN] === 0) ? 3 : 2;
      const moves = plan(b, drops, oppDrops, AI, SLOPPY);
      let i = 0;
      setStatus(`AI's turn · ${drops} drops`);
      (function next() {
        if (myGen !== gen) return;
        if (i >= moves.length) {
          turnsTaken[AI]++;
          busy = false;
          beginTurn(HUMAN);
          return;
        }
        const res = drop(moves[i++], AI);
        dropsLeft--;
        render();
        if (res) { busy = false; return finish(res, AI); }
        setTimeout(next, 600);
      })();
    }

    el.querySelector('[data-act="new-me"]').onclick = () => start(HUMAN);
    el.querySelector('[data-act="new-ai"]').onclick = () => start(AI);
    start(HUMAN);
  }

  root.Game232 = Game232;
  root.Game232Engine = { newBoard, place, undo, winLine, countWins, plan, full, HUMAN, AI, ROWS, COLS };
})(typeof window !== 'undefined' ? window : globalThis);
