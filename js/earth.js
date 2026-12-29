/* earth.js — realistic 3D Earth with orbiting debris, built with three.js.
   main.js drives it through window.Scene.target (camera distance, position,
   year shown, Kessler cascade, red tint, clean-up). Values are eased every frame. */

(function () {
  const canvas = document.getElementById("scene");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  } catch (e) { renderer = null; }
  if (!renderer || !renderer.getContext()) {
    document.getElementById("noWebgl").hidden = false;
    canvas.style.display = "none";
    window.Scene = { target: {}, ready: false };
    return;
  }

  const isSmall = Math.min(window.innerWidth, window.innerHeight) < 600;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 2 : 1.75));
  renderer.setClearColor(0x000000, 1);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 200);
  camera.position.set(0, 0, 4.2);

  const SUN = new THREE.Vector3(-1.0, 0.35, 0.75).normalize();

  /* ---------- textures (embedded data URIs, see vendor/earth-textures.js) ---------- */
  const loader = new THREE.TextureLoader();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  function tex(src) { const t = loader.load(src); t.anisotropy = Math.min(8, maxAniso); return t; }
  const T = window.EARTH_TEX;

  /* ---------- Earth group (tilted 23.4°) ---------- */
  const world = new THREE.Group();          // moved around by scroll
  const tilt = new THREE.Group();
  tilt.rotation.z = 0.41;
  world.add(tilt);
  scene.add(world);

  const earthMat = new THREE.ShaderMaterial({
    uniforms: {
      dayMap: { value: tex(T.day) }, nightMap: { value: tex(T.lights) },
      specMap: { value: tex(T.spec) }, sunDir: { value: SUN }
    },
    vertexShader: `
      varying vec2 vUv; varying vec3 vN; varying vec3 vPos;
      void main(){
        vUv = uv;
        vN = normalize(mat3(modelMatrix) * normal);
        vec4 wp = modelMatrix * vec4(position,1.0);
        vPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: `
      uniform sampler2D dayMap, nightMap, specMap; uniform vec3 sunDir;
      varying vec2 vUv; varying vec3 vN; varying vec3 vPos;
      void main(){
        vec3 n = normalize(vN);
        vec3 v = normalize(cameraPosition - vPos);
        float d = dot(n, sunDir);
        float day = smoothstep(-0.12, 0.22, d);
        vec3 dayCol = texture2D(dayMap, vUv).rgb * (0.08 + 1.15 * max(d, 0.0));
        float specMask = texture2D(specMap, vUv).r;
        vec3 h = normalize(sunDir + v);
        float spec = pow(max(dot(n, h), 0.0), 40.0) * specMask * 0.55;
        vec3 night = texture2D(nightMap, vUv).rgb * vec3(1.0, 0.82, 0.55) * 1.5;
        vec3 col = mix(night, dayCol, day) + spec * day * vec3(0.8, 0.9, 1.0);
        float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);
        col += vec3(0.29, 0.64, 1.0) * fres * (0.15 + 0.85 * day) * 0.6;
        gl_FragColor = vec4(col, 1.0);
      }`
  });
  const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 128), earthMat);
  tilt.add(earth);

  const cloudMat = new THREE.ShaderMaterial({
    uniforms: { map: { value: tex(T.clouds) }, sunDir: { value: SUN } },
    transparent: true, depthWrite: false,
    vertexShader: `
      varying vec2 vUv; varying vec3 vN;
      void main(){ vUv = uv; vN = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform sampler2D map; uniform vec3 sunDir; varying vec2 vUv; varying vec3 vN;
      void main(){
        vec4 c = texture2D(map, vUv);
        float a = c.r * c.a;
        float light = smoothstep(-0.15, 0.4, dot(normalize(vN), sunDir));
        gl_FragColor = vec4(vec3(1.0) * (0.12 + 0.95 * light), a * (0.25 + 0.6 * light));
      }`
  });
  const clouds = new THREE.Mesh(new THREE.SphereGeometry(1.008, 96, 96), cloudMat);
  tilt.add(clouds);

  // atmosphere halo (her "ambient blue")
  const atmo = new THREE.Mesh(
    new THREE.SphereGeometry(1.12, 64, 64),
    new THREE.ShaderMaterial({
      uniforms: { sunDir: { value: SUN } },
      side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `varying vec3 vN; varying vec3 vNW;
        void main(){ vN = normalize(normalMatrix * normal); vNW = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform vec3 sunDir; varying vec3 vN; varying vec3 vNW;
        void main(){
          float i = pow(max(0.0, 0.68 - dot(vN, vec3(0.0,0.0,1.0))), 3.0);
          float lit = 0.35 + 0.65 * smoothstep(-0.4, 0.5, dot(-vNW, -sunDir));
          gl_FragColor = vec4(vec3(0.29, 0.64, 1.0) * i * 0.85 * lit, 1.0);
        }`
    })
  );
  world.add(atmo);

  /* ---------- debris around the Earth (today's situation) ----------
     Every slot is one object. Kinds: 0 empty, 1 active satellite, 2 dead satellite,
     3 fragment, 4 debris already there today. The CPU decides events (launches,
     failures, break-ups, collisions); the GPU moves everything along its orbit. */
  const N = isSmall ? 7000 : 16000;
  const SCALE = N / 16000;
  const P = {
    launchFor: 15,            // seconds of launches, then they stop
    launchRate: 60 * SCALE,   // satellites per second
    lifetime: 13,             // average working life of a satellite (s)
    breakup: 0.01,            // chance per second that a dead satellite breaks up
    collide: 3e-7 / SCALE,    // collision rate ∝ (number of objects)²
    fragsPerHit: 12, fragsPerBreakup: 8
  };
  const orbit = new Float32Array(N * 4), state = new Float32Array(N * 2), size = new Float32Array(N);
  const kind = new Uint8Array(N);
  const R = Math.random;
  const angSpeed = (r) => 0.22 * Math.pow(r, -1.5);

  function randomOrbit() {
    const z = R();
    let r, inc;
    if (z < 0.82) { r = 1.06 + Math.pow(R(), 1.6) * 0.26; inc = (R() < 0.55 ? 1.4 + R() * 0.35 : R() * 1.2) * (R() < 0.5 ? 1 : -1); }
    else if (z < 0.9) { r = 1.6 + R() * 0.35; inc = 0.96 + (R() - 0.5) * 0.2; }
    else { r = 2.15 + R() * 0.06; inc = (R() - 0.5) * 0.04; }
    return [r, inc, R() * Math.PI * 2, R() * Math.PI * 2];
  }

  const dGeo = new THREE.BufferGeometry();
  dGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3)); // computed in shader
  const aOrbit = new THREE.BufferAttribute(orbit, 4), aState = new THREE.BufferAttribute(state, 2), aSize = new THREE.BufferAttribute(size, 1);
  aOrbit.setUsage(THREE.DynamicDrawUsage); aState.setUsage(THREE.DynamicDrawUsage); aSize.setUsage(THREE.DynamicDrawUsage);
  dGeo.setAttribute("aOrbit", aOrbit); dGeo.setAttribute("aState", aState); dGeo.setAttribute("aSize", aSize);
  dGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 3);

  const dMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uPixel: { value: renderer.getPixelRatio() }, uFade: { value: 1 } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute vec4 aOrbit; attribute vec2 aState; attribute float aSize;
      uniform float uTime, uPixel;
      varying float vKind; varying float vFlash;
      void main(){
        float k = aState.x, born = aState.y;
        float age = uTime - born;
        float r = aOrbit.x;
        if (k > 0.5 && k < 1.5) r = mix(1.0, r, smoothstep(0.0, 1.6, age));   // new satellites rise from the ground
        float a = aOrbit.w + uTime * 0.22 * pow(aOrbit.x, -1.5);
        vec3 p = vec3(cos(a) * r, 0.0, sin(a) * r);
        float ci = cos(aOrbit.y), si = sin(aOrbit.y);
        p = vec3(p.x, -p.z * si, p.z * ci);
        float cn = cos(aOrbit.z), sn = sin(aOrbit.z);
        p = vec3(p.x * cn + p.z * sn, p.y, -p.x * sn + p.z * cn);
        vKind = k;
        vFlash = (k > 2.5 && k < 3.5) ? 1.0 - smoothstep(0.0, 0.7, age) : 0.0;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = k < 0.5 ? 0.0 : aSize * uPixel * (1.0 + vFlash * 2.5) * (6.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform float uFade; varying float vKind; varying float vFlash;
      void main(){
        if (vKind < 0.5) discard;
        float m = smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5));
        vec3 col = vec3(0.72, 0.84, 1.0); float al = 0.6;                       // today's debris
        if (vKind < 1.5) { col = vec3(0.4, 1.0, 0.95); al = 1.0; }                // active satellite
        else if (vKind < 2.5) { col = vec3(0.62, 0.62, 0.68); al = 0.8; }         // dead satellite
        else if (vKind < 3.5) { col = vec3(1.0, 0.42, 0.22); al = 0.85; }         // fragment
        col += vFlash * vec3(1.0, 0.85, 0.5);
        gl_FragColor = vec4(col, m * al * uFade);
      }`
  });
  const debris = new THREE.Points(dGeo, dMat);
  tilt.add(debris);

  // ---- scenario state ----
  const sim = {
    running: true, t: 0, phase: "launch", stopAt: 0, endAt: 0, fadeOut: 0,
    counts: { active: 0, dead: 0, frag: 0, base: 0 }, history: [], listeners: []
  };
  let free = [], live = [], simClock = 0;

  function setSlot(i, k, o, born, s) {
    kind[i] = k; state[i * 2] = k; state[i * 2 + 1] = born;
    if (o) orbit.set(o, i * 4);
    if (s !== undefined) size[i] = s;
  }
  function take() {
    if (!free.length) return -1;
    const j = (R() * free.length) | 0, i = free[j];
    free[j] = free[free.length - 1]; free.pop();
    live.push(i);
    return i;
  }
  function count() {
    const c = { active: 0, dead: 0, frag: 0, base: 0 };
    for (const i of live) { const k = kind[i]; if (k === 1) c.active++; else if (k === 2) c.dead++; else if (k === 3) c.frag++; else if (k === 4) c.base++; }
    sim.counts = c;
  }
  // fragments start where the parent object is right now, on slightly different orbits
  function fragmentsFrom(i, n, now) {
    const r0 = orbit[i * 4], inc = orbit[i * 4 + 1], node = orbit[i * 4 + 2];
    const angNow = orbit[i * 4 + 3] + now * angSpeed(r0);
    setSlot(i, 3, null, now, 1.2 + R() * 0.6);
    for (let f = 0; f < n; f++) {
      const j = take(); if (j < 0) return;
      const r = Math.max(1.03, r0 + (R() - 0.5) * 0.08);
      const o = [r, inc + (R() - 0.5) * 0.12, node + (R() - 0.5) * 0.12, angNow + (R() - 0.5) * 0.08 - now * angSpeed(r)];
      setSlot(j, 3, o, now, 1.0 + R() * 0.8);
    }
  }

  function resetSim(now) {
    free = []; live = [];
    for (let i = 0; i < N; i++) { setSlot(i, 0, null, -100, 0); free.push(i); }
    const init = { 4: 11000, 1: 1300, 2: 700 };   // today's sky: debris, working and dead satellites
    for (const k in init) for (let n = 0; n < Math.round(init[k] * SCALE); n++) {
      const i = take();
      setSlot(i, +k, randomOrbit(), -100, k == 1 ? 2.4 + R() * 0.6 : k == 2 ? 1.8 + R() * 0.4 : 0.9 + Math.pow(R(), 3) * 2);
    }
    sim.t = 0; sim.phase = "launch"; sim.stopAt = 0; sim.endAt = 0; sim.history = [];
    count(); sim.history.push({ t: 0, n: live.length });
    aOrbit.needsUpdate = aState.needsUpdate = aSize.needsUpdate = true;
  }

  function stepSim(dt, now) {
    sim.t += dt;
    const n = live.length;
    if (sim.phase === "launch" && sim.t >= P.launchFor) { sim.phase = "stop"; sim.stopAt = sim.t; }
    if (sim.phase === "stop" && sim.t >= sim.stopAt + 7) sim.phase = "runaway";
    if ((sim.phase === "stop" || sim.phase === "runaway") && free.length < N * 0.03) { sim.phase = "end"; sim.endAt = sim.t; }

    if (sim.phase === "launch") {
      let k = P.launchRate * dt; while (k > 0) { if (R() < k) { const i = take(); if (i >= 0) setSlot(i, 1, randomOrbit(), now, 2.4 + R() * 0.6); } k -= 1; }
    }
    if (sim.phase !== "end") {
      for (const i of live) {
        if (kind[i] === 1 && R() < dt / P.lifetime) setSlot(i, 2, null, state[i * 2 + 1], 1.8 + R() * 0.4);
        else if (kind[i] === 2 && R() < dt * P.breakup) fragmentsFrom(i, P.fragsPerBreakup, now);
      }
      let hits = P.collide * n * n * dt;
      while (hits > 0) {
        if (R() < hits) { const i = live[(R() * live.length) | 0]; if (kind[i] !== 0) fragmentsFrom(i, P.fragsPerHit, now); }
        hits -= 1;
      }
    }
    count();
    const last = sim.history[sim.history.length - 1];
    if (sim.t - last.t > 0.25) sim.history.push({ t: sim.t, n: live.length });
    aOrbit.needsUpdate = aState.needsUpdate = aSize.needsUpdate = true;
    sim.listeners.forEach((f) => f(sim));
  }
  resetSim(0);   // the front page shows today's situation only; the scenario lives in the Kessler box (kessler.js)

  /* ---------- stars (black screen + background stars, like the original) ---------- */
  const SN = 4500, sPos = new Float32Array(SN * 3), sSize = new Float32Array(SN), sSeed = new Float32Array(SN);
  for (let i = 0; i < SN; i++) {
    const u = R() * 2 - 1, th = R() * Math.PI * 2, rr = 60 + R() * 30, s = Math.sqrt(1 - u * u);
    sPos.set([Math.cos(th) * s * rr, u * rr, Math.sin(th) * s * rr], i * 3);
    sSize[i] = Math.pow(R(), 4) * 2.6 + 0.5; sSeed[i] = R() * 100;
  }
  const sGeo = new THREE.BufferGeometry();
  sGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
  sGeo.setAttribute("aSize", new THREE.BufferAttribute(sSize, 1));
  sGeo.setAttribute("aSeed", new THREE.BufferAttribute(sSeed, 1));
  const stars = new THREE.Points(sGeo, new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uPixel: { value: renderer.getPixelRatio() } },
    transparent: true, depthWrite: false,
    vertexShader: `attribute float aSize; attribute float aSeed; uniform float uTime, uPixel; varying float vT;
      void main(){ vT = 0.55 + 0.45 * sin(uTime * (0.6 + fract(aSeed) * 1.6) + aSeed);
        gl_PointSize = aSize * uPixel; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `varying float vT; void main(){ float d = length(gl_PointCoord - 0.5);
        gl_FragColor = vec4(vec3(0.9,0.95,1.0), smoothstep(0.5, 0.0, d) * vT * 0.85); }`
  }));
  scene.add(stars);

  /* ---------- state driven by scroll ---------- */
  const target = { camZ: 4.1, x: 1.15, y: 0, spin: 1 };
  const cur = Object.assign({}, target);
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  window.addEventListener("pointermove", (e) => {
    pointer.x = e.clientX / window.innerWidth - 0.5;
    pointer.y = e.clientY / window.innerHeight - 0.5;
  }, { passive: true });

  // size from the canvas itself (not innerWidth/innerHeight): in-app browsers (Instagram…) and
  // phone toolbars make those differ from the real visible area, which stretched the Earth into an oval
  function resize() {
    const w = canvas.clientWidth || window.innerWidth, h = canvas.clientHeight || window.innerHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
  resize();

  const clock = new THREE.Clock();
  let t = 0, spinAngle = 0;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let first = true;
  function frame() {
    requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (first) { Object.assign(cur, target); first = false; }   // start in place: no slide-in on page load
    if (window.Scene && Scene.paused) return;                    // fully covered (black): stop drawing, saves the phone's battery
    t += reduced ? dt * 0.3 : dt;
    const k = 1 - Math.exp(-dt * 1.8);
    for (const key in target) cur[key] += (target[key] - cur[key]) * k;

    pointer.sx += (pointer.x - pointer.sx) * k; pointer.sy += (pointer.y - pointer.sy) * k;
    world.position.set(cur.x, cur.y, 0);
    world.rotation.x = pointer.sy * 0.08;
    world.rotation.y = pointer.sx * 0.12;
    spinAngle += dt * 0.035 * cur.spin;
    earth.rotation.y = spinAngle; clouds.rotation.y = spinAngle * 1.15 + 0.4;
    // portrait screens: step back so the Earth doesn't swallow the text
    const fit = camera.aspect < 1 ? Math.pow(1 / camera.aspect, 0.75) : 1;
    camera.position.z = cur.camZ * fit;

    dMat.uniforms.uTime.value = t;
    stars.material.uniforms.uTime.value = t;
    stars.rotation.y = t * 0.004;

    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);

  window.Scene = { target, sim, ready: true, paused: false, jump: () => Object.assign(cur, target) };
})();
