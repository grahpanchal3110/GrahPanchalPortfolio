// Canvas coordinates are expressed in CSS pixels for the sky, in a 400-unit
// square for the hologram, and in a 600-unit square for the globe.
export function createScene({ hero, stars, cube, globe }) {
  const sky = stars.getContext('2d');
  const ctx = cube.getContext('2d');
  const geo = globe.getContext('2d');
  const sin = Math.sin,
    cos = Math.cos,
    pi = Math.PI,
    tau = pi * 2;
  let t = 0.9,
    paused = true,
    heroVisible = true,
    globeVisible = false;
  let raf = 0,
    last = 0,
    burst = null,
    turn = 0;
  const pointer = { x: 0, y: 0 },
    aim = { x: 0, y: 0 };
  let seed = 16;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const field = Array.from({ length: 1220 }, () => [
    rand(),
    rand(),
    rand() ** 3,
    rand() * tau,
    rand(),
  ]);
  const sparks = Array.from({ length: 116 }, () => [rand(), rand(), rand() * tau, rand()]);
  const starsize = { w: 0, h: 0 };
  function fit(c, unit) {
    const w = c.clientWidth,
      h = c.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(c === stars ? 1.6 : 2.5, devicePixelRatio || 1);
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
    const g = c.getContext('2d');
    g.setTransform(c.width / (unit || w), 0, 0, c.height / (unit || h), 0, 0);
    if (c === stars) {
      starsize.w = w;
      starsize.h = h;
    }
  }
  function dot(g, x, y, r, col) {
    g.fillStyle = col;
    g.beginPath();
    g.arc(x, y, r, 0, tau);
    g.fill();
  }
  function glow(g, x, y, r, stops) {
    const fill = g.createRadialGradient(x, y, 0, x, y, r);
    stops.forEach(([p, c]) => fill.addColorStop(p, c));
    g.fillStyle = fill;
    g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  function stroke(g, points, col, size, fill) {
    g.beginPath();
    g.moveTo(...points[0]);
    for (let n = 1; n < points.length; n++) g.lineTo(...points[n]);
    if (fill) {
      g.closePath();
      g.fillStyle = fill;
      g.fill();
    }
    g.strokeStyle = col;
    g.lineWidth = size;
    g.stroke();
  }
  function space() {
    const { w, h } = starsize;
    sky.clearRect(0, 0, w, h);
    const count = Math.min(field.length, Math.round((w * h) / 1850));
    for (let i = 0; i < count; i++) {
      const [u, v, r, a, f] = field[i],
        x = (u * w + sin(a + t * 0.057) * 4 + pointer.x * r * 6 + w) % w,
        y = (v * h + t * (0.12 + 0.22 * r) + pointer.y * r * 5 + h) % h;
      const size = 0.26 + r * 0.85,
        alpha = (0.35 + 0.25 * r + sin(t * (0.55 + f) + a) * 0.21) * (x < w * 0.42 ? 0.81 : 1);
      sky.globalAlpha = alpha;
      if (r > 0.978) {
        glow(sky, x, y, 6, [
          [0, '#9afaff75'],
          [1, '#69d7ff00'],
        ]);
      }
      dot(sky, x, y, size, f < 0.23 ? '#76e0f1' : '#e0efff');
    }
    sky.globalAlpha = 1;
    const fly = (t + 2) % 12;
    if (fly < 1.3) {
      const x = w * (0.64 - 0.3 * fly),
        y = h * (0.02 + 0.24 * fly);
      const grad = sky.createLinearGradient(x, y, x + 120, y - 56);
      grad.addColorStop(0, '#c5feff');
      grad.addColorStop(1, '#8bfaff00');
      sky.globalAlpha = 0.72 * sin((pi * fly) / 1.3);
      stroke(
        sky,
        [
          [x, y],
          [x + 120, y - 56],
        ],
        grad,
        1,
      );
      sky.globalAlpha = 1;
    }
  }
  // Perspective projection of a rigid cube. In the burst each cell keeps its own depth.
  const vertices = Array.from({ length: 8 }, (_, i) => [
    i & 1 ? 1 : -1,
    i & 2 ? 1 : -1,
    i & 4 ? 1 : -1,
  ]);
  const edges = [],
    faces = [
      [0, 2, 6, 4],
      [1, 5, 7, 3],
      [0, 4, 5, 1],
      [2, 3, 7, 6],
      [0, 1, 3, 2],
      [4, 6, 7, 5],
    ];
  for (let i = 0; i < 8; i++) for (let n = 1; n <= 4; n *= 2) if (!(i & n)) edges.push([i, i | n]);
  function projection(yaw, pitch, roll) {
    const a = cos(yaw),
      b = sin(yaw),
      c = cos(pitch),
      d = sin(pitch),
      e = cos(roll),
      f = sin(roll);
    return (x, y, z) => {
      const xx = x * a + z * b,
        zz = z * a - x * b,
        yy = y * c + zz * d,
        depth = zz * c - y * d;
      const k = 43.5 / (1 - depth * 0.082);
      return [(xx * e - yy * f) * k, (xx * f + yy * e) * k, depth];
    };
  }
  function box(project, scale, alpha, cell) {
    const points = vertices.map(([x, y, z]) =>
      project(x * scale + cell[0], y * scale + cell[1], z * scale + cell[2]),
    );
    const large = scale > 0.8;
    ctx.globalAlpha = alpha;
    const sorted = faces
      .map((face) => face.map((i) => points[i]))
      .sort((a, b) => a.reduce((s, p) => s + p[2], 0) - b.reduce((s, p) => s + p[2], 0));
    for (const face of sorted) {
      const [a, b, c, d] = face;
      const avg = (a[2] + c[2]) / 2;
      const grad = ctx.createLinearGradient(...a.slice(0, 2), ...c.slice(0, 2));
      grad.addColorStop(0, avg > 0 ? '#5efffc45' : '#127c9633');
      grad.addColorStop(0.5, '#00b7c509');
      grad.addColorStop(1, '#13e7f92b');
      stroke(ctx, face, '#75ffff4b', 0.58, grad);
      if (large && avg > 0) {
        for (let j = 1; j < 10; j++) {
          const f = j / 10,
            interpolate = (s, h) => [s[0] * (1 - f) + h[0] * f, s[1] * (1 - f) + h[1] * f];
          stroke(ctx, [interpolate(a, b), interpolate(d, c)], '#72ffff35', 0.45);
          stroke(ctx, [interpolate(a, d), interpolate(b, c)], '#72ffff35', 0.45);
        }
      }
    }
    ctx.lineJoin = 'round';
    for (const [i, j] of edges) {
      const a = points[i],
        b = points[j],
        light = a[2] + b[2] > -0.06;
      if (large) {
        stroke(ctx, [a, b], '#00e5ee22', 7);
        stroke(ctx, [a, b], '#00e7f457', 3.4);
      }
      stroke(ctx, [a, b], light ? '#c1ffff' : '#1cf1ffff', large ? (light ? 1.54 : 1) : 0.85);
    }
    if (large)
      for (const [x, y, z] of points) {
        glow(ctx, x, y, z > 0 ? 18 : 9, [
          [0, '#efffff'],
          [0.14, '#00ffffa8'],
          [1, '#00c9f700'],
        ]);
        dot(ctx, x, y, z > 0 ? 1.86 : 1.3, '#fff');
      }
    ctx.globalAlpha = 1;
  }
  function shape() {
    const elapsed = burst === null ? 0 : Math.min(1, (t - burst) / 2.35);
    const separation = sin(elapsed * pi) ** 1.3;
    const azimuth =
      0.58 + turn + t * 0.254 + pointer.x * 0.33 + tau * elapsed * elapsed * (3 - 2 * elapsed);
    if (elapsed === 1) {
      burst = null;
    }
    const project = projection(
      azimuth,
      0.47 + sin(t * 0.65) * 0.18 + pointer.y * 0.18 + 0.66 * separation,
      -0.12 + sin(t * 0.52) * 0.12 + separation * 1.3,
    );
    ctx.clearRect(0, 0, 400, 400);
    ctx.save();
    ctx.translate(200 + pointer.x * 7, 200 + sin(t * 1.65) * 7 + pointer.y * 6);
    glow(ctx, 0, 0, 197, [
      [0, '#00eaff57'],
      [0.35, '#04cbd42c'],
      [0.69, '#0ce6fa0c'],
      [1, '#00c9f700'],
    ]);
    ctx.globalCompositeOperation = 'lighter';
    for (const [r, f, a, l] of sparks) {
      const q = (l + t * (0.08 + f * 0.08)) % 1;
      const x = cos(a + q * 0.9) * (24 + r * 86) * (1.1 - q * 0.25),
        y = 121 - q * 256;
      ctx.globalAlpha = Math.max(0, sin(q * pi)) * (0.3 + f * 0.7);
      dot(ctx, x, y, 0.3 + f * 0.9, '#61faff');
      if (f > 0.9)
        glow(ctx, x, y, 4, [
          [0, '#00f4ffaa'],
          [1, '#00c9f700'],
        ]);
    }
    ctx.globalAlpha = 1;
    if (separation < 0.28) box(project, 1, 1 - separation / 0.28, [0, 0, 0]);
    if (separation > 0.001) {
      const size = 0.29 - 0.05 * separation,
        d = 0.67 + separation * 0.86;
      for (let x = -1; x < 2; x++)
        for (let y = -1; y < 2; y++)
          for (let z = -1; z < 2; z++)
            box(project, size, Math.min(1, separation * 5), [x * d, y * d, z * d]);
    }
    if (separation < 0.35) {
      box(project, 0.42, (1 - separation / 0.35) * 0.87, [0, 0, 0]);
      glow(ctx, 0, 0, 40, [
        [0, '#afffffe6'],
        [0.18, '#00d5e887'],
        [1, '#00c9f700'],
      ]);
      for (let i = 0; i < 40; i++) {
        const [r, a, b] = sparks[i],
          p = project(0.64 * r * cos(b + t), a * 1.3 - 0.65, 0.64 * r * sin(b + t));
        dot(ctx, p[0], p[1], 0.9, '#90ffff');
      }
    }
    ctx.restore();
  }
  // An independent, slowly rotating point globe for the About section.
  function planet() {
    geo.clearRect(0, 0, 600, 600);
    geo.save();
    geo.translate(300, 301);
    geo.rotate(-0.32);
    glow(geo, 0, 0, 274, [
      [0, '#09283568'],
      [0.67, '#0343554a'],
      [0.74, '#0f7b8633'],
      [1, '#00242600'],
    ]);
    const tilt = 0.31;
    for (let i = 1; i < 51; i++) {
      const a = (pi * i) / 51,
        y = cos(a),
        radius = sin(a),
        n = Math.round(radius * 116);
      for (let j = 0; j < n; j++) {
        const b = (j * tau) / n + t * 0.14,
          x = cos(b) * radius,
          z = sin(b) * radius;
        const depth = z * cos(tilt) + y * sin(tilt);
        const light =
          (0.56 + 0.44 * sin(b * 5 + sin(7 * a) + 2 * sin(3 * b - a))) *
          (0.55 + 0.45 * cos(6 * a + b * 3));
        geo.globalAlpha = depth < 0 ? 0.1 : Math.min(1, 0.28 + light + 0.21 * x);
        dot(
          geo,
          x * 191,
          (y * cos(tilt) - z * sin(tilt)) * 191,
          depth > 0 ? 1 + light * 2.4 : 1.2,
          '#69ffff',
        );
      }
    }
    geo.globalAlpha = 1;
    for (let i = 0; i < 2; i++) {
      geo.save();
      geo.rotate(i * 0.91 - 0.14);
      const b = t * (i ? 0.41 : 0.55) + i * 2.6;
      geo.beginPath();
      geo.ellipse(0, 0, 284, 71 + i * 9, 0, 0, tau);
      geo.lineWidth = 1.4;
      geo.strokeStyle = '#80ecf54f';
      geo.stroke();
      const x = 284 * cos(b),
        y = (71 + i * 9) * sin(b);
      glow(geo, x, y, 24, [
        [0, '#8fffff'],
        [1, '#00ffff00'],
      ]);
      dot(geo, x, y, 5, '#fff');
      geo.restore();
    }
    geo.restore();
  }
  function draw() {
    if (heroVisible) {
      space();
      shape();
    }
    if (globeVisible) planet();
  }

  function isRunning() {
    return !document.hidden && !paused && (heroVisible || globeVisible);
  }

  function frame(now) {
    raf = 0;
    if (!isRunning()) return;
    if (now - last > 1000 / 50) {
      const dt = last ? Math.min((now - last) / 1000, 0.06) : 0;
      last = now;
      t += dt;
      pointer.x += (aim.x - pointer.x) * 0.085;
      pointer.y += (aim.y - pointer.y) * 0.085;
      draw();
    }
    raf = requestAnimationFrame(frame);
  }

  function update() {
    draw();
    if (!isRunning()) {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    } else if (!raf) {
      raf = requestAnimationFrame(frame);
    }
  }

  function resize() {
    fit(stars);
    fit(cube, 400);
    fit(globe, 600);
    update();
  }

  const visibility = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.target === hero) heroVisible = entry.isIntersecting;
      else globeVisible = entry.isIntersecting;
    }
    update();
  });
  visibility.observe(hero);
  visibility.observe(globe);
  const sizes = new ResizeObserver(resize);
  for (const canvas of [stars, cube, globe]) sizes.observe(canvas);
  document.addEventListener('visibilitychange', update);
  resize();

  return {
    setPaused(value) {
      paused = value;
      if (paused) burst = null;
      update();
    },
    spin() {
      if (paused) {
        turn += 0.63;
        shape();
      } else if (burst === null) burst = t;
    },
    move(x, y) {
      aim.x = x;
      aim.y = y;
    },
    dispose() {
      cancelAnimationFrame(raf);
      visibility.disconnect();
      sizes.disconnect();
      document.removeEventListener('visibilitychange', update);
    },
  };
}
