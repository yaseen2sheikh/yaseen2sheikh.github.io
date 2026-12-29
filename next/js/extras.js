/* small behaviours shared by every version of the home page */
(() => {
  /* 12: a click on any email link copies the address */
  const note = document.createElement("div"); note.className = "copied-note"; note.setAttribute("role", "status"); document.body.appendChild(note); let nt = 0;
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href^="mailto:"]'); if (!a || !navigator.clipboard) return;
    const mail = a.getAttribute("href").slice(7).split("?")[0]; e.preventDefault();
    navigator.clipboard.writeText(mail).then(() => { note.textContent = "Email copied: " + mail; note.classList.add("on"); clearTimeout(nt); nt = setTimeout(() => note.classList.remove("on"), 2200); }, () => { location.href = a.href; });
  });
  /* 10: the Slack wall drifts by itself, and can be dragged, swiped or scrolled sideways */
  const wall = document.querySelector(".wall"), track = wall && wall.querySelector(".track");
  if (wall && track) {
    let hold = 0, drag = null, vis = false; const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const half = () => track.scrollWidth / 2, wrap = () => { const h = half(); if (wall.scrollLeft >= h) wall.scrollLeft -= h; else if (wall.scrollLeft <= 0) wall.scrollLeft += h; };
    const pause = (ms) => { hold = performance.now() + ms; };
    wall.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return pause(4000); drag = { x: e.clientX, s: wall.scrollLeft, moved: false }; wall.classList.add("drag"); });
    addEventListener("pointermove", (e) => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 4) drag.moved = true; wall.scrollLeft = drag.s - dx; wrap(); drag.s = wall.scrollLeft + dx; pause(2500); });
    addEventListener("pointerup", () => { if (drag) { wall.classList.remove("drag"); drag = null; } });
    wall.addEventListener("wheel", (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) { wall.scrollLeft += e.deltaX || e.deltaY; wrap(); pause(2500); e.preventDefault(); } }, { passive: false });
    wall.addEventListener("touchstart", () => pause(4000), { passive: true }); wall.addEventListener("scroll", wrap, { passive: true });
    wall.addEventListener("mouseenter", () => pause(1e9)); wall.addEventListener("mouseleave", () => pause(600));
    new IntersectionObserver(([en]) => { vis = en.isIntersecting; }).observe(wall);
    let last = 0; const step = (now) => { const dt = Math.min(50, now - last); last = now; if (vis && !reduce && !drag && now > hold) { wall.scrollLeft += dt * 0.035; wrap(); } requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
})();
