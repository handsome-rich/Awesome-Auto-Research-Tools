/*
 * The star map. Every project is a star sized by its GitHub stars, and every category is a
 * constellation drawn as what it is for: a robot, a magnifying glass, a flask, a pencil, a wrench
 * and a compass. Everything the map says is also in the list, so it is hidden from screen readers.
 */
const Sky = (() => {
  // One unit is the figure's radius. Seats are filled in order, biggest star first; a path skips
  // the seats that are still empty, so projects can come and go without a change here.
  const FIGURES = [
    { // robot: autonomous research
      tall: [.5, .49, .245], wide: [.385, .56, .285], name: [.03, 1.09],
      seats: [[.3, -1.2], [-.33, -.12], [.36, -.14], [-.7, -.6], [.74, -.62], [.7, .44], [-.68, .46], [.1, -.7], [-1.1, -.06],
        [1.14, -.08], [.02, .22], [-.78, 1.06], [.82, 1.04], [.02, .6], [-.86, -.34], [.88, .18], [-.24, .12], [.28, .1],
        [-.86, .2], [-.3, -.68], [.03, .94], [.9, -.36], [.44, .56], [-.4, .56], [.45, -.7], [-.42, .98], [.44, .97]],
      paths: [[7, 24, 4, 21, 9, 15, 5, 22, 13, 23, 6, 18, 8, 14, 3, 19, 7], [7, 0], [16, 10, 17], [13, 20], [11, 25, 20, 26, 12]],
      art(p) {
        p.roundRect(-.86, -.7, 1.72, 1.28, .34); p.roundRect(-.62, -.47, 1.24, .84, .2);
        for (const s of [-1, 1]) { p.moveTo(s * .86, -.32); p.quadraticCurveTo(s * 1.16, -.3, s * 1.14, -.06); p.quadraticCurveTo(s * 1.16, .18, s * .86, .2); }
        p.moveTo(.1, -.7); p.quadraticCurveTo(.1, -.9, .22, -1.02);
        p.moveTo(-.22, .58); p.lineTo(-.24, .78); p.moveTo(.24, .58); p.lineTo(.26, .78);
        p.moveTo(-.98, 1.16); p.quadraticCurveTo(-.86, .8, -.4, .78); p.lineTo(.44, .78); p.quadraticCurveTo(.9, .8, 1.02, 1.16);
      },
    },
    { // magnifying glass: deep research
      tall: [.225, .2, .155], wide: [.125, .36, .2], name: [-.22, -1.16],
      seats: [[-.78, -.58], [.94, .94], [.33, -.6], [.26, .27], [-.33, .46], [-.89, -.03], [-.2, -.9], [.6, .6], [.47, -.14], [-.71, .26], [-.24, -.2], [.05, -.32], [-.5, -.1]],
      paths: [[6, 2, 8, 3, 4, 9, 5, 0, 6], [3, 7, 1]],
      art(p) {
        p.arc(-.22, -.22, .72, 0, 7); p.moveTo(.4, -.22); p.arc(-.22, -.22, .62, 0, 7);
        p.moveTo(-.62, -.34); p.arc(-.22, -.22, .42, 3.45, 4.5);
        p.moveTo(.24, .36); p.lineTo(.36, .24); p.lineTo(1.04, .92); p.arc(.98, .98, .085, -.785, 2.356); p.closePath();
      },
    },
    { // flask: code and experiments
      tall: [.8, .225, .155], wide: [.645, .34, .215], name: [0, 1.24],
      seats: [[.82, .82], [-.27, -1], [-.82, .82], [.29, -.98], [-.24, -.3], [.26, -.32], [.56, .3], [-.55, .32], [-.14, .56], [.02, .93], [.24, .04], [.02, -.64], [.03, .27], [.42, .62], [-.4, .92], [.45, .91]],
      paths: [[1, 4, 7, 2, 14, 9, 15, 0, 6, 5, 3, 1], [7, 12, 6]],
      art(p) {
        p.moveTo(-.34, -1.04); p.lineTo(.34, -1.04); p.moveTo(-.25, -1.04); p.lineTo(-.25, -.32); p.lineTo(-.86, .74);
        p.quadraticCurveTo(-.94, .96, -.7, .97); p.lineTo(.7, .97); p.quadraticCurveTo(.94, .96, .86, .74); p.lineTo(.25, -.32); p.lineTo(.25, -1.04);
        p.moveTo(-.6, .29); p.bezierCurveTo(-.3, .16, -.2, .42, .06, .3); p.bezierCurveTo(.28, .2, .4, .36, .6, .29);
        for (const [x, y, r] of [[-.14, .56, .09], [.24, .02, .06], [.42, .62, .05], [.05, -.24, .04]]) { p.moveTo(x + r, y); p.arc(x, y, r, 0, 7); }
      },
    },
    { // pencil: academic writing
      tall: [.19, .8, .105], wide: [.2, .79, .115], name: [.1, 1.36],
      seats: [[-.9, .9], [.9, -.46], [-.62, .2], [.48, -.88], [-.2, .62], [.14, -.14], [.5, -.05], [.02, -.44]],
      paths: [[0, 2, 7, 3, 1, 6, 4, 0], [2, 4]],
      art(p) {
        p.moveTo(-.92, .92); p.lineTo(-.64, .2); p.lineTo(.46, -.9); p.quadraticCurveTo(.56, -.98, .66, -.9); p.lineTo(.92, -.64); p.quadraticCurveTo(1, -.54, .92, -.46); p.lineTo(-.2, .64); p.closePath();
        p.moveTo(-.64, .2); p.quadraticCurveTo(-.5, .22, -.46, .36); p.quadraticCurveTo(-.26, .42, -.2, .64);
        p.moveTo(.26, -.7); p.lineTo(.72, -.26); p.moveTo(-.46, .36); p.lineTo(.48, -.58); p.moveTo(-.8, .62); p.lineTo(-.62, .8);
      },
    },
    { // wrench: skills
      tall: [.115, .545, .1], wide: [.075, .77, .115], name: [.1, 1.42], turn: -.62,
      seats: [[0, -.46], [-.33, -1.04], [0, .86], [.34, -1.02], [.02, .22], [0, .54], [-.02, -.12], [-.42, -.6], [.43, -.6]],
      paths: [[1, 7, 0, 8, 3], [0, 6, 4, 5, 2]],
      art(p) {
        p.moveTo(-.18, -1.08); p.lineTo(-.18, -.76); p.quadraticCurveTo(-.17, -.6, 0, -.6); p.quadraticCurveTo(.17, -.6, .18, -.76); p.lineTo(.18, -1.08);
        p.arc(0, -.66, .46, -1.17, 1.23); p.lineTo(.15, .62); p.arc(0, .84, .27, -.96, 4.1); p.lineTo(-.15, -.23); p.arc(0, -.66, .46, 1.91, 4.31); p.closePath();
        p.moveTo(.11, .86); p.arc(0, .86, .11, 0, 7);
      },
    },
    { // compass: lists
      tall: [.47, .865, .085], wide: [.585, .8, .095], name: [0, 1.4],
      seats: [[.28, -.96], [.6, .2], [-.28, .96], [-.6, -.2], [0, 0], [.86, -.6], [-.86, .6]],
      paths: [[0, 1, 2, 3, 0], [3, 4, 1]],
      art(p) {
        p.arc(0, 0, 1.12, 0, 7); p.moveTo(1.02, 0); p.arc(0, 0, 1.02, 0, 7);
        for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = i % 4 ? .94 : .86; p.moveTo(Math.cos(a) * r, Math.sin(a) * r); p.lineTo(Math.cos(a) * 1.02, Math.sin(a) * 1.02); }
        p.moveTo(.28, -.96); p.lineTo(-.28, .96);
      },
    },
  ];
  const DARK = {
    hues: ['#ffc861', '#7cc6ff', '#ff8f70', '#c8b8ff', '#b9e56f', '#d9f0e8'], ink: '232,246,240', grid: '150,220,205',
    top: '#04100f', mid: '#0a2325', low: '#13393a', cloud: [[70, 170, 158], [120, 150, 220]], dust: '225,245,240', glow: 1,
  };
  const LIGHT = {
    hues: ['#945500', '#1b6fbd', '#b93c26', '#6b50c4', '#41700c', '#3f635c'], ink: '16,50,48', grid: '30,95,88',
    top: '#dcebe5', mid: '#e9f2ee', low: '#f7f8f1', cloud: [[96, 178, 164], [150, 176, 214]], dust: '40,95,90', glow: 0,
  };
  const TAU = Math.PI * 2, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
  const ease = t => 1 - (1 - clamp(t, 0, 1)) ** 3;
  const random = seed => () => { seed = seed + 0x6d2b79f5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const rgba = (hex, a) => `rgba(${[1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16))},${a})`;

  return function (root, data, on) {
    const back = root.querySelector('.back'), map = root.querySelector('.map'), c = map.getContext('2d');
    const still = { get matches() { return document.documentElement.dataset.motion === 'off'; } };
    let W, H, D, pane, theme, sprites, frame = 0, start = 0, active = 0, veil = 1;
    let chosen = -1, named = -1, hover = null, picked = null, hits = null, lit = new Set(), beam = null, beamT = 0;
    const cam = { x: 0, y: 0, k: 1 }, goal = { x: 0, y: 0, k: 1 }, tilt = { x: 0, y: 0, gx: 0, gy: 0 };

    const stars = data.projects.map(([id, name, group, count]) => ({ id, name, group, count, r: 1.7 * (count / 700) ** .36, on: 0, tag: 0, pulse: 0 }));
    const byId = new Map(stars.map(s => [s.id, s]));
    const groups = FIGURES.map((figure, g) => {
      const jitter = random(g * 97 + 11), own = stars.filter(s => s.group === g).sort((a, b) => b.count - a.count);
      const drawing = new Path2D(), path = new Path2D(), cos = Math.cos(figure.turn ?? 0), sin = Math.sin(figure.turn ?? 0);
      figure.art(drawing); path.addPath(drawing, new DOMMatrix([cos, sin, -sin, cos, 0, 0]));
      own.forEach((s, i) => {
        const seat = figure.seats[i] ?? [jitter() * 1.4 - .7, jitter() * 1.4 - .7];
        const x = seat[0] + (jitter() - .5) * .07, y = seat[1] + (jitter() - .5) * .07;
        s.u = x * cos - y * sin; s.v = x * sin + y * cos; s.phase = jitter() * TAU; s.eye = !g && (i === 1 || i === 2);
      });
      const lines = figure.paths.map(seats => seats.map(i => own[i]).filter(Boolean)).filter(l => l.length > 1);
      return { figure, own, path, lines, on: 1 };
    });
    const order = [...stars].sort((a, b) => b.count - a.count); order.forEach((s, i) => s.order = i);

    // ---- drawing that is prepared once per size and theme

    function paintBack() {
      const pad = .06, w = Math.round(W * (1 + pad * 2)), h = Math.round(H * (1 + pad * 2)), d = Math.min(D, 1.5);
      back.width = w * d; back.height = h * d; Object.assign(back.style, { width: w + 'px', height: h + 'px', left: -W * pad + 'px', top: -H * pad + 'px' });
      const b = back.getContext('2d'); b.scale(d, d);
      const px = pane.x + W * pad, py = pane.y + H * pad, g = b.createLinearGradient(0, 0, w * .25, h);
      g.addColorStop(0, theme.top); g.addColorStop(.55, theme.mid); g.addColorStop(1, theme.low); b.fillStyle = g; b.fillRect(0, 0, w, h);
      // the Milky Way: noise inside a diagonal band, worked out small and scaled up
      const n = 240, m = Math.round(n * h / w), small = new OffscreenCanvas(n, m), s = small.getContext('2d'), image = s.createImageData(n, m), rnd = random(5);
      const lattice = Float32Array.from({ length: 4096 }, rnd), at = (x, y) => lattice[(x & 63) + (y & 63) * 64];
      const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, p = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v); return mix(mix(at(i, j), at(i + 1, j), p), mix(at(i, j + 1), at(i + 1, j + 1), p), q); };
      const cloud = (x, y) => { let v = 0, a = .5; for (let o = 0; o < 5; o++) { v += a * noise(x, y); x = x * 2.03 + 7; y = y * 2.03 + 3; a *= .5; } return v; };
      const cx = (px + pane.w * .5) / w, cy = (py + pane.h * .45) / h, ratio = h / w, band = new Float32Array(n * m);
      for (let y = 0, i = 0; y < m; y++) for (let x = 0; x < n; x++, i++) {
        const X = x / n - cx, Y = (y / m - cy) * ratio, across = (X * .5 + Y * .87) / (ratio * .34) + (cloud(x / 34, y / 34) - .5) * 1.5;
        const v = Math.exp(-across * across * 1.7) * clamp((cloud(x / 22 + 9, y / 22) - .26) * 2.3, 0, 1), side = clamp((x / n * w - pane.x * .86) / (pane.w * .5), .16, 1);
        band[i] = v * side; const t = clamp(cloud(x / 40 + 30, y / 40 + 11) * 2 - .5, 0, 1);
        for (let q = 0; q < 3; q++) image.data[i * 4 + q] = mix(theme.cloud[0][q], theme.cloud[1][q], t);
        image.data[i * 4 + 3] = v * side * (theme.glow ? 105 : 120);
      }
      s.putImageData(image, 0, 0); b.imageSmoothingQuality = 'high'; b.drawImage(small, 0, 0, w, h);
      // far stars: more of them inside the band, fewer behind the text
      const count = w * h / (theme.glow ? 1500 : 2600);
      for (let i = 0; i < count; i++) {
        const x = rnd() * w, y = rnd() * h, v = band[Math.floor(y / h * m) * n + Math.floor(x / w * n)] || 0;
        if (rnd() > .35 + v * 1.6) continue;
        const text = x < px ? .4 : 1, size = .35 + rnd() ** 6 * 1.1;
        b.fillStyle = `rgba(${theme.dust},${(.12 + rnd() * .5 + v * .3) * text * (theme.glow ? 1 : .55)})`; b.beginPath(); b.arc(x, y, size, 0, TAU); b.fill();
      }
      if (theme.glow) { // grain, so the dark gradient does not show bands
        const tile = new OffscreenCanvas(384, 384), t = tile.getContext('2d'), grain = t.createImageData(384, 384);
        for (let i = 0; i < grain.data.length; i += 4) { grain.data[i] = grain.data[i + 1] = grain.data[i + 2] = rnd() * 255; grain.data[i + 3] = 6; }
        t.putImageData(grain, 0, 0); b.fillStyle = b.createPattern(tile, 'repeat'); b.fillRect(0, 0, w, h);
      }
    }

    function makeSprites() {
      sprites = theme.hues.map(hue => {
        const s = new OffscreenCanvas(256, 256), x = s.getContext('2d'), g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
        const stops = theme.glow ? [[0, .95], [.07, .8], [.13, .34], [.3, .11], [.6, .03], [1, 0]] : [[0, .34], [.16, .24], [.36, .1], [1, 0]];
        for (const [at, a] of stops) g.addColorStop(at, rgba(hue, a));
        x.fillStyle = g; x.fillRect(0, 0, 256, 256); return s;
      });
    }

    function measure() {
      const box = root.getBoundingClientRect(); W = box.width; H = box.height; D = Math.min(devicePixelRatio || 1, 2);
      const column = document.querySelector('.column').getBoundingClientRect(), split = getComputedStyle(root).position === 'fixed';
      const left = split ? column.right + 28 : 0, top = split ? 0 : 58; pane = { x: left, y: top, w: W - left, h: split ? H : H * .93 - top, split, small: W < 520 };
      theme = getComputedStyle(root).colorScheme.includes('dark') ? DARK : LIGHT;
      map.width = W * D; map.height = H * D;
      const wide = pane.w / pane.h > 1.5, side = wide ? pane.h : Math.min(pane.w, pane.h * .95);
      for (const g of groups) {
        const [x, y, r] = wide ? g.figure.wide : g.figure.tall;
        g.x = pane.x + pane.w * x; g.y = pane.y + pane.h * y; g.r = side * r;
        for (const s of g.own) { s.x = g.x + s.u * g.r; s.y = g.y + s.v * g.r; }
      }
      const small = clamp(side / 900, .55, 1.15); for (const s of stars) s.size = Math.max(1.3, s.r * small);
      makeSprites(); paintBack(); aim(); Object.assign(cam, goal); wake();
    }

    // ---- camera, labels

    const seen = (p, v = cam) => { const m = pane.x + pane.w / 2, n = pane.y + pane.h / 2; return [m + (p.x - v.x) * v.k, n + (p.y - v.y) * v.k]; };

    const reach = (s, k) => s.size * Math.sqrt(k) * 1.45 + 6; // from a star's centre to its name

    function aim() {
      if (chosen < 0) Object.assign(goal, { x: pane.x + pane.w / 2, y: pane.y + pane.h / 2, k: 1 });
      else {
        const g = groups[chosen], k = clamp(Math.min(pane.w, pane.h) * .3 / g.r, 1, 3.4);
        // leave the corner to the robot
        Object.assign(goal, { x: g.x + (pane.split ? .02 * pane.w : .12 * pane.w) / k, y: g.y + (pane.split ? .09 : .03) * pane.h / k, k });
      }
      label();
    }

    function label() { // decide which names fit once the camera has arrived
      const taken = [], font = pane.small ? 12 : 14; c.font = `560 ${font}px "Mona Sans", sans-serif`;
      const free = (x, y, w, h) => x > pane.x - 8 && x + w < W - 10 && y > 4 && y + h < H - 4 && !taken.some(t => x < t[0] + t[2] && x + w > t[0] && y < t[1] + t[3] && y + h > t[1]);
      const box = root.getBoundingClientRect();
      for (const [selector, inset] of [['.robot', .16], ['.links', 0], ['.name', 0], ['.legend', 0]]) {
        const b = document.querySelector(selector).getBoundingClientRect(); if (b.width) taken.push([b.left - box.left + b.width * inset, b.top - box.top + b.height * inset, b.width, b.height + 4]);
      }
      groups.forEach((g, i) => {
        c.font = `640 ${chosen === i ? 20 : pane.small ? 12 : 16}px "Mona Sans", sans-serif`;
        const [x, y] = seen({ x: g.x + g.figure.name[0] * g.r, y: g.y + g.figure.name[1] * g.r }, goal), w = c.measureText(data.names[i]).width; g.width = w;
        if (chosen < 0 || chosen === i) taken.push([x - w / 2 - 6, y - 12, w + 12, 24]);
      });
      for (const s of stars) { const [x, y] = seen(s, goal), r = s.size * 1.3; taken.push([x - r, y - r, r * 2, r * 2]); }
      const [faceX, faceY] = seen(groups[0], goal), face = groups[0].r * goal.k, clear = taken.length;
      c.font = `560 ${font}px "Mona Sans", sans-serif`;
      const wanted = order.filter(s => chosen >= 0 ? s.group === chosen : !pane.small && (lit.has(s.id) || s.order < 7));
      for (const s of stars) s.side = null;
      let placed = 0;
      for (const s of [hover, picked].filter(Boolean).concat(wanted)) {
        if (s.side) continue;
        const [x, y] = seen(s, goal), w = c.measureText(s.name).width, r = reach(s, goal.k), h = font + 4;
        const right = [r, -h / 2, 'left'], left = [-r - w, -h / 2, 'right'], up = [-w / 2, -r - h, 'center'], down = [-w / 2, r, 'center'];
        const flat = Math.abs(s.u) > .3, sides = flat ? (s.u > 0 ? [right, up, down, left] : [left, up, down, right]) : s.v < 0 ? [up, right, left, down] : [down, right, left, up];
        taken.length = clear + placed; if (s.group) taken.push([faceX - face * 1.15, faceY - face * .72, face * 2.3, face * 1.35]);
        const fit = sides.find(([dx, dy]) => free(x + dx, y + dy, w, h)) ?? (s === hover || s === picked ? sides[0] : null);
        if (fit) { taken.length = clear + placed++; taken.push([x + fit[0], y + fit[1], w, h]); s.side = s.last = fit; s.h = h; }
      }
    }

    // ---- one frame

    function draw(now) {
      const first = !start; frame = 0; if (first) start = now;
      const t = still.matches ? 9e9 : now - start, dt = Math.min(1, (now - (draw.last || now - 16)) / 1000 * 60); draw.last = now;
      const follow = first && still.matches ? 1 : 1 - .9 ** dt; let moving = false; // without motion the first frame is complete
      if (still.matches) { // no flight: the new view fades in
        if (cam.k !== goal.k || cam.x !== goal.x || cam.y !== goal.y) { Object.assign(cam, goal); veil = 0; }
        tilt.x = tilt.y = 0;
      }
      else {
        for (const q of ['x', 'y', 'k']) { const d = goal[q] - cam[q]; cam[q] += d * follow * .8; if (Math.abs(d) > (q === 'k' ? .002 : .2)) moving = true; else cam[q] = goal[q]; }
        tilt.x += (tilt.gx - tilt.x) * follow * .4; tilt.y += (tilt.gy - tilt.y) * follow * .4;
      }
      const k = cam.k, zoom = 1 + (k - 1) * .1;
      back.style.transform = `translate(${tilt.x * -7}px,${tilt.y * -7}px) scale(${zoom})`;
      c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, W, H);
      c.save(); c.beginPath(); c.rect(pane.split ? pane.x - 26 : 0, 0, W, H); c.clip();
      c.translate(tilt.x * 5, tilt.y * 5);
      veil = Math.min(1, veil + .07 * dt); if (veil < 1) moving = true; map.style.opacity = veil;
      const open = ease((t - 250) / 1500);

      // the chart behind the stars: circles and hour lines around the robot's face, and a ruled ring
      const pole = seen(groups[0]), unit = Math.min(pane.w, pane.h) * k; c.lineWidth = 1;
      c.strokeStyle = `rgba(${theme.grid},${(theme.glow ? .1 : .16) * open})`; c.beginPath();
      for (const r of [.13, .26, .39]) { c.moveTo(pole[0] + unit * r, pole[1]); c.arc(...pole, unit * r, 0, TAU); }
      for (let i = 0; i < 24; i++) { const a = i / 24 * TAU + .06, r0 = i % 2 ? .26 : .13; c.moveTo(pole[0] + Math.cos(a) * unit * r0, pole[1] + Math.sin(a) * unit * r0); c.lineTo(pole[0] + Math.cos(a) * unit * 1.4 * open, pole[1] + Math.sin(a) * unit * 1.4 * open); }
      c.stroke();
      const ring = unit * .52, turn = now / 90000 * (still.matches ? 0 : 1); c.strokeStyle = `rgba(${theme.grid},${(theme.glow ? .24 : .34) * open})`; c.beginPath();
      c.arc(...pole, ring, 0, TAU); c.moveTo(pole[0] + ring + 13, pole[1]); c.arc(...pole, ring + 13, 0, TAU);
      for (let i = 0; i < 180; i++) { const a = i / 180 * TAU + turn, r = ring + (i % 15 ? i % 5 ? 4 : 8 : 13); c.moveTo(pole[0] + Math.cos(a) * ring, pole[1] + Math.sin(a) * ring); c.lineTo(pole[0] + Math.cos(a) * r, pole[1] + Math.sin(a) * r); }
      c.stroke();

      if (pane.split) {
        const fade = c.createLinearGradient(pane.x - 26, 0, pane.x + 130, 0); fade.addColorStop(0, '#000'); fade.addColorStop(1, 'transparent');
        c.globalCompositeOperation = 'destination-out'; c.fillStyle = fade; c.fillRect(pane.x - 40, -20, 170, H + 40); c.globalCompositeOperation = 'source-over';
      }

      const focus = hover ?? picked;
      groups.forEach((g, i) => {
        const wantsOn = chosen < 0 || chosen === i ? 1 : .16; g.on += (wantsOn - g.on) * follow; if (Math.abs(wantsOn - g.on) > .01) moving = true;
        const hot = chosen === i || named === i || focus?.group === i, [x, y] = seen(g), r = g.r * k, art = ease((t - 700 - i * 90) / 900) * g.on * (hits && !hot ? .5 : 1);
        c.save(); c.translate(x, y); c.scale(r, r); c.lineWidth = 1.3 / r;
        const tint = (theme.glow ? .05 : .06) * art * (hot ? 1.6 : 1), fill = c.createLinearGradient(0, .7, 0, 1.16); // the robot's chest fades out below
        fill.addColorStop(0, rgba(theme.hues[i], tint)); fill.addColorStop(1, rgba(theme.hues[i], i ? tint : 0)); c.fillStyle = fill; c.fill(g.path, 'evenodd');
        c.strokeStyle = rgba(theme.hues[i], (theme.glow ? .27 : .34) * art * (hot ? 1.5 : 1)); c.stroke(g.path); c.restore();
        const drawn = ease((t - 420 - i * 80) / 1100); c.strokeStyle = rgba(theme.hues[i], (theme.glow ? .5 : .62) * g.on * (hits ? .5 : 1)); c.lineWidth = hot ? 1.6 : 1.1; c.beginPath();
        for (const line of g.lines) for (let j = 1; j < line.length; j++) {
          const p = drawn * line.length - j + 1; if (p <= 0) break;
          const a = seen(line[j - 1]), b = seen(line[j]), len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, gap = q => (q.size * Math.sqrt(k) + 5) / len, f = Math.min(1, p);
          const u = gap(line[j - 1]), v = Math.min(f, 1 - gap(line[j])); if (v > u) { c.moveTo(mix(a[0], b[0], u), mix(a[1], b[1], u)); c.lineTo(mix(a[0], b[0], v), mix(a[1], b[1], v)); }
        }
        c.stroke();
        const [nx, ny] = seen({ x: g.x + g.figure.name[0] * g.r, y: g.y + g.figure.name[1] * g.r }), big = chosen === i ? 20 : pane.small ? 12 : 16;
        c.font = `640 ${big}px "Mona Sans", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = rgba(theme.hues[i], ease((t - 900) / 700) * (chosen < 0 ? (hits ? .5 : .95) : chosen === i ? 1 : 0) * g.on); c.fillText(data.names[i], nx, ny);
        g.box = [nx - g.width / 2 - 10, ny - 18, g.width + 20, 36];
      });

      for (const s of stars) {
        const [x, y] = seen(s); s.sx = x + tilt.x * 5; s.sy = y + tilt.y * 5;
        const shown = groups[s.group].on, hit = !hits || hits.has(s.id), goalOn = focus === s ? 1.35 : !hit ? .14 : hits ? 1.15 : lit.has(s.id) || chosen >= 0 || !lit.size ? 1 : .8;
        s.on += (goalOn - s.on) * follow; if (Math.abs(goalOn - s.on) > .02) moving = true;
        const born = ease((t - 180 - s.order * 13) / 500); if (born <= 0) { moving = true; continue; }
        const shut = s.eye && !still.matches && now % 6400 < 190, beat = still.matches ? 1 : 1 + .13 * Math.sin(now / 1000 * (.7 + s.phase * .14) + s.phase * 9), r = (shut ? .3 : 1) * s.size * Math.sqrt(k) * born * (focus === s ? 1.22 : 1), a = clamp(s.on * shown, 0, 1);
        if (theme.glow) {
          c.globalCompositeOperation = 'lighter'; c.globalAlpha = clamp(a * beat, 0, 1); const q = r * 9.5 * (.8 + .2 * s.on); c.drawImage(sprites[s.group], x - q / 2, y - q / 2, q, q);
          if (r > 4.4) { // the biggest stars get a telescope's cross of light
            const l = r * 4.6 * beat, h = r * .17; c.fillStyle = rgba(theme.hues[s.group], .62); c.beginPath();
            for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { c.moveTo(x - dy * h, y - dx * h); c.lineTo(x + dx * l, y + dy * l); c.lineTo(x + dy * h, y + dx * h); } c.fill();
          }
          c.globalCompositeOperation = 'source-over'; c.globalAlpha = clamp(a * 1.5, 0, 1); c.fillStyle = '#fffdf6'; c.beginPath(); c.arc(x, y, r * .62, 0, TAU); c.fill();
        } else {
          c.globalAlpha = a * .9; const q = r * 7; c.drawImage(sprites[s.group], x - q / 2, y - q / 2, q, q);
          c.globalAlpha = clamp(a, 0, 1); c.fillStyle = theme.hues[s.group]; c.beginPath();
          if (r > 4.4) { for (let i = 0; i < 8; i++) { const w = i / 8 * TAU - TAU / 4, l = i % 2 ? r * .62 : r * 1.55; c.lineTo(x + Math.cos(w) * l, y + Math.sin(w) * l); } c.closePath(); } else c.arc(x, y, r, 0, TAU);
          c.fill();
        }
        if (focus === s) { const w = r * 2 + 9 + (still.matches ? 0 : Math.sin(now / 320) * 1.5); c.globalAlpha = 1; c.strokeStyle = theme.hues[s.group]; c.lineWidth = 1.6; c.beginPath(); c.arc(x, y, w, 0, TAU); c.stroke(); }
        c.globalAlpha = 1;
      }

      const font = pane.small ? 12 : 14; c.textBaseline = 'middle'; c.font = `560 ${font}px "Mona Sans", sans-serif`;
      for (const s of stars) {
        const want = s.side && (!hits || hits.has(s.id)) && t > 1000 && !(s === hover && !beam) ? 1 : 0; s.tag += (want - s.tag) * Math.min(1, follow * 1.4); if (Math.abs(want - s.tag) > .02) moving = true; if (s.tag < .02 || !s.last) continue;
        const [x, y] = seen(s), r = reach(s, k), side = s.last[2], big = focus === s;
        c.textAlign = side; const tx = x + (side === 'left' ? r : side === 'right' ? -r : 0), ty = y + (side === 'center' ? (s.last[1] < 0 ? -r - s.h / 2 : r + s.h / 2) : 0);
        if (theme.glow) { c.shadowColor = 'rgba(3,14,14,.9)'; c.shadowBlur = 6; } c.fillStyle = `rgba(${theme.ink},${s.tag * clamp(s.on, .3, 1) * (big ? 1 : .94) * groups[s.group].on})`; c.fillText(s.name, tx, ty); c.shadowBlur = 0;
      }
      c.restore();

      // a thread of light from the row to its star
      const wants = beam && focus && beam.star === focus && pane.split; beamT = clamp(beamT + (wants ? .09 : -.14) * dt, 0, 1);
      if (wants) draw.beam = { star: focus, from: beam.from };
      if (beamT > 0 && draw.beam) {
        const s = draw.beam.star, [x0, y0] = draw.beam.from(), l = Math.max(60, (s.sx - x0) * .5), e = ease(beamT), hue = theme.hues[s.group], g = c.createLinearGradient(x0, 0, s.sx, 0);
        g.addColorStop(0, rgba(hue, 0)); g.addColorStop(.12, rgba(hue, .85 * e)); g.addColorStop(1, rgba(hue, .5 * e)); c.strokeStyle = g; c.lineWidth = 1.4;
        const path = new Path2D(); path.moveTo(x0, y0); path.bezierCurveTo(x0 + l, y0, s.sx - l * .7, s.sy, s.sx, s.sy); const long = Math.hypot(s.sx - x0, s.sy - y0) * 1.25; if (!still.matches) c.setLineDash([long * e, long * 2]); c.stroke(path); c.setLineDash([]);
        moving = true;
      }
      if (!root.isConnected || document.hidden) return;
      if (moving || t < 2600) wake(); else if (!still.matches && now - active < (pane.split ? 25000 : 4500)) setTimeout(wake, 34);
    }
    function wake() { if (!frame) frame = requestAnimationFrame(draw); }
    const stir = () => { active = performance.now(); wake(); };

    // ---- pointer

    const find = e => {
      const box = root.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top; let best = null, near = 1e9;
      for (const s of stars) { if (groups[s.group].on < .5 && chosen >= 0) continue; const d = Math.hypot(s.sx - x, s.sy - y) - s.size * Math.sqrt(cam.k); if (d < near) { near = d; best = s; } }
      if (near < 16) return { star: best };
      const g = groups.findIndex(g => g.box && x > g.box[0] && x < g.box[0] + g.box[2] && y > g.box[1] && y < g.box[1] + g.box[3]); return { group: chosen < 0 ? g : -1 };
    };
    map.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const { star, group } = find(e); map.style.cursor = star || group >= 0 ? 'pointer' : ''; named = star ? -1 : group ?? -1;
      if ((star ?? null) !== hover) { hover = star ?? null; beam = null; label(); on.hover(hover); } stir();
    });
    map.addEventListener('pointerleave', () => { named = -1; if (hover) { hover = null; label(); on.hover(null); stir(); } });
    map.addEventListener('click', e => { const { star, group } = find(e); if (star) on.pick(star); else if (group >= 0) on.choose(group); else if (chosen >= 0) on.choose(-1); stir(); });
    addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; tilt.gx = e.clientX / innerWidth - .5; tilt.gy = e.clientY / innerHeight - .5; stir(); }, { passive: true });
    document.addEventListener('visibilitychange', stir); addEventListener('scroll', stir, { passive: true });

    let late; const again = () => { clearTimeout(late); late = setTimeout(measure, 120); };
    new ResizeObserver(again).observe(root); matchMedia('(prefers-color-scheme: dark)').addEventListener('change', measure);
    new MutationObserver(measure).observe(document.documentElement, { attributeFilter: ['data-theme'] });
    measure(); document.fonts.load('600 16px "Mona Sans"').then(() => { label(); stir(); });

    return {
      replay() { start = 0; stir(); },
      where: s => [s.sx, s.sy],
      choose(g) { if (g !== chosen) { chosen = g; aim(); stir(); } },
      match(ids) { hits = ids; stir(); },
      light(ids) { lit = ids; label(); stir(); },
      point(id, from) { hover = id ? byId.get(id) : null; beam = hover && from ? { star: hover, from } : null; label(); stir(); },
      pick(id, from) { picked = id ? byId.get(id) : null; if (picked && from && !hover) beam = { star: picked, from }; label(); stir(); },
    };
  };
})();
