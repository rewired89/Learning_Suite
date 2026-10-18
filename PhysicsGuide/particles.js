/* Starfield background for PhysicsGuide: twinkling stars, slow parallax drift, rare shooting stars. */
(function () {
  'use strict';
  const cv = document.getElementById('starCanvas');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const cs = getComputedStyle(document.documentElement);
  const c1 = cs.getPropertyValue('--accent').trim() || '#3b82f6';
  const c2 = cs.getPropertyValue('--accent2').trim() || '#22d3ee';
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, H = 0, stars = [], shoot = null, raf = 0, t = 0;

  function size() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(220, Math.round(W * H / 6500));
    stars = [];
    for (let i = 0; i < n; i++) {
      const z = Math.random();
      stars.push({ x: Math.random() * W, y: Math.random() * H, z: z, r: 0.4 + z * 1.4, tw: Math.random() * 6.28, sp: 0.04 + z * 0.22, c: Math.random() < 0.25 ? c2 : (Math.random() < 0.3 ? c1 : '#ffffff') });
    }
  }
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      ctx.globalAlpha = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * (0.6 + s.z) + s.tw));
      ctx.fillStyle = s.c;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.2832); ctx.fill();
    }
    if (shoot) {
      const g = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.vx * 8, shoot.y - shoot.vy * 8);
      g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.globalAlpha = Math.min(1, shoot.life);
      ctx.strokeStyle = g; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(shoot.x, shoot.y); ctx.lineTo(shoot.x - shoot.vx * 8, shoot.y - shoot.vy * 8); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  function frame() {
    t += 0.016;
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.x -= s.sp; if (s.x < -2) { s.x = W + 2; s.y = Math.random() * H; }
    }
    if (shoot) {
      shoot.x += shoot.vx; shoot.y += shoot.vy; shoot.life -= 0.02;
      if (shoot.life <= 0) shoot = null;
    } else if (Math.random() < 0.0025) {
      shoot = { x: Math.random() * W * 0.8 + W * 0.2, y: Math.random() * H * 0.4, vx: -7 - Math.random() * 4, vy: 3 + Math.random() * 2, life: 1.2 };
    }
    draw();
    raf = requestAnimationFrame(frame);
  }
  size();
  window.addEventListener('resize', () => { size(); if (reduce) draw(); });
  if (reduce) { draw(); return; }
  document.addEventListener('visibilitychange', () => {
    cancelAnimationFrame(raf);
    if (!document.hidden) raf = requestAnimationFrame(frame);
  });
  raf = requestAnimationFrame(frame);
})();
