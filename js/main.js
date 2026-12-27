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
const LANGS = ["fr", "en", "de"];
function pickLang() {
  const saved = localStorage.getItem("od_lang");
  if (LANGS.includes(saved)) return saved;
  const nav = (navigator.language || "fr").slice(0, 2);
  return LANGS.includes(nav) ? nav : "fr";
}
let lang = pickLang();

function t(key) { const v = I18N[lang][key]; return v === undefined ? I18N.fr[key] : v; }

function applyLang(l) {
  lang = l;
  localStorage.setItem("od_lang", l);
  document.documentElement.lang = l;
  document.title = t("doc_title");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = t(el.dataset.i18n);
    el.innerHTML = Array.isArray(v) ? v.map((p) => `<p>${p}</p>`).join("") : v;
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => el.alt = t(el.dataset.i18nAlt));
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === l));
  renderCount();
}
document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));

const fmt = (n) => Math.round(n).toLocaleString(lang === "en" ? "en-US" : lang === "de" ? "de-DE" : "fr-FR");

/* ============ 2. SCROLL → 3D SCENE ============ */
/* Kept deliberately calm: the Earth sits on the right in the hero,
   moves once further right for the reading part, then stays still.
   During the Kessler block the screen goes black so the simulation stands out. */
const wide = () => window.innerWidth > 900;
const HERO = () => wide() ? { camZ: 4.1, x: 1.15, y: 0 } : { camZ: 4.6, x: 0, y: 1.0 };
const READ = () => wide() ? { camZ: 4.1, x: 1.9, y: 0 } : { camZ: 4.6, x: 0, y: 1.25 };

const shade = document.getElementById("sceneShade");
const topbar = document.getElementById("topbar");
const navLinks = [...document.querySelectorAll(".links a")];

function onScroll() {
  const sy = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
  topbar.classList.toggle("solid", sy > 40);

  // once you leave the first screen the Earth stays put (no going back and forth between sections)
  const hero = document.querySelector(".hero"), kesslerEl = document.getElementById("kessler");
  if (!hero || !kesslerEl) return;
  const heroBottom = hero.getBoundingClientRect().bottom;
  const reading = heroBottom < window.innerHeight * 0.45;
  const k = kesslerEl.getBoundingClientRect();
  const inKessler = k.top < window.innerHeight * 0.5 && k.bottom > window.innerHeight * 0.5;
  if (window.Scene) {
    Object.assign(Scene.target, reading ? READ() : HERO());
  }
  shade.classList.toggle("dim", reading);
  shade.classList.toggle("black", inKessler);

  const ids = ["evolution", "causes", "consequences", "solutions"];
  let active = null;
  ids.forEach((id) => { const r = document.getElementById(id).getBoundingClientRect(); if (r.top < window.innerHeight * 0.5) active = id; });
  navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + active));
}
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);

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
  window.addEventListener("resize", () => { viewport.style.height = slides[index].offsetHeight + "px"; });
  window.addEventListener("load", () => { viewport.style.height = slides[index].offsetHeight + "px"; });
  function go(i, fromBottom) {
    index = (i + slides.length) % slides.length;
    counter.textContent = (index + 1) + " / " + slides.length;
    viewport.style.height = slides[index].offsetHeight + "px";   // box fits the current cause, no empty gap
    // clicked an arrow/dot under a long text: jump back to the start of the next cause
    if (fromBottom) {
      const top = slider.getBoundingClientRect().top;
      if (top < 0) window.scrollTo({ top: window.scrollY + top - 80, behavior: "smooth" });
    }
    track.style.transform = `translateX(${-index * 100}%)`;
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
  // swipe: the slide follows the finger, then snaps to the next/previous cause
  let x0 = null, y0 = 0, dx = 0, horizontal = null;
  track.addEventListener("touchstart", (e) => {
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = 0; horizontal = null;
  }, { passive: true });
  track.addEventListener("touchmove", (e) => {
    if (x0 === null) return;
    dx = e.touches[0].clientX - x0;
    const dy = e.touches[0].clientY - y0;
    if (horizontal === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) horizontal = Math.abs(dx) > Math.abs(dy);
    if (!horizontal) return;                                     // vertical move: let the page scroll
    track.style.transition = "none";
    track.style.transform = `translateX(calc(${-index * 100}% + ${dx}px))`;
  }, { passive: true });
  track.addEventListener("touchend", () => {
    if (x0 === null) return;
    track.style.transition = "";
    if (horizontal && Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
    else go(index);                                              // small move: snap back
    x0 = null;
  });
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
applyLang(lang);
onScroll();

// dev helper for screenshots: index.html?y=2400 jumps to that scroll position
const devY = new URLSearchParams(location.search).get("y");
if (devY) { document.documentElement.style.scrollBehavior = "auto"; window.scrollTo(0, +devY); onScroll(); }
