/* Candyman: an original maze chase. You're a peppermint; eat every candy in a
   tall, scrolling candy-shop maze while the dentists try to catch you.
   Lollipops cause a sugar rush: the dentists panic and can be tagged back to the office. */
(function (root) {
  const W = 21, H = 31, VIEW_ROWS = 13;
  const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
  const KEYS = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3, w: 0, d: 1, s: 2, a: 3, W: 0, D: 1, S: 2, A: 3 };
  const CANDY_COLORS = ['#ff7eb6', '#4cc9c0', '#ffc94a', '#a97cf8', '#7ed957'];

  function rng(seed) {
    return () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Symmetric braided maze (no dead ends): carve the left half, mirror it, link through the middle.
  function buildMaze(seed) {
    const r = rng(seed);
    const g = Array.from({ length: H }, () => new Array(W).fill(1));
    const cells = [];
    for (let y = 1; y < H; y += 2) for (let x = 1; x <= 9; x += 2) cells.push([x, y]);
    const seen = new Set([`1,${H - 2}`]);
    const stack = [[1, H - 2]];
    g[H - 2][1] = 0;
    while (stack.length) {
      const [x, y] = stack[stack.length - 1];
      const opts = [[0, -2], [2, 0], [0, 2], [-2, 0]]
        .map(([dx, dy]) => [x + dx, y + dy, dx, dy])
        .filter(([nx, ny]) => nx >= 1 && nx <= 9 && ny >= 1 && ny <= H - 2 && !seen.has(`${nx},${ny}`));
      if (!opts.length) { stack.pop(); continue; }
      const [nx, ny, dx, dy] = opts[Math.floor(r() * opts.length)];
      g[y + dy / 2][x + dx / 2] = 0;
      g[ny][nx] = 0;
      seen.add(`${nx},${ny}`);
      stack.push([nx, ny]);
    }
    // braid: give every dead end a second exit
    const openCount = (x, y) => [0, 1, 2, 3].filter(d => g[y + DY[d]][x + DX[d]] === 0).length;
    for (const [x, y] of cells) {
      if (openCount(x, y) > 1) continue;
      const walls = [0, 1, 2, 3].filter(d => {
        const wx = x + DX[d], wy = y + DY[d];
        return g[wy][wx] === 1 && wy > 0 && wy < H - 1 && wx > 0 && wx <= 10;
      });
      const d = walls[Math.floor(r() * walls.length)];
      if (d !== undefined) g[y + DY[d]][x + DX[d]] = 0;
    }
    // a few extra loops for good measure
    for (let i = 0; i < 10; i++) {
      const [x, y] = cells[Math.floor(r() * cells.length)];
      const d = Math.floor(r() * 4), wx = x + DX[d], wy = y + DY[d];
      if (wy > 0 && wy < H - 1 && wx > 0 && wx < 10) g[wy][wx] = 0;
    }
    // mirror and link through the center column
    for (let y = 0; y < H; y++) for (let x = 0; x < 10; x++) g[y][W - 1 - x] = g[y][x];
    for (let y = 1; y < H; y += 2) if (g[y][9] === 0 && (r() < 0.3 || y === 1 || y === 15 || y === H - 2)) g[y][10] = 0;
    return g;
  }

  function Candyman(mount, { onWin } = {}) {
    const el = document.createElement('div');
    el.className = 'cm';
    el.innerHTML = `
      <div class="cm-hud"><span class="cm-left"></span><span class="cm-rush"></span><span class="cm-lives"></span></div>
      <div class="cm-stage"><canvas></canvas><div class="cm-overlay"></div></div>
      <div class="cm-pad">
        <button type="button" data-d="0">▲</button>
        <button type="button" data-d="3">◀</button><button type="button" data-d="2">▼</button><button type="button" data-d="1">▶</button>
      </div>
      <p class="cm-help">Arrow keys or WASD to move. Eat every candy. Avoid the dentists.
        A lollipop gives you a <b>sugar rush</b>: tag the dentists to send them back to the office.
        The maze is taller than the screen; scroll over it to look ahead.</p>`;
    mount.appendChild(el);

    const canvas = el.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const overlay = el.querySelector('.cm-overlay');
    const leftEl = el.querySelector('.cm-left');
    const rushEl = el.querySelector('.cm-rush');
    const livesEl = el.querySelector('.cm-lives');

    const maze = buildMaze(60);
    const open = (x, y) => y >= 0 && y < H && x >= 0 && x < W && maze[y][x] === 0;
    const canGo = (x, y, d) => open(x + DX[d], y + DY[d]);

    const PLAYER_START = [10, H - 2];
    const DENTIST_STARTS = [[10, 1], [1, 15], [19, 15]];
    const LOLLIPOPS = [[1, 1], [19, 1], [1, H - 2], [19, H - 2], [1, 15], [19, 15]];

    let T = 24, cam = 0, peek = 0, peekIdle = 0;
    let candy, candiesLeft, player, dentists, lives, rush, state, readyTimer, last, raf, queued;

    function size() {
      const w = Math.min(el.clientWidth || 400, 378);
      T = Math.floor(w / W);
      const dpr = window.devicePixelRatio || 1;
      canvas.width = W * T * dpr;
      canvas.height = VIEW_ROWS * T * dpr;
      canvas.style.width = W * T + 'px';
      canvas.style.height = VIEW_ROWS * T + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function resetPositions() {
      player = { x: PLAYER_START[0], y: PLAYER_START[1], d: -1, t: 0, speed: 6 };
      queued = -1;
      dentists = DENTIST_STARTS.map(([x, y], i) => ({
        x, y, d: -1, t: 0, home: [x, y], scared: 0, smart: [0.8, 0.6, 0.45][i], speed: 4.3, wait: 1 + i * 0.8,
      }));
      readyTimer = 1.2;
    }

    function newGame() {
      candy = maze.map((row, y) => row.map((v, x) => (v === 0 ? 1 : 0)));
      LOLLIPOPS.forEach(([x, y]) => { candy[y][x] = 2; });
      candy[PLAYER_START[1]][PLAYER_START[0]] = 0;
      candiesLeft = candy.flat().filter(Boolean).length;
      lives = 3;
      rush = 0;
      state = 'waiting';
      resetPositions();
      cam = (H - VIEW_ROWS) * T;
      showOverlay('<b>Press an arrow key to start</b>');
      hud();
    }

    function showOverlay(html, button) {
      overlay.innerHTML = html + (button ? `<button class="btn small" type="button">${button}</button>` : '');
      overlay.style.display = 'flex';
      const b = overlay.querySelector('button');
      if (b) b.onclick = () => { newGame(); };
    }
    function hideOverlay() { overlay.style.display = 'none'; }

    function hud() {
      leftEl.textContent = `Candy left: ${candiesLeft}`;
      livesEl.innerHTML = 'Lives: ' + '<i class="mint"></i>'.repeat(Math.max(0, lives));
      rushEl.textContent = rush > 0 ? `SUGAR RUSH ${Math.ceil(rush)}` : '';
    }

    function pos(e) {
      return e.d < 0 ? [e.x, e.y] : [e.x + DX[e.d] * e.t, e.y + DY[e.d] * e.t];
    }

    function advance(e, dt, choose, arrive) {
      if (e.d < 0) {
        e.d = choose(e);
        if (e.d < 0) return;
      }
      e.t += e.speed * dt;
      while (e.t >= 1) {
        e.x += DX[e.d]; e.y += DY[e.d]; e.t -= 1;
        if (arrive) arrive(e);
        const nd = choose(e);
        if (nd < 0) { e.t = 0; e.d = -1; break; }
        e.d = nd;
      }
    }

    function playerChoose(e) {
      if (queued >= 0 && canGo(e.x, e.y, queued)) return queued;
      if (e.d >= 0 && canGo(e.x, e.y, e.d)) return e.d;
      return -1;
    }

    function eat(e) {
      const c = candy[e.y][e.x];
      if (!c) return;
      candy[e.y][e.x] = 0;
      candiesLeft--;
      if (c === 2) {
        rush = 7;
        dentists.forEach(d => { d.scared = 7; if (d.d >= 0) { d.x += DX[d.d]; d.y += DY[d.d]; d.d = (d.d + 2) % 4; d.t = 1 - d.t; } });
      }
      hud();
      if (candiesLeft === 0) win();
    }

    function dentistChoose(e) {
      let opts = [0, 1, 2, 3].filter(d => canGo(e.x, e.y, d) && (e.d < 0 || d !== (e.d + 2) % 4));
      if (!opts.length) opts = [0, 1, 2, 3].filter(d => canGo(e.x, e.y, d));
      if (!opts.length) return -1;
      const dist = d => {
        const nx = e.x + DX[d], ny = e.y + DY[d];
        return (nx - player.x) ** 2 + (ny - player.y) ** 2;
      };
      if (e.scared > 0) return opts.sort((a, b) => dist(b) - dist(a))[Math.random() < 0.7 ? 0 : opts.length - 1];
      if (Math.random() < e.smart) return opts.sort((a, b) => dist(a) - dist(b))[0];
      return opts[Math.floor(Math.random() * opts.length)];
    }

    function caught() {
      lives--;
      hud();
      if (lives <= 0) {
        state = 'over';
        showOverlay('<b>The dentists got you.</b><span>Floss and try again.</span>', 'Play again');
      } else {
        state = 'ready';
        resetPositions();
        rush = 0;
      }
    }

    function win() {
      state = 'won';
      showOverlay('<b>Level complete!</b><span>Not a single cavity.</span>');
      if (onWin) setTimeout(onWin, 1200);
    }

    function update(dt) {
      if (state === 'ready') {
        readyTimer -= dt;
        if (readyTimer <= 0) state = 'playing';
        return;
      }
      if (state !== 'playing') return;
      if (rush > 0) { rush = Math.max(0, rush - dt); hud(); }
      advance(player, dt, playerChoose, eat);
      for (const d of dentists) {
        if (d.wait > 0) { d.wait -= dt; continue; }
        d.scared = Math.max(0, d.scared - dt);
        d.speed = d.scared > 0 ? 3 : 4.3;
        advance(d, dt, dentistChoose);
        const [px, py] = pos(player), [dx, dy] = pos(d);
        if (Math.abs(px - dx) + Math.abs(py - dy) < 0.75) {
          if (d.scared > 0) {
            Object.assign(d, { x: d.home[0], y: d.home[1], d: -1, t: 0, scared: 0, wait: 2 });
          } else {
            caught();
            return;
          }
        }
      }
    }

    /* ---------- drawing ---------- */
    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function drawPlayer(x, y) {
      const r = T * 0.42, spin = performance.now() / 400;
      for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.arc(x, y, r, spin + (i * Math.PI) / 4, spin + ((i + 1) * Math.PI) / 4);
        ctx.fillStyle = i % 2 ? '#fff' : '#d0312d';
        ctx.fill();
      }
      ctx.lineWidth = 2; ctx.strokeStyle = '#3c3c3c';
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
      const d = player.d < 0 ? 2 : player.d, ex = DX[d] * r * 0.3, ey = DY[d] * r * 0.3;
      for (const s of [-1, 1]) {
        const ox = DY[d] !== 0 ? s * r * 0.32 : 0, oy = DX[d] !== 0 ? s * r * 0.32 : 0;
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(x + ex + ox, y + ey + oy - (DX[d] ? r * 0.15 : 0), r * 0.24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1d1d1d';
        ctx.beginPath(); ctx.arc(x + ex * 1.3 + ox, y + ey * 1.3 + oy - (DX[d] ? r * 0.15 : 0), r * 0.12, 0, Math.PI * 2); ctx.fill();
      }
    }

    function drawDentist(e, x, y) {
      const r = T * 0.42;
      const blink = e.scared > 0 && e.scared < 2 && Math.floor(performance.now() / 180) % 2;
      ctx.fillStyle = e.scared > 0 ? (blink ? '#fff' : '#b9a8f5') : '#2a9d8f';
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      // mask
      ctx.fillStyle = '#e8f6f4';
      roundRect(x - r * 0.75, y + r * 0.05, r * 1.5, r * 0.6, r * 0.2); ctx.fill();
      // head mirror
      ctx.fillStyle = '#c9d3da'; ctx.strokeStyle = '#7d8a93'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(x, y - r * 0.68, r * 0.26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // eyes
      ctx.fillStyle = '#1d1d1d';
      const look = e.d < 0 ? 0 : DX[e.d] * r * 0.1;
      for (const s of [-1, 1]) {
        ctx.beginPath(); ctx.arc(x + s * r * 0.3 + look, y - r * 0.2, r * 0.11, 0, Math.PI * 2); ctx.fill();
      }
      if (e.scared > 0) { // worried brows
        ctx.strokeStyle = '#1d1d1d'; ctx.lineWidth = 1.5;
        for (const s of [-1, 1]) {
          ctx.beginPath(); ctx.moveTo(x + s * r * 0.45, y - r * 0.45); ctx.lineTo(x + s * r * 0.15, y - r * 0.38); ctx.stroke();
        }
      }
    }

    function draw() {
      const vw = W * T, vh = VIEW_ROWS * T, mazeH = H * T;
      const [ppx, ppy] = pos(player);
      ctx.clearRect(0, 0, vw, vh);
      ctx.save();
      ctx.translate(0, -cam);
      ctx.fillStyle = '#fff5ea';
      ctx.fillRect(0, 0, vw, mazeH);
      const y0 = Math.max(0, Math.floor(cam / T) - 1), y1 = Math.min(H, Math.ceil((cam + vh) / T) + 1);
      for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) {
        const cx = x * T + T / 2, cy = y * T + T / 2;
        if (maze[y][x]) {
          ctx.fillStyle = '#d0312d';
          roundRect(x * T + 1, y * T + 1, T - 2, T - 2, T * 0.3); ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,.18)';
          roundRect(x * T + 3, y * T + 3, T - 6, (T - 6) / 2.4, T * 0.2); ctx.fill();
        } else if (candy[y][x] === 1) {
          ctx.fillStyle = CANDY_COLORS[(x * 7 + y * 3) % CANDY_COLORS.length];
          ctx.beginPath(); ctx.arc(cx, cy, T * 0.12, 0, Math.PI * 2); ctx.fill();
        } else if (candy[y][x] === 2) {
          ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy + T * 0.45); ctx.stroke();
          const pulse = 1 + Math.sin(performance.now() / 200) * 0.08;
          ctx.fillStyle = '#ff7eb6';
          ctx.beginPath(); ctx.arc(cx, cy - T * 0.05, T * 0.3 * pulse, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(cx, cy - T * 0.05, T * 0.16 * pulse, 0, Math.PI * 1.5); ctx.stroke();
        }
      }
      for (const d of dentists) {
        const [dx, dy] = pos(d);
        drawDentist(d, dx * T + T / 2, dy * T + T / 2);
      }
      drawPlayer(ppx * T + T / 2, ppy * T + T / 2);
      ctx.restore();

      // scrollbar
      const trackH = vh - 8, thumbH = Math.max(20, (vh / mazeH) * trackH), thumbY = 4 + (cam / (mazeH - vh)) * (trackH - thumbH);
      ctx.fillStyle = 'rgba(60,60,60,.15)'; roundRect(vw - 7, 4, 4, trackH, 2); ctx.fill();
      ctx.fillStyle = 'rgba(60,60,60,.55)'; roundRect(vw - 7, thumbY, 4, thumbH, 2); ctx.fill();

      if (state === 'ready') {
        ctx.fillStyle = 'rgba(29,29,29,.75)';
        ctx.font = `800 ${T * 0.9}px Montserrat, sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('READY!', vw / 2, vh / 2 + T * 0.3);
      }
    }

    function loop(now) {
      if (!el.isConnected) { cleanup(); return; }
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      update(dt);
      // camera follows the player, plus any scroll-wheel peeking
      peekIdle += dt;
      if (peekIdle > 1.2) peek *= Math.pow(0.02, dt);
      const vh = VIEW_ROWS * T, maxCam = H * T - vh;
      const target = Math.max(0, Math.min(maxCam, pos(player)[1] * T + T / 2 - vh / 2 + peek));
      cam += (target - cam) * Math.min(1, dt * 7);
      draw();
      raf = requestAnimationFrame(loop);
    }

    function press(d) {
      if (state === 'won' || state === 'over') return;
      if (state === 'waiting') { state = 'ready'; readyTimer = 0.9; hideOverlay(); }
      queued = d;
      if (player.d >= 0 && d === (player.d + 2) % 4) {
        player.x += DX[player.d]; player.y += DY[player.d];
        player.d = d; player.t = 1 - player.t;
      }
    }

    function onKey(e) {
      if (!el.isConnected) return cleanup();
      if (!(e.key in KEYS) || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      if (state === 'won') return;
      e.preventDefault();
      press(KEYS[e.key]);
    }
    let touch = null;
    canvas.addEventListener('touchstart', e => { touch = e.touches[0]; }, { passive: true });
    canvas.addEventListener('touchend', e => {
      if (!touch) return;
      const t = e.changedTouches[0], dx = t.clientX - touch.clientX, dy = t.clientY - touch.clientY;
      if (Math.max(Math.abs(dx), Math.abs(dy)) > 20) press(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : (dy > 0 ? 2 : 0));
      touch = null;
    });
    canvas.addEventListener('wheel', e => {
      e.preventDefault();
      peek = Math.max(-H * T, Math.min(H * T, peek + e.deltaY));
      peekIdle = 0;
    }, { passive: false });
    el.querySelectorAll('.cm-pad button').forEach(b => b.addEventListener('click', () => press(+b.dataset.d)));
    const onResize = () => size();

    function cleanup() {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    }

    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    size();
    newGame();
    raf = requestAnimationFrame(loop);
  }

  root.Candyman = Candyman;
  root.CandymanMaze = buildMaze;
})(typeof window !== 'undefined' ? window : globalThis);
