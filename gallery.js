/* Click any picture in a .gallery to see it large.
   ← → keys (or the buttons) move between pictures, Esc closes.
   Used by bag.html and projects.html. You shouldn't need to edit this. */

(function () {
  const items = Array.from(document.querySelectorAll(".gallery .g-item"));
  if (!items.length) return;

  const v = document.createElement("div");
  v.className = "viewer";
  v.innerHTML =
    '<div class="viewer-bar"><span class="v-count"></span><button class="v-close">close</button></div>' +
    '<div class="viewer-stage"><img alt=""></div>' +
    '<div class="viewer-bar"><span class="v-cap"></span>' +
    '<span><button class="v-prev">← prev</button>&nbsp;&nbsp;&nbsp;&nbsp;<button class="v-next">next →</button></span></div>';
  document.body.appendChild(v);

  const img = v.querySelector("img");
  const count = v.querySelector(".v-count");
  const cap = v.querySelector(".v-cap");
  let i = 0;

  function show(n) {
    i = (n + items.length) % items.length;
    const a = items[i];
    img.src = a.getAttribute("href");
    img.alt = a.querySelector("img").alt;
    count.textContent = String(i + 1).padStart(2, "0") + " / " + String(items.length).padStart(2, "0");
    const c = a.querySelector(".g-cap");
    cap.textContent = c
      ? Array.from(c.children).map((s) => s.textContent.trim()).filter(Boolean).join("   ·   ")
      : "";
  }
  function open(n) {
    show(n);
    v.classList.add("open");
    document.body.classList.add("viewing");
  }
  function close() {
    v.classList.remove("open");
    document.body.classList.remove("viewing");
    img.removeAttribute("src");
  }

  items.forEach((a, n) => a.addEventListener("click", (e) => { e.preventDefault(); open(n); }));
  v.querySelector(".v-close").onclick = close;
  v.querySelector(".v-prev").onclick = () => show(i - 1);
  v.querySelector(".v-next").onclick = () => show(i + 1);
  v.querySelector(".viewer-stage").addEventListener("click", (e) => { if (e.target !== img) close(); });

  document.addEventListener("keydown", (e) => {
    if (!v.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });

  // swipe left / right on phones
  let sx = null;
  v.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
  v.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1));
    sx = null;
  });
})();
