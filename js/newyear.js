/*! © 2026 Vikrant Kalyan Jadhav — क्रांतिकारकांचे गाव कवठे. All rights reserved / सर्व हक्क राखीव. */
/* New Year 2027 wishes with fireworks. Shown on 1 January 2027 only (India time); it goes away by itself at midnight.
   1. a full-screen greeting, once per phone, closes by itself or at a tap (not when a link opens a part of the page);
   2. a band under the top picture for the whole day.
   Everything for it is in this file: to remove it, delete the file and its <script> line in index.html. */
(() => {
  const DAY = "2027-01-01", END = Date.parse("2027-01-02T00:00:00+05:30");
  const today = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10) === DAY;
  if (!today()) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TX = {
    mr: { y: "२०२७", h: "नववर्षाच्या हार्दिक शुभेच्छा!", p: "सर्व कवठेकरांना हे वर्ष सुख, समृद्धी आणि उत्तम आरोग्याचे जावो.", v: "क्रांतिकारकांचे गाव कवठे", s: "WhatsApp वर शुभेच्छा द्या", c: "बंद करा" },
    en: { y: "2027", h: "Happy New Year!", p: "Wishing everyone in Kavathe a year of happiness, prosperity and good health.", v: "Kavathe, Village of Revolutionaries", s: "Send wishes on WhatsApp", c: "Close" }
  };
  const tx = () => TX[document.documentElement.lang === "en" ? "en" : "mr"];

  const css = document.createElement("style");
  css.textContent = `
.ny { position: relative; overflow: hidden; isolation: isolate; color: #fff; text-align: center; background: radial-gradient(120% 90% at 50% 110%, #2B3C9C 0, #141D55 45%, #090D2B 100%); }
.ny canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: -1; pointer-events: none; }
.ny-y { display: block; font: 800 clamp(4.2rem, 17vw, 9rem)/1.05 var(--head); color: #FFC94D; text-shadow: 0 0 34px rgba(255, 170, 40, .55); }
.ny-h { margin: 0; font: 800 clamp(1.55rem, 5.6vw, 3rem)/1.3 var(--head); color: #fff; text-wrap: balance; text-shadow: 0 2px 10px #090D2B, 0 0 3px #090D2B; }
.ny-p { margin: .6rem auto 0; max-width: 34ch; font-size: clamp(1rem, 2.6vw, 1.2rem); line-height: 1.6; color: #EEF0FF; text-wrap: balance; text-shadow: 0 1px 6px #090D2B, 0 0 2px #090D2B; }
.ny-v { margin: .7rem 0 0; font-weight: 700; color: #FFC94D; text-shadow: 0 1px 6px #090D2B; }
.ny-band { padding: 2.6rem 1rem 2.4rem; }
.ny-band .ny-y { font-size: clamp(3.4rem, 11vw, 6rem); }
.ny-band .btn { margin-top: 1.1rem; }
.ny-full { position: fixed; inset: 0; z-index: 240; display: grid; place-content: center; padding: 1.2rem; transition: opacity .6s; }
.ny-full.out { opacity: 0; pointer-events: none; }
.ny-x { position: absolute; top: max(14px, env(safe-area-inset-top)); right: 14px; min-height: 44px; padding: .4rem 1.1rem; border: 2px solid rgba(255,255,255,.7); border-radius: 6px; background: rgba(9, 13, 43, .7); color: #fff; font: 700 1rem "Mukta", sans-serif; cursor: pointer; }
.ny-full > div { animation: nyIn .9s cubic-bezier(.2, .9, .3, 1) both; }
@keyframes nyIn { from { opacity: 0; transform: translateY(24px) scale(.94); } }
@media (prefers-reduced-motion: reduce) { .ny-full, .ny-full > div { transition: none; animation: none; } }`;
  document.head.append(css);

  const COLORS = ["#FF9F2E", "#FFFFFF", "#35C46E", "#FFC94D", "#FF5E6C", "#7FA8FF"];
  // draws on a canvas while it is on the screen and the page is in front
  function fireworks(cv) {
    const c = cv.getContext("2d"); let W = 0, H = 0, raf = 0, on = false, last = 0, next = 0, fade = 0; let up = [], bits = [];
    const size = () => { const d = Math.min(devicePixelRatio || 1, 1.5); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); };
    const rnd = (a, b) => a + Math.random() * (b - a);
    const burst = (x, y, col) => {
      const small = W < 640, n = small ? 46 : 68, R = Math.min(W, H) * rnd(.55, .85) * (small && H > W ? 1.5 : 1), ring = Math.random() < .3, col2 = Math.random() < .5 ? "#FFFFFF" : col;
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + rnd(-.05, .05), v = R * (ring ? rnd(.92, 1) : Math.sqrt(Math.random()));
        bits.push({ x, y, px: x, py: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, life: rnd(1, 1.9), col: i % 3 ? col : col2 }); }
    };
    const shoot = () => { const side = Math.random() < .5 ? rnd(.08, .36) : rnd(.64, .92); up.push({ x: W * side, y: H + 5, py: H + 5, to: H * rnd(.12, .42), vy: -H * rnd(.85, 1.1), col: COLORS[Math.floor(Math.random() * COLORS.length)] }); };
    const line = (x1, y1, x2, y2, col, w, a) => { c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
    const step = (now) => {
      raf = 0; if (!on) return; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
      fade += dt; if (fade > .045) { c.globalCompositeOperation = "destination-out"; c.globalAlpha = 1 - Math.pow(.0008, fade); c.fillStyle = "#000"; c.fillRect(0, 0, W, H); fade = 0; }   // in bigger steps: tiny ones leave faint lines
      c.globalCompositeOperation = "lighter"; c.lineCap = "round";
      if (now > next && bits.length < 420) { shoot(); if (Math.random() < .35) shoot(); next = now + rnd(450, 1000); }
      up = up.filter(r => { r.py = r.y; r.y += r.vy * dt; line(r.x, r.py, r.x, r.y, "#FFD98A", 2.4, .9); if (r.y > r.to) return true; burst(r.x, r.y, r.col); return false; });
      const drag = Math.pow(.16, dt);
      bits = bits.filter(b => { b.t += dt; if (b.t > b.life) return false; b.px = b.x; b.py = b.y; b.vx *= drag; b.vy = b.vy * drag + 46 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
        line(b.px, b.py, b.x, b.y, b.col, 2.2, Math.max(0, 1 - b.t / b.life)); return true; });
      c.globalAlpha = 1; raf = requestAnimationFrame(step);
    };
    const set = (v) => { on = v; if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
    let seen = false; const sync = () => set(seen && !document.hidden);
    size();
    if (calm) { c.lineCap = "round"; [[.16, .34, 0], [.84, .3, 2], [.3, .2, 3]].forEach(([x, y, k]) => { for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283, r = Math.min(W, H) * (i % 2 ? .2 : .13); line(W * x + Math.cos(a) * r * .45, H * y + Math.sin(a) * r * .45, W * x + Math.cos(a) * r, H * y + Math.sin(a) * r, COLORS[k], 2, .8); } }); return () => {}; }
    const io = new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; sync(); }); io.observe(cv);
    const ro = new ResizeObserver(() => { if (cv.clientWidth !== W || cv.clientHeight !== H) size(); }); ro.observe(cv);
    document.addEventListener("visibilitychange", sync);
    return () => { set(false); io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }

  const words = `<span class="ny-y" data-ny="y"></span><h2 class="ny-h" data-ny="h"></h2><p class="ny-p" data-ny="p"></p>`;
  const band = document.createElement("section"); band.className = "ny ny-band"; band.id = "newyear";
  band.innerHTML = `<canvas aria-hidden="true"></canvas>${words}<a class="btn btn-wa" target="_blank" rel="noopener">🟢 <span data-ny="s"></span></a>`;
  document.querySelector(".ticker").before(band);
  let full = null, stopFull = () => {};
  const fill = () => {
    const T = tx(); document.querySelectorAll("[data-ny]").forEach(e => { e.textContent = T[e.dataset.ny]; });
    band.querySelector("a").href = "https://wa.me/?text=" + encodeURIComponent(`🎆 *${T.y}* 🎆\n*${T.h}*\n${T.p}\n\n🚩 ${T.v}\n${CONFIG.siteUrl}`);
  };
  const close = () => { if (!full) return; const f = full; full = null; removeEventListener("keydown", key); f.classList.add("out"); setTimeout(() => { stopFull(); f.remove(); }, calm ? 0 : 650); };
  const key = (e) => { if (e.key === "Escape") close(); };
  let done = false; try { done = !!localStorage.getItem("ny-2027"); } catch {}
  if (!done && !location.hash) {
    full = document.createElement("div"); full.className = "ny ny-full"; full.setAttribute("role", "dialog"); full.setAttribute("aria-label", tx().h);
    full.innerHTML = `<canvas aria-hidden="true"></canvas><div>${words}<p class="ny-v" data-ny="v"></p></div><button type="button" class="ny-x">✕ <span data-ny="c"></span></button>`;
    document.body.append(full); full.addEventListener("click", close); addEventListener("keydown", key);
    try { localStorage.setItem("ny-2027", "1"); } catch {}
    setTimeout(close, 9000);
  }
  fill(); new MutationObserver(fill).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  const stopBand = fireworks(band.querySelector("canvas")); if (full) stopFull = fireworks(full.querySelector("canvas"));
  // a page left open: gone at midnight, also when the phone wakes up later
  const over = () => { if (Date.now() < END) return; close(); stopBand(); band.remove(); clearInterval(tm); document.removeEventListener("visibilitychange", over); };
  const tm = setInterval(over, 20000); document.addEventListener("visibilitychange", over);
})();
