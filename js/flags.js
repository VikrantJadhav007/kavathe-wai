/*! © 2026 Vikrant Kalyan Jadhav — क्रांतिकारकांचे गाव कवठे. All rights reserved / सर्व हक्क राखीव. */
/* The flags in the home page picture wave in the wind. Each <svg class="jhenda" data-size="width height"> gets its cloth here.
   They carry the charkha: that was the flag of 1942 (the Ashoka Chakra replaced it on 22 July 1947).
   Only flags that are on the screen move; with "reduce motion" the cloth is drawn once and stays still. */
(() => {
  const NS = "http://www.w3.org/2000/svg", r1 = n => Math.round(n * 10) / 10;
  const cloth = (svg, i) => {
    const [L, H] = svg.dataset.size.split(" ").map(Number), N = L > 150 ? 7 : 4;
    svg.setAttribute("viewBox", `-3 ${r1(-H * .3)} ${r1(L * 1.06)} ${r1(H * 1.7)}`);
    const add = (tag, a) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); svg.append(e); return e; };
    const bands = ["#F28A1E", "#FBF8EF", "#1C8A4B"].map(fill => add("path", { fill }));
    const folds = [0, 1].map(() => add("path", { fill: "#0A1030", opacity: ".15" }));
    const r = H * .125, spokes = [0, 45, 90, 135].map(a => { const x = Math.cos(a * Math.PI / 180) * r, y = Math.sin(a * Math.PI / 180) * r; return `M${r1(-x)} ${r1(-y)}L${r1(x)} ${r1(y)}`; }).join("");
    const wheel = add("path", { fill: "none", stroke: "#1B2A6B", "stroke-width": r1(Math.max(.9, r * .13)),
      d: `M${r1(-r)} 0a${r1(r)} ${r1(r)} 0 1 0 ${r1(2 * r)} 0a${r1(r)} ${r1(r)} 0 1 0 ${r1(-2 * r)} 0${spokes}M${r1(-r * 1.1)} ${r1(r * 1.16)}H${r1(r * 2.1)}M${r1(r * 1.8)} ${r1(r * 1.16)}V${r1(-r * .1)}L0 ${r1(-r)}` });

    return t => {
      t += i * 1.7;
      const A = H * (.1 + .025 * Math.sin(t * .31));
      const at = (u, v) => { const w = 6.6 * u - t + v * .35;   // u: along the cloth, v: from top to bottom
        return [L * u * (1 - .02 * Math.cos(w)) - v * H * .05 * u, v * H + A * u ** .8 * (Math.sin(w) + .35 * Math.sin(1.7 * w + 1)) + H * .1 * u * u]; };
      // smooth line through the points at height v, from a to b
      const line = (v, a, b) => { const q = []; for (let k = 0; k <= N; k++) q.push(at(a + (b - a) * k / N, v)); let d = "";
        for (let k = 0; k < N; k++) { const p0 = q[k - 1] || q[k], p1 = q[k], p2 = q[k + 1], p3 = q[k + 2] || p2;
          d += `C${r1(p1[0] + (p2[0] - p0[0]) / 6)} ${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)} ${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${r1(p2[0])} ${r1(p2[1])}`; }
        return [`${r1(q[0][0])} ${r1(q[0][1])}`, d]; };
      const strip = (v0, v1, a, b, lean = 0) => { const top = line(v0, a, b), low = line(v1, b + lean, a + lean); return `M${top[0]}${top[1]}L${low[0]}${low[1]}Z`; };
      bands.forEach((p, k) => p.setAttribute("d", strip(k / 3, (k + 1) / 3, 0, 1)));
      folds.forEach((p, k) => { const u = (t / 6.6 + k * .952 + .1) % 1.904, a = Math.max(0, u - .07), b = Math.min(.95, u + .07); p.setAttribute("d", b > a ? strip(0, 1, a, b, .05) : ""); });
      const m = at(.42, .5), n = at(.5, .5);
      wheel.setAttribute("transform", `translate(${r1(m[0])} ${r1(m[1])})rotate(${r1(Math.atan2(n[1] - m[1], n[0] - m[0]) * 57.3)})`);
    };
  };
  const flags = [...document.querySelectorAll(".jhenda")].map((svg, i) => ({ svg, draw: cloth(svg, i), on: true }));
  flags.forEach(f => f.draw(.6));
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let running = false, last = 0, gap = 32, level = 0, drawn = 0, from = 0;
  const step = now => {
    const seen = flags.filter((f, i) => f.on && (level < 2 || !i)); if (!seen.length || level > 2) { running = false; return; }
    if (now - last > gap) {
      if (now < 4000 || document.readyState !== "complete" || now - last > 500) { drawn = 0; from = now; }   // page still loading, or the flags have just come back
      last = now; drawn++; seen.forEach(f => f.draw(.6 + now / 420));
      // slow phone: wave half as often, then only the big flag, then stand still
      if (now - from > 2000) { if (drawn * gap < 1200) { level++; gap = 64; } drawn = 0; from = now; }
    }
    requestAnimationFrame(step);
  };
  const start = () => { if (!running && flags.length) { running = true; requestAnimationFrame(step); } };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => { es.forEach(e => { flags.find(f => f.svg === e.target).on = e.isIntersecting; }); start(); });
    flags.forEach(f => io.observe(f.svg));
  }
  start();
})();
