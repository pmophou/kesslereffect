/* main.js — languages, scroll storytelling, counters, slider, feedback. */

/* ============ SETTINGS ============ */
/* Feedback counter. Leave null to hide the number. Put a REAL number here
   (for example from your school survey) and it is shown under the buttons,
   plus the votes made on this device. */
// shared "useful" counter, stored in Supabase (table yes_votes; see the SQL in the project notes).
// The publishable key is public by design: it can only read the total and add one vote.
const COUNTER = { url: "https://cznfsguhadaljlylrfae.supabase.co/rest/v1/rpc/", key: "sb_publishable_7zjPnBwYiEoJd8zf_IzRSg_5C1lEWuV" };
let usefulCount = null;   // unknown until Supabase answers; hidden if it never does

/* ============ 1. LANGUAGES ============ */
/* Each language has its own page (/fr/, /en/, /de/), built by tools/build.py with the text
   already written in. Here we only remember the choice, so kesslereffect.org opens in it next time. */
const LANGS = ["fr", "en", "de"];
const lang = LANGS.includes(document.documentElement.lang) ? document.documentElement.lang : "fr";
function t(key) { const v = I18N[lang][key]; return v === undefined ? I18N.fr[key] : v; }
try { localStorage.setItem("od_lang", lang); } catch (e) {}

/* Changing language keeps the reader at the same place. The three pages have the same blocks in the
   same order (only the words differ), so we note which block is at the top of the screen and how far
   into it the reader is, then go back to that point on the new page. */
const placeMarks = () => [...document.querySelectorAll("[data-i18n], figure")].filter((el) => !el.closest("header") && el.getClientRects().length);   // hidden ones have no place
const PLACE_LINE = 120;   // just under the top bar
function savePlace() {
  const marks = placeMarks();
  let i = -1;
  marks.forEach((el, k) => { if (el.getBoundingClientRect().top <= PLACE_LINE) i = k; });
  if (i < 0) return sessionStorage.removeItem("od_place");
  const r = marks[i].getBoundingClientRect();
  sessionStorage.setItem("od_place", JSON.stringify({ i, f: r.height ? (PLACE_LINE - r.top) / r.height : 0 }));
}
function restorePlace(p) {
  const el = placeMarks()[p.i];
  if (!el) return;
  const r = el.getBoundingClientRect();
  window.scrollTo({ top: window.scrollY + r.top + p.f * r.height - PLACE_LINE, behavior: "instant" });
}
document.querySelectorAll("a[data-lang]").forEach((a) => {
  a.addEventListener("click", () => { try { localStorage.setItem("od_lang", a.dataset.lang); savePlace(); } catch (e) {} });
  // opened from the computer (file://): folders don't open by themselves, so point at index.html
  if (location.protocol === "file:") a.href = a.getAttribute("href") + "index.html";
});

/* phones: the sections stay in the bar; only the languages sit behind a small button */
(function () {
  const btn = document.getElementById("langBtn"), panel = document.getElementById("langPanel");
  if (!btn || !panel) return;
  const set = (open) => { panel.hidden = !open; btn.setAttribute("aria-expanded", open); };
  btn.addEventListener("click", (e) => { e.stopPropagation(); set(panel.hidden); });
  document.addEventListener("click", (e) => { if (!panel.hidden && !panel.contains(e.target)) set(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) { set(false); btn.focus(); } });
})();

const fmt = (n) => Math.round(n).toLocaleString(lang === "en" ? "en-US" : lang === "de" ? "de-DE" : "fr-FR");

/* ============ 2. SCROLL → BACKGROUND ============ */
/* The Earth never moves. Only the dark layer on top of it changes:
   first screen: Earth fully visible · Evolution: dimmed ·
   Causes → Solutions: black (the Earth is paused) · Outlook → end: dimmed again, very dark. */
const wide = () => window.innerWidth > 900;
const SPOT = () => wide() ? { camZ: 4.1, x: 1.15, y: 0 } : { camZ: 4.6, x: 0, y: 1.0 };

const shade = document.getElementById("sceneShade");
const topbar = document.getElementById("topbar");
const navLinks = [...document.querySelectorAll(".links a")];
const heroEl = document.querySelector(".hero");
const causesEl = document.getElementById("causes"), outlookEl = document.querySelector(".perspective");
let pauseTimer = null;

function onScroll() {
  topbar.classList.toggle("solid", window.scrollY > 40);
  const mid = window.innerHeight * 0.5;
  const reading = heroEl.getBoundingClientRect().bottom < window.innerHeight * 0.45;
  const black = causesEl.getBoundingClientRect().top < mid && outlookEl.getBoundingClientRect().top > mid;
  const outro = outlookEl.getBoundingClientRect().top <= mid;
  shade.classList.toggle("dim", reading && !black && !outro);
  shade.classList.toggle("black", black);
  shade.classList.toggle("deep", outro);
  if (window.Scene) {
    Object.assign(Scene.target, SPOT());
    // stop drawing the Earth once the black layer has fully faded in (1 s), restart right away when leaving
    clearTimeout(pauseTimer);
    if (black) pauseTimer = setTimeout(() => { Scene.paused = true; }, 1100);
    else Scene.paused = false;
  }

  // while the page glides to a clicked section, the bar stays on that section (no stop at the ones in between)
  if (navTarget) { navIdle(); return; }
  const ids = ["evolution", "causes", "consequences", "solutions"];
  let active = null;
  ids.forEach((id) => { if (document.getElementById(id).getBoundingClientRect().top < mid) active = id; });
  setActive(active);
}

/* one blue bar under the section links, which slides straight from one link to the other */
const ink = document.createElement("span");
ink.className = "nav-ink"; ink.setAttribute("aria-hidden", "true");
document.querySelector(".links").appendChild(ink);
let activeId, navTarget = null, navTimer = null;
function placeInk() {
  const a = navLinks.find((l) => l.getAttribute("href") === "#" + activeId);
  if (!a) { ink.style.opacity = 0; return; }
  const gap = wide() ? 4 : 0;
  ink.style.width = a.offsetWidth + "px";
  ink.style.transform = `translate(${a.offsetLeft}px, ${a.offsetTop + a.offsetHeight + gap}px)`;
  ink.style.opacity = 1;
}
function setActive(id) {
  if (id === activeId) return;
  activeId = id;
  navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
  placeInk();
}
// the glide is over once the page has not moved for 150 ms
function navIdle() { clearTimeout(navTimer); navTimer = setTimeout(() => { navTarget = null; onScroll(); }, 150); }
navLinks.forEach((a) => a.addEventListener("click", () => {
  navTarget = a.getAttribute("href").slice(1);
  setActive(navTarget);
  navIdle();
}));

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", () => { onScroll(); placeInk(); });
if (document.fonts) document.fonts.ready.then(placeInk);   // the link widths change once the font has loaded

/* Solutions: soft warm light each time you arrive at the chapter, then it fades slowly */
(function () {
  const glow = document.getElementById("warmGlow"), head = document.querySelector("#solutions .chapter-head");
  if (!glow || !head || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    glow.classList.remove("on"); void glow.offsetWidth; glow.classList.add("on");   // restart the fade
  }, { threshold: 0.6 }).observe(head);
})();

/* ============ 3. ANIMATED NUMBERS ============ */
const numObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    numObserver.unobserve(e.target);
    const el = e.target, target = +el.dataset.target, start = performance.now();
    (function tick(now) {
      const p = Math.min((now - start) / 1400, 1), eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  });
}, { threshold: 0.4 });
document.querySelectorAll(".number").forEach((el) => numObserver.observe(el));

/* ============ 5. CAUSES SLIDER (tabs + arrows + dots + swipe + keyboard) ============ */
(function () {
  const track = document.getElementById("sliderTrack");
  const slides = [...track.children];
  const tabs = [...document.querySelectorAll("#sliderTabs button")];
  const dotsWrap = document.getElementById("sliderDots");
  const dots = slides.map((_, i) => {
    const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", String(i + 1));
    b.addEventListener("click", () => go(i, true)); dotsWrap.appendChild(b); return b;
  });
  let index = 0;
  const counter = document.createElement("span");
  counter.className = "slide-count";
  dotsWrap.after(counter);
  const slider = document.getElementById("slider");
  const viewport = slider.querySelector(".slider-viewport");
  const fitHeight = () => { viewport.style.height = slides[index].offsetHeight + "px"; };
  const place = (extra) => {   // pixel position + translate3d: handled by the graphics chip, smoother on phones
    track.style.transform = `translate3d(${-index * viewport.clientWidth + (extra || 0)}px,0,0)`;
  };
  window.addEventListener("resize", () => { track.style.transition = "none"; place(); fitHeight(); requestAnimationFrame(() => track.style.transition = ""); });
  window.addEventListener("load", fitHeight);
  let heightTimer = null;
  function go(i, fromBottom) {
    index = (i + slides.length) % slides.length;
    counter.textContent = (index + 1) + " / " + slides.length;
    // box fits the current cause: grow right away, shrink only once the slide has finished moving
    clearTimeout(heightTimer);
    if (slides[index].offsetHeight >= viewport.offsetHeight) fitHeight();
    else heightTimer = setTimeout(fitHeight, 380);
    // clicked an arrow/dot under a long text: jump back to the start of the next cause
    if (fromBottom) {
      const top = slider.getBoundingClientRect().top;
      if (top < 0) window.scrollTo({ top: window.scrollY + top - 80, behavior: "smooth" });
    }
    place();
    dots.forEach((d, j) => d.classList.toggle("on", j === index));
    tabs.forEach((tb, j) => tb.setAttribute("aria-selected", j === index));
    slides.forEach((s, j) => s.setAttribute("aria-hidden", j !== index));
  }
  tabs.forEach((tb, i) => tb.addEventListener("click", () => go(i)));
  document.getElementById("prevSlide").addEventListener("click", () => go(index - 1, true));
  document.getElementById("nextSlide").addEventListener("click", () => go(index + 1, true));
  document.getElementById("slider").addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") go(index - 1);
    if (e.key === "ArrowRight") go(index + 1);
  });
  // swipe: the slide follows the finger (one update per screen frame), then glides to the next/previous cause
  let x0 = null, y0 = 0, t0 = 0, dx = 0, horizontal = null, raf = 0;
  track.addEventListener("touchstart", (e) => {
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = performance.now(); dx = 0; horizontal = null;
  }, { passive: true });
  track.addEventListener("touchmove", (e) => {
    if (x0 === null) return;
    dx = e.touches[0].clientX - x0;
    const dy = e.touches[0].clientY - y0;
    if (horizontal === null && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
      horizontal = Math.abs(dx) > Math.abs(dy);
      if (horizontal) track.classList.add("dragging");
    }
    if (!horizontal) return;                                     // vertical move: let the page scroll
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (x0 !== null) place(dx); });
  }, { passive: true });
  const release = () => {
    if (x0 === null) return;
    x0 = null; cancelAnimationFrame(raf); raf = 0;
    track.classList.remove("dragging");
    if (!horizontal) return;
    const fast = Math.abs(dx) / (performance.now() - t0) > 0.35;   // a quick flick counts even if short
    if (Math.abs(dx) > viewport.clientWidth * 0.18 || (fast && Math.abs(dx) > 25)) go(index + (dx < 0 ? 1 : -1));
    else go(index);                                              // small move: glide back
  };
  track.addEventListener("touchend", release);
  track.addEventListener("touchcancel", release);
  go(0);
})();

/* ============ 6. FEEDBACK ============ */
const fbActions = document.getElementById("fbActions"), fbThanks = document.getElementById("fbThanks"), fbCount = document.getElementById("fbCount");
function counterCall(fn) {
  return fetch(COUNTER.url + fn, {
    method: "POST",
    headers: { apikey: COUNTER.key, "Content-Type": "application/json" },
    body: "{}",
  }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
}
function renderCount() {
  const vote = localStorage.getItem("od_vote");
  fbActions.hidden = !!vote;
  fbThanks.hidden = !vote;
  if (typeof usefulCount !== "number") { fbCount.hidden = true; return; }
  fbCount.textContent = t("fb_count").replace("{n}", fmt(usefulCount));
  fbCount.hidden = false;
}
counterCall("get_yes_count").then((n) => { usefulCount = n; renderCount(); }).catch(() => {});
fbActions.addEventListener("click", (e) => {
  const b = e.target.closest("[data-vote]");
  if (!b) return;
  localStorage.setItem("od_vote", b.dataset.vote);
  if (b.dataset.vote === "yes") {
    if (typeof usefulCount === "number") usefulCount += 1;          // show it right away
    counterCall("add_yes_vote").then((n) => { usefulCount = n; renderCount(); }).catch(() => {});
  }
  renderCount();
});

/* ============ 7. LIGHTBOX: click any image (chart, causes, consequences…) to enlarge ============ */
const lightbox = document.getElementById("lightbox"), lbImg = lightbox.querySelector("img");
function openImage(src, alt) { lbImg.src = src; lbImg.alt = alt || ""; lightbox.hidden = false; }
document.querySelectorAll(".zoomable").forEach((b) => b.addEventListener("click", () => openImage(b.dataset.full, b.querySelector("img").alt)));
document.querySelectorAll(".figure > img").forEach((img) => {   // every image can be enlarged
  img.tabIndex = 0; img.setAttribute("role", "button"); img.classList.add("zoom");
  img.addEventListener("click", () => openImage(img.src, img.alt));
  img.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openImage(img.src, img.alt); } });
});
lightbox.addEventListener("click", () => lightbox.hidden = true);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") lightbox.hidden = true; });

/* ============ START ============ */
renderCount();
(function () {   // coming from another language: go back to where the reader was
  let p = null;
  try { p = JSON.parse(sessionStorage.getItem("od_place")); sessionStorage.removeItem("od_place"); } catch (e) {}
  if (!p || location.hash) return;
  history.scrollRestoration = "manual";   // the browser must not put the page back at the top afterwards
  restorePlace(p);
  // images that finish loading can push the text down: place again once, unless the reader already scrolled
  const y0 = window.scrollY;
  window.addEventListener("load", () => { if (Math.abs(window.scrollY - y0) < 4) restorePlace(p); }, { once: true });
})();
onScroll();
if (window.Scene && Scene.jump) Scene.jump();   // the Earth starts exactly in place: no slide on page load

// dev helper for screenshots: index.html?y=2400 jumps to that scroll position
const devY = new URLSearchParams(location.search).get("y");
if (devY) { document.documentElement.style.scrollBehavior = "auto"; window.scrollTo(0, +devY); onScroll(); }
