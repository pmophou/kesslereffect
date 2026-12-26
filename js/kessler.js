/* kessler.js — simplified Kessler syndrome simulation (2D canvas), in 4 steps:
   1. we keep launching satellites; some fail (grey) and break up (orange fragments)
   2. launches stop… 3. but fragments keep hitting objects: chain reaction
   4. point of no return. Starts when visible, loops, "Replay" restarts. */
(function () {
  const canvas = document.getElementById("kesslerCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const $ = (id) => document.getElementById(id);
  const elActive = $("simActive"), elDead = $("simDead"), elFrags = $("simFrags");
  const elStep = $("kStep"), elPhase = $("kPhase"), phaseBox = elPhase.parentElement;
  const STEPS = ["launch", "stop", "runaway", "end"];
  const tr = (key) => (I18N[document.documentElement.lang] || I18N.fr)[key] || I18N.fr[key];

  const LAUNCH_FOR = 12, LAUNCH_RATE = 2.4, LIFETIME = 9, BREAKUP = 0.03;
  const FRAGS_PER_HIT = 8, FRAGS_PER_BREAKUP = 6, MAX_FRAGS = 1500, FRAG_COLLIDE = 2e-5;
  const EARTH_R = 0.22;

  let W = 0, H = 0, S = 1, sats = [], frags = [], flashes = [];
  let t = 0, phase = "launch", stopAt = 0, endAt = 0, shownPhase = "";
  let running = false, started = false, last = 0;

  const rnd = (a, b) => a + Math.random() * (b - a);
  const speed = (r) => 0.38 * Math.pow(r / 0.5, -1.5);    // inner orbits go faster
  const pos = (r, a) => [W / 2 + Math.cos(a) * r * S, H / 2 + Math.sin(a) * r * S];

  function size() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    S = Math.min(W, H) / 2;
  }

  function newSat(launching) {
    const r = rnd(0.36, 0.86);
    return { r, rNow: launching ? EARTH_R : r, a: rnd(0, 6.28), w: speed(r) * (Math.random() < 0.12 ? -1 : 1),
             state: "active", born: t, life: rnd(0.4, 1.6) * LIFETIME };
  }

  function reset() {
    sats = []; frags = []; flashes = []; t = 0; phase = "launch"; stopAt = 0; endAt = 0;
    for (let i = 0; i < 30; i++) sats.push(newSat(false));
    for (let i = 0; i < 6; i++) { const s = newSat(false); s.state = "dead"; sats.push(s); }
  }

  function burst(x, y, r, a, n) {
    flashes.push({ x, y, life: 1 });
    for (let i = 0; i < n && frags.length < MAX_FRAGS; i++) {
      const fr = Math.max(0.28, Math.min(0.94, r + rnd(-0.05, 0.05)));
      frags.push({ r0: fr, r: fr, a: a + rnd(-0.08, 0.08), w: speed(fr) * rnd(0.55, 1.5) * (Math.random() < 0.3 ? -1 : 1),
                   amp: rnd(0.02, 0.16), ph: rnd(0, 6.28), k: rnd(0.6, 2.2), born: t });
    }
  }
  function destroy(s) {
    s.state = "gone";
    const [x, y] = pos(s.rNow, s.a);
    burst(x, y, s.rNow, s.a, FRAGS_PER_HIT);
  }

  function step(dt) {
    t += dt;
    if (phase === "launch" && t >= LAUNCH_FOR) { phase = "stop"; stopAt = t; }
    if (phase === "stop" && t >= stopAt + 5) phase = "runaway";
    // the end comes when the orbit is saturated, not when satellites run out: fragments keep multiplying on their own
    if (phase === "runaway" && (frags.length >= MAX_FRAGS || t > stopAt + 30)) { phase = "end"; endAt = t; }
    if (phase === "end" && t > endAt + 5) { reset(); return; }

    // 1. launches (only during step 1): satellites rise from the ground to their orbit
    if (phase === "launch" && Math.random() < LAUNCH_RATE * dt) sats.push(newSat(true));

    for (const s of sats) {
      if (s.state === "gone") continue;
      s.a += s.w * dt;
      if (s.rNow < s.r) s.rNow = Math.min(s.r, s.rNow + dt * 0.45);
      if (s.state === "active" && t - s.born > s.life) s.state = "dead";                       // failure
      else if (s.state === "dead" && Math.random() < BREAKUP * dt) { s.state = "gone"; const [x, y] = pos(s.rNow, s.a); burst(x, y, s.rNow, s.a, FRAGS_PER_BREAKUP); }
    }
    for (const f of frags) { f.a += f.w * dt; f.r = f.r0 + Math.sin(f.a * f.k + f.ph) * f.amp; }

    // 2. fragments hit satellites (working or dead)
    const hitDist = Math.max(2.5, S * 0.008);
    for (const s of sats) {
      if (s.state === "gone" || s.rNow < s.r) continue;
      const [sx, sy] = pos(s.rNow, s.a);
      for (const f of frags) {
        if (t - f.born < 0.7) continue;
        const [fx, fy] = pos(f.r, f.a);
        if (Math.abs(fx - sx) < hitDist && Math.abs(fy - sy) < hitDist) { destroy(s); break; }
      }
    }
    // 3. fragments also hit each other: the cloud keeps feeding itself, even with no launches
    if (phase !== "end") {
      let n = FRAG_COLLIDE * frags.length * frags.length * dt;
      while (n > 0) {
        if (Math.random() < n && frags.length) { const f = frags[(Math.random() * frags.length) | 0]; const [x, y] = pos(f.r, f.a); burst(x, y, f.r, f.a, 5); }
        n -= 1;
      }
    }
    flashes.forEach((f) => f.life -= dt * 1.6);
    flashes = flashes.filter((f) => f.life > 0);
  }

  function draw() {
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(74,163,255,.07)"; ctx.lineWidth = 1;
    for (let r = 0.4; r <= 0.85; r += 0.15) { ctx.beginPath(); ctx.arc(W / 2, H / 2, r * S, 0, 7); ctx.stroke(); }
    const g = ctx.createRadialGradient(W / 2 - S * 0.06, H / 2 - S * 0.06, S * 0.02, W / 2, H / 2, S * EARTH_R);
    g.addColorStop(0, "#5aa9ff"); g.addColorStop(0.7, "#1d4f8f"); g.addColorStop(1, "#0b2547");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(W / 2, H / 2, S * EARTH_R, 0, 7); ctx.fill();

    ctx.fillStyle = "rgba(255,107,56,.9)";
    for (const f of frags) { const [x, y] = pos(f.r, f.a); ctx.fillRect(x - 1, y - 1, 2, 2); }
    for (const s of sats) {
      if (s.state === "gone") continue;
      const [x, y] = pos(s.rNow, s.a);
      const active = s.state === "active";
      ctx.fillStyle = active ? "#66fff2" : "#9e9ead"; ctx.fillRect(x - 2.5, y - 2.5, 5, 5);
      ctx.fillStyle = active ? "rgba(102,255,242,.6)" : "rgba(158,158,173,.6)";
      ctx.fillRect(x - 7, y - 1, 4, 2); ctx.fillRect(x + 3, y - 1, 4, 2);
    }
    for (const f of flashes) {
      ctx.beginPath(); ctx.arc(f.x, f.y, (1 - f.life) * 22 + 3, 0, 7);
      ctx.fillStyle = `rgba(255,200,120,${f.life * 0.55})`; ctx.fill();
    }
    let a = 0, d = 0;
    for (const s of sats) { if (s.state === "active") a++; else if (s.state === "dead") d++; }
    elActive.textContent = a; elDead.textContent = d; elFrags.textContent = frags.length;
    if (phase !== shownPhase) {
      shownPhase = phase;
      elStep.textContent = (STEPS.indexOf(phase) + 1) + "/4";
      elPhase.textContent = tr("ph_" + phase);
      phaseBox.dataset.phase = phase;
    }
  }

  function loop(now) {
    if (!running) return;
    const dt = Math.min((now - (last || now)) / 1000, 0.05); last = now;
    step(dt); draw();
    requestAnimationFrame(loop);
  }
  function play() { size(); reset(); shownPhase = ""; last = 0; if (!running) { running = true; requestAnimationFrame(loop); } }

  // runs only while visible; starts the first time it appears
  new IntersectionObserver((entries) => {
    const vis = entries[0].isIntersecting;
    if (vis && !started) { started = true; play(); }
    else if (vis && started && !running) { running = true; last = 0; requestAnimationFrame(loop); }
    else if (!vis) running = false;
  }, { threshold: 0.3 }).observe(canvas);

  $("simReplay").addEventListener("click", play);
  document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => { shownPhase = ""; draw(); }));
  window.addEventListener("resize", () => { if (started) size(); });
  size(); reset(); draw();
})();
