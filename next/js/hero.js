/* Portrait header: a curved row of work cards drifts behind him. Starts when <html> gets the class "hero-in". */
(() => {
  const ring = document.querySelector("[data-ring2]"), root = document.documentElement;
  if (!ring) return;
  const cards = [...ring.children], N = cards.length, STEP = 15, SPAN = N * STEP, MAX = 45, RAD = Math.PI / 180;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let off = 0, t0 = 0, last = 0, vis = true, raf = 0, W = 0, phone = false;
  const size = () => { W = ring.clientWidth; phone = W < 810; };
  function place(now) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
    const e = t0 ? Math.min(1, (now - t0) / 1100) : 0, spin = (1 - e) ** 3;       /* fast spin that settles into the drift */
    if (!reduce) off -= dt * (2.9 + 150 * spin);
    const half = W / 2, k = phone ? 1.9 : 1;
    for (let i = 0; i < N; i++) {
      let a = (((i * STEP + off) % SPAN) + SPAN) % SPAN; if (a > SPAN / 2) a -= SPAN;
      const c = cards[i];
      if (Math.abs(a) > 62) { c.style.visibility = "hidden"; continue; }
      const u = Math.tan(a * RAD) / Math.tan(MAX * RAD), s = 1 + 1.2 * u * u;
      c.style.visibility = "visible"; c.style.zIndex = Math.round(s * 10);
      c.style.transform = `translate3d(${(u * half * 1.02 * k).toFixed(1)}px,0,0) perspective(900px) rotateY(${(-a * 0.85).toFixed(2)}deg) scale(${s.toFixed(3)})`;
    }
    if (vis && (!reduce || e < 1)) raf = requestAnimationFrame(place);
  }
  const start = () => { if (t0) return; t0 = performance.now(); last = t0; ring.classList.add("on"); cancelAnimationFrame(raf); raf = requestAnimationFrame(place); };
  size(); addEventListener("resize", () => { size(); if (reduce) place(performance.now()); });
  place(performance.now());
  new IntersectionObserver(([en]) => { vis = en.isIntersecting; if (vis && t0) { last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(place); } }).observe(ring.parentElement);
  if (root.classList.contains("hero-in")) start();
  else new MutationObserver((_, o) => { if (root.classList.contains("hero-in")) { o.disconnect(); start(); } }).observe(root, { attributes: true, attributeFilter: ["class"] });
})();
