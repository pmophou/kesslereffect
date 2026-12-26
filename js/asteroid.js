/* asteroid.js — the original shooting star, kept as pure decoration.
   No more click → game: it just crosses the screen now and then. */
(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const style = document.createElement("style");
  style.textContent = `
    .shooting-star { position: fixed; left: 0; top: 0; z-index: 1; pointer-events: none;
      width: 200px; height: 4px; border-radius: 999px; opacity: 0; transform-origin: left center;
      background: linear-gradient(90deg, rgba(255,255,255,0), rgba(120,200,255,.9), #fff);
      filter: drop-shadow(0 0 8px rgba(120,200,255,.9)); }
    .shooting-star::after { content: ""; position: absolute; right: -6px; top: 50%; width: 9px; height: 9px;
      transform: translateY(-50%); border-radius: 50%; background: #fff;
      box-shadow: 0 0 12px rgba(120,200,255,.9), 0 0 26px rgba(74,163,255,.5); }
    @keyframes starFly {
      0%   { opacity: 0; transform: translate3d(var(--x0), var(--y0), 0) rotate(var(--rot)); }
      10%  { opacity: 1; } 90% { opacity: 1; }
      100% { opacity: 0; transform: translate3d(var(--x1), var(--y1), 0) rotate(var(--rot)); }
    }`;
  document.head.appendChild(style);

  function spawn() {
    const w = window.innerWidth, h = window.innerHeight;
    const fromLeft = Math.random() < 0.5;
    const x0 = fromLeft ? -240 : w + 240, x1 = fromLeft ? w + 240 : -240;
    const y0 = h * (0.08 + Math.random() * 0.45), y1 = y0 + h * (0.12 + Math.random() * 0.3);
    const rot = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
    const s = document.createElement("div");
    s.className = "shooting-star";
    s.style.cssText = `--x0:${x0}px;--y0:${y0}px;--x1:${x1}px;--y1:${y1}px;--rot:${rot}deg;`;
    const dur = 3.2 + Math.random() * 1.6;
    s.style.animation = `starFly ${dur}s ease-in-out forwards`;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), dur * 1000 + 200);
    setTimeout(spawn, (16 + Math.random() * 16) * 1000);
  }
  setTimeout(spawn, (5 + Math.random() * 6) * 1000);
})();
