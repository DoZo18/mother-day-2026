/* ============================================================
   การ์ดวันแม่ 2026
   ------------------------------------------------------------
   แก้ข้อความทั้งหมดได้ที่ CARD ด้านล่างนี้ที่เดียว
   ============================================================ */

const CARD = {
  hero: {
    title: 'สุขสันต์วันแม่นะครับ 💐',
    subtitle: 'ขอบคุณสำหรับความรักและทุกสิ่งที่แม่ทำให้เสมอมา',
    button: 'เปิดการ์ด 💌',
  },

  letter: {
    salutation: 'ถึงแม่หมูอ้วนๆ 🐷💗',
    // ใส่ '' เพื่อเว้นบรรทัด
    lines: [
      'ขอบคุณแม่สำหรับความรัก ความห่วงใย',
      'และทุก ๆ อย่างที่แม่มอบให้มาตลอด',
      'ไม่ว่าจะเจอเรื่องอะไร แม่ก็ยังเป็นคนที่อยู่ข้าง ๆ เสมอ',
      '',
      'รักแม่ที่สุดเลยยยยยย',
      'สุขสันต์วันแม่ครับ🌷',
    ],
    signature: 'ด้วยรักจากลูกโดสสุดเท่ ♡',
  },

  // รูปในการ์ด (ไฟล์อยู่ในโฟลเดอร์ pic/)
  photos: [
    { src: 'pic/2.jpg', caption: 'รักแม่ที่สุดเลย 💗' },
    { src: 'pic/1.jpg', caption: 'ยิ้มสวยที่สุดเลย 🌸' },
  ],

  hugMessage: 'ส่งกอดให้แม่หนึ่งที 💕',

  // จังหวะ animation (มิลลิวินาที)
  timing: {
    lineDelay: 900,      // เว้นระยะระหว่างบรรทัด
    envelopeOpen: 900,   // รอฝาซองเปิด
    envelopeFly: 900,    // รอจดหมายลอยออก
  },
};

/* ============================================================
   ยูทิลิตี้
   ============================================================ */
const $ = (sel) => document.querySelector(sel);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rand = (min, max) => min + Math.random() * (max - min);
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============================================================
   1) เอฟเฟกต์อนุภาค: กลีบมะลิ / หัวใจ / ดาว
   ============================================================ */
const FX = (() => {
  const canvas = $('#fxCanvas');
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, dpr = 1;
  const parts = [];
  const MAX = REDUCED ? 26 : 170;
  let ambientRate = REDUCED ? 0.012 : 0.05; // โอกาสเกิดกลีบใหม่ต่อเฟรม

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize, { passive: true });
  resize();

  function spawn(p) {
    if (parts.length >= MAX) parts.shift();
    parts.push(p);
  }

  /** กลีบมะลิ/ดอกไม้ที่ค่อย ๆ ลอยลงมา */
  function ambientPetal(fromTop = true) {
    const kinds = ['jasmine', 'jasmine', 'petal', 'heart', 'star'];
    spawn({
      kind: kinds[(Math.random() * kinds.length) | 0],
      x: rand(-20, w + 20),
      y: fromTop ? rand(-60, -10) : rand(0, h),
      vx: rand(-0.22, 0.22),
      vy: rand(0.28, 0.72),
      size: rand(7, 15),
      rot: rand(0, Math.PI * 2),
      vr: rand(-0.012, 0.012),
      sway: rand(0.006, 0.018),
      phase: rand(0, Math.PI * 2),
      life: 1,
      decay: 0,
      alpha: rand(0.55, 0.95),
      hue: Math.random() < 0.5 ? 'white' : 'pink',
      gravity: 0,
    });
  }

  /** หัวใจกระจายตอนคลิก */
  function burstHearts(x, y, count = 12) {
    for (let i = 0; i < count; i++) {
      const a = rand(0, Math.PI * 2);
      const sp = rand(1.6, 5.2);
      spawn({
        kind: Math.random() < 0.78 ? 'heart' : 'star',
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 1.4,
        size: rand(9, 20),
        rot: rand(0, Math.PI * 2),
        vr: rand(-0.09, 0.09),
        sway: 0,
        phase: 0,
        life: 1,
        decay: rand(0.008, 0.016),
        alpha: 1,
        hue: 'pink',
        gravity: 0.045,
      });
    }
  }

  /** confetti หัวใจ + ดอกไม้ ตอนเปิดการ์ดสำเร็จ */
  function confetti(count = 90) {
    const n = REDUCED ? 24 : count;
    for (let i = 0; i < n; i++) {
      const fromLeft = i % 2 === 0;
      spawn({
        kind: ['heart', 'jasmine', 'petal', 'star'][(Math.random() * 4) | 0],
        x: fromLeft ? rand(-10, w * 0.25) : rand(w * 0.75, w + 10),
        y: rand(h * 0.45, h * 0.75),
        vx: (fromLeft ? 1 : -1) * rand(2.5, 7),
        vy: rand(-11, -5),
        size: rand(9, 20),
        rot: rand(0, Math.PI * 2),
        vr: rand(-0.12, 0.12),
        sway: rand(0.004, 0.012),
        phase: rand(0, 6.28),
        life: 1,
        decay: rand(0.004, 0.009),
        alpha: 1,
        hue: Math.random() < 0.45 ? 'white' : 'pink',
        gravity: 0.11,
      });
    }
  }

  /** หัวใจลอยขึ้นเบา ๆ รอบการ์ด */
  function floatUpHeart() {
    spawn({
      kind: 'heart',
      x: rand(0, w),
      y: h + 20,
      vx: rand(-0.18, 0.18),
      vy: rand(-0.75, -0.35),
      size: rand(8, 17),
      rot: rand(-0.3, 0.3),
      vr: rand(-0.01, 0.01),
      sway: rand(0.01, 0.024),
      phase: rand(0, 6.28),
      life: 1,
      decay: 0.0035,
      alpha: rand(0.5, 0.9),
      hue: 'pink',
      gravity: 0,
    });
  }

  /* ---- วาดรูปทรง ---- */
  const PINKS = ['#ff9dbd', '#ffb3cd', '#ff7fa8', '#ffc2d8'];
  const WHITES = ['#fffdf7', '#fff4e8', '#ffeef4'];

  function color(p) {
    const list = p.hue === 'white' ? WHITES : PINKS;
    if (p._c === undefined) p._c = list[(Math.random() * list.length) | 0];
    return p._c;
  }

  function drawHeart(s) {
    ctx.beginPath();
    ctx.moveTo(0, s * 0.32);
    ctx.bezierCurveTo(s * 0.06, s * 0.1, s * 0.52, -s * 0.12, 0, -s * 0.46);
    ctx.bezierCurveTo(-s * 0.52, -s * 0.12, -s * 0.06, s * 0.1, 0, s * 0.32);
    ctx.closePath();
    ctx.fill();
  }
  function drawJasmine(s) {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * s * 0.34, Math.sin(a) * s * 0.34, s * 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.save();
    ctx.fillStyle = '#ffe6a8';
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function drawPetal(s) {
    ctx.beginPath();
    ctx.ellipse(0, 0, s * 0.5, s * 0.28, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  function drawStar(s) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? s * 0.5 : s * 0.21;
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const fn = i === 0 ? 'moveTo' : 'lineTo';
      ctx[fn](Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);

    if (Math.random() < ambientRate) ambientPetal();

    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.phase += p.sway;
      p.vy += p.gravity;
      p.x += p.vx + Math.sin(p.phase) * 0.6;
      p.y += p.vy;
      p.rot += p.vr;
      p.life -= p.decay;

      if (p.life <= 0 || p.y > h + 70 || p.y < -160 || p.x < -90 || p.x > w + 90) {
        parts.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha * p.life));
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = color(p);
      if (p.kind === 'heart') drawHeart(p.size);
      else if (p.kind === 'jasmine') drawJasmine(p.size);
      else if (p.kind === 'star') drawStar(p.size);
      else drawPetal(p.size);
      ctx.restore();
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // เติมกลีบตอนเริ่มให้จอไม่ว่าง
  for (let i = 0; i < (REDUCED ? 6 : 18); i++) ambientPetal(false);

  return {
    burstHearts,
    confetti,
    floatUpHeart,
    setAmbient(rate) { ambientRate = REDUCED ? Math.min(rate, 0.02) : rate; },
  };
})();

/* ============================================================
   2) เพลงประกอบ (สร้างเสียงเองด้วย Web Audio — ไม่ต้องโหลดไฟล์)
   ============================================================ */
const Music = (() => {
  let ctxA = null, master = null, timer = null, step = 0;
  let playing = false;

  // ทำนองเบา ๆ สเกลเพนทาโทนิก (Hz)
  const MELODY = [
    523.25, 587.33, 659.25, 783.99, 659.25, 587.33,
    523.25, 440.00, 523.25, 587.33, 659.25, 523.25,
    783.99, 880.00, 783.99, 659.25, 587.33, 523.25,
    440.00, 493.88, 523.25, 587.33, 523.25, 440.00,
  ];
  const BEAT = 620; // ms ต่อโน้ต

  function note(freq, time, dur, gain, type = 'sine') {
    const osc = ctxA.createOscillator();
    const g = ctxA.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(gain, time + 0.09);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    osc.connect(g).connect(master);
    osc.start(time);
    osc.stop(time + dur + 0.05);
  }

  function tick() {
    const t = ctxA.currentTime + 0.05;
    const f = MELODY[step % MELODY.length];
    note(f, t, 1.5, 0.13, 'sine');            // ทำนองหลัก
    note(f * 2, t, 0.9, 0.035, 'triangle');   // ประกายเบา ๆ
    if (step % 4 === 0) note(f / 2, t, 2.2, 0.07, 'sine'); // เบสนุ่ม
    step++;
  }

  function start() {
    if (!ctxA) {
      ctxA = new (window.AudioContext || window.webkitAudioContext)();
      master = ctxA.createGain();
      master.gain.value = 0;
      master.connect(ctxA.destination);
    }
    ctxA.resume();
    master.gain.cancelScheduledValues(ctxA.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctxA.currentTime);
    master.gain.linearRampToValueAtTime(0.5, ctxA.currentTime + 1.2); // fade in
    tick();
    timer = setInterval(tick, BEAT);
    playing = true;
  }

  function stop() {
    if (!ctxA) return;
    master.gain.cancelScheduledValues(ctxA.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctxA.currentTime);
    master.gain.linearRampToValueAtTime(0.0001, ctxA.currentTime + 0.6); // fade out
    clearInterval(timer);
    timer = null;
    playing = false;
  }

  return {
    toggle() { playing ? stop() : start(); return playing; },
    get playing() { return playing; },
    startIfSilent() { if (!playing) start(); return playing; },
  };
})();

/* ============================================================
   3) เรนเดอร์เนื้อหาจาก CARD
   ============================================================ */
function renderContent() {
  $('#heroTitle').textContent = CARD.hero.title;
  $('#heroSub').textContent = CARD.hero.subtitle;
  $('#openBtn').textContent = CARD.hero.button;
  $('#letterSalutation').textContent = CARD.letter.salutation;
  $('#letterSign').textContent = CARD.letter.signature;

  const body = $('#letterBody');
  body.innerHTML = '';
  CARD.letter.lines.forEach((text) => {
    const p = document.createElement('p');
    p.className = 'letter-line' + (text === '' ? ' is-gap' : '');
    p.textContent = text;
    body.appendChild(p);
  });

  const wrap = $('#polaroids');
  wrap.innerHTML = '';
  CARD.photos.forEach((photo) => {
    const fig = document.createElement('figure');
    fig.className = 'polaroid';
    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = photo.caption;
    img.loading = 'lazy';
    img.decoding = 'async';
    const cap = document.createElement('figcaption');
    cap.textContent = photo.caption;
    fig.append(img, cap);
    wrap.appendChild(fig);
  });
}

/* ============================================================
   4) ลำดับการเปิดการ์ด
   ============================================================ */
let heartLoop = null;

async function revealLetter() {
  const lines = document.querySelectorAll('.letter-line');
  const gap = REDUCED ? 60 : CARD.timing.lineDelay;

  for (const line of lines) {
    line.classList.add('is-shown');
    await sleep(line.classList.contains('is-gap') ? gap * 0.35 : gap);
  }

  $('#letterSign').classList.add('is-shown');
  await sleep(REDUCED ? 60 : 500);
  document.querySelectorAll('.polaroid').forEach((el, i) => {
    setTimeout(() => el.classList.add('is-shown'), i * 220);
  });
}

async function openCard() {
  const btn = $('#openBtn');
  btn.disabled = true;

  // เพลงเริ่มเล่นตอนกดปุ่ม (ต้องมี gesture ของผู้ใช้ก่อน)
  Music.startIfSilent();
  syncMusicBtn();

  // 1. หน้าแรกจางออก + ซองจดหมายโผล่
  $('#hero').classList.remove('is-active');
  const scene = $('#envScene');
  scene.classList.add('is-on');
  scene.setAttribute('aria-hidden', 'false');

  await sleep(REDUCED ? 100 : 620);

  // 2. ฝาซองเปิด + จดหมายเลื่อนขึ้น
  $('#envelope').classList.add('is-open');
  await sleep(REDUCED ? 100 : CARD.timing.envelopeOpen + 350);

  // 3. จดหมายลอยเข้าหาจอ
  $('#envelope').classList.add('is-fly');
  await sleep(REDUCED ? 80 : CARD.timing.envelopeFly * 0.7);

  // 4. โชว์การ์ด + confetti
  scene.classList.remove('is-on');
  scene.setAttribute('aria-hidden', 'true');
  $('#card').classList.add('is-active');
  FX.confetti();
  FX.setAmbient(0.09);

  // หัวใจเล็ก ๆ ลอยขึ้นรอบ ๆ การ์ด
  if (!heartLoop && !REDUCED) heartLoop = setInterval(FX.floatUpHeart, 850);

  await sleep(500);
  revealLetter();
}

function replay() {
  $('#card').classList.remove('is-active');
  document.querySelectorAll('.letter-line, .letter-sign, .polaroid')
    .forEach((el) => el.classList.remove('is-shown'));

  const env = $('#envelope');
  env.classList.remove('is-open', 'is-fly');

  setTimeout(() => {
    $('#hero').classList.add('is-active');
    $('#openBtn').disabled = false;
    FX.setAmbient(REDUCED ? 0.012 : 0.05);
    if (heartLoop) { clearInterval(heartLoop); heartLoop = null; }
  }, 700);
}

/* ============================================================
   5) ลูกเล่นเล็ก ๆ
   ============================================================ */
let toastTimer = null;
function showToast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-on'), 2600);
}

function hugMom() {
  const btn = $('#hugBtn');
  const r = btn.getBoundingClientRect();
  FX.burstHearts(r.left + r.width / 2, r.top + r.height / 2, 26);
  FX.confetti(40);
  showToast(CARD.hugMessage);
}

function syncMusicBtn() {
  const btn = $('#musicBtn');
  const on = Music.playing;
  btn.setAttribute('aria-pressed', String(on));
  btn.setAttribute('aria-label', on ? 'ปิดเพลงประกอบ' : 'เปิดเพลงประกอบ');
  btn.querySelector('.music-icon').textContent = on ? '🎶' : '🎵';
  btn.querySelector('.music-label').textContent = on ? 'ปิดเพลง' : 'เปิดเพลง';
}

/* ============================================================
   6) ผูก event
   ============================================================ */
renderContent();

$('#openBtn').addEventListener('click', openCard);
$('#hugBtn').addEventListener('click', hugMom);
$('#replayBtn').addEventListener('click', replay);
$('#musicBtn').addEventListener('click', () => { Music.toggle(); syncMusicBtn(); });

// แตะที่ไหนก็ได้ → หัวใจกระจาย
document.addEventListener('pointerdown', (e) => {
  if (e.target.closest('#musicBtn')) return;
  FX.burstHearts(e.clientX, e.clientY, e.target.closest('.btn') ? 18 : 10);
}, { passive: true });

// หยุด heart loop ตอนสลับแท็บ เพื่อประหยัดแบต
document.addEventListener('visibilitychange', () => {
  if (document.hidden && heartLoop) { clearInterval(heartLoop); heartLoop = null; }
  else if (!document.hidden && $('#card').classList.contains('is-active') && !heartLoop && !REDUCED) {
    heartLoop = setInterval(FX.floatUpHeart, 850);
  }
});
