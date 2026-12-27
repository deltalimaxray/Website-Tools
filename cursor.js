function initCinematicFiberCursor() {
  if (document.getElementById("fiberCursorCanvas")) return;

  const canvas = document.createElement("canvas");
  canvas.id = "fiberCursorCanvas";
  canvas.style.position = "fixed";
  canvas.style.top = "0";
  canvas.style.left = "0";
  canvas.style.width = "100vw";
  canvas.style.height = "100vh";
  canvas.style.pointerEvents = "none";
  canvas.style.zIndex = "9999";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  // Cinematic physics tuning
  const CONFIG = {
    drag: 0.94,           // Smooth aerodynamic deceleration
    gravity: 0.048,       // Gentle slow-motion downward drip
    baseDecay: 0.016,     // Longer, movie-like ember persistence
    palette: ["#38bdf8", "#67e8f9", "#ff7b29", "#ff9e5e"]
  };

  const sparks = new Array();
  let lastX = -100;
  let lastY = -100;

  function spawnFiberBundle(x, y, vx, vy, speed) {
    const bundleCount = Math.min(5, Math.max(2, Math.floor(speed / 9)));
    for (let i = 0; i < bundleCount; i++) {
      const color = CONFIG.palette[Math.floor(Math.random() * CONFIG.palette.length)];
      const spread = (Math.random() - 0.5) * 1.1;
      sparks.push({
        x: x + (Math.random() * 3 - 1.5),
        y: y + (Math.random() * 3 - 1.5),
        vx: -vx * 0.14 + spread,
        vy: -vy * 0.14 + (Math.random() * 0.6),
        life: 1.0,
        decay: CONFIG.baseDecay + Math.random() * 0.012,
        color: color,
        width: i === 0 ? 1.8 : 1.1 // Primary core strand + fine secondary fibers
      });
    }
  }

  window.addEventListener("mousemove", (e) => {
    if (lastX < 0) {
      lastX = e.clientX;
      lastY = e.clientY;
      return;
    }

    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    const speed = Math.hypot(dx, dy);

    if (speed > 1.5) {
      // Interpolate along fast mouse sweeps so the fiber ribbon never breaks into dots
      const steps = Math.min(4, Math.ceil(speed / 18));
      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        spawnFiberBundle(lastX + dx * t, lastY + dy * t, dx, dy, speed);
      }
    }

    lastX = e.clientX;
    lastY = e.clientY;
  });

  function renderFrame() {
    requestAnimationFrame(renderFrame);
    ctx.clearRect(0, 0, w, h);

    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      const prevX = p.x;
      const prevY = p.y;

      p.vx *= CONFIG.drag;
      p.vy = p.vy * CONFIG.drag + CONFIG.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;

      if (p.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.pow(p.life, 1.3); // Smooth cinematic fade-out curve
      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.width;
      ctx.lineCap = "round";
      ctx.shadowBlur = 7;
      ctx.shadowColor = p.color;
      ctx.beginPath();
      ctx.moveTo(prevX, prevY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      ctx.restore();
    }
  }

  renderFrame();
})();
