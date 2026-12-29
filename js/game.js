/* Build the film: catch the falling pieces for 20 seconds. Starts only when Play is pressed. */
(() => {
  const box = document.querySelector("[data-game]");
  if (!box) return;
  const cv = box.querySelector("canvas"), ctx = cv.getContext("2d"), over = box.querySelector(".gm-over");
  const tEl = over.querySelector("h3"), pEl = over.querySelector("p"), go = over.querySelector("[data-gm-go]"), cta = over.querySelector("[data-gm-cta]");
  const NOTES = ["Idea", "Script", "Storyboard", "Styleframe", "Type", "Colour", "Keyframes", "Easing", "Camera", "Transition", "Sound design", "Music", "Grade", "Timing", "Logo reveal", "Render"];
  const GOAL = 20, LIME = "#c6ff3a", font = getComputedStyle(document.body).fontFamily;
  let W = 0, H = 0, dpr = 1, state = "idle", t = 0, last = 0, raf = 0, px = 0, tx = 0, chips = [], next = 0, round = 1, keys = 0, vis = false, hitBy = "", best = 0, deck = [], got = 0, made = 0, pops = [];
  const size = () => { dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; if (state !== "play") { px = tx = W / 2; draw(); } };
  const tc = (s) => "00:" + String(Math.floor(s)).padStart(2, "0") + ":" + String(Math.floor((s % 1) * 24)).padStart(2, "0");
  const pick = () => { if (!deck.length) deck = NOTES.slice().sort(() => Math.random() - 0.5); return deck.pop(); };
  const spawn = () => {
    const text = pick(), fs = W < 520 ? 12 : 14; ctx.font = `500 ${fs}px ${font}`;
    const w = ctx.measureText(text).width + 30, k = t / GOAL;
    made++; chips.push({ text, w, h: fs + 20, fs, x: 8 + Math.random() * Math.max(1, W - w - 16), y: -44, v: (H / 2.6) * (0.75 + k * 0.85) * (0.85 + Math.random() * 0.3), r: (Math.random() - 0.5) * 0.12 });
  };
  const py = () => H - (W < 520 ? 54 : 64);
  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(255,255,255,.07)"; ctx.lineWidth = 1; ctx.beginPath();
    for (let x = (W / 2) % 40; x < W; x += 40) { ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, H); }
    for (let y = 0; y < H; y += 40) { ctx.moveTo(0, y + .5); ctx.lineTo(W, y + .5); }
    ctx.stroke();
    chips.forEach((c) => {
      ctx.save(); ctx.translate(c.x + c.w / 2, c.y + c.h / 2); ctx.rotate(c.r);
      ctx.fillStyle = "#151515"; ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(-c.w / 2, -c.h / 2, c.w, c.h, c.h / 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.font = `500 ${c.fs}px ${font}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(c.text, 0, 1); ctx.restore();
    });
    const y = py(), s = 15, lean = Math.max(-0.5, Math.min(0.5, (tx - px) / 90));
    ctx.save(); ctx.translate(px, y); ctx.rotate(Math.PI / 4 + lean); ctx.fillStyle = LIME; ctx.beginPath(); ctx.roundRect(-s, -s, s * 2, s * 2, 4); ctx.fill(); ctx.restore();
    pops = pops.filter((p) => p.a > 0); pops.forEach((p) => { p.a -= .035; p.y -= 1.1; ctx.globalAlpha = Math.max(0, p.a); ctx.fillStyle = LIME; ctx.font = `600 ${W < 520 ? 12 : 14}px ${font}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("+ " + p.text, p.x, p.y); ctx.globalAlpha = 1; });
    ctx.fillStyle = "rgba(255,255,255,.14)"; ctx.fillRect(0, H - 3, W, 3); ctx.fillStyle = LIME; ctx.fillRect(0, H - 3, W * Math.min(1, t / GOAL), 3);
    ctx.fillStyle = "#fff"; ctx.font = `500 12px ${font}`; ctx.textBaseline = "top"; ctx.textAlign = "left"; ctx.fillText(tc(Math.min(t, GOAL)) + "  /  " + tc(GOAL), 14, 14);
    ctx.textAlign = "right"; ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillText("CAUGHT " + String(got).padStart(2, "0") + (best ? "   BEST " + String(best).padStart(2, "0") : ""), W - 14, 14);
  }
  const show = (title, text, btn, win) => { tEl.textContent = title; pEl.textContent = text; go.textContent = btn; cta.hidden = !win; over.hidden = false; box.classList.remove("on"); };
  const end = () => {
    state = "won"; cancelAnimationFrame(raf); best = Math.max(best, got); draw();
    show("That's a wrap.", "You caught " + got + " of " + made + " pieces. Let's build a real one together.", "Play again", true);
    round++;
  };
  function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
    if (keys) tx = Math.max(18, Math.min(W - 18, tx + keys * W * 0.9 * dt));
    px += (tx - px) * Math.min(1, dt * 16);
    if (t >= next) { spawn(); next = t + Math.max(0.3, 0.78 - t * 0.026) * (W < 520 ? 1.25 : 1); }
    const y = py();
    for (const c of chips) {
      c.y += c.v * dt;
      if (!c.hit && c.y + c.h > y - 13 && c.y < y + 13 && px > c.x - 12 && px < c.x + c.w + 12) { c.hit = true; got++; pops.push({ text: c.text, x: c.x + c.w / 2, y: c.y, a: 1 }); }
    }
    chips = chips.filter((c) => c.y < H + 40 && !c.hit);
    if (t >= GOAL) return end();
    draw(); raf = requestAnimationFrame(tick);
  }
  const start = () => { chips = []; pops = []; got = 0; made = 0; t = 0; next = 0.35; hitBy = ""; state = "play"; over.hidden = true; box.classList.add("on"); px = tx = W / 2; last = performance.now(); raf = requestAnimationFrame(tick); cv.focus({ preventScroll: true }); };
  const pause = () => { if (state === "play") { cancelAnimationFrame(raf); state = "idle"; chips = []; t = 0; draw(); show("Build the film", "Paused. Catch every piece in 20 seconds.", "Play", false); } };
  const move = (e) => { const r = cv.getBoundingClientRect(); tx = Math.max(18, Math.min(W - 18, e.clientX - r.left)); };
  cv.addEventListener("pointermove", move); cv.addEventListener("pointerdown", move);
  addEventListener("keydown", (e) => { if (state !== "play") return; if (e.key === "ArrowLeft" || e.key === "a") { keys = -1; e.preventDefault(); } if (e.key === "ArrowRight" || e.key === "d") { keys = 1; e.preventDefault(); } if (e.key === "Escape") pause(); });
  addEventListener("keyup", (e) => { if (["ArrowLeft", "ArrowRight", "a", "d"].includes(e.key)) keys = 0; });
  go.addEventListener("click", start);
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (!vis) pause(); }, { threshold: 0.25 }).observe(box);
  document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
  new ResizeObserver(size).observe(cv); size();
})();
