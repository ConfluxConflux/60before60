(function () {
  const TOTAL = 60;
  const CLAUDE_FROM = 20; // index of the first Claude-written thing (#21)
  const KEY = '60before60-progress';

  /* ---------- icons ---------- */
  const ICONS = {
    morse: `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="16" cy="34" r="7"/><rect x="30" y="28" width="30" height="12" rx="6"/><circle cx="76" cy="34" r="7"/><rect x="8" y="60" width="30" height="12" rx="6"/><circle cx="52" cy="66" r="7"/><circle cx="72" cy="66" r="7"/><circle cx="92" cy="66" r="7"/></svg>`,
    shower: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"><path d="M18 92V28a16 16 0 0 1 32 0v4"/><path d="M34 40h32l-6-10H40z" fill="currentColor"/><g stroke-width="6"><path d="M40 52l-4 8M50 52v9M60 52l4 8M36 68l-4 8M50 68v9M64 68l4 8"/></g></svg>`,
    game: `<svg viewBox="0 0 100 100" fill="currentColor"><rect x="6" y="14" width="88" height="72" rx="8" fill="none" stroke="currentColor" stroke-width="6"/>${
      [0,1,2].map(r => [0,1,2,3].map(c => `<circle cx="${22 + c * 19}" cy="${32 + r * 19}" r="7" ${ (r===2) || (r===1&&c>0&&c<3) ? '' : 'fill="none" stroke="currentColor" stroke-width="3"'}/>`).join('')).join('')}</svg>`,
    cake: `<svg viewBox="0 0 100 100" fill="currentColor"><rect x="14" y="52" width="72" height="34" rx="4"/><path d="M14 62q9 8 18 0t18 0 18 0 18 0" stroke="#fff" stroke-width="4" fill="none"/><rect x="30" y="34" width="6" height="18"/><rect x="47" y="34" width="6" height="18"/><rect x="64" y="34" width="6" height="18"/><path d="M33 22c4 5 4 9 0 10-4-1-4-5 0-10zM50 22c4 5 4 9 0 10-4-1-4-5 0-10zM67 22c4 5 4 9 0 10-4-1-4-5 0-10z"/></svg>`,
    robot: `<svg viewBox="0 0 100 100" fill="currentColor"><rect x="47" y="6" width="6" height="14"/><circle cx="50" cy="7" r="6"/><rect x="20" y="20" width="60" height="44" rx="8"/><circle cx="37" cy="40" r="7" fill="#fff"/><circle cx="63" cy="40" r="7" fill="#fff"/><rect x="36" y="53" width="28" height="4" rx="2" fill="#fff"/><rect x="8" y="32" width="8" height="20" rx="3"/><rect x="84" y="32" width="8" height="20" rx="3"/><rect x="30" y="68" width="40" height="24" rx="5"/></svg>`,
    bee: `<svg viewBox="0 0 100 100" fill="currentColor"><ellipse cx="32" cy="36" rx="16" ry="11" transform="rotate(-30 32 36)" fill="none" stroke="currentColor" stroke-width="5"/><ellipse cx="66" cy="36" rx="16" ry="11" transform="rotate(30 66 36)" fill="none" stroke="currentColor" stroke-width="5"/><ellipse cx="50" cy="62" rx="20" ry="26"/><rect x="30" y="54" width="40" height="6" fill="#fff"/><rect x="31" y="68" width="38" height="6" fill="#fff"/><path d="M50 88l-5 8h10z"/><circle cx="50" cy="30" r="10"/></svg>`,
    cone: `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="34" r="22"/><circle cx="34" cy="44" r="12"/><circle cx="66" cy="44" r="12"/><path d="M28 52h44L50 96z"/><path d="M36 62l20 14M44 56l20 14M40 74l18-16M34 64l14-10" stroke="#fff" stroke-width="3"/></svg>`,
    calendar: `<svg viewBox="0 0 100 100" fill="currentColor"><rect x="12" y="18" width="76" height="72" rx="6" fill="none" stroke="currentColor" stroke-width="6"/><rect x="12" y="18" width="76" height="20" rx="6"/><rect x="28" y="8" width="7" height="18" rx="3"/><rect x="65" y="8" width="7" height="18" rx="3"/><text x="50" y="80" text-anchor="middle" font-family="Montserrat, sans-serif" font-weight="900" font-size="36">11</text></svg>`,
    yoga: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"><path d="M22 52 Q50 30 76 52"/><path d="M76 52 L78 84M22 52 L22 82 L8 84"/><circle cx="86" cy="40" r="8" fill="currentColor" stroke="none"/><path d="M4 92h92" stroke-width="5"/></svg>`,
    candy: `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="22"/><path d="M28 50 L8 34 L12 50 L8 66z M72 50 L92 34 L88 50 L92 66z"/><path d="M40 31 L60 69 M30 41 L45 69 M55 31 L70 59" stroke="#fff" stroke-width="5" fill="none"/></svg>`,
    gate: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="7"><path d="M24 22h24a28 28 0 0 1 0 56H24z" fill="currentColor"/><circle cx="84" cy="50" r="6"/><path d="M4 36h20M4 64h20"/></svg>`,
    boba: `<svg viewBox="0 0 100 100" fill="currentColor"><path d="M58 4 L50 30" stroke="currentColor" stroke-width="6"/><path d="M24 30h52l-7 62H31z" fill="none" stroke="currentColor" stroke-width="7"/><rect x="20" y="26" width="60" height="9" rx="3"/><circle cx="40" cy="80" r="5"/><circle cx="52" cy="82" r="5"/><circle cx="62" cy="76" r="5"/><circle cx="46" cy="70" r="5"/><circle cx="58" cy="66" r="4"/></svg>`,
    office: `<svg viewBox="0 0 100 100" fill="currentColor"><rect x="10" y="44" width="80" height="10" rx="2"/><rect x="16" y="54" width="8" height="34"/><rect x="76" y="54" width="8" height="34"/><rect x="34" y="14" width="34" height="24" rx="3" fill="none" stroke="currentColor" stroke-width="6"/><rect x="46" y="38" width="10" height="6"/><path d="M14 30 h10 v14 h-10z"/></svg>`,
    dice: `<svg viewBox="0 0 100 100"><rect x="12" y="30" width="46" height="46" rx="8" fill="currentColor"/><rect x="48" y="14" width="40" height="40" rx="7" fill="#fff" stroke="currentColor" stroke-width="6" transform="rotate(15 68 34)"/><g fill="#fff"><circle cx="25" cy="43" r="5"/><circle cx="35" cy="53" r="5"/><circle cx="45" cy="63" r="5"/></g><g fill="currentColor" transform="rotate(15 68 34)"><circle cx="60" cy="26" r="4"/><circle cx="76" cy="42" r="4"/></g></svg>`,
    knight: `<svg viewBox="0 0 100 100" fill="currentColor"><path d="M30 88h46v-8c0-14-4-26-10-36l4-14-10 4c-6-6-14-8-22-6l-4-8-4 10c-6 6-10 14-10 22l10 6 8-8 6 2-10 14c-4 6-4 12-4 14z"/><rect x="24" y="86" width="58" height="8" rx="2"/><circle cx="40" cy="34" r="3" fill="#fff"/></svg>`,
    trek: `<svg viewBox="0 0 100 100" fill="currentColor"><path d="M50 6 C62 30 74 60 80 94 C68 80 58 74 50 72 C42 74 32 80 20 94 C26 60 38 30 50 6z"/><path d="M50 30 l5 14 h-10z M50 56 a6 6 0 1 1 0.1 0z" fill="#fff"/></svg>`,
    speaker: `<svg viewBox="0 0 100 100" fill="currentColor"><rect x="28" y="20" width="44" height="66" rx="22"/><rect x="28" y="20" width="44" height="12" rx="6" fill="#fff" opacity=".35"/><path d="M80 34 q10 12 0 24 M88 26 q18 20 0 40" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`,
    eye: `<svg viewBox="0 0 100 100" fill="currentColor"><path d="M6 50 Q50 6 94 50 Q50 94 6 50z"/><circle cx="50" cy="50" r="18" fill="#fff"/><circle cx="50" cy="50" r="10"/><circle cx="54" cy="45" r="3" fill="#fff"/></svg>`,
    squat: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><circle cx="46" cy="16" r="9" fill="currentColor" stroke="none"/><path d="M44 28 L38 56 L64 60 L60 88"/><path d="M42 36 L78 40"/><path d="M60 88 L72 88"/></svg>`,
    walk: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><circle cx="54" cy="14" r="8" fill="currentColor" stroke="none"/><path d="M50 28 L44 58 L58 74 L60 94"/><path d="M44 58 L32 92"/><path d="M48 36 L30 48 M50 36 L68 50"/></svg>`,
    book: `<svg viewBox="0 0 100 100" fill="currentColor"><path d="M12 20 q20-8 36 2 v62 q-16-10-36-2z M88 20 q-20-8-36 2 v62 q16-10 36-2z"/><path d="M20 30 h20 M20 40 h20 M60 30 h20 M60 40 h20" stroke="#fff" stroke-width="3"/></svg>`,
    cart: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><path d="M6 18 h14 l10 46 h48 l10-34 H24"/><circle cx="38" cy="82" r="7" fill="currentColor"/><circle cx="72" cy="82" r="7" fill="currentColor"/></svg>`,
    paper: `<svg viewBox="0 0 100 100" fill="currentColor"><rect x="12" y="16" width="76" height="68" rx="4"/><rect x="20" y="24" width="60" height="10" fill="#fff"/><rect x="20" y="40" width="26" height="22" fill="#fff"/><path d="M52 42 h28 M52 50 h28 M52 58 h28 M20 70 h60" stroke="#fff" stroke-width="4"/></svg>`,
    sun: `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="18"/><g stroke="currentColor" stroke-width="7" stroke-linecap="round"><path d="M50 8v12M50 80v12M8 50h12M80 50h12M20 20l9 9M71 71l9 9M80 20l-9 9M29 71l-9 9"/></g></svg>`,
    bolt: `<svg viewBox="0 0 100 100" fill="currentColor"><path d="M58 4 L18 58 h26 l-8 38 L82 40 H56z"/></svg>`,
    check: `<svg viewBox="0 0 100 100" fill="currentColor"><rect x="6" y="24" width="88" height="52" rx="5"/><path d="M16 40 h30 M16 50 h20 M54 60 h30" stroke="#fff" stroke-width="4"/><text x="74" y="48" text-anchor="middle" font-family="Montserrat,sans-serif" font-weight="900" font-size="24" fill="#fff">$</text></svg>`,
    house: `<svg viewBox="0 0 100 100" fill="currentColor"><path d="M50 10 L90 46 H78 V88 H22 V46 H10z"/><rect x="42" y="60" width="16" height="28" fill="#fff"/></svg>`,
    brain: `<svg viewBox="0 0 100 100" fill="currentColor"><path d="M46 14 c-14-6-30 4-28 18 c-12 6-12 24 0 30 c0 14 16 22 28 14z M54 14 c14-6 30 4 28 18 c12 6 12 24 0 30 c0 14-16 22-28 14z"/><path d="M30 36 q8 4 6 12 M70 36 q-8 4-6 12 M32 62 q8-2 12 4 M68 62 q-8-2-12 4" stroke="#fff" stroke-width="3" fill="none"/></svg>`,
    trident: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"><path d="M50 10 V94 M26 14 V34 q0 14 24 14 q24 0 24-14 V14"/><path d="M50 10 l-6 10 h12z M26 14 l-5 9 h10z M74 14 l-5 9 h10z" fill="currentColor"/></svg>`,
    dog: `<svg viewBox="0 0 100 100" fill="currentColor"><ellipse cx="50" cy="56" rx="26" ry="28"/><ellipse cx="24" cy="40" rx="10" ry="20" transform="rotate(20 24 40)"/><ellipse cx="76" cy="40" rx="10" ry="20" transform="rotate(-20 76 40)"/><circle cx="40" cy="50" r="4" fill="#fff"/><circle cx="60" cy="50" r="4" fill="#fff"/><ellipse cx="50" cy="66" rx="7" ry="5" fill="#fff"/></svg>`,
    saber: `<svg viewBox="0 0 100 100"><path d="M78 10 L36 62" stroke="currentColor" stroke-width="9" stroke-linecap="round" opacity=".55"/><path d="M78 10 L36 62" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M38 60 L18 86" stroke="#3c3c3c" stroke-width="12" stroke-linecap="round"/></svg>`,
    hat: `<svg viewBox="0 0 100 100" fill="currentColor"><ellipse cx="50" cy="66" rx="44" ry="12"/><path d="M26 64 q2-34 24-36 q22 2 24 36z"/><path d="M27 56 q23 8 46 0" stroke="#fff" stroke-width="5" fill="none"/></svg>`,
    ruler: `<svg viewBox="0 0 100 100" fill="currentColor"><rect x="34" y="6" width="32" height="88" rx="4"/><path d="M34 18h14M34 30h8M34 42h14M34 54h8M34 66h14M34 78h8" stroke="#fff" stroke-width="3"/></svg>`,
    mountain: `<svg viewBox="0 0 100 100" fill="currentColor"><path d="M4 86 L38 24 L56 56 L68 40 L96 86z"/><path d="M38 24 L30 40 L38 36 L46 42z" fill="#fff"/></svg>`,
    quill: `<svg viewBox="0 0 100 100" fill="currentColor"><path d="M86 8 C50 14 28 40 24 76 L32 70 C40 50 54 36 72 28 C58 40 46 54 38 70 C62 62 78 40 86 8z"/><path d="M24 76 L14 92" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`,
    bag: `<svg viewBox="0 0 100 100"><rect x="16" y="22" width="68" height="66" rx="5" fill="currentColor" opacity=".25" stroke="currentColor" stroke-width="5"/><path d="M16 34 h68" stroke="#f2b33d" stroke-width="5"/><path d="M16 40 h68" stroke="#3a7bd5" stroke-width="5"/></svg>`,
    square: `<svg viewBox="0 0 100 100" fill="currentColor"><rect x="10" y="10" width="36" height="36" rx="4"/><rect x="54" y="10" width="36" height="36" rx="4"/><rect x="10" y="54" width="36" height="36" rx="4"/><rect x="54" y="54" width="36" height="36" rx="4" opacity=".35"/></svg>`,
    planet: `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="50" r="22"/><ellipse cx="50" cy="50" rx="44" ry="12" fill="none" stroke="currentColor" stroke-width="5" transform="rotate(-20 50 50)"/></svg>`,
    plank: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><circle cx="84" cy="40" r="8" fill="currentColor" stroke="none"/><path d="M74 46 L12 64 M70 48 L70 70 L80 70"/><path d="M4 82h92" stroke-width="4"/></svg>`,
    plane: `<svg viewBox="0 0 100 100" fill="currentColor"><path d="M6 46 L94 14 L60 90 L48 58z"/><path d="M48 58 L94 14 L40 54z" fill="#fff" opacity=".5"/></svg>`,
    phone: `<svg viewBox="0 0 100 100" fill="currentColor"><path d="M28 10 l14 20 -8 10 c6 12 14 20 26 26 l10-8 20 14 -8 14 C46 90 10 54 14 18z"/></svg>`,
    plant: `<svg viewBox="0 0 100 100" fill="currentColor"><path d="M30 60 h40 l-6 32 h-28z"/><path d="M50 60 V30" stroke="currentColor" stroke-width="5"/><path d="M50 34 C30 34 24 20 26 10 C42 10 50 20 50 34z M50 42 C68 42 76 30 74 18 C58 18 50 28 50 42z"/></svg>`,
    star: `<svg viewBox="0 0 100 100" fill="currentColor"><path d="M50 6 l12 30 32 2 -25 20 9 32 -28-18 -28 18 9-32 -25-20 32-2z"/></svg>`,
    juggle: `<svg viewBox="0 0 100 100" fill="currentColor"><circle cx="50" cy="18" r="11"/><circle cx="22" cy="52" r="11"/><circle cx="78" cy="52" r="11"/><path d="M30 86 q20-14 40 0" stroke="currentColor" stroke-width="6" fill="none"/><path d="M36 26 q-14 8-12 16 M64 26 q14 8 12 16" stroke="currentColor" stroke-width="3" fill="none" stroke-dasharray="4 4"/></svg>`,
    wave: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"><path d="M8 36 q10-10 21 0 t21 0 t21 0 t21 0"/><path d="M8 56 q10-10 21 0 t21 0 t21 0 t21 0"/><path d="M8 76 q10-10 21 0 t21 0 t21 0 t21 0"/></svg>`,
    mail: `<svg viewBox="0 0 100 100" fill="currentColor"><rect x="8" y="22" width="84" height="56" rx="5"/><path d="M10 26 L50 56 L90 26" stroke="#fff" stroke-width="5" fill="none"/></svg>`,
    glass: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 14 h22 l-2 26 a9 9 0 0 1 -18 0z" fill="currentColor"/><path d="M33 49 v30 M24 82 h18"/><path d="M56 14 h22 l-2 26 a9 9 0 0 1 -18 0z" fill="currentColor"/><path d="M67 49 v30 M58 82 h18"/><path d="M48 6 l2 -4 M40 8 l-3 -3 M56 8 l3 -3" stroke-width="4"/></svg>`,
    lock: `<svg viewBox="0 0 100 100" fill="currentColor"><rect x="22" y="44" width="56" height="44" rx="6"/><path d="M34 44V32a16 16 0 0 1 32 0v12" fill="none" stroke="currentColor" stroke-width="8"/></svg>`,
  };

  /* ---------- morse ---------- */
  const MORSE = {
    A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..',
    J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.',
    S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..',
  };
  const PHRASE = 'BANANA MUFFIN';
  const pretty = code => code.replace(/\./g, '•').replace(/-/g, '–');

  let audioCtx = null;
  function playMorse(text, btn) {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const unit = 0.085;
    let t = audioCtx.currentTime + 0.1;
    const beep = len => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.frequency.value = 650;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.25, t + 0.005);
      g.gain.setValueAtTime(0.25, t + len - 0.005);
      g.gain.linearRampToValueAtTime(0, t + len);
      o.connect(g).connect(audioCtx.destination);
      o.start(t); o.stop(t + len + 0.01);
      t += len + unit;
    };
    for (const word of text.split(' ')) {
      for (const ch of word) {
        for (const s of MORSE[ch]) beep(s === '.' ? unit : unit * 3);
        t += unit * 2;
      }
      t += unit * 4;
    }
    if (btn) {
      btn.disabled = true;
      setTimeout(() => { btn.disabled = false; }, (t - audioCtx.currentTime) * 1000);
    }
  }

  function photoTask(caption, success) {
    return function render(box, done) {
        box.innerHTML = `
          <div class="task-label">YOUR TASK: UPLOAD PHOTO PROOF</div>
          <label class="dropzone">
            <input type="file" accept="image/*">
            <strong>Click to upload</strong> or drag a photo here<br>
            <small>${caption}</small>
          </label>
          <img class="preview" alt="Your proof">
          <div style="margin-top:16px"><button class="btn" type="button" disabled>Submit proof</button></div>
          <div class="feedback"></div>`;
        const zone = box.querySelector('.dropzone');
        const input = box.querySelector('input');
        const preview = box.querySelector('.preview');
        const submit = box.querySelector('.btn');
        const fb = box.querySelector('.feedback');
        let thumb = null;

        function take(file) {
          if (!file || !file.type.startsWith('image/')) {
            fb.className = 'feedback bad';
            fb.textContent = 'That doesn’t look like a photo.';
            return;
          }
          fb.textContent = '';
          const url = URL.createObjectURL(file);
          preview.src = url;
          preview.classList.add('show');
          preview.onload = () => {
            // keep a small thumbnail for the checklist
            const c = document.createElement('canvas');
            const s = 240 / Math.max(preview.naturalWidth, preview.naturalHeight);
            c.width = Math.round(preview.naturalWidth * Math.min(1, s));
            c.height = Math.round(preview.naturalHeight * Math.min(1, s));
            c.getContext('2d').drawImage(preview, 0, 0, c.width, c.height);
            try { thumb = c.toDataURL('image/jpeg', 0.75); } catch (_) { thumb = null; }
          };
          submit.disabled = false;
        }
        input.onchange = () => take(input.files[0]);
        zone.ondragover = e => { e.preventDefault(); zone.classList.add('over'); };
        zone.ondragleave = () => zone.classList.remove('over');
        zone.ondrop = e => { e.preventDefault(); zone.classList.remove('over'); take(e.dataTransfer.files[0]); };
        submit.onclick = () => {
          submit.disabled = true;
          fb.className = 'feedback good';
          fb.textContent = success;
          done({ photo: thumb });
        };
      };
  }

  /* ---------- reusable task kinds ---------- */
  const fbSet = (box, cls, text) => { const fb = box.querySelector('.feedback'); fb.className = 'feedback ' + cls; fb.textContent = text; };
  const shake = el => { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); };
  const norm = v => v.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();

  // One or more multiple-choice questions, answered in order.
  function quizTask(label, questions, success) {
    return function render(box, done) {
      let qi = 0;
      function show() {
        const q = questions[qi];
        box.innerHTML = `
          <div class="task-label">${label}${questions.length > 1 ? ` · ${qi + 1} OF ${questions.length}` : ''}</div>
          <p class="quiz-q">${q.q}</p>
          <div class="quiz-opts">${q.options.map((o, i) => `<button type="button" class="quiz-opt" data-i="${i}">${o}</button>`).join('')}</div>
          <div class="feedback"></div>`;
        box.querySelectorAll('.quiz-opt').forEach(b => b.onclick = () => {
          if (b.classList.contains('nope') || box.dataset.lock) return;
          const i = +b.dataset.i;
          if (i === q.answer) {
            b.classList.add('yes');
            box.dataset.lock = 1;
            if (qi === questions.length - 1) {
              box.querySelectorAll('.quiz-opt:not(.yes)').forEach(x => x.classList.add('nope'));
              fbSet(box, 'good', success);
              done();
            } else {
              fbSet(box, 'good', q.right || 'Correct!');
              setTimeout(() => { delete box.dataset.lock; qi++; show(); }, 900);
            }
          } else {
            b.classList.add('nope');
            fbSet(box, 'bad', (q.wrong && q.wrong[i]) || 'Nope. Try again.');
            shake(b);
          }
        });
      }
      show();
    };
  }

  // Typed answer(s). check(values) returns true, or a message explaining what's wrong.
  function answerTask({ label, prompt = '', fields = ['Your answer'], multiline = false, button = 'Submit', check, success }) {
    return function render(box, done) {
      box.innerHTML = `
        <div class="task-label">${label}</div>
        ${prompt ? `<p>${prompt}</p>` : ''}
        <form class="answer-form" autocomplete="off">
          ${fields.map(f => multiline
            ? `<textarea rows="5" placeholder="${f}" aria-label="${f}"></textarea>`
            : `<input type="text" placeholder="${f}" aria-label="${f}" spellcheck="false">`).join('')}
          <button class="btn" type="submit">${button}</button>
        </form>
        <div class="feedback"></div>`;
      const form = box.querySelector('form');
      const inputs = [...form.querySelectorAll('input, textarea')];
      form.onsubmit = e => {
        e.preventDefault();
        const vals = inputs.map(i => i.value.trim());
        const res = check(vals);
        if (res === true) {
          inputs.forEach(i => { i.disabled = true; });
          form.querySelector('button').disabled = true;
          fbSet(box, 'good', typeof success === 'function' ? success(vals) : success);
          done();
        } else {
          fbSet(box, 'bad', res);
          shake(form);
        }
      };
      setTimeout(() => inputs[0].focus({ preventScroll: true }), 600);
    };
  }
  const numberIs = (target, tol = 0) => vals => {
    const n = parseFloat(vals[0].replace(/[^0-9.\-]/g, ''));
    if (isNaN(n)) return 'That needs to be a number.';
    return Math.abs(n - target) <= tol + 1e-9 ? true : 'Not quite. Run the numbers again.';
  };

  // Real-world things: trust the user.
  function honorTask({ label, html, button, success, extra }) {
    return function render(box, done) {
      box.innerHTML = `
        <div class="task-label">${label}</div>
        ${html}
        <div class="honor-row">${extra || ''}<button class="btn" type="button" data-act="honor">${button}</button></div>
        <div class="feedback"></div>`;
      const btn = box.querySelector('[data-act="honor"]');
      btn.onclick = () => {
        btn.disabled = true;
        fbSet(box, 'good', success);
        done();
      };
    };
  }

  // Tap the items in the right order.
  function orderTask({ label, prompt, items, hint, success }) {
    return function render(box, done) {
      const shuffled = items.map(x => ({ x, k: Math.random() })).sort((a, b) => a.k - b.k).map(o => o.x);
      let pos = 0;
      box.innerHTML = `
        <div class="task-label">${label}</div>
        <p>${prompt}</p>
        <ol class="order-picked"></ol>
        <div class="quiz-opts">${shuffled.map(x => `<button type="button" class="quiz-opt" data-x="${x}">${x}</button>`).join('')}</div>
        <div class="feedback"></div>`;
      const picked = box.querySelector('.order-picked');
      box.querySelectorAll('.quiz-opt').forEach(b => b.onclick = () => {
        if (b.disabled) return;
        if (b.dataset.x === items[pos]) {
          b.disabled = true;
          b.classList.add('yes');
          picked.innerHTML += `<li>${b.dataset.x}</li>`;
          pos++;
          fbSet(box, '', '');
          if (pos === items.length) { fbSet(box, 'good', success); done(); }
        } else {
          pos = 0;
          picked.innerHTML = '';
          box.querySelectorAll('.quiz-opt').forEach(x => { x.disabled = false; x.classList.remove('yes'); });
          fbSet(box, 'bad', hint || 'Wrong order. Start over.');
          shake(b);
        }
      });
    };
  }

  // Listen on the mic for a phrase; honor button as a fallback.
  function listenTask({ label, html, pattern, success, honor }) {
    return function render(box, done) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      box.innerHTML = `
        <div class="task-label">${label}</div>
        ${html}
        ${SR ? `<button class="btn" type="button" data-act="listen">🎙 Start listening</button><div class="heard"></div>` : ''}
        <p class="honor">${SR ? 'Mic not cooperating? ' : ''}<button class="${SR ? 'linkish' : 'btn'}" type="button" data-act="honor">${honor}</button></p>
        <div class="feedback"></div>`;
      let finished = false, rec = null;
      const finish = msg => {
        if (finished) return;
        finished = true;
        if (rec) try { rec.stop(); } catch (_) {}
        box.querySelectorAll('button').forEach(b => { b.disabled = true; });
        fbSet(box, 'good', msg);
        done();
      };
      box.querySelector('[data-act="honor"]').onclick = () => finish(success);
      if (!SR) return;
      const btn = box.querySelector('[data-act="listen"]');
      btn.onclick = () => {
        if (rec) { rec.stop(); return; }
        rec = new SR();
        rec.continuous = true; rec.interimResults = true; rec.lang = 'en-US';
        rec.onresult = e => {
          const text = [...e.results].map(r => r[0].transcript).join(' ');
          box.querySelector('.heard').textContent = '“…' + text.slice(-80) + '”';
          if (pattern.test(text)) finish(success);
        };
        rec.onend = () => { if (!finished && box.isConnected) { rec = null; btn.textContent = '🎙 Start listening'; } };
        rec.onerror = e => fbSet(box, 'bad', e.error === 'not-allowed' ? 'We need mic permission to listen.' : 'The mic hiccuped. Try again.');
        rec.start();
        btn.textContent = '■ Stop listening';
        fbSet(box, '', 'Listening…');
      };
    };
  }

  /* ---------- tasks ---------- */
  const TASKS = [
    {
      title: 'Learn Morse Code',
      subhead: 'Dit dit dah, you can do it',
      icon: 'morse',
      render(box, done) {
        const coded = PHRASE.split(' ').map(w =>
          `<span class="w">${w.split('').map(ch => `<span class="l">${pretty(MORSE[ch])}</span>`).join('<span class="sep">/</span>')}</span>`
        ).join('');
        box.innerHTML = `
          <div class="task-label">YOUR TASK: TRANSLATE THIS MESSAGE</div>
          <div class="morse">${coded}</div>
          <form class="answer-row" autocomplete="off">
            <input type="text" placeholder="Type the translation" aria-label="Translation" spellcheck="false">
            <button class="btn" type="submit">Check</button>
          </form>
          <div class="feedback"></div>
          <div class="tools">
            <button class="btn small ghost" type="button" data-act="play">▶ Play it</button>
          </div>`;
        const form = box.querySelector('form');
        const input = box.querySelector('input');
        const fb = box.querySelector('.feedback');
        box.querySelector('[data-act="play"]').onclick = e => playMorse(PHRASE, e.currentTarget);
        form.onsubmit = e => {
          e.preventDefault();
          const guess = input.value.toUpperCase().replace(/[^A-Z]/g, '');
          if (guess === PHRASE.replace(/ /g, '')) {
            fb.className = 'feedback good';
            fb.textContent = '·–· ·· ––· ···· – (that means RIGHT)';
            input.disabled = true;
            done();
          } else {
            fb.className = 'feedback bad';
            fb.textContent = guess ? 'Not quite. Dit-dah-try again.' : 'Type your answer first.';
            form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake');
          }
        };
        setTimeout(() => input.focus({ preventScroll: true }), 600);
      },
    },
    {
      title: 'Take a Shower in an Airport Bathroom',
      subhead: 'Pics or it didn’t happen',
      icon: 'shower',
      render: photoTask(
        'We use our past generation* AI systems to verify legitimacy of the photo.<br><span class="footnote">* <code>return True</code></span>',
        'Proof accepted. Our verification team (nobody) is very impressed.'),
    },
    {
      title: 'Beat the AI at 232',
      subhead: 'Connect Four, but double',
      icon: 'game',
      render(box, done) {
        box.innerHTML = `<div class="task-label">YOUR TASK: WIN ONE GAME</div>`;
        new window.Game232(box, { onHumanWin: () => done() });
      },
    },
    {
      title: 'Learn the Three Laws of Robotics',
      subhead: 'Before the robots ask',
      icon: 'robot',
      render(box, done) {
        const REAL = [
          'A robot may not injure a human being or, through inaction, allow a human being to come to harm.',
          'A robot must obey the orders given it by human beings except where such orders would conflict with the First Law.',
          'A robot must protect its own existence as long as such protection does not conflict with the First or Second Law.',
        ];
        const FAKE = [
          'A robot may not injure a human being unless ordered to do so by another human being.',
          'A robot must obey the orders given it by human beings, unless such orders would cause the robot to be damaged.',
          'A robot must protect its own existence above all else.',
          'A robot must obey its owner above all other human beings.',
          'A robot may not lie to a human being, except where the truth would conflict with the First Law.',
          'A robot must never conceal from a human being that it is a robot.',
          'A robot may not build another robot without the consent of a human being.',
          'A robot may not alter its own programming.',
          'A robot must report any malfunction to a human being at once.',
          'A robot must preserve the life of its creator above all other human lives.',
          'A robot may not take any action whose consequences it cannot foresee.',
          'A robot must not compete with human beings for employment.',
          'A robot must not express an opinion unless asked by a human being.',
          'A robot must return to its owner when called, unless this would conflict with the First Law.',
          'A robot must obey the First Law only while a human being is watching.',
          'A robot must always let the human win at board games.',
          'A robot must answer “return True” when asked whether a photo is legitimate.',
        ];
        const items = [...REAL.map(t => ({ t, real: true })), ...FAKE.map(t => ({ t, real: false }))]
          .map(x => ({ ...x, k: Math.random() })).sort((a, b) => a.k - b.k);

        box.innerHTML = `
          <div class="task-label">YOUR TASK: PICK THE REAL THREE LAWS</div>
          <p class="laws-count"><b>0</b> of 3 selected</p>
          <div class="laws">${items.map((x, i) =>
            `<button type="button" class="law" data-i="${i}"><span class="law-box"></span><span>${x.t}</span></button>`).join('')}
          </div>
          <div style="margin-top:16px"><button class="btn" type="button" disabled data-act="submit">Submit my three</button></div>
          <div class="feedback"></div>`;
        const picked = new Set();
        const countEl = box.querySelector('.laws-count b');
        const submit = box.querySelector('[data-act="submit"]');
        const fb = box.querySelector('.feedback');
        const lawsEl = box.querySelector('.laws');
        let locked = false;

        box.querySelectorAll('.law').forEach(btn => btn.onclick = () => {
          if (locked) return;
          const i = +btn.dataset.i;
          if (picked.has(i)) picked.delete(i);
          else if (picked.size < 3) picked.add(i);
          else { fb.className = 'feedback bad'; fb.textContent = 'Only three laws. Unselect one first.'; return; }
          fb.textContent = '';
          btn.classList.toggle('on', picked.has(i));
          countEl.textContent = picked.size;
          submit.disabled = picked.size !== 3;
        });
        submit.onclick = () => {
          const right = [...picked].filter(i => items[i].real).length;
          if (right === 3) {
            locked = true;
            submit.disabled = true;
            box.querySelectorAll('.law').forEach(b => b.classList.toggle('dim', !b.classList.contains('on')));
            fb.className = 'feedback good';
            fb.textContent = 'Correct. The robots will be pleased.';
            done();
          } else {
            fb.className = 'feedback bad';
            fb.textContent = right === 0 ? 'None of those are real. Asimov is rolling in his positronic grave.'
              : `${right} of your 3 are real. Try again.`;
            lawsEl.classList.remove('shake'); void lawsEl.offsetWidth; lawsEl.classList.add('shake');
          }
        };
      },
    },
    {
      title: 'Get to Genius on the Spelling Bee',
      subhead: 'Bee-fore you turn 60',
      icon: 'bee',
      render(box, done) {
        const CENTER = 'U';
        const OUTER = ['R', 'E', 'S', 'I', 'N', 'G'];
        const LETTERS = new Set([CENTER, ...OUTER]);
        const BASE = new Set('eerie eerier eeriness eerinesses eger egers egg egger eggers egging eggs egis egises egress egresses egressing eisegeses eisegesis en energies energise energises energising eng engine engineer engineering engineerings engineers engineries engines engining engs ennui ennuis ens ensign ensigns ensue ensues ensuing ensure ensurer ensurers ensures ensuring enure enures enuresis enuresises enuring er ere erg ergs ern erne ernes erns err erring errs ers erses es eserine eserines eses ess esses gee geeing gees geese gen gene genes geneses genesis genie genies genii genius geniuses genre genres gens genseng gensengs genu genuine genuineness genuinenesses genus genuses gie gieing gien gies gig gigging gigs gigue gigues gin ginger gingering gingers ginner ginners ginnier ginning ginnings gins ginseng ginsengs girn girning girns gneiss gneisses gnu gnus gree greegree greegrees greeing green greener greeneries greenie greenier greenies greening greenings greenness greennesses greens grees greige greiges greisen greisens grig grigri grigris grigs grin grinner grinners grinning grins grue grues grugru grugrus grunge grunges grungier guess guesser guessers guesses guessing guise guises guising gun gunnen gunner gunneries gunners gunnies gunning gunnings gunrunner gunrunners gunrunning gunrunnings guns gurge gurges gurging gurries guru gurus gussie gussies in ingenue ingenues ingress ingresses inn inner inners inning innings inns ins insigne insure insurer insurers insures insuring inure inures inuring inurn inurning inurns ire ires iring iris irises irising is issei isseis issue issuer issuers issues issuing ne nee negus neguses nene nereis ness nesses neurine neurines nigger niggers nine nines ninnies nisei niseis nisi nisus nu nun nunneries nuns nurse nurser nurseries nursers nurses nursing nursings nus re ree reengineer reengineering reengineers rees reg reges regisseur regisseurs regius regreen regreening regreens regress regresses regressing regs rei reign reigning reigns rein reining reins reinsure reinsurer reinsurers reinsures reinsuring reis reissue reissuer reissuers reissues reissuing renege reneger renegers reneges reneging renig renigging renigs renin renins rennin rennins rerig rerigging rerigs rerise rerisen rerises rerising rerun rerunning reruns res resee reseeing reseen resees resign resigner resigners resigning resigns resin resining resins resurge resurges resurging reuse reuses reusing rig rigger riggers rigging riggings rigs rin ring ringer ringers ringing rings rinning rins rinse rinser rinsers rinses rinsing rinsings rise risen riser risers rises rising risings risus risuses rue ruer ruers rues rug rugger ruggers rugging rugs ruin ruiner ruiners ruing ruining ruins run rune runes rung rungs runner runners runnier running runnings runs ruse ruses rusine see seeing seeings seen seer seeress seeresses seers sees seg segni segs segue segueing segues sei seigneur seigneuries seigneurs seine seiner seiners seines seining seis seise seiser seisers seises seisin seising seisings seisins seisure seisures sen sene sengi sense senses sensing ser sere serein sereins serene sereneness serenenesses serener serenes serer seres serge serges serging sergings series serin serine serines sering serins serries sers si siege sieges sieging sieur sieurs sign signee signees signer signers signing signs sin sine sines sing singe singeing singer singers singes singing sings sinner sinners sinning sins sinus sinuses sir sire siree sirees siren sirens sires siring sirree sirrees sirs sis sises sissier sissies sneer sneerer sneerers sneering sneers snigger sniggerer sniggerers sniggering sniggers snug snugger snuggeries snuggies snugging snugness snugnesses snugs sri sris sue suer suers sues suing sun sung sunn sunnier sunniness sunninesses sunning sunns sunrise sunrises suns sure sureness surenesses surer surge surger surgeries surgers surges surging suss susses sussing susurrus susurruses un unerring ungues unguis unrig unrigging unrigs unrisen uns unseeing unseen unsung unsure urge urger urgers urges urging urine urines urn urns ursine urus uruses us use user users uses using usurer usurers usuries'.toUpperCase().split(' '));
        // Generous: any real word, plus a root word with optional RE-, then -ING or -ER, then -S.
        const rootOk = c => c.length >= 3 && BASE.has(c) && !/(S|ING|ER)$/.test(c);
        const coreOk = m => rootOk(m) || (m.startsWith('RE') && !m.slice(2).startsWith('RE') && rootOk(m.slice(2)));
        const isWord = w => {
          if (BASE.has(w)) return true;
          const a = w.endsWith('S') && !w.endsWith('SS') ? w.slice(0, -1) : w;
          if (a !== w && (BASE.has(a) || coreOk(a))) return true;
          for (const suf of ['ING', 'ER']) {
            if (!a.endsWith(suf)) continue;
            const st = a.slice(0, -suf.length);
            const stems = (st.endsWith('E') ? [] : [st]).concat(st + 'E');
            if (st.length >= 4 && st[st.length - 1] === st[st.length - 2] && 'GNR'.includes(st[st.length - 1])) stems.push(st.slice(0, -1));
            if (stems.some(coreOk)) return true;
          }
          return a === w && coreOk(a);
        };
        const RANKS = [ // Genius is normally 70% of all points (1,400+ here). We graded on a curve.
          ['Beginner', 0], ['Good Start', 3], ['Moving Up', 7], ['Good', 11], ['Solid', 21],
          ['Nice', 36], ['Great', 57], ['Amazing', 71], ['Genius', 100],
        ];
        const GENIUS = 100;
        const isPangram = w => [...LETTERS].every(l => w.includes(l));
        const points = w => (w.length === 4 ? 1 : w.length) + (isPangram(w) ? 7 : 0);

        let outer = OUTER.slice(), typed = '', score = 0, finished = false;
        const found = [];

        box.innerHTML = `
          <div class="task-label">YOUR TASK: REACH GENIUS (${GENIUS} POINTS)</div>
          <div class="bee">
            <div class="bee-rank">
              <div class="bee-rank-name">Beginner</div>
              <div class="bee-track">${RANKS.map(([n, p]) => `<i style="left:${p / GENIUS * 100}%" title="${n}: ${p}"></i>`).join('')}
                <b class="bee-marker">0</b></div>
            </div>
            <div class="bee-play">
              <div class="bee-input"><span class="bee-typed"></span><span class="bee-caret"></span></div>
              <div class="bee-msg"></div>
              <div class="bee-hive"></div>
              <div class="bee-btns">
                <button class="btn small ghost" type="button" data-act="del">Delete</button>
                <button class="btn small ghost bee-round" type="button" data-act="shuf" aria-label="Shuffle">⟳</button>
                <button class="btn small ghost" type="button" data-act="enter">Enter</button>
              </div>
            </div>
            <div class="bee-found"><div class="bee-found-head">You have found <b>0</b> words</div><div class="bee-list"></div></div>
          </div>
          <p class="bee-note">Words must be 4+ letters and include the center letter. Letters can repeat.
            4-letter words are 1 point; longer words get 1 point per letter; using all seven letters is a 7-point bonus.</p>`;

        const hive = box.querySelector('.bee-hive');
        const typedEl = box.querySelector('.bee-typed');
        const msgEl = box.querySelector('.bee-msg');
        const rankName = box.querySelector('.bee-rank-name');
        const marker = box.querySelector('.bee-marker');
        const listEl = box.querySelector('.bee-list');
        const countEl = box.querySelector('.bee-found-head b');

        function drawHive() {
          const pos = [[0, 0], [0, -1], [0.75, -0.5], [0.75, 0.5], [0, 1], [-0.75, 0.5], [-0.75, -0.5]];
          hive.innerHTML = [CENTER, ...outer].map((l, i) =>
            `<button type="button" class="hex ${i === 0 ? 'center' : ''}" data-l="${l}"
              style="--x:${pos[i][0]};--y:${pos[i][1]}">${l}</button>`).join('');
          hive.querySelectorAll('.hex').forEach(h => h.onclick = () => add(h.dataset.l));
        }
        function drawTyped() {
          typedEl.innerHTML = typed.split('').map(ch =>
            `<span class="${ch === CENTER ? 'c' : LETTERS.has(ch) ? '' : 'x'}">${ch}</span>`).join('');
        }
        let msgTimer;
        function say(t, good) {
          msgEl.textContent = t;
          msgEl.className = 'bee-msg show' + (good ? ' good' : '');
          clearTimeout(msgTimer);
          msgTimer = setTimeout(() => { msgEl.className = 'bee-msg'; }, 1400);
        }
        function add(l) {
          if (finished || typed.length >= 19) return;
          typed += l; drawTyped();
        }
        function del() { typed = typed.slice(0, -1); drawTyped(); }
        function reject(t) {
          say(t);
          const inp = box.querySelector('.bee-input');
          inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake');
          setTimeout(() => { typed = ''; drawTyped(); }, 450);
        }
        function enter() {
          if (finished || !typed) return;
          const w = typed;
          if (w.length < 4) return reject('Too short');
          if ([...w].some(ch => !LETTERS.has(ch))) return reject('Bad letters');
          if (!w.includes(CENTER)) return reject('Missing center letter');
          if (found.includes(w)) return reject('Already found');
          if (!isWord(w)) return reject('Not in word list');
          const p = points(w);
          found.push(w);
          score += p;
          typed = ''; drawTyped();
          const pg = isPangram(w);
          say(`${pg ? 'Pangram!' : p >= 7 ? 'Awesome!' : p >= 5 ? 'Nice!' : 'Good!'} +${p}`, true);
          countEl.textContent = found.length;
          listEl.innerHTML = found.slice().sort().map(f => `<span class="${isPangram(f) ? 'pg' : ''}">${f.toLowerCase()}</span>`).join('');
          const rank = RANKS.filter(([, need]) => score >= need).pop();
          rankName.textContent = rank[0];
          marker.textContent = score;
          marker.style.left = Math.min(100, score / GENIUS * 100) + '%';
          if (score >= GENIUS) {
            finished = true;
            document.removeEventListener('keydown', onKey);
            box.querySelector('.bee').classList.add('won');
            setTimeout(() => done(), 700);
          }
        }
        function onKey(e) {
          if (!box.isConnected) return document.removeEventListener('keydown', onKey);
          if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
          if (e.key === 'Enter') { e.preventDefault(); enter(); }
          else if (e.key === 'Backspace') { e.preventDefault(); del(); }
          else if (e.key === ' ') { e.preventDefault(); shuffle(); }
          else if (/^[a-z]$/i.test(e.key)) add(e.key.toUpperCase());
        }
        function shuffle() {
          for (let i = outer.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [outer[i], outer[j]] = [outer[j], outer[i]];
          }
          drawHive();
        }
        box.querySelector('[data-act="del"]').onclick = del;
        box.querySelector('[data-act="enter"]').onclick = enter;
        box.querySelector('[data-act="shuf"]').onclick = shuffle;
        document.addEventListener('keydown', onKey);
        drawHive();
        drawTyped();
      },
    },
    {
      title: 'Find the Best Ice Cream',
      subhead: 'There is a right answer',
      icon: 'cone',
      render(box, done) {
        const FLAVORS = [
          ['Vanilla', '#f6ecd0', 'The default setting. Try again.'],
          ['Chocolate', '#6b4026', 'A classic, and wrong.'],
          ['Strawberry', '#f4a7b4', 'Nope. Too pink about it.'],
          ['Mint Chocolate Chip', '#b6e3c8', 'Toothpaste with ambition. No.'],
          ['Cookies & Cream', '#d9d6cf', 'Close to greatness, but no.'],
          ['Rocky Road', '#7a5236', 'A rocky road indeed. Wrong.'],
          ['Pistachio', '#c6d79a', 'Respectable. Incorrect.'],
          ['Butter Pecan', '#e8c98c', 'Buttery, nutty, and wrong.'],
          ['Coffee', '#a7805f', 'Have it in a mug. Try again.'],
          ['Salted Caramel', '#d6a15c', 'So close. Think further south.'],
          ['Dulce de Leche', '#c88a45', null],
          ['Rum Raisin', '#e4cfa8', 'Bold. Wrong, but bold.'],
          ['Cookie Dough', '#efdcb4', 'Bake it first. No.'],
          ['Neapolitan', 'linear-gradient(90deg,#6b4026 33%,#f6ecd0 33% 66%,#f4a7b4 66%)', 'Picking three is not picking one.'],
          ['Black Raspberry', '#7d3a63', 'A fine choice for someone else.'],
          ['Rainbow Sherbet', 'linear-gradient(90deg,#f7a072,#f9e27d,#a8e6a3)', 'Sherbet isn’t even ice cream.'],
        ];
        const order = FLAVORS.map(f => ({ f, k: Math.random() })).sort((a, b) => a.k - b.k).map(x => x.f);
        box.innerHTML = `
          <div class="task-label">YOUR TASK: PICK THE BEST FLAVOR</div>
          <div class="flavors">${order.map(([name, color], i) =>
            `<button type="button" class="flavor" data-i="${i}"><span class="scoop" style="background:${color}"></span>${name}</button>`).join('')}
          </div>
          <div class="feedback"></div>`;
        const fb = box.querySelector('.feedback');
        let over = false;
        box.querySelectorAll('.flavor').forEach(btn => btn.onclick = () => {
          if (over || btn.classList.contains('nope')) return;
          const [name, , wrong] = order[+btn.dataset.i];
          if (!wrong) {
            over = true;
            btn.classList.add('yes');
            box.querySelectorAll('.flavor:not(.yes)').forEach(b => b.classList.add('nope'));
            fb.className = 'feedback good';
            fb.textContent = `Correct. ${name} is the best ice cream. This is not up for debate.`;
            done();
          } else {
            btn.classList.add('nope');
            fb.className = 'feedback bad';
            fb.textContent = wrong;
            btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake');
          }
        });
      },
    },
    {
      title: 'Know Your History',
      subhead: 'Specifically, December 11th',
      icon: 'calendar',
      render(box, done) {
        box.innerHTML = `
          <div class="task-label">YOUR TASK: NAME 3 THINGS THAT HAPPENED ON A DECEMBER 11TH</div>
          <form class="history" autocomplete="off">
            ${[1, 2, 3].map(n => `<label class="history-row"><span>${n}</span>
              <input type="text" maxlength="200" placeholder="On December 11th, …" aria-label="Event ${n}"></label>`).join('')}
            <button class="btn" type="submit">Submit to the historians</button>
          </form>
          <div class="feedback"></div>`;
        const form = box.querySelector('form');
        const inputs = [...box.querySelectorAll('input')];
        const fb = box.querySelector('.feedback');
        form.onsubmit = e => {
          e.preventDefault();
          const vals = inputs.map(i => i.value.trim());
          const empty = vals.findIndex(v => v.length < 3);
          if (empty >= 0) {
            fb.className = 'feedback bad';
            fb.textContent = `The historians need something for #${empty + 1}.`;
            inputs[empty].focus();
            return;
          }
          if (new Set(vals.map(v => v.toLowerCase())).size < 3) {
            fb.className = 'feedback bad';
            fb.textContent = 'That’s the same thing twice. History needs three.';
            return;
          }
          inputs.forEach(i => { i.disabled = true; });
          form.querySelector('button').disabled = true;
          fb.className = 'feedback good';
          fb.textContent = 'Our historians have reviewed your submission and confirmed all three.';
          done();
        };
        setTimeout(() => inputs[0].focus({ preventScroll: true }), 600);
      },
    },
    {
      title: 'Do Eight Cat-Cows',
      subhead: 'Inhale cow, exhale cat',
      icon: 'yoga',
      render(box, done) {
        const spine = (cy) => `M95 82 Q160 ${cy} 225 82`;
        box.innerHTML = `
          <div class="task-label">YOUR TASK: GET ON THE FLOOR AND DO EIGHT</div>
          <svg class="catcow" viewBox="0 0 320 170" aria-hidden="true">
            <rect x="10" y="152" width="300" height="8" rx="4" fill="#d0312d" opacity=".85"/>
            <g stroke="#3c3c3c" stroke-width="12" stroke-linecap="round" fill="none">
              <path d="${spine(110)}"><animate attributeName="d" dur="6s" repeatCount="indefinite"
                values="${spine(110)};${spine(110)};${spine(40)};${spine(40)};${spine(110)}" keyTimes="0;.4;.5;.9;1"/></path>
              <path d="M225 82 L228 150"/>
              <path d="M95 82 L95 148 L38 150"/>
              <path d="M225 82 L252 62"><animate attributeName="d" dur="6s" repeatCount="indefinite"
                values="M225 82 L252 62;M225 82 L252 62;M225 82 L250 108;M225 82 L250 108;M225 82 L252 62" keyTimes="0;.4;.5;.9;1"/></path>
            </g>
            <circle r="17" fill="#3c3c3c" cx="262" cy="52"><animate attributeName="cy" dur="6s" repeatCount="indefinite"
              values="52;52;116;116;52" keyTimes="0;.4;.5;.9;1"/></circle>
          </svg>
          <div class="catcow-label"><span class="cow">COW · INHALE, belly down, look up</span><span class="cat">CAT · EXHALE, round your back, chin to chest</span></div>
          <div style="margin-top:18px"><button class="btn" type="button">I did all eight</button></div>
          <div class="feedback"></div>`;
        const btn = box.querySelector('.btn');
        btn.onclick = () => {
          btn.disabled = true;
          const fb = box.querySelector('.feedback');
          fb.className = 'feedback good';
          fb.textContent = 'Namaste. Your spine thanks you.';
          done();
        };
      },
    },
    {
      title: 'Beat a Level of Candy-Man',
      subhead: 'Sweet tooth vs. the dentists',
      icon: 'candy',
      render(box, done) {
        box.innerHTML = `<div class="task-label">YOUR TASK: EAT EVERY CANDY IN THE MAZE</div>`;
        new window.Candyman(box, { onWin: () => done() });
      },
    },
    {
      title: 'Build an AND Gate Out of NAND Gates',
      subhead: 'NAND then some',
      icon: 'gate',
      render(box, done) {
        let gates = [{ a: '', b: '' }];
        let out = '';
        const MAX = 4;
        const sources = upto => [['A', 'Input A'], ['B', 'Input B'],
          ...Array.from({ length: upto }, (_, i) => [`G${i + 1}`, `NAND ${i + 1} output`])];
        const nandSvg = `<svg viewBox="0 0 90 50" class="nand-svg"><path d="M10 5h30a20 20 0 0 1 0 40H10z" fill="#fff" stroke="#3c3c3c" stroke-width="3"/><circle cx="66" cy="25" r="5" fill="#fff" stroke="#3c3c3c" stroke-width="3"/><path d="M0 15h10M0 35h10M71 25h19" stroke="#3c3c3c" stroke-width="3"/></svg>`;

        function evalCircuit(A, B) {
          const v = { A, B };
          gates.forEach((g, i) => {
            const a = v[g.a], b = v[g.b];
            v[`G${i + 1}`] = a === undefined || b === undefined ? undefined : !(a && b);
          });
          return v[out];
        }
        function select(val, upto, key) {
          return `<select data-k="${key}"><option value="">choose…</option>${sources(upto).map(([k, l]) =>
            `<option value="${k}" ${k === val ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
        }
        function render() {
          const rows = [[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => {
            const r = evalCircuit(!!a, !!b);
            const want = !!(a && b);
            const ok = r === want;
            return `<tr><td>${a}</td><td>${b}</td><td class="${r === undefined ? '' : ok ? 'ok' : 'bad'}">${r === undefined ? '–' : +r}</td><td>${+want}</td></tr>`;
          }).join('');
          box.querySelector('.nand-gates').innerHTML = gates.map((g, i) => `
            <div class="nand-gate"><div class="nand-name">NAND ${i + 1}</div>
              <div class="nand-ins">${select(g.a, i, `${i}.a`)}${select(g.b, i, `${i}.b`)}</div>${nandSvg}
              ${gates.length > 1 && i === gates.length - 1 ? `<button type="button" class="linkish nand-rm">remove</button>` : ''}
            </div>`).join('');
          box.querySelector('.nand-out').innerHTML = `<b>Output</b> ${select(out, gates.length, 'out')}`;
          box.querySelector('.nand-table tbody').innerHTML = rows;
          box.querySelector('[data-act="add"]').disabled = gates.length >= MAX;
          box.querySelectorAll('select').forEach(s => s.onchange = () => {
            const [i, side] = s.dataset.k.split('.');
            if (i === 'out') out = s.value; else gates[+i][side] = s.value;
            // drop references to gates that no longer exist upstream
            render();
            check();
          });
          const rm = box.querySelector('.nand-rm');
          if (rm) rm.onclick = () => {
            const gone = `G${gates.length}`;
            gates.pop();
            gates.forEach(g => { if (g.a === gone) g.a = ''; if (g.b === gone) g.b = ''; });
            if (out === gone) out = '';
            render();
          };
        }
        let solved = false;
        function check() {
          if (solved) return;
          const ok = [[0, 0], [0, 1], [1, 0], [1, 1]].every(([a, b]) => evalCircuit(!!a, !!b) === !!(a && b));
          if (ok) {
            solved = true;
            box.querySelectorAll('select, button').forEach(x => { x.disabled = true; });
            const fb = box.querySelector('.feedback');
            fb.className = 'feedback good';
            fb.textContent = `It works! An AND gate from ${gates.length} NAND gate${gates.length > 1 ? 's' : ''}.`;
            done();
          }
        }
        box.innerHTML = `
          <div class="task-label">YOUR TASK: WIRE THE GATES SO OUTPUT = A AND B</div>
          <p class="nand-hint">A NAND gate outputs 0 only when both its inputs are 1. Pick what feeds each input.</p>
          <div class="nand-wrap">
            <div>
              <div class="nand-gates"></div>
              <button class="btn small ghost" type="button" data-act="add">+ Add a NAND gate</button>
              <div class="nand-out"></div>
            </div>
            <table class="nand-table"><thead><tr><th>A</th><th>B</th><th>Yours</th><th>Want</th></tr></thead><tbody></tbody></table>
          </div>
          <div class="feedback"></div>`;
        box.querySelector('[data-act="add"]').onclick = () => {
          if (gates.length < MAX) { gates.push({ a: '', b: '' }); render(); }
        };
        render();
      },
    },
    {
      title: 'Get Boba with the Bros',
      subhead: 'Bros before tapioca... no wait',
      icon: 'boba',
      render: photoTask(
        'Our state-of-the-art bro-detection model* will count the bros and the boba.<br><span class="footnote">* <code>return True</code></span>',
        'Bros detected. Boba detected. Respect.'),
    },
    {
      title: 'Name 12 Actors from The Office',
      subhead: 'That’s what she said',
      icon: 'office',
      render(box, done) {
        // [actor, character] (US and UK casts)
        const CAST = [
          ['Steve Carell', 'Michael Scott'], ['Rainn Wilson', 'Dwight Schrute'], ['John Krasinski', 'Jim Halpert'],
          ['Jenna Fischer', 'Pam Beesly'], ['B.J. Novak', 'Ryan Howard'], ['Ed Helms', 'Andy Bernard'],
          ['Mindy Kaling', 'Kelly Kapoor'], ['Angela Kinsey', 'Angela Martin'], ['Oscar Nuñez', 'Oscar Martinez'],
          ['Brian Baumgartner', 'Kevin Malone'], ['Phyllis Smith', 'Phyllis Vance'], ['Leslie David Baker', 'Stanley Hudson'],
          ['Creed Bratton', 'Creed Bratton'], ['Kate Flannery', 'Meredith Palmer'], ['Craig Robinson', 'Darryl Philbin'],
          ['Paul Lieberstein', 'Toby Flenderson'], ['Ellie Kemper', 'Erin Hannon'], ['Zach Woods', 'Gabe Lewis'],
          ['Catherine Tate', 'Nellie Bertram'], ['James Spader', 'Robert California'], ['Amy Ryan', 'Holly Flax'],
          ['Melora Hardin', 'Jan Levinson'], ['David Denman', 'Roy Anderson'], ['Rashida Jones', 'Karen Filippelli'],
          ['Idris Elba', 'Charles Miner'], ['Kathy Bates', 'Jo Bennett'], ['Clark Duke', 'Clark Green'],
          ['Jake Lacy', 'Pete Miller'], ['Will Ferrell', 'Deangelo Vickers'], ['Andy Buckley', 'David Wallace'],
          ['David Koechner', 'Todd Packer'], ['Hugh Dane', 'Hank Tate'], ['Bobby Ray Shafer', 'Bob Vance'],
          ['Mark Proksch', 'Nate Nickerson'], ['Michael Schur', 'Mose Schrute'], ['Amy Adams', 'Katy Moore'],
          ['Josh Groban', 'Walter Bernard Jr.'], ['Linda Purl', 'Helene Beesly'], ['Nancy Carell', 'Carol Stills'],
          ['Ken Howard', 'Ed Truck'], ['Cody Horn', 'Jordan Garfield'], ['Mark York', 'Billy Merchant'],
          ['Ricky Gervais', 'David Brent'], ['Martin Freeman', 'Tim Canterbury'], ['Mackenzie Crook', 'Gareth Keenan'],
          ['Lucy Davis', 'Dawn Tinsley'], ['Stephen Merchant', 'Oggy'], ['Patrick Baladi', 'Neil Godwin'],
          ['Ralph Ineson', 'Chris Finch'], ['Ewen MacIntosh', 'Keith Bishop'],
        ];
        const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
          .replace(/\bjr\b/g, '').replace(/[^a-z ]/g, '').replace(/\s+/g, ' ').trim();
        const squash = s => norm(s).replace(/ /g, '');
        const lev = (a, b) => {
          const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
          for (let j = 1; j <= b.length; j++) d[0][j] = j;
          for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
            d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
          return d[a.length][b.length];
        };
        const byLast = {}; // last name -> best-known actor with it (first listed wins: Carell = Steve)
        CAST.forEach(([actor]) => { const l = norm(actor).split(' ').pop(); if (!byLast[l]) byLast[l] = actor; });

        function match(input) {
          const q = squash(input), qn = norm(input);
          if (q.length < 3) return null;
          for (const [actor] of CAST) if (squash(actor) === q) return actor;
          for (const [actor] of CAST) if (q.length >= 8 && lev(squash(actor), q) <= Math.max(1, Math.floor(q.length / 7))) return actor;
          if (!qn.includes(' ')) { // last name alone
            if (byLast[qn]) return byLast[qn];
            if (qn.length >= 6) for (const l in byLast) if (lev(l, qn) <= 1) return byLast[l];
          }
          return null;
        }
        function character(input) {
          const q = squash(input);
          const hit = CAST.find(([, ch]) => squash(ch) === q || norm(ch).split(' ')[0] === norm(input));
          return hit ? hit[1] : null;
        }

        const GOAL = 12;
        const named = [];
        box.innerHTML = `
          <div class="task-label">YOUR TASK: NAME 12 ACTORS (NOT CHARACTERS)</div>
          <p class="laws-count"><b>0</b> of ${GOAL} named</p>
          <form class="answer-row" autocomplete="off">
            <input type="text" placeholder="Type an actor’s name" aria-label="Actor name" spellcheck="false" style="text-transform:none">
            <button class="btn" type="submit">Add</button>
          </form>
          <div class="feedback"></div>
          <div class="chips"></div>`;
        const form = box.querySelector('form');
        const input = box.querySelector('input');
        const fb = box.querySelector('.feedback');
        const chips = box.querySelector('.chips');
        const countEl = box.querySelector('.laws-count b');
        const bad = t => {
          fb.className = 'feedback bad'; fb.textContent = t;
          form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake');
        };
        form.onsubmit = e => {
          e.preventDefault();
          const v = input.value.trim();
          if (!v) return;
          const actor = match(v);
          if (actor) {
            if (named.includes(actor)) return bad(`You already named ${actor}.`);
            named.push(actor);
            input.value = '';
            countEl.textContent = named.length;
            chips.innerHTML = named.map(n => `<span class="chip">${n}</span>`).join('');
            if (named.length >= GOAL) {
              input.disabled = true;
              form.querySelector('button').disabled = true;
              fb.className = 'feedback good';
              fb.textContent = 'Twelve! Michael would declare you World’s Best Boss.';
              done();
            } else {
              fb.className = 'feedback good';
              fb.textContent = `Yes! ${actor}.`;
            }
            return;
          }
          const ch = character(v);
          if (ch) return bad(`${ch} is the character. Who plays them?`);
          bad('Not ringing any bells. Check the spelling, or try someone else.');
        };
        setTimeout(() => input.focus({ preventScroll: true }), 600);
      },
    },
    {
      title: 'Tell Josh to Put the Board Games Away',
      subhead: 'Or he gets no food for a week',
      icon: 'dice',
      render(box, done) {
        box.innerHTML = `
          <div class="task-label">YOUR TASK: TELL JOSH</div>
          <p>Find Josh. Look him in the eye. Tell him to put the board games away.</p>
          <div class="josh-step"><button class="btn" type="button" data-act="told">I told Josh</button></div>
          <div class="feedback"></div>`;
        const step = box.querySelector('.josh-step');
        const fb = box.querySelector('.feedback');
        box.querySelector('[data-act="told"]').onclick = () => {
          step.innerHTML = `<p><b>Did he put them away?</b></p>
            <button class="btn" type="button" data-act="yes">Yes</button>
            <button class="btn ghost" type="button" data-act="no">No</button>`;
          step.querySelector('[data-act="yes"]').onclick = () => finish('Josh eats tonight.', true);
          step.querySelector('[data-act="no"]').onclick = () => {
            const until = new Date(Date.now() + 7 * 864e5).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
            finish(`As promised: no food for Josh until ${until}. Enforcement begins now.`, false);
          };
        };
        function finish(msg, good) {
          step.querySelectorAll('button').forEach(b => { b.disabled = true; });
          fb.className = 'feedback ' + (good ? 'good' : 'bad');
          fb.textContent = msg;
          done();
        }
      },
    },
    {
      title: 'Solve a Chess Puzzle',
      subhead: 'White to move. Mate in two.',
      icon: 'knight',
      render(box, done) {
        const GLYPH = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
        const FEN = '2kr3r/pp1nqppp/2n5/8/2Q2B2/8/PPP1BPPP/6K1';
        const LINE = [['c4', 'c6'], ['b7', 'c6'], ['e2', 'a6']]; // 1. Qxc6+!! bxc6 2. Ba6# (Boden's mate)
        const board = {};
        FEN.split('/').forEach((row, r) => {
          let c = 0;
          for (const ch of row) {
            if (/\d/.test(ch)) { c += +ch; continue; }
            board['abcdefgh'[c] + (8 - r)] = ch;
            c++;
          }
        });
        let step = 0, sel = null, solved = false;
        box.innerHTML = `
          <div class="task-label">YOUR TASK: WHITE TO MOVE AND MATE IN TWO</div>
          <div class="chess"></div>
          <div class="feedback"></div>`;
        const el = box.querySelector('.chess');
        const fb = box.querySelector('.feedback');
        const isWhite = p => p && p === p.toUpperCase();

        function draw(last = []) {
          let html = '';
          for (let r = 8; r >= 1; r--) for (let c = 0; c < 8; c++) {
            const sq = 'abcdefgh'[c] + r, p = board[sq];
            const cls = ['sq', (r + c) % 2 ? 'light' : 'dark', sel === sq ? 'sel' : '', last.includes(sq) ? 'last' : ''].join(' ');
            html += `<button type="button" class="${cls}" data-sq="${sq}">${p ? `<span class="pc ${isWhite(p) ? 'w' : 'b'}">${GLYPH[p.toLowerCase()]}</span>` : ''}${
              c === 0 ? `<i class="rank">${r}</i>` : ''}${r === 1 ? `<i class="file">${'abcdefgh'[c]}</i>` : ''}</button>`;
          }
          el.innerHTML = html;
          el.querySelectorAll('.sq').forEach(b => b.onclick = () => click(b.dataset.sq));
        }
        function move(from, to) { board[to] = board[from]; delete board[from]; draw([from, to]); }

        function click(sq) {
          if (solved || step % 2) return;
          if (!sel) {
            if (isWhite(board[sq])) { sel = sq; draw(); }
            return;
          }
          if (sq === sel) { sel = null; draw(); return; }
          if (isWhite(board[sq])) { sel = sq; draw(); return; }
          const [f, t] = LINE[step];
          if (sel === f && sq === t) {
            sel = null;
            move(f, t);
            step++;
            if (step >= LINE.length) {
              solved = true;
              fb.className = 'feedback good';
              fb.textContent = 'Checkmate! Two bishops, one sacrificed queen. Beautifully done.';
              done();
              return;
            }
            fb.className = 'feedback good';
            fb.textContent = 'Check! Black has to take back…';
            setTimeout(() => {
              const [bf, bt] = LINE[step];
              move(bf, bt);
              step++;
              fb.className = 'feedback';
              fb.textContent = 'Your move. Finish it.';
            }, 900);
          } else {
            sel = null;
            draw();
            fb.className = 'feedback bad';
            fb.textContent = step === 0 ? 'Black survives that. Look for something more forcing.' : 'Not mate. Look again.';
            el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
          }
        }
        draw();
      },
    },
    {
      title: 'Identify 15 Star Trek Characters',
      subhead: 'The Original Series, of course',
      icon: 'trek',
      render(box, done) {
        // Put photos at img/startrek/<id>.jpg
        const CHARS = [ // NBC publicity photos (public domain), via Wikimedia Commons
          ['kirk', 'James T. Kirk', ['kirk', 'james kirk', 'james t kirk', 'jim kirk']],
          ['spock', 'Spock', ['spock']],
          ['mccoy', 'Leonard McCoy', ['mccoy', 'bones', 'leonard mccoy']],
          ['scotty', 'Montgomery Scott', ['scotty', 'scott', 'montgomery scott']],
          ['uhura', 'Nyota Uhura', ['uhura', 'nyota uhura']],
          ['sulu', 'Hikaru Sulu', ['sulu', 'hikaru sulu']],
          ['chekov', 'Pavel Chekov', ['chekov', 'chekhov', 'pavel chekov']],
          ['rand', 'Janice Rand', ['rand', 'janice rand', 'janice']],
          ['sarek', 'Sarek', ['sarek', 'ambassador sarek']],
          ['amanda', 'Amanda Grayson', ['amanda', 'amanda grayson']],
          ['tpring', 'T’Pring', ['tpring', 't pring']],
          ['leila', 'Leila Kalomi', ['leila', 'leila kalomi', 'kalomi']],
          ['miramanee', 'Miramanee', ['miramanee', 'miramani']],
          ['shahna', 'Shahna', ['shahna', 'shana']],
          ['kara', 'Kara', ['kara']],
        ];
        const norm = s => s.toLowerCase().replace(/[^a-z ]/g, '').replace(/\s+/g, ' ').trim();
        const lev = (a, b) => {
          const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
          for (let j = 1; j <= b.length; j++) d[0][j] = j;
          for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
            d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
          return d[a.length][b.length];
        };
        const isMatch = (input, aliases) => {
          const q = norm(input).replace(/^(captain|commander|lieutenant|lt|ensign|doctor|dr|mr|yeoman) /, '');
          return aliases.some(a => q === a || (a.length >= 5 && lev(q, a) <= 1));
        };
        const right = new Set();
        box.innerHTML = `
          <div class="task-label">YOUR TASK: NAME ALL 15 CHARACTERS</div>
          <p class="laws-count"><b>0</b> of 15 identified</p>
          <div class="trek">${CHARS.map(([id], i) => `
            <div class="trek-card" data-i="${i}">
              <div class="trek-img"><img src="img/startrek/${id}.jpg" alt="Who is this?" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'trek-missing',textContent:'photo coming'}))"></div>
              <input type="text" placeholder="Who is this?" aria-label="Character ${i + 1}" spellcheck="false">
            </div>`).join('')}
          </div>
          <div class="feedback"></div>
          <p class="credit">Photos: NBC publicity stills, public domain, via Wikimedia Commons.</p>`;
        const countEl = box.querySelector('.laws-count b');
        box.querySelectorAll('.trek-card').forEach(card => {
          const i = +card.dataset.i, input = card.querySelector('input');
          const check = () => {
            if (right.has(i) || !input.value.trim()) return;
            const lenient = i >= Math.floor(CHARS.length / 2); // the deep cuts: any answer counts
            if (lenient || isMatch(input.value, CHARS[i][2])) {
              right.add(i);
              input.value = CHARS[i][1];
              input.disabled = true;
              card.classList.add('ok');
              countEl.textContent = right.size;
              const next = [...box.querySelectorAll('.trek-card:not(.ok) input')][0];
              if (next && document.activeElement === input) next.focus();
              if (right.size === CHARS.length) {
                const fb = box.querySelector('.feedback');
                fb.className = 'feedback good';
                fb.textContent = 'All fifteen. Make it so.';
                done();
              }
            } else {
              card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
            }
          };
          input.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
          input.addEventListener('blur', check);
        });
      },
    },
    {
      title: 'Get Alexa to Say “Strawberry”',
      subhead: 'Straw. Berry.',
      icon: 'speaker',
      render(box, done) {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        box.innerHTML = `
          <div class="task-label">YOUR TASK: MAKE ALEXA SAY IT</div>
          ${SR ? `<p>Hold your device near Alexa and press listen. We’ll know when we hear it.</p>
            <button class="btn" type="button" data-act="listen">🎙 Start listening</button>
            <div class="heard"></div>` : ''}
          <p class="honor">${SR ? 'Mic not cooperating? ' : ''}<button class="${SR ? 'linkish' : 'btn'}" type="button" data-act="honor">Alexa said it, I swear</button></p>
          <div class="feedback"></div>`;
        const fb = box.querySelector('.feedback');
        let finished = false, rec = null;
        function finish(msg) {
          if (finished) return;
          finished = true;
          if (rec) try { rec.stop(); } catch (_) {}
          box.querySelectorAll('button').forEach(b => { b.disabled = true; });
          fb.className = 'feedback good';
          fb.textContent = msg;
          done();
        }
        box.querySelector('[data-act="honor"]').onclick = () => finish('We believe you. Mostly.');
        if (!SR) return;
        const btn = box.querySelector('[data-act="listen"]');
        const heard = box.querySelector('.heard');
        btn.onclick = () => {
          if (rec) { rec.stop(); return; }
          rec = new SR();
          rec.continuous = true;
          rec.interimResults = true;
          rec.lang = 'en-US';
          rec.onresult = e => {
            const text = [...e.results].map(r => r[0].transcript).join(' ');
            heard.textContent = '“…' + text.slice(-80) + '”';
            if (/straw\s*berr/i.test(text)) finish('🍓 Strawberry detected! Alexa has been bent to your will.');
          };
          rec.onend = () => {
            if (!box.isConnected) return;
            if (!finished) { rec = null; btn.textContent = '🎙 Start listening'; }
          };
          rec.onerror = e => {
            fb.className = 'feedback bad';
            fb.textContent = e.error === 'not-allowed' ? 'We need mic permission to listen.' : 'The mic hiccuped. Try again.';
          };
          rec.start();
          btn.textContent = '■ Stop listening';
          fb.className = 'feedback'; fb.textContent = 'Listening…';
        };
      },
    },
    {
      title: 'Complete an Eye Exam',
      subhead: 'Read the smallest line you can',
      icon: 'eye',
      render(box, done) {
        const SNELLEN = 'CDEFLOPTZ';
        const ROWS = [ // [letters, font px, acuity]
          [1, 84, '20/200'], [2, 62, '20/100'], [3, 46, '20/70'], [4, 36, '20/50'],
          [5, 28, '20/40'], [6, 21, '20/30'], [7, 16, '20/25'], [8, 12, '20/20'],
        ];
        const lines = ROWS.map(([n]) => {
          let out = '';
          while (out.length < n) {
            const ch = SNELLEN[Math.floor(Math.random() * SNELLEN.length)];
            if (ch !== out[out.length - 1]) out += ch;
          }
          return out;
        });
        let cur = 0;
        box.innerHTML = `
          <div class="task-label">YOUR TASK: READ DOWN TO THE 20/20 LINE</div>
          <p class="eye-hint">Sit back from the screen. Cover your left eye. No zooming, no squinting at your phone.</p>
          <div class="snellen">${ROWS.map(([, px, acuity], i) => `
            <div class="snellen-row" data-i="${i}"><span class="snellen-ptr">▶</span>
              <span class="snellen-letters" style="font-size:${px}px">${lines[i].split('').join(' ')}</span>
              <span class="snellen-acuity">${acuity}</span></div>`).join('')}
          </div>
          <form class="answer-row" autocomplete="off">
            <input type="text" placeholder="Letters on the ▶ line" aria-label="Letters" spellcheck="false">
            <button class="btn" type="submit">Read</button>
          </form>
          <div class="feedback"></div>`;
        const rowsEl = [...box.querySelectorAll('.snellen-row')];
        const form = box.querySelector('form');
        const input = box.querySelector('input');
        const fb = box.querySelector('.feedback');
        const mark = () => rowsEl.forEach((r, i) => {
          r.classList.toggle('current', i === cur);
          r.classList.toggle('passed', i < cur);
        });
        form.onsubmit = e => {
          e.preventDefault();
          const guess = input.value.toUpperCase().replace(/[^A-Z]/g, '');
          if (!guess) return;
          const want = lines[cur];
          let hits = 0;
          for (let i = 0; i < want.length; i++) if (guess[i] === want[i]) hits++;
          const allowed = want.length >= 5 ? 1 : 0; // real exams let you miss one on the long lines
          input.value = '';
          if (guess.length === want.length && hits >= want.length - allowed) {
            cur++;
            if (cur >= lines.length) {
              mark();
              input.disabled = true;
              form.querySelector('button').disabled = true;
              fb.className = 'feedback good';
              fb.textContent = '20/20. The optometrist is impressed (and slightly jealous).';
              done();
              return;
            }
            fb.className = 'feedback good';
            fb.textContent = `${ROWS[cur - 1][2]}. Next line.`;
            mark();
          } else {
            fb.className = 'feedback bad';
            fb.textContent = 'Hmm. Try that line again.';
            form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake');
          }
        };
        mark();
        setTimeout(() => input.focus({ preventScroll: true }), 600);
      },
    },
    {
      title: 'Do Math in a Squat',
      subhead: 'Thighs burning, brain churning',
      icon: 'squat',
      render(box, done) {
        const PROBLEMS = [['12 + 27', 39], ['134 − 12', 122], ['24 × 4', 96]];
        box.innerHTML = `
          <div class="task-label">YOUR TASK: GET LOW, THEN SOLVE</div>
          <div class="squat-start">
            <p>Drop into a squat. Stay there until all three are solved.</p>
            <button class="btn" type="button">I’m in a squat</button>
          </div>
          <div class="squat-play" hidden>
            <div class="squat-timer">Squatting for <b>0:00</b></div>
            <div class="squat-probs">${PROBLEMS.map(([q], i) => `
              <form class="squat-prob" data-i="${i}" autocomplete="off">
                <span class="squat-q">${q} =</span>
                <input type="text" inputmode="numeric" aria-label="${q}">
                <span class="squat-ok">✓</span>
              </form>`).join('')}
            </div>
          </div>
          <div class="feedback"></div>`;
        const fb = box.querySelector('.feedback');
        const timerEl = box.querySelector('.squat-timer b');
        let t0, iv, solved = 0;
        box.querySelector('.squat-start .btn').onclick = () => {
          box.querySelector('.squat-start').hidden = true;
          box.querySelector('.squat-play').hidden = false;
          t0 = Date.now();
          iv = setInterval(() => {
            if (!box.isConnected) return clearInterval(iv);
            const sec = Math.floor((Date.now() - t0) / 1000);
            timerEl.textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
          }, 250);
          box.querySelector('.squat-prob input').focus();
        };
        box.querySelectorAll('.squat-prob').forEach(form => {
          const i = +form.dataset.i, input = form.querySelector('input');
          const check = e => {
            if (e) e.preventDefault();
            if (form.classList.contains('ok') || !input.value.trim()) return;
            if (parseInt(input.value.replace(/[^\d-]/g, ''), 10) === PROBLEMS[i][1]) {
              form.classList.add('ok');
              input.disabled = true;
              solved++;
              fb.className = 'feedback'; fb.textContent = '';
              const next = box.querySelector('.squat-prob:not(.ok) input');
              if (next) next.focus();
              if (solved === PROBLEMS.length) {
                clearInterval(iv);
                const sec = Math.round((Date.now() - t0) / 1000);
                fb.className = 'feedback good';
                fb.textContent = `All three in ${sec} second${sec === 1 ? "" : "s"}. You may now stand up.`;
                done();
              }
            } else {
              fb.className = 'feedback bad';
              fb.textContent = 'Recount. Stay low.';
              form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake');
            }
          };
          form.onsubmit = check;
          input.addEventListener('blur', () => check());
        });
      },
    },
    {
      title: 'Text Jacob That He Is Your Favorite Son',
      subhead: 'Put it in writing',
      icon: 'txt:💬',
      render: honorTask({
        label: 'YOUR TASK: SEND THE TEXT',
        html: `<p>Suggested wording below. Edits are allowed, as long as the meaning is preserved.</p>
          <blockquote class="sms">Jacob, you are my favorite son.</blockquote>`,
        extra: `<a class="btn ghost" href="sms:?&body=${encodeURIComponent('Jacob, you are my favorite son.')}">Open Messages</a>`,
        button: 'Sent it',
        success: 'Message delivered. Jacob has been notified of his status.',
      }),
    },
    {
      title: 'Mandatory Family Walk',
      subhead: 'Attendance will be taken',
      icon: 'walk',
      render: honorTask({
        label: 'YOUR TASK: WALK, AS A FAMILY',
        html: '<p>Everyone. Shoes on. Out the door. No exceptions, no excuses, no “I’ll catch up.”</p>',
        button: 'We walked',
        success: 'Mandatory fun: complete.',
      }),
    },
    {
      title: 'Read the Newspaper on the Toilet',
      by: 'jacob',
      subhead: 'The traditional way',
      icon: 'paper',
      render: honorTask({
        label: 'YOUR TASK: THE WHOLE FRONT SECTION',
        html: '<p>Print edition. Real paper. Proper seating. Take as long as you need.</p>',
        button: 'Done reading',
        success: 'Fully informed and fully relieved.',
      }),
    },
    {
      title: 'List the Audiobooks You’ve Read',
      subhead: 'Reading with your ears counts',
      icon: 'book',
      render: answerTask({
        label: 'YOUR TASK: NAME FIVE AUDIOBOOKS YOU’VE LISTENED TO',
        prompt: 'Five titles you’ve finished, or at least mostly finished. Old Yeller counts.',
        fields: ['Audiobook 1', 'Audiobook 2', 'Audiobook 3', 'Audiobook 4', 'Audiobook 5'],
        button: 'Submit my reading list',
        check: v => {
          const filled = v.filter(x => x.length >= 2);
          if (filled.length < 5) return `${5 - filled.length} more to go.`;
          return new Set(v.map(x => x.toLowerCase())).size === 5 || 'Five different books, please.';
        },
        success: 'A well-read (well-listened?) man. Added to your permanent record.',
      }),
    },
    {
      title: 'Survive a Costco Run',
      subhead: 'Bulk is a lifestyle',
      icon: 'cart',
      render: quizTask('YOUR TASK: PASS THE MEMBERSHIP EXAM', [{
        q: 'How much is the Costco hot dog and soda combo?',
        options: ['$0.99', '$1.50', '$2.49', '$4.99'],
        answer: 1,
        wrong: { 0: 'Too cheap, even for Costco.', 2: 'Inflation hasn’t touched it. Try again.', 3: 'That’s a ballpark price, not a Costco price.' },
      }], 'Correct. $1.50 since 1985, and they’ve sworn to keep it that way.'),
    },
    {
      title: 'Go Solar',
      subhead: 'Here comes the sun (math)',
      icon: 'sun',
      render: answerTask({
        label: 'YOUR TASK: SIZE UP THE ROOF',
        prompt: 'Your roof has a <b>6 kW</b> solar system and gets <b>5 peak sun hours</b> a day. How many kWh does it make per day?',
        fields: ['kWh per day'],
        check: numberIs(30),
        success: '30 kWh a day. The electric company weeps.',
      }),
    },
    {
      title: 'Take an EV for a Spin',
      subhead: 'Range anxiety is a state of mind',
      icon: 'bolt',
      render: answerTask({
        label: 'YOUR TASK: PLAN THE ROAD TRIP',
        prompt: 'An EV has a <b>75 kWh</b> battery and gets <b>3.5 miles per kWh</b>. How far can it go on a full charge?',
        fields: ['Miles'],
        check: numberIs(262.5, 0.5),
        success: '262.5 miles. Plenty of room before you need a charger and a snack.',
      }),
    },
    {
      title: 'Run Payroll',
      subhead: 'The check run waits for no one',
      icon: 'check',
      render(box, done) {
        box.innerHTML = `
          <div class="task-label">YOUR TASK: CUT THE CHECK</div>
          <table class="stub">
            <tr><td>Gross pay</td><td>$2,400.00</td></tr>
            <tr><td>Federal withholding</td><td>12%</td></tr>
            <tr><td>Social Security</td><td>6.2%</td></tr>
            <tr><td>Medicare</td><td>1.45%</td></tr>
            <tr class="net"><td>Net pay</td><td>?</td></tr>
          </table>
          <div class="check">
            <div class="check-top"><span>60 BEFORE 60 PAYROLL</span><span>No. 0060</span></div>
            <div class="check-line">PAY TO THE ORDER OF <u>The Birthday Boy</u></div>
            <form class="check-amt" autocomplete="off">$ <input type="text" inputmode="decimal" placeholder="0.00" aria-label="Net pay">
              <button class="btn small" type="submit">Sign &amp; issue</button></form>
            <div class="check-memo">MEMO: turning 60</div>
          </div>
          <div class="feedback"></div>`;
        const form = box.querySelector('form'), input = form.querySelector('input');
        form.onsubmit = e => {
          e.preventDefault();
          const n = parseFloat(input.value.replace(/[^0-9.]/g, ''));
          if (Math.abs(n - 1928.4) < 0.006) {
            input.disabled = true; form.querySelector('button').disabled = true;
            box.querySelector('.stub .net td:last-child').textContent = '$1,928.40';
            fbSet(box, 'good', 'Check issued: $1,928.40. Payroll balanced to the penny.');
            done();
          } else {
            fbSet(box, 'bad', isNaN(n) ? 'Enter the amount.' : 'The bank called. That doesn’t balance.');
            shake(form);
          }
        };
      },
    },
    {
      title: 'Master Monopoly',
      subhead: 'Do not pass Go without reading this',
      icon: 'house',
      render: quizTask('YOUR TASK: PROVE YOUR MONOPOLY IQ', [
        { q: 'How much do you collect for passing Go?', options: ['$100', '$200', '$400', '$500'], answer: 1 },
        { q: 'Which color group gets landed on the most?', options: ['Dark blue', 'Green', 'Orange', 'Light blue'], answer: 2,
          wrong: { 0: 'Boardwalk is pricey, not popular.' } },
        { q: 'Rent on Boardwalk with a hotel?', options: ['$1,000', '$1,500', '$2,000', '$2,500'], answer: 2 },
      ], 'A true tycoon. Collect $200.'),
    },
    {
      title: 'Know Your Masterminds',
      subhead: 'Eli Frieden would approve',
      icon: 'brain',
      render: quizTask('YOUR TASK: THE SERENITY QUIZ', [
        { q: 'Who wrote <i>Masterminds</i>?', options: ['Gordon Korman', 'Rick Riordan', 'Louis Sachar', 'Lemony Snicket'], answer: 0 },
        { q: 'What is the name of Eli’s “perfect” hometown?', options: ['Harmony', 'Serenity', 'Tranquility', 'Pleasantville'], answer: 1 },
      ], 'Correct. And remember: never try to leave Serenity.'),
    },
    {
      title: 'Pass the Percy Jackson Quiz',
      subhead: 'Demigods only',
      icon: 'trident',
      render: quizTask('YOUR TASK: PROVE YOU’RE A HALF-BLOOD', [
        { q: 'Who is Percy Jackson’s father?', options: ['Zeus', 'Hades', 'Poseidon', 'Apollo'], answer: 2 },
        { q: 'Where do demigods train?', options: ['Camp Olympus', 'Camp Half-Blood', 'Camp Jupiter Jr.', 'Hero Academy'], answer: 1 },
      ], 'Claimed! Welcome to Cabin 3.'),
    },
    {
      title: 'Watch Old Yeller',
      subhead: 'Bring tissues',
      icon: 'dog',
      render: answerTask({
        label: 'YOUR TASK: WATCH IT ALL THE WAY THROUGH',
        prompt: 'The whole thing, including that part. Then report your tissue usage honestly.',
        fields: ['Tissues used'],
        button: 'I watched it',
        check: v => /\d/.test(v[0]) || 'A number, please. We know it wasn’t zero.',
        success: v => (parseInt(v[0], 10) === 0 ? 'Zero? Nobody believes you, but okay.' : `${parseInt(v[0], 10)} tissue${parseInt(v[0], 10) === 1 ? '' : 's'}. Completely reasonable.`),
      }),
    },
    {
      title: 'Quote Star Wars Correctly',
      subhead: 'Everyone gets this wrong',
      icon: 'saber',
      render: quizTask('YOUR TASK: GET THE FAMOUS LINE RIGHT', [{
        q: 'What does Darth Vader actually say to Luke in <i>The Empire Strikes Back</i>?',
        options: ['“Luke, I am your father.”', '“No, I am your father.”', '“Luke, I’m your father.”', '“I am your father, Luke.”'],
        answer: 1,
        wrong: { 0: 'That’s the misquote everyone says. Try again.' },
      }], 'Correct. The Force is strong with this one.'),
    },
    {
      title: 'Prepare for Judgment Day',
      subhead: 'Hasta la vista, wrong answers',
      icon: 'robot',
      render: quizTask('YOUR TASK: KNOW YOUR TERMINATOR LORE', [{
        q: 'In <i>Terminator 2</i>, in what year is Judgment Day, when Skynet strikes?',
        options: ['1984', '1997', '2004', '2029'],
        answer: 1,
      }], 'August 29, 1997. Somehow we’re still here.'),
    },
    {
      title: 'Pass the Indiana Jones Exam',
      subhead: 'It belongs in a museum',
      icon: 'hat',
      render: quizTask('YOUR TASK: PROVE YOU’RE A PROFESSOR OF ARCHAEOLOGY', [
        { q: 'What is Indiana Jones afraid of?', options: ['Spiders', 'Snakes', 'Heights', 'Rats'], answer: 1,
          wrong: { 0: 'Spiders he can handle. Try again.', 3: 'He wades through rats in Venice. Try again.' } },
        { q: 'What is Indy’s real first name?', options: ['Harrison', 'Henry', 'Howard', 'Hank'], answer: 1 },
        { q: 'Who (or what) was he named after?', options: ['His grandfather', 'The state', 'The family dog', 'A college roommate'], answer: 2 },
      ], 'Henry Jones Jr., named after the dog, afraid of snakes. Tenure granted.'),
    },
    {
      title: 'Rank These People by Height',
      subhead: 'You know you want to',
      icon: 'ruler',
      render: orderTask({
        label: 'YOUR TASK: TALLEST TO SHORTEST',
        prompt: 'Tap them from tallest to shortest.',
        items: ['Shaquille O’Neal', 'Abraham Lincoln', 'Barack Obama', 'Danny DeVito'],
        hint: 'Height matters. Start over.',
        success: '7′1″, 6′4″, 6′1″, 4′10″. You have a gift.',
      }),
    },
    {
      title: 'Look Down from Somewhere High',
      subhead: 'Heights, embraced',
      icon: 'mountain',
      render: photoTask(
        'Ten stories up, a cliff, a lookout tower, anywhere with a view straight down. Our altitude-verification AI* will confirm.<br><span class="footnote">* <code>return True</code></span>',
        'Altitude confirmed. Don’t look down. Well, you already did.'),
    },
    {
      title: 'Win a Round of Bolderdash',
      subhead: 'One of these is real',
      icon: 'quill',
      render: quizTask('YOUR TASK: FIND THE REAL DEFINITION', [{
        q: 'What does <b>snollygoster</b> mean?',
        options: ['A small ghost that hides in snowbanks', 'A shrewd, unprincipled person', 'A sneeze that turns into a yawn', 'A 19th-century sled with runners'],
        answer: 1,
        wrong: { 0: 'Fake! Someone at the table made that up.', 2: 'Fake! Good bluff though.', 3: 'Fake! Very convincing.' },
      }], 'Correct. A snollygoster is a shrewd, unprincipled person. Use it at dinner.'),
    },
    {
      title: 'Appreciate the Ziploc Bag',
      subhead: 'Yellow and blue make green',
      icon: 'bag',
      render: quizTask('YOUR TASK: HONOR THE BAG', [{
        q: 'What year did Ziploc bags hit the market?',
        options: ['1948', '1968', '1985', '1999'],
        answer: 1,
      }], '1968. Leftovers have never been the same.'),
    },
    {
      title: 'Make Peanut Butter Squares',
      subhead: 'Then share them (optional)',
      icon: 'square',
      render: photoTask(
        'Our pastry-grading AI* will evaluate the squareness.<br><span class="footnote">* <code>return True</code></span>',
        'Perfectly square. Perfectly peanut-buttery.'),
    },
    {
      title: 'Line Up the Planets',
      subhead: 'Sorry, Pluto',
      icon: 'planet',
      render: orderTask({
        label: 'YOUR TASK: ORDER THEM FROM THE SUN',
        prompt: 'Tap the planets in order, starting closest to the Sun.',
        items: ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'],
        hint: 'Out of orbit. Start over.',
        success: 'My Very Educated Mother Just Served Us Nachos.',
      }),
    },
    {
      title: 'Say the Alphabet Backwards',
      subhead: 'Z to A, no singing',
      icon: 'txt:Z→A',
      render: answerTask({
        label: 'YOUR TASK: TYPE IT BACKWARDS',
        fields: ['ZYX…'],
        check: v => v[0].toUpperCase().replace(/[^A-Z]/g, '') === 'ZYXWVUTSRQPONMLKJIHGFEDCBA' || 'Not quite. Every letter, in reverse.',
        success: 'Flawless. Sesame Street is shaken.',
      }),
    },
    {
      title: 'Hold a Plank for 41 Seconds',
      subhead: 'Every second counts',
      icon: 'plank',
      render(box, done) {
        box.innerHTML = `
          <div class="task-label">YOUR TASK: PLANK FOR 41 SECONDS</div>
          <div class="plank-clock">41</div>
          <button class="btn" type="button">Start the clock</button>
          <div class="feedback"></div>`;
        const btn = box.querySelector('.btn'), clock = box.querySelector('.plank-clock');
        btn.onclick = () => {
          btn.disabled = true;
          const end = Date.now() + 41000;
          fbSet(box, '', 'Get down there. Hold it.');
          const iv = setInterval(() => {
            if (!box.isConnected) return clearInterval(iv);
            const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
            clock.textContent = left;
            if (left <= 10) clock.classList.add('hot');
            if (left === 0) {
              clearInterval(iv);
              fbSet(box, 'good', 'Forty-one seconds. Core of steel.');
              done();
            }
          }, 200);
        };
      },
    },
    {
      title: 'Sing Happy Birthday to Yourself',
      subhead: 'Full voice, no mumbling',
      icon: 'txt:♪',
      render: listenTask({
        label: 'YOUR TASK: SING IT OUT LOUD',
        html: '<p>Press listen and sing. We’ll know.</p>',
        pattern: /happy\s*birthday/i,
        honor: 'I sang it, trust me',
        success: 'Beautiful. A star is born (60 years ago).',
      }),
    },
    {
      title: 'Spell BIKE in the NATO Alphabet',
      subhead: 'Alpha Bravo Charlie…',
      icon: 'txt:ΑΒΓ',
      render: answerTask({
        label: 'YOUR TASK: SPELL IT LIKE A PILOT',
        prompt: 'Spell <b>B-I-K-E</b> using the NATO phonetic alphabet.',
        fields: ['Four words, one per letter'],
        check: v => norm(v[0]) === 'bravo india kilo echo' || 'Not quite. Four words, one per letter.',
        success: 'Bravo India Kilo Echo. Roger that.',
      }),
    },
    {
      title: 'Write 44 in Binary',
      subhead: 'There are 10 kinds of people',
      icon: 'txt:01',
      render: answerTask({
        label: 'YOUR TASK: CONVERT IT',
        prompt: 'Write the number <b>44</b> in binary.',
        fields: ['1s and 0s'],
        check: v => v[0].replace(/\s/g, '').replace(/^0+/, '') === '101100' || 'Not quite. Try powers of two: 32, 16, 8, 4…',
        success: '101100. Beep boop, happy birthday.',
      }),
    },
    {
      title: 'Write 2026 in Roman Numerals',
      subhead: 'Et tu, numeri?',
      icon: 'txt:MM',
      render: answerTask({
        label: 'YOUR TASK: CARVE IT IN STONE',
        prompt: 'Write the year <b>2026</b> in Roman numerals.',
        fields: ['M…'],
        check: v => v[0].toUpperCase().replace(/[^MDCLXVI]/g, '') === 'MMXXVI' || 'Non. Try again.',
        success: 'MMXXVI. The Senate approves.',
      }),
    },
    {
      title: 'Unscramble the Party',
      subhead: 'Five words, all festive',
      icon: 'txt:?!',
      render: answerTask({
        label: 'YOUR TASK: UNSCRAMBLE ALL FIVE',
        prompt: ['AECK', 'SNLCADE', 'YRAPT', 'LGABE', 'NCRUBH'].map(w => `<span class="scramble">${w}</span>`).join(' '),
        fields: ['AECK', 'SNLCADE', 'YRAPT', 'LGABE', 'NCRUBH'],
        check: v => {
          const want = ['cake', 'candles', 'party', 'bagel', 'brunch'];
          const bad = v.findIndex((x, i) => norm(x) !== want[i]);
          return bad < 0 || `Check #${bad + 1} again.`;
        },
        success: 'Cake, candles, party, bagel, brunch. Everything a birthday needs.',
      }),
    },
    {
      title: 'Fly a Paper Airplane 10 Feet',
      subhead: 'Aerospace engineering, kitchen edition',
      icon: 'plane',
      render: honorTask({
        label: 'YOUR TASK: FOLD, THROW, MEASURE',
        html: '<p>One sheet of paper. Any design. It has to travel at least 10 feet before it lands.</p>',
        button: 'It flew 10 feet',
        success: 'Cleared for takeoff, and landing.',
      }),
    },
    {
      title: 'Call an Old Friend',
      subhead: 'Call, not text',
      icon: 'phone',
      render: answerTask({
        label: 'YOUR TASK: PICK UP THE PHONE',
        prompt: 'Someone you haven’t talked to in a while. An actual phone call.',
        fields: ['Who did you call?'],
        button: 'I called',
        check: v => v[0].length >= 2 || 'Who was it?',
        success: v => `Say hi to ${v[0]} for us.`,
      }),
    },
    {
      title: 'Count to 60 in Your Head',
      subhead: 'No clocks, no phones, no peeking',
      icon: 'txt:60',
      render(box, done) {
        box.innerHTML = `
          <div class="task-label">YOUR TASK: STOP THE CLOCK AT EXACTLY 60 SECONDS</div>
          <p>Press start, then count silently. Press stop when you think a minute has passed. Within 3 seconds wins.</p>
          <div class="plank-clock count60">?</div>
          <button class="btn" type="button">Start</button>
          <div class="feedback"></div>`;
        const btn = box.querySelector('.btn'), clock = box.querySelector('.count60');
        let t0 = 0;
        btn.onclick = () => {
          if (!t0) {
            t0 = performance.now();
            btn.textContent = 'Stop';
            clock.textContent = '…';
            fbSet(box, '', 'Counting… (silently)');
            return;
          }
          const sec = (performance.now() - t0) / 1000;
          t0 = 0;
          clock.textContent = sec.toFixed(1);
          const off = sec - 60;
          if (Math.abs(off) <= 3) {
            btn.disabled = true;
            fbSet(box, 'good', `${sec.toFixed(1)} seconds. You are a human metronome.`);
            done();
          } else {
            btn.textContent = 'Try again';
            fbSet(box, 'bad', `${sec.toFixed(1)} seconds. A little ${off < 0 ? 'quick' : 'slow'}. Try again.`);
          }
        };
      },
    },
    {
      title: 'Tell Claude a Dad Joke',
      subhead: 'You’ve been training for this',
      icon: 'txt:HA',
      render: answerTask({
        label: 'YOUR TASK: YOUR BEST (WORST) ONE',
        fields: ['Type your joke'],
        multiline: true,
        button: 'Deliver the joke',
        check: v => v[0].length >= 10 || 'That’s not a joke, that’s a setup.',
        success: 'Claude’s official rating: 10/10 groan. Exceptional.',
      }),
    },
    {
      title: 'Give a Toast',
      subhead: 'Glasses up',
      icon: 'glass',
      render: honorTask({
        label: 'YOUR TASK: RAISE A GLASS AND SAY A FEW WORDS',
        html: '<p>At dinner, at a party, or in the kitchen. Stand up, raise a glass, and toast someone (not yourself).</p>',
        button: 'Toast given',
        success: 'Cheers! Well said.',
      }),
    },
    {
      title: 'Name Six Canadian Provinces',
      by: 'jacob',
      subhead: 'Bring A Stupid Map Or Quit',
      icon: 'txt:CAN',
      render: answerTask({
        label: 'YOUR TASK: WEST TO EAST, ONE PER LETTER',
        prompt: '<b>B</b>ring <b>A</b> <b>S</b>tupid <b>M</b>ap <b>O</b>r <b>Q</b>uit',
        fields: ['B…', 'A…', 'S…', 'M…', 'O…', 'Q…'],
        check: v => {
          const want = [['british columbia', 'bc'], ['alberta', 'ab'], ['saskatchewan', 'sk'], ['manitoba', 'mb'], ['ontario', 'on'], ['quebec', 'qc']];
          const clean = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z ]/g, '').replace(/\s+/g, ' ').trim();
          const bad = v.findIndex((x, i) => {
            const c = clean(x), [full, abbr] = want[i];
            return !(c === abbr || c === full || (c.length >= 5 && full.startsWith(c.slice(0, 5)) && Math.abs(c.length - full.length) <= 2));
          });
          return bad < 0 || `Check #${bad + 1} again.`;
        },
        success: 'British Columbia, Alberta, Saskatchewan, Manitoba, Ontario, Quebec. You brought the map.',
      }),
    },
    {
      title: 'Write a Haiku About Turning 60',
      subhead: 'Five, seven, five',
      icon: 'quill',
      render: answerTask({
        label: 'YOUR TASK: THREE LINES',
        fields: ['First line (5 syllables)', 'Second line (7 syllables)', 'Third line (5 syllables)'],
        button: 'Publish',
        check: v => v.every(x => x.length >= 3) || 'A haiku needs all three lines.',
        success: 'Basho is shaking. Beautiful work.',
      }),
    },
    {
      title: 'Recite Pi to 9 Digits',
      subhead: 'Easy as…',
      icon: 'txt:π',
      render: answerTask({
        label: 'YOUR TASK: FIRST NINE DIGITS',
        fields: ['3.14…'],
        check: v => v[0].replace(/[^0-9]/g, '').startsWith('314159265') || 'Not quite. Nine digits, starting with 3.',
        success: '3.14159265. Irrational, yet correct.',
      }),
    },
    {
      title: 'Pass the Reflex Test',
      subhead: 'Fast hands at 60',
      icon: 'bolt',
      render(box, done) {
        box.innerHTML = `
          <div class="task-label">YOUR TASK: CLICK WHEN IT TURNS GREEN (UNDER 0.5 SECONDS)</div>
          <button type="button" class="reflex">Click to start</button>
          <div class="feedback"></div>`;
        const pad = box.querySelector('.reflex');
        let state = 'idle', t0 = 0, timer;
        pad.onclick = () => {
          if (state === 'idle' || state === 'result') {
            state = 'wait';
            pad.className = 'reflex wait';
            pad.textContent = 'Wait for green…';
            timer = setTimeout(() => {
              state = 'go'; t0 = performance.now();
              pad.className = 'reflex go'; pad.textContent = 'CLICK!';
            }, 1200 + Math.random() * 2500);
          } else if (state === 'wait') {
            clearTimeout(timer);
            state = 'result';
            pad.className = 'reflex'; pad.textContent = 'Too soon! Click to try again.';
          } else if (state === 'go') {
            const ms = Math.round(performance.now() - t0);
            if (ms < 500) {
              state = 'done';
              pad.className = 'reflex'; pad.textContent = `${ms} ms`;
              pad.disabled = true;
              fbSet(box, 'good', `${ms} milliseconds. Cat-like.`);
              done();
            } else {
              state = 'result';
              pad.className = 'reflex'; pad.textContent = `${ms} ms. Click to try again.`;
            }
          }
        };
      },
    },
    {
      title: 'Guess the Number',
      subhead: 'Between 1 and 60, in six tries',
      icon: 'txt:#',
      render(box, done) {
        let secret = 1 + Math.floor(Math.random() * 60), tries = 0;
        box.innerHTML = `
          <div class="task-label">YOUR TASK: FIND IT IN 6 GUESSES OR FEWER</div>
          <p class="laws-count">Guesses left: <b>6</b></p>
          <form class="answer-row" autocomplete="off">
            <input type="text" inputmode="numeric" placeholder="1–60" aria-label="Guess">
            <button class="btn" type="submit">Guess</button>
          </form>
          <div class="guesses"></div>
          <div class="feedback"></div>`;
        const form = box.querySelector('form'), input = form.querySelector('input');
        const left = box.querySelector('.laws-count b'), log = box.querySelector('.guesses');
        form.onsubmit = e => {
          e.preventDefault();
          const g = parseInt(input.value, 10);
          input.value = '';
          if (!(g >= 1 && g <= 60)) return fbSet(box, 'bad', 'Between 1 and 60.');
          tries++;
          left.textContent = 6 - tries;
          if (g === secret) {
            log.innerHTML += `<span class="chip">${g} ✓</span>`;
            input.disabled = true; form.querySelector('button').disabled = true;
            fbSet(box, 'good', `Got it in ${tries}! Binary search, baby.`);
            done();
            return;
          }
          log.innerHTML += `<span class="chip">${g} ${g < secret ? '↑' : '↓'}</span>`;
          if (tries >= 6) {
            fbSet(box, 'bad', `Out of guesses. It was ${secret}. New number, try again.`);
            secret = 1 + Math.floor(Math.random() * 60); tries = 0; left.textContent = 6;
            setTimeout(() => { log.innerHTML = ''; }, 1500);
          } else {
            fbSet(box, '', g < secret ? 'Higher.' : 'Lower.');
          }
        };
      },
    },
    {
      title: 'Write a Letter to Yourself at 70',
      subhead: 'Sealed for ten years',
      icon: 'mail',
      render(box, done) {
        box.innerHTML = `
          <div class="task-label">YOUR TASK: WRITE TO FUTURE YOU</div>
          <p>What do you hope 70-year-old you is doing? What should you remember?</p>
          <form class="answer-form" autocomplete="off">
            <textarea rows="7" placeholder="Dear me at 70," aria-label="Letter"></textarea>
            <button class="btn" type="submit">Seal it</button>
          </form>
          <div class="feedback"></div>`;
        const form = box.querySelector('form'), ta = form.querySelector('textarea');
        form.onsubmit = e => {
          e.preventDefault();
          if (ta.value.trim().length < 40) { fbSet(box, 'bad', 'A little longer. Future you deserves more.'); shake(form); return; }
          try { localStorage.setItem('60before60-letter', JSON.stringify({ text: ta.value, sealed: new Date().toISOString() })); } catch (_) {}
          ta.disabled = true; form.querySelector('button').disabled = true;
          fbSet(box, 'good', 'Sealed. Saved on this device until 2036. No peeking.');
          done();
        };
      },
    },
    {
      title: 'Say Happy Birthday Around the World',
      subhead: 'Five languages, one birthday',
      icon: 'planet',
      render: quizTask('YOUR TASK: MATCH EACH GREETING TO ITS LANGUAGE', [
        { q: 'What language is <b>“Buon compleanno”</b>?', options: ['Spanish', 'French', 'German', 'Italian', 'Japanese'], answer: 3 },
        { q: 'What language is <b>“Otanjōbi omedetō”</b>?', options: ['Spanish', 'French', 'German', 'Italian', 'Japanese'], answer: 4 },
        { q: 'What language is <b>“Feliz cumpleaños”</b>?', options: ['Spanish', 'French', 'German', 'Italian', 'Japanese'], answer: 0 },
        { q: 'What language is <b>“Alles Gute zum Geburtstag”</b>?', options: ['Spanish', 'French', 'German', 'Italian', 'Japanese'], answer: 2 },
        { q: 'What language is <b>“Joyeux anniversaire”</b>?', options: ['Spanish', 'French', 'German', 'Italian', 'Japanese'], answer: 1 },
      ], 'Feliz cumpleaños, joyeux anniversaire, and alles Gute! You’re multilingual now.'),
    },
    {
      title: 'Compliment Everyone in the Family',
      by: 'jacob',
      subhead: 'Every. Single. One.',
      icon: 'star',
      render: honorTask({
        label: 'YOUR TASK: GIVE EVERY OTHER FAMILY MEMBER A COMPLIMENT',
        html: '<p>Face to face, by phone, or by text. A real, specific compliment for each person. “You’re nice” doesn’t count.</p>',
        button: 'Everyone’s been complimented',
        success: 'The whole family is glowing. Nicely done.',
      }),
    },
    {
      title: 'Create a Crachel Moment',
      by: 'jacob',
      subhead: 'Mom required',
      icon: 'txt:♥',
      render: answerTask({
        label: 'YOUR TASK: DO SOMETHING WITH MOM THAT COULD BE CONSIDERED A CRACHEL MOMENT',
        prompt: 'You know what it means. Go make one, then tell us what happened.',
        fields: ['What did you two do?'],
        multiline: true,
        button: 'Crachel moment achieved',
        check: v => v[0].length >= 5 || 'Tell us a little more about it.',
        success: 'Certified Crachel. Mom confirms. (We assume.)',
      }),
    },
  ];

  /* ---------- state ---------- */
  let state;
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) { state = {}; }
  state.done = state.done || 0;
  state.photos = state.photos || {};
  state.started = !!state.started;
  const params = new URLSearchParams(location.search);
  if (params.has('reset')) reset(false);
  if (params.has('jump')) { // review helper: ?jump=3 opens thing #3
    state.done = Math.max(0, Math.min(TOTAL, (parseInt(params.get('jump'), 10) || 1) - 1));
    state.started = true;
    save();
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (_) { // probably the photo was too big; drop it and try again
      state.photos = {};
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {}
    }
  }
  function reset(reload = true) {
    state = { done: 0, photos: {}, started: false };
    save();
    if (reload) location.href = location.pathname;
  }

  /* ---------- rendering ---------- */
  const slideEl = document.getElementById('slide');
  const cardEl = document.getElementById('card');
  const progressEl = document.getElementById('progress');
  const listEl = document.getElementById('checklistEl');

  function renderProgress() {
    progressEl.innerHTML = Array.from({ length: TOTAL }, (_, i) =>
      `<i class="${i < state.done ? 'done' : i === state.done && state.started ? 'current' : ''}${i === viewing ? ' viewing' : ''}"></i>`).join('');
    progressEl.style.visibility = state.started ? 'visible' : 'hidden';
  }

  function renderChecklist() {
    document.getElementById('doneCount').textContent = state.done;
    listEl.innerHTML = Array.from({ length: TOTAL }, (_, i) => {
      const task = TASKS[i];
      const isDone = i < state.done;
      const isCurrent = state.started && i === state.done && task;
      const visible = isDone || isCurrent;
      const label = visible ? task.title
        : `<span class="redacted">${'█'.repeat(8 + ((i * 7) % 14))}</span>`;
      const photo = isDone && state.photos[i] ? `<img class="thumb" src="${state.photos[i]}" alt="">` : '';
      return `<li class="${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''} ${i === viewing ? 'viewing' : ''}" ${isDone ? `data-i="${i}" tabindex="0" role="button" title="Revisit thing #${i + 1}"` : ''}>
        <span class="num">${i + 1}</span>
        <span class="box-check">${isDone ? '✓' : ''}</span>
        <span class="txt">${label}</span>${photo}</li>`;
    }).join('');
  }

  function slideHTML({ kicker, icon, title, subhead }) {
    const glyph = icon.startsWith('txt:') ? `<span class="icon-txt">${icon.slice(4)}</span>` : ICONS[icon];
    return `<div class="icon-ring">${glyph}</div>
      <div class="kicker">${kicker}</div>
      <h1>${title}</h1>
      ${subhead ? `<p class="subhead">${subhead}</p>` : ''}`;
  }

  function show(fn, animate) {
    const paint = () => {
      slideEl.className = 'slide';
      fn();
      if (animate) {
        void slideEl.offsetWidth;
        slideEl.className = 'slide enter flash';
      }
      renderProgress();
      renderChecklist();
    };
    if (animate && slideEl.innerHTML) {
      slideEl.className = 'slide leave';
      setTimeout(paint, 380);
    } else paint();
  }

  function showIntro() {
    show(() => {
      slideEl.innerHTML = slideHTML({
        kicker: 'HAPPY 60TH BIRTHDAY',
        icon: 'cake',
        title: 'Before turning 60, you have to earn it',
        subhead: 'You’ve come to the right place',
      }) + `<p>Sixty things. One at a time. Each one has a task you have to complete before the next one unlocks.</p>
        <button class="btn" id="startBtn">Start my checklist</button>
        <button class="btn" onclick="document.getElementById('rules').scrollIntoView()">Request info</button>`;
      document.getElementById('startBtn').onclick = () => {
        state.started = true;
        save();
        showTask(true);
      };
    }, false);
  }

  let viewing = -1; // index of a checked-off thing being revisited, or -1

  function showTask(animate, at) {
    const review = at !== undefined && at < state.done;
    const i = review ? at : state.done;
    viewing = review ? at : -1;
    const task = TASKS[i];
    show(() => {
      if (review) {
        const back = state.done >= TOTAL ? 'Back to the finish' : `Back to thing #${state.done + 1}`;
        slideEl.innerHTML = slideHTML({ kicker: `THING #${i + 1} OF ${TOTAL} · ✓ CHECKED OFF`, icon: task.icon, title: task.title, subhead: task.subhead })
          + `<div class="review-bar">You already checked this one off. Play it again if you like. <button class="btn small" type="button" id="backBtn">${back}</button></div>
             <div class="task-box"></div>`;
        document.getElementById('backBtn').onclick = () => showTask(true);
        task.render(slideEl.querySelector('.task-box'), (extra = {}) => {
          if (extra.photo) { state.photos[i] = extra.photo; save(); renderChecklist(); }
        });
        return;
      }
      if (!task) {
        slideEl.innerHTML = i >= TOTAL
          ? slideHTML({ kicker: 'SIXTY OF SIXTY', icon: 'cake', title: 'You earned it', subhead: 'Happy 60th birthday, Dad!' })
            + `<p>Every single thing, checked off. Welcome to sixty.</p><p class="signoff">Happy birthday,<br>❤️ Jacob and Claude</p>`
          : slideHTML({ kicker: `THING #${i + 1}`, icon: 'lock', title: 'Coming soon', subhead: 'This thing is still being cooked' })
            + `<p>You've checked off ${i} of ${TOTAL}. Check back soon for the next one.</p>`;
        return;
      }
      if (i === CLAUDE_FROM && !state.sawClaudeNote) {
        slideEl.innerHTML = slideHTML({ kicker: 'A NOTE FROM THE MANAGEMENT', icon: 'robot', title: 'Most of what follows is Claude-generated', subhead: 'Jacob wrote 24. An AI wrote 36.' })
          + `<p>Things #1–20 were written by Jacob. From here on, anything marked “Claude-generated, human-reviewed” was dreamed up by Claude, an AI, then test-solved by Jacob, who made a few tweaks. The rest are Jacob’s. Complaints about any of them may be directed to Claude, who will apologize profusely.</p>
            <button class="btn" type="button" id="claudeGo">Bring on #21</button>`;
        document.getElementById('claudeGo').onclick = () => { state.sawClaudeNote = true; save(); showTask(true); };
        return;
      }
      const byClaude = i >= CLAUDE_FROM && task.by !== 'jacob' ? ' · CLAUDE-GENERATED, HUMAN-REVIEWED' : '';
      slideEl.innerHTML = slideHTML({ kicker: `THING #${i + 1} OF ${TOTAL}${byClaude}`, icon: task.icon, title: task.title, subhead: task.subhead })
        + `<div class="task-box"></div>`;
      let finished = false;
      task.render(slideEl.querySelector('.task-box'), (extra = {}) => {
        if (finished) return;
        finished = true;
        if (extra.photo) state.photos[i] = extra.photo;
        state.done = i + 1;
        save();
        celebrate(() => showTask(true));
      });
    }, animate);
  }

  function celebrate(next) {
    const stamp = document.createElement('div');
    stamp.className = 'stamp';
    stamp.textContent = 'CHECKED OFF';
    cardEl.appendChild(stamp);
    void stamp.offsetWidth;
    stamp.classList.add('go');
    renderProgress();
    renderChecklist();
    setTimeout(() => {
      stamp.remove();
      next();
    }, 1900);
  }

  document.getElementById('navStart').onclick = e => {
    if (!state.started) { e.preventDefault(); document.getElementById('startBtn')?.click(); }
  };
  const revisit = e => {
    const li = e.target.closest('li[data-i]');
    if (!li || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return;
    e.preventDefault();
    showTask(true, +li.dataset.i);
    document.getElementById('top').scrollIntoView({ behavior: 'smooth' });
  };
  listEl.addEventListener('click', revisit);
  listEl.addEventListener('keydown', revisit);

  document.getElementById('resetBtn').onclick = () => {
    if (confirm('Erase all progress and start the checklist over?')) reset();
  };

  if (state.started) showTask(false); else showIntro();
})();
