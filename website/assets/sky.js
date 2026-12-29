/*
 * The star map. Every project is a star sized by its GitHub stars, and every category is a
 * constellation drawn in star dust as what it is for: a robot, a magnifying glass, a flask, a
 * pencil, a wrench and a compass. The map shows no words until something is pointed at. All it
 * says is also in the list, so it is hidden from screen readers.
 */
const Sky = (() => {
  // One unit is the figure's radius. Seats are filled in order, biggest star first, and sit on the
  // figure's outline. Empty seats stay dark, so projects can come and go without a change here.
  // art() draws closed shapes into p and loose lines into q.
  const FIGURES = [
    { // robot: autonomous research
      tall: [.5, .49, .245],
      wide: [.385, .56, .285],
      name: [.03, 1.02],
      seats: [
        [.3, -1.2],
        [-.33, -.12],
        [.36, -.12],
        [-.76, -.6],
        [.76, -.6],
        [.76, .48],
        [-.76, .48],
        [.1, -.7],
        [-1.14, -.06],
        [1.14, -.06],
        [.015, .24],
        [-.775, .885],
        [.815, .885],
        [.02, .58],
        [-.86, -.32],
        [.86, .2],
        [-.25, .13],
        [.28, .13],
        [-.86, .2],
        [-.3, -.7],
        [.02, .78],
        [.86, -.32],
        [.44, .58],
        [-.4, .58],
        [.45, -.7],
        [-.4, .78],
        [.44, .78],
      ],
      art(p, q) {
        p.roundRect(-.86, -.7, 1.72, 1.28, .34);
        p.roundRect(-.62, -.47, 1.24, .84, .2);
        for (const s of [-1, 1]) {
          p.moveTo(s * .86, -.32);
          p.quadraticCurveTo(s * 1.16, -.3, s * 1.14, -.06);
          p.quadraticCurveTo(s * 1.16, .18, s * .86, .2);
        }
        q.moveTo(.1, -.7);
        q.quadraticCurveTo(.12, -.98, .3, -1.2);
        q.moveTo(-.25, .13);
        q.quadraticCurveTo(.015, .35, .28, .13);
        q.moveTo(-.22, .58);
        q.lineTo(-.24, .78);
        q.moveTo(.24, .58);
        q.lineTo(.26, .78);
        q.moveTo(-.4, .78);
        q.quadraticCurveTo(-.86, .8, -.98, 1.16);
        q.moveTo(-.4, .78);
        q.lineTo(.44, .78);
        q.quadraticCurveTo(.9, .8, 1.02, 1.16);
      },
    },
    { // magnifying glass: deep research
      tall: [.225, .2, .155],
      wide: [.125, .36, .2],
      name: [-.22, -1.16],
      seats: [
        [-.809, -.598],
        [.98, .98],
        [.356, -.617],
        [.27, .28],
        [-.332, .471],
        [-.894, -.029],
        [-.196, -.92],
        [.62, .62],
        [.475, -.14],
        [-.719, .271],
        [-.24, -.2],
        [.05, -.32],
        [-.5, -.1],
      ],
      art(p, q) {
        p.arc(-.22, -.22, .7, 0, 7);
        q.arc(-.22, -.22, .46, 3.45, 4.5);
        p.moveTo(.22, .34);
        p.lineTo(.34, .22);
        p.lineTo(1.04, .92);
        p.arc(.98, .98, .085, -.785, 2.356);
        p.closePath();
      },
    },
    { // flask: code and experiments
      tall: [.8, .225, .155],
      wide: [.645, .34, .215],
      name: [0, 1.24],
      seats: [
        [.86, .907],
        [-.25, -1.04],
        [-.86, .907],
        [.25, -1.04],
        [-.25, -.32],
        [.25, -.32],
        [.607, .3],
        [-.607, .3],
        [-.14, .56],
        [.02, .97],
        [.24, .02],
        [-.25, -.68],
        [.03, .305],
        [.42, .62],
        [-.4, .97],
        [.45, .97],
      ],
      art(p, q) {
        q.moveTo(-.34, -1.04);
        q.lineTo(.34, -1.04);
        p.moveTo(-.25, -1.04);
        p.lineTo(-.25, -.32);
        p.lineTo(-.86, .74);
        p.quadraticCurveTo(-.94, .96, -.7, .97);
        p.lineTo(.7, .97);
        p.quadraticCurveTo(.94, .96, .86, .74);
        p.lineTo(.25, -.32);
        p.lineTo(.25, -1.04);
        q.moveTo(-.607, .3);
        q.bezierCurveTo(-.3, .16, -.2, .42, .06, .3);
        q.bezierCurveTo(.28, .2, .4, .36, .607, .3);
        for (const [x, y, r] of [[-.14, .56, .1], [.24, .02, .07], [.42, .62, .07], [.02, -.3, .04]]) {
          q.moveTo(x + r, y);
          q.arc(x, y, r, 0, 7);
        }
      },
    },
    { // pencil: academic writing
      tall: [.16, .8, .105],
      wide: [.2, .79, .115],
      name: [.1, 1.36],
      seats: [[-.92, .92], [.96, -.545], [-.64, .2], [.56, -.94], [-.2, .64], [.01, -.11], [.472, -.02], [-.09, -.35]],
      art(p, q) {
        p.moveTo(-.92, .92);
        p.lineTo(-.64, .2);
        p.lineTo(.46, -.9);
        p.quadraticCurveTo(.56, -.98, .66, -.9);
        p.lineTo(.92, -.64);
        p.quadraticCurveTo(1, -.54, .92, -.46);
        p.lineTo(-.2, .64);
        p.closePath();
        q.moveTo(-.64, .2);
        q.quadraticCurveTo(-.5, .22, -.46, .36);
        q.quadraticCurveTo(-.26, .42, -.2, .64);
        q.moveTo(.26, -.7);
        q.lineTo(.72, -.26);
        q.moveTo(-.46, .36);
        q.lineTo(.48, -.58);
      },
    },
    { // wrench: skills
      tall: [.125, .53, .1],
      wide: [.075, .77, .115],
      name: [.1, 1.42],
      turn: -.62,
      seats: [
        [0, -.6],
        [-.18, -1.08],
        [0, 1.11],
        [.18, -1.08],
        [.15, .22],
        [0, .86],
        [-.15, -.02],
        [-.46, -.66],
        [.46, -.66],
      ],
      art(p, q) {
        p.moveTo(-.18, -1.08);
        p.lineTo(-.18, -.76);
        p.quadraticCurveTo(-.17, -.6, 0, -.6);
        p.quadraticCurveTo(.17, -.6, .18, -.76);
        p.lineTo(.18, -1.08);
        p.arc(0, -.66, .46, -1.17, 1.23);
        p.lineTo(.15, .62);
        p.arc(0, .84, .27, -.96, 4.1);
        p.lineTo(-.15, -.23);
        p.arc(0, -.66, .46, 1.91, 4.31);
        p.closePath();
        p.moveTo(.11, .86);
        p.arc(0, .86, .11, 0, 7);
      },
    },
    { // compass: lists
      tall: [.42, .865, .085],
      wide: [.585, .8, .095],
      name: [0, 1.42],
      seats: [[.297, -1.018], [.34, .1], [-.297, 1.018], [-.34, -.1], [0, 0], [.86, -.62], [-.86, .62]],
      art(p, q) {
        p.arc(0, 0, 1.06, 0, 7);
        for (let i = 0; i < 12; i++) {
          const a = i * Math.PI / 6 - 1.287;
          const r = i % 3 ? .95 : .88;
          q.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          q.lineTo(Math.cos(a) * 1.06, Math.sin(a) * 1.06);
        }
        p.moveTo(.297, -1.018);
        p.lineTo(.34, .1);
        p.lineTo(-.297, 1.018);
        p.lineTo(-.34, -.1);
        p.closePath();
        q.moveTo(-.34, -.1);
        q.lineTo(.34, .1);
      },
    },
  ];
  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = (t) => 1 - (1 - clamp(t, 0, 1)) ** 3;
  const random = (seed) => () => {
    seed = seed + 0x6d2b79f5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const parts = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const rgba = (hex, a) => `rgba(${parts(hex)},${a})`;

  const DARK = {
    hues: ['#ffc861', '#7cc6ff', '#ff8f70', '#c8b8ff', '#b9e56f', '#d9f0e8', '#fff3d6'],
    far: '#e6eeff',
    ink: '#f2f8fa',
    grid: '150,190,225',
    night: 1,
  };
  const LIGHT = {
    hues: ['#945500', '#1b6fbd', '#b93c26', '#6b50c4', '#41700c', '#3f635c', '#8a4b00'],
    far: '#6d8ca6',
    ink: '#102a34',
    grid: '30,75,100',
    night: 0,
  };

  // ---- behind the stars, on the graphics card: clouds, and the dust that draws the constellations

  const FAR = 6; // the far stars are the last group of dust
  const START = `#version 300 es
    precision highp float;
    uniform vec2 size;
    uniform float night;

    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * f * (f * (f * 6. - 15.) + 10.);
      float top = mix(hash(i), hash(i + vec2(1, 0)), f.x);
      float bottom = mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x);
      return mix(top, bottom, f.y);
    }
  `;
  const FULL = `${START}
    void main() { // one triangle that covers the canvas
      gl_Position = vec4(vec2(gl_VertexID << 1 & 2, gl_VertexID & 2) * 2. - 1., 0, 1);
    }
  `;

  // Noise that is bent by noise that is bent by noise, in the colours of the constellations around it.
  const CLOUDS = `${START}
    uniform vec2 pole;
    uniform float edge;
    uniform vec4 seat[7]; // x, y, radius and light of each group
    uniform vec3 hue[7];
    out vec4 colour;

    float cloud(vec2 p) {
      float sum = 0., weight = .5;
      for (int i = 0; i < 7; i++) {
        sum += weight * noise(p);
        p = mat2(.8, .6, -.6, .8) * p * 2.02 + 11.7;
        weight *= .5;
      }
      return sum;
    }

    vec3 hex(int c) {
      return vec3(c >> 16 & 255, c >> 8 & 255, c & 255) / 255.;
    }

    void main() {
      vec2 px = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
      vec2 p = (px - pole) / size.y * 1.75 + 1.3;
      vec2 q = vec2(cloud(p), cloud(p + vec2(5.2, 1.3)));
      vec2 r = vec2(cloud(p + 2.6 * q + vec2(1.7, 9.2)), cloud(p + 2.6 * q + vec2(8.3, 2.8)));
      float f = cloud(p + 2.8 * r);

      vec3 tint = vec3(0);
      float sum = 0.;
      for (int i = 0; i < 6; i++) {
        vec2 d = px - seat[i].xy + (r - .5) * seat[i].z;
        float a = seat[i].w * exp(-dot(d, d) / (seat[i].z * seat[i].z * 1.7));
        sum += a;
        tint += hue[i] * a;
      }
      float side = mix(.22, 1., smoothstep(edge - size.y * .1, edge + size.y * .3, px.x)); // calm behind the list
      tint /= max(sum, .001);
      sum = min(sum, 1.) * side;

      vec3 c;
      if (night > .5) {
        c = mix(hex(0x040810), hex(0x0a1524), px.y / size.y) + hex(0x1b4a6b) * side * smoothstep(.32, .9, r.x) * .5;
        c = mix(c, tint * .5, sum * smoothstep(.26, .82, f) * .62);
        c += tint * sum * pow(clamp(f * 1.4 - .42, 0., 1.), 3.) * .55;
      } else {
        c = mix(hex(0xf8fbfd), hex(0xeef4f8), px.y / size.y);
        c = mix(c, hex(0xc4e0f2), side * smoothstep(.4, .85, r.x) * .55);
        c = mix(c, mix(tint, vec3(1), .3), sum * smoothstep(.3, .85, f) * .62);
      }
      colour = vec4(c + (hash(gl_FragCoord.xy + .5) - .5) * .008, 1);
    }
  `;

  // The clouds of the last view and of this one, drifting a little, under a fine grain.
  const SHOW = `${START}
    uniform sampler2D before, after;
    uniform float fade, zoom, time, dpr;
    uniform vec2 shift;
    out vec4 colour;

    void main() {
      vec2 uv = gl_FragCoord.xy / size;
      vec2 at = (uv - .5) * .88 / zoom + .5 + shift;
      at += (vec2(noise(uv * 4. + time * .06), noise(uv * 4. + 9. - time * .05)) - .5) * .022;
      float grain = hash(floor(gl_FragCoord.xy / dpr) + .5) - .5;
      colour = mix(texture(before, at), texture(after, at), fade) + grain * (night > .5 ? .022 : .014);
    }
  `;

  const DUST = `${START}
    layout(location = 0) in vec4 grain; // x, y, size and light
    layout(location = 1) in vec2 more; // its group, and a number of its own from 0 to 1
    uniform vec4 seat[7];
    uniform vec3 hue[7], hand;
    uniform float form[7], much[7], dpr, time, alive, grow;
    out vec4 tint;

    void main() {
      int i = int(more.x);
      float a = more.y * 81.68, one = fract(more.y * 37.);
      float age = 1. - pow(1. - clamp(form[i] * 1.7 - one * .7, 0., 1.), 3.);

      vec2 p = seat[i].xy + grain.xy * seat[i].z;
      p += vec2(cos(a), sin(a)) * (1. - age) * (60. + 260. * one); // flies in
      p += vec2(sin(time * .5 + a), cos(time * .43 + a * 1.7)) * alive * 1.6; // floats
      vec2 d = p - hand.xy;
      p += normalize(d + .001) * hand.z * exp(-dot(d, d) / 3800.); // makes room for the pointer

      float wide = grain.z * (i < ${FAR} ? grow : 1.) * dpr, px = max(wide, 1.6);
      float twinkle = 1. + alive * .4 * sin(time * (.8 + one * 2.) + a);
      bool spare = fract(more.y * 17.) > much[i]; // a small figure needs less dust
      gl_Position = spare ? vec4(2, 2, 0, 1) : vec4((p / size * 2. - 1.) * vec2(1, -1), 0, 1);
      gl_PointSize = px + 1.;
      tint.rgb = mix(hue[i], vec3(1), night * pow(grain.w, 4.) * .6);
      tint.a = grain.w * seat[i].w * age * min(1., wide / px) * twinkle;
    }
  `;
  const GRAIN = `${START}
    in vec4 tint;
    out vec4 colour;

    void main() {
      float a = tint.a * smoothstep(.5, .22, length(gl_PointCoord - .5));
      colour = vec4(tint.rgb * a, a * (1. - night));
    }
  `;

  function painter(canvas, grains) { // nothing where the graphics card cannot be used
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false });
    if (!gl) return null;
    const program = (vertex, fragment) => {
      const made = gl.createProgram();
      const at = {};
      const shaders = [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]].map(([type, code]) => {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, code);
        gl.compileShader(shader);
        gl.attachShader(made, shader);
        return shader;
      });
      gl.linkProgram(made);
      if (!gl.getProgramParameter(made, gl.LINK_STATUS)) {
        throw new Error(shaders.map((shader) => gl.getShaderInfoLog(shader)).join() || gl.getProgramInfoLog(made));
      }
      return Object.assign((values) => {
        gl.useProgram(made);
        for (const [name, [length, value]] of Object.entries(values)) {
          if (at[name] ??= gl.getUniformLocation(made, name)) gl[`uniform${length}fv`](at[name], value);
        }
      }, { made });
    };
    const clouds = program(FULL, CLOUDS);
    const show = program(FULL, SHOW);
    const dust = program(DUST, GRAIN);
    const layers = [0, 1].map(() => [gl.createTexture(), gl.createFramebuffer()]);
    const points = gl.createVertexArray();
    let top = 0;
    show({});
    gl.uniform1i(gl.getUniformLocation(show.made, 'after'), 1);
    gl.bindVertexArray(points);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, grains, gl.STATIC_DRAW);
    for (const [at, length, from] of [[0, 4, 0], [1, 2, 16]]) {
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, length, gl.FLOAT, false, 24, from);
    }
    return {
      clouds(w, h, values) { // into the layer that is not showing
        const [texture, frame] = layers[top = 1 - top];
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        for (const name of ['TEXTURE_WRAP_S', 'TEXTURE_WRAP_T']) {
          gl.texParameteri(gl.TEXTURE_2D, gl[name], gl.CLAMP_TO_EDGE);
        }
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
        gl.viewport(0, 0, w, h);
        gl.disable(gl.BLEND);
        gl.bindVertexArray(null);
        clouds({ size: [2, [w, h]], ...values });
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      },
      frame(W, H, values) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.disable(gl.BLEND);
        gl.bindVertexArray(null);
        [layers[1 - top], layers[top]].forEach(([texture], i) => {
          gl.activeTexture(gl.TEXTURE0 + i);
          gl.bindTexture(gl.TEXTURE_2D, texture);
        });
        show({ ...values, size: [2, [canvas.width, canvas.height]] });
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, values.night[1][0] ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA);
        gl.bindVertexArray(points);
        dust({ ...values, size: [2, [W, H]] });
        gl.drawArrays(gl.POINTS, 0, grains.length / 6);
      },
    };
  }

  // Where the grains of one figure lie: on its lines, around them, and a few inside.
  function sprinkle(shape, outline, rnd) {
    const S = 300;
    const unit = S / 3;
    const c = new OffscreenCanvas(S, S).getContext('2d', { willReadFrequently: true });
    c.translate(S / 2, S / 2);
    c.scale(unit, unit);
    c.lineWidth = 1.3 / unit;
    const cells = (paint) => {
      c.clearRect(-2, -2, 4, 4);
      paint();
      const pixels = c.getImageData(0, 0, S, S).data;
      const found = [];
      for (let i = 0; i < S * S; i++) if (pixels[i * 4 + 3] > 127) found.push(i);
      return found;
    };
    const line = cells(() => c.stroke(outline));
    const inside = cells(() => c.fill(shape, 'evenodd'));
    const bell = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(TAU * rnd());
    const grains = [];
    for (let i = 0, n = line.length * 8; i < n; i++) {
      const kind = rnd();
      const within = kind > .9 && inside.length;
      const from = within ? inside : line;
      const cell = from[rnd() * from.length | 0];
      const far = within ? 0 : kind < .5 ? .012 : kind < .82 ? .036 : .085;
      grains.push(
        (cell % S + rnd() - S / 2) / unit + bell() * far,
        ((cell / S | 0) + rnd() - S / 2) / unit + bell() * far,
        .7 + rnd() ** 8 * 2.4,
        (within ? .3 : kind < .82 ? 1 : .6) * (.14 + rnd() ** 2.6 * .86),
      );
    }
    return grains;
  }

  return function (root, data, chosen, fresh, on) { // chosen: the category in view, or -1; fresh: play the opening
    const back = root.querySelector('.back');
    const map = root.querySelector('.map');
    const c = map.getContext('2d');
    const still = () => document.documentElement.dataset.motion === 'off';

    const stars = data.projects.map(([id, name, group, count]) => {
      return { id, name, group, count, r: 1.55 * (count / 700) ** .42, on: 0, tag: 0 };
    });
    const byId = new Map(stars.map((s) => [s.id, s]));
    [...stars].sort((a, b) => b.count - a.count).forEach((s, i) => s.order = i);

    const grains = [];
    const groups = FIGURES.map((figure, i) => {
      const rnd = random(i * 97 + 11);
      const own = stars.filter((s) => s.group === i).sort((a, b) => b.count - a.count);
      const p = new Path2D();
      const q = new Path2D();
      figure.art(p, q);
      const cos = Math.cos(figure.turn ?? 0);
      const sin = Math.sin(figure.turn ?? 0);
      const turn = new DOMMatrix([cos, sin, -sin, cos, 0, 0]);
      const shape = new Path2D();
      const outline = new Path2D();
      shape.addPath(p, turn);
      outline.addPath(p, turn);
      outline.addPath(q, turn);
      own.forEach((s, seat) => {
        const [x, y] = figure.seats[seat] ?? [rnd() * 1.4 - .7, rnd() * 1.4 - .7];
        s.u = x * cos - y * sin;
        s.v = x * sin + y * cos;
        s.phase = rnd() * TAU;
        s.eye = !i && (seat === 1 || seat === 2); // the robot blinks
      });
      const dust = sprinkle(shape, outline, rnd);
      for (let at = 0; at < dust.length; at += 4) grains.push(...dust.slice(at, at + 4), i, rnd());
      return { figure, own, shape, outline, on: chosen < 0 || chosen === i ? 1 : 0, hot: 0, tag: 0 };
    });
    const rnd = random(5);
    for (let i = 0; i < 2600; i++) {
      grains.push(rnd() - .5, rnd() - .5, .6 + rnd() ** 7 * 1.9, .1 + rnd() ** 1.6 * .6, FAR, rnd());
    }

    let W, H, D, pane, theme, glows, core; // sizes, colours and sprites, see measure()
    let paint = null; // clouds and dust, or null where the graphics card cannot be used
    let painted = null; // the category that the clouds were made for
    let frame = 0;
    let start = 0;
    let last = 0;
    let active = 0; // when something last happened
    let moving = false;
    let veil = 1; // a new view fades in when nothing may fly
    let fade = 1; // from the old clouds to the new ones
    let named = -1; // the figure that shows its name
    let hover = null; // the star under the pointer, or of the row under it
    let picked = null; // the star of the open row
    let guest = null; // the star of a project that is being suggested
    let hits = null; // the stars that a search found
    let lit = new Set(); // the stars of the rows in sight
    let beam = null; // the star at the end of the thread of light, and where the thread starts
    let drawn = null; // the last of those: it fades out after beam is gone
    let grown = 0;
    const cam = { x: 0, y: 0, k: 1 };
    const goal = { x: 0, y: 0, k: 1 };
    const tilt = { x: 0, y: 0, gx: 0, gy: 0 };
    const hand = { x: -999, y: -999, z: 0, on: 0 };

    // ---- prepared once per size and theme

    function glow(size, stops) {
      const canvas = new OffscreenCanvas(size, size);
      const x = canvas.getContext('2d');
      const light = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      for (const [at, colour] of stops) light.addColorStop(at, colour);
      x.fillStyle = light;
      x.fillRect(0, 0, size, size);
      return canvas;
    }

    const density = () => Math.min(devicePixelRatio || 1, 2);

    function measure() {
      const box = root.getBoundingClientRect();
      W = box.width;
      H = box.height;
      D = density();
      const split = getComputedStyle(root).position === 'fixed'; // the list is beside the map, not below it
      const left = split ? document.querySelector('.column').getBoundingClientRect().right + 8 : 0;
      const top = split ? 0 : 58;
      pane = { x: left, y: top, w: W - left, h: split ? H : H - 40 - top, split };
      for (const canvas of [back, map]) {
        canvas.width = W * D;
        canvas.height = H * D;
      }

      const wide = pane.w / pane.h > 1.5;
      const side = wide ? Math.min(pane.h, pane.w / 2.3) : Math.min(pane.w, pane.h * .82);
      for (const g of groups) {
        const [x, y, r] = wide ? g.figure.wide : g.figure.tall;
        Object.assign(g, { x: pane.x + pane.w * x, y: pane.y + pane.h * y, r: side * r });
        for (const s of g.own) Object.assign(s, { x: g.x + s.u * g.r, y: g.y + s.v * g.r });
      }
      for (const s of stars) s.size = Math.max(1.3, s.r * clamp(side / 860, .6, 1.2));

      theme = getComputedStyle(root).colorScheme.includes('dark') ? DARK : LIGHT;
      const stops = theme.night
        ? [[0, .95], [.07, .8], [.13, .34], [.3, .11], [.6, .03], [1, 0]]
        : [[0, .34], [.16, .24], [.36, .1], [1, 0]];
      glows = theme.hues.map((hue) => glow(256, stops.map(([at, a]) => [at, rgba(hue, a)])));
      core = glow(64, [[0, 1], [.3, 1], [.52, .62], [.76, .18], [1, 0]].map(([at, a]) => [at, rgba('#fffdf6', a)]));

      painted = null;
      aim();
      Object.assign(cam, goal);
      fade = 1;
      wake();
    }

    // ---- camera

    const seen = (p, v = cam) => { // where a point of the map is on the screen
      const x = pane.x + pane.w / 2;
      const y = pane.y + pane.h / 2;
      return [x + (p.x - v.x) * v.k, y + (p.y - v.y) * v.k];
    };
    const seats = (v, light) => {
      const figures = groups.flatMap((g, i) => [...seen(g, v), g.r * v.k, light(g, i)]);
      return [...figures, pane.x + pane.w / 2, H / 2, Math.max(pane.w, H), 1];
    };
    const rgb = (hues) => hues.flatMap((hue) => parts(hue).map((v) => v / 255));

    function aim() {
      if (chosen < 0) Object.assign(goal, { x: pane.x + pane.w / 2, y: pane.y + pane.h / 2, k: 1 });
      else { // leave the corner to the robot
        const g = groups[chosen];
        const k = clamp(Math.min(pane.w, pane.h) * .32 / g.r, 1, 3.4);
        const x = g.x + (pane.split ? .02 : .12) * pane.w / k;
        const y = g.y + (pane.split ? .08 : .03) * pane.h / k;
        Object.assign(goal, { x, y, k });
      }
      if (paint && painted !== chosen) { // the clouds gather around what is in view, larger around a chosen figure
        const view = seats(goal, (g, i) => chosen < 0 || chosen === i ? 1 : 0);
        if (chosen >= 0) view[chosen * 4 + 2] *= 1.5;
        paint.clouds(Math.ceil(W * .88 * 1.14), Math.ceil(H * .88 * 1.14), {
          pole: [2, [groups[0].x, groups[0].y]],
          edge: [1, [pane.split ? pane.x : -H]],
          night: [1, [theme.night]],
          seat: [4, view],
          hue: [3, rgb(DARK.hues)],
        });
        fade = painted === null ? 1 : 0;
        painted = chosen;
      }
    }

    // ---- brushes

    const round = (r) => r * 2 + 9; // the circle around a star

    function shine(x, y, r, a, hue, beat) {
      const colour = theme.hues[hue];
      const dab = (sprite, size, light) => {
        c.globalAlpha = clamp(light, 0, 1);
        c.drawImage(sprite, x - size / 2, y - size / 2, size, size);
      };
      if (theme.night) {
        c.globalCompositeOperation = 'lighter';
        dab(glows[hue], r * 9.5, a * beat);
        if (r > 4.4) { // the biggest stars get a telescope's cross of light
          const long = r * 4 * beat;
          const half = r * .15;
          c.fillStyle = rgba(colour, .7);
          c.beginPath();
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            c.moveTo(x - dy * half, y - dx * half);
            c.lineTo(x + dx * long, y + dy * long);
            c.lineTo(x + dy * half, y + dx * half);
          }
          c.fill();
        }
        dab(core, Math.max(r * 2.5, 3), a * 1.5);
        c.globalCompositeOperation = 'source-over';
      } else {
        dab(glows[hue], r * 7, clamp(a, 0, 1) * .9);
        c.globalAlpha = clamp(a, 0, 1);
        c.fillStyle = colour;
        c.beginPath();
        if (r > 3) { // the shape of the star icon
          for (let i = 0; i < 8; i++) {
            const angle = i / 8 * TAU - TAU / 4;
            const far = r * (i % 2 ? .56 : 1.7);
            c.lineTo(x + Math.cos(angle) * far, y + Math.sin(angle) * far);
          }
          c.closePath();
        } else c.arc(x, y, r, 0, TAU);
        c.fill();
      }
      c.globalAlpha = 1;
    }

    function circle(x, y, r, hue, pulse) {
      c.strokeStyle = theme.hues[hue];
      c.lineWidth = 1.6;
      c.beginPath();
      c.arc(x, y, round(r) + pulse, 0, TAU);
      c.stroke();
    }

    function say(text, x, y, size, colour, a) { // the shadow keeps lines and dust off the letters
      c.globalAlpha = a;
      c.font = `620 ${size}px "Mona Sans", "PingFang SC", sans-serif`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      const half = c.measureText(text).width / 2;
      const middle = clamp(x, pane.x + half + 12, W - half - 14);
      c.fillStyle = colour;
      c.shadowColor = theme.night ? '#040911' : '#fff';
      c.shadowBlur = 9 * D;
      for (let i = 0; i < 5; i++) c.fillText(text, middle, y);
      c.shadowBlur = 0;
      c.globalAlpha = 1;
    }

    function caption(s, x, y, r, a) {
      const above = y - round(r) - 15;
      say(s.name, x, above > 78 ? above : y + round(r) + 16, 16, theme.ink, a);
    }

    function ruler(turn, light) { // a ruled ring around the robot's face
      const [x, y] = seen(groups[0]);
      const r = (Math.min(pane.w, pane.h) * .5 - 16) * cam.k;
      c.lineWidth = 1;
      c.strokeStyle = `rgba(${theme.grid},${light})`;
      c.beginPath();
      c.arc(x, y, r, 0, TAU);
      c.moveTo(x + r + 13, y);
      c.arc(x, y, r + 13, 0, TAU);
      for (let i = 0; i < 180; i++) {
        const angle = i / 180 * TAU + turn;
        const far = r + (i % 15 ? i % 5 ? 4 : 8 : 13);
        c.moveTo(x + Math.cos(angle) * r, y + Math.sin(angle) * r);
        c.lineTo(x + Math.cos(angle) * far, y + Math.sin(angle) * far);
      }
      c.stroke();
    }

    function outlines() { // in place of the dust
      groups.forEach((g, i) => {
        const r = g.r * cam.k;
        c.save();
        c.translate(...seen(g));
        c.scale(r, r);
        c.lineWidth = 1.5 / r;
        c.strokeStyle = rgba(theme.hues[i], .6 * g.on);
        c.stroke(g.outline);
        c.restore();
      });
    }

    function thread(s, from, grown) { // a line of light from the row to its star, faint where it crosses the map
      const [x, y] = from();
      const bend = Math.max(60, (s.sx - x) * .5);
      const light = c.createLinearGradient(x, 0, s.sx, 0);
      for (const [at, a] of [[0, 0], [.05, .95], [.3, .22], [.7, .22], [1, .95]]) {
        light.addColorStop(at, rgba(theme.hues[s.group], a * grown));
      }
      const long = Math.hypot(s.sx - x, s.sy - y) * 1.25;
      if (!still()) c.setLineDash([long * grown, long * 2]);
      c.strokeStyle = light;
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(x, y);
      c.bezierCurveTo(x + bend, y, s.sx - bend * .7, s.sy, s.sx, s.sy);
      c.stroke();
      c.setLineDash([]);
    }

    // ---- one frame

    function draw(now) {
      frame = 0;
      moving = false;
      if (D !== density()) measure(); // the window has moved to another screen
      const calm = still();
      const first = !start;
      if (first) start = now - (fresh ? 0 : 9000);
      const t = calm ? 9e9 : now - start;
      const dt = Math.min(1, (now - (last || now - 16)) / 1000 * 60);
      last = now;
      const follow = first && (calm || !fresh) ? 1 : 1 - .9 ** dt; // without the opening the first frame is complete
      const near = (a, b) => {
        if (Math.abs(b - a) < .01) return b;
        moving = true;
        return a + (b - a) * follow;
      };

      if (calm) {
        if (cam.k !== goal.k || cam.x !== goal.x || cam.y !== goal.y) { // no flight: the new view fades in
          Object.assign(cam, goal);
          veil = 0;
          groups.forEach((g, i) => g.on = chosen < 0 || chosen === i ? 1 : 0);
        }
        tilt.x = tilt.y = hand.z = 0;
      } else {
        for (const [q, enough] of [['x', .2], ['y', .2], ['k', .002]]) {
          const far = goal[q] - cam[q];
          cam[q] += far * follow * .8;
          if (Math.abs(far) > enough) moving = true;
          else cam[q] = goal[q];
        }
        tilt.x += (tilt.gx - tilt.x) * follow * .4;
        tilt.y += (tilt.gy - tilt.y) * follow * .4;
        hand.z += (hand.on * 26 - hand.z) * follow * .5;
      }
      veil = Math.min(1, veil + .07 * dt);
      fade = Math.min(1, fade + .035 * dt);
      if (veil < 1 || fade < 1) moving = true;

      const k = cam.k;
      const [sx, sy] = [tilt.x * 8, tilt.y * 8];
      const focus = hover ?? picked ?? guest;
      const naming = named >= 0 && chosen < 0 && !hover;
      groups.forEach((g, i) => {
        const has = !hits || g.own.some((s) => hits.has(s.id));
        g.on = near(g.on, chosen < 0 || chosen === i ? 1 : 0);
        g.hot = near(g.hot, naming && named === i ? 1.7 : focus?.group === i ? 1.35 : !has ? .22 : naming ? .62 : 1);
        g.tag = near(g.tag, naming && named === i ? 1 : 0);
      });

      if (paint) {
        const view = seats(cam, (g) => g.on * g.hot * veil).map((v, i) => {
          const depth = i < FAR * 4 ? 1 : -1.6; // the far stars lean the other way
          return v + [sx * depth, sy * depth, 0, 0][i % 4];
        });
        const full = Math.min(pane.w, pane.h) * .32;
        paint.frame(W, H, {
          night: [1, [theme.night]],
          dpr: [1, [D]],
          time: [1, [calm ? 0 : now / 1000]],
          alive: [1, [+!calm]],
          grow: [1, [Math.max(1, full / 200) ** .5 * k ** .25]],
          fade: [1, [fade]],
          zoom: [1, [1 + (k - 1) * .06]],
          shift: [2, [sx * 1.4 / W, -sy * 1.4 / H]],
          seat: [4, view],
          hue: [3, rgb([...theme.hues.slice(0, FAR), theme.far])],
          hand: [3, [hand.x, hand.y, hand.z]],
          form: [1, [...groups.map((g, i) => calm ? 1 : Math.min(g.on, clamp((t - 200 - i * 110) / 1700, 0, 1))), 1]],
          much: [1, [...groups.map((g) => clamp(g.r * k / full, .3, 1)), pane.w * H / 1.1e6]],
        });
      }

      c.setTransform(D, 0, 0, D, 0, 0);
      c.clearRect(0, 0, W, H);
      c.save();
      map.style.opacity = veil;
      c.beginPath();
      c.rect(pane.split ? pane.x : 0, 0, W, H);
      c.clip();
      c.translate(sx, sy);
      ruler(calm ? 0 : now / 90000, (theme.night ? .2 : .3) * ease((t - 250) / 1500) * groups[0].on);
      if (!paint) outlines();

      const pulse = calm ? 0 : Math.sin(now / 320) * 1.5;
      for (const s of stars) {
        const [x, y] = seen(s);
        s.sx = x + sx;
        s.sy = y + sy;
        const hit = !hits || hits.has(s.id);
        s.on = near(s.on, focus === s ? 1.4 : !hit ? .1 : hits ? 1.15 : lit.has(s.id) ? 1.2 : .82);
        const born = ease((t - 900 - s.order * 16) / 500);
        if (born <= 0) moving = true;
        const light = s.on * groups[s.group].on;
        if (born <= 0 || light < .02) continue;
        const shut = s.eye && !calm && now % 6400 < 190;
        const beat = calm ? 1 : 1 + .13 * Math.sin(now / 1000 * (.7 + s.phase * .14) + s.phase * 9);
        const r = (shut ? .3 : 1) * s.size * Math.sqrt(k) * born * (focus === s ? 1.22 : 1);
        shine(x, y, r, light, s.group, beat);
        if (focus === s) circle(x, y, r, s.group, pulse);
      }
      if (guest) { // as big as it would be on the map
        const x = pane.x + pane.w * .52;
        const y = pane.y + pane.h * .13;
        const age = calm ? 1 : ease((now - guest.at) / 900);
        Object.assign(guest, { sx: x + sx, sy: y + sy });
        shine(x, y, guest.size * age, 1, guest.group, 1);
        circle(x, y, guest.size * age, guest.group, pulse);
        caption(guest, x, y, guest.size * age, age);
        if (age < 1) moving = true;
      }
      groups.forEach((g, i) => {
        if (g.tag <= .02) return;
        const [x, y] = g.figure.name;
        say(data.names[i], ...seen({ x: g.x + x * g.r, y: g.y + y * g.r }), 19, theme.hues[i], g.tag);
      });
      for (const s of stars) {
        s.tag = near(s.tag, focus === s && !(s === hover && !beam) ? 1 : 0);
        if (s.tag > .02) caption(s, ...seen(s), s.size * Math.sqrt(k) * 1.22, s.tag);
      }
      c.restore();

      const height = beam && focus === beam.star && pane.split ? beam.from()[1] : -1;
      const wanted = height > 0 && height < H;
      if (wanted) drawn = beam;
      grown = clamp(grown + (wanted ? .09 : -.14) * dt, 0, 1);
      if (grown > 0 && drawn) {
        thread(drawn.star, drawn.from, ease(grown));
        if (grown < 1) moving = true;
      }

      if (!root.isConnected || document.hidden) return;
      if (moving || t < 3400) wake();
      else if (!calm && now - active < (pane.split ? 25000 : 4500)) setTimeout(wake, 34);
    }

    function wake() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    function stir() {
      active = performance.now();
      wake();
    }

    // ---- pointer

    let finger = false;
    function find(e) { // the star under the pointer, or the figure
      const box = root.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      let star = null;
      let best = finger ? 22 : 12;
      for (const s of stars) {
        const far = Math.hypot(s.sx - x, s.sy - y) - s.size * Math.sqrt(cam.k);
        if (far < best && groups[s.group].on >= .5) [star, best] = [s, far];
      }
      if (star) return { star, group: star.group };
      c.save();
      const group = groups.findIndex((g) => {
        if (g.on < .5) return false;
        const r = g.r * cam.k;
        c.setTransform(r, 0, 0, r, ...seen(g));
        c.lineWidth = 26 / r;
        return c.isPointInPath(g.shape, x, y) || c.isPointInStroke(g.outline, x, y);
      });
      c.restore();
      return { star, group };
    }

    function name(group) {
      if (group === named) return;
      named = group;
      on.name(group);
    }

    map.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      finger = false;
      const box = root.getBoundingClientRect();
      Object.assign(hand, { x: e.clientX - box.left, y: e.clientY - box.top, on: 1 });
      const { star, group } = find(e);
      map.style.cursor = star || (group >= 0 && chosen < 0) ? 'pointer' : '';
      name(chosen < 0 ? group : -1);
      if (star !== hover) {
        hover = star;
        beam = null;
        on.hover(hover);
      }
      stir();
    });
    map.addEventListener('pointerleave', () => {
      hand.on = 0;
      name(-1);
      if (hover) {
        hover = null;
        on.hover(null);
      }
      stir();
    });
    map.addEventListener('pointerdown', (e) => {
      finger = e.pointerType === 'touch';
    });
    map.addEventListener('click', (e) => {
      const { star, group } = find(e);
      if (star && !(finger && chosen < 0)) on.pick(star); // a finger cannot look first, so it gets the figure
      else if (chosen < 0 && group >= 0) on.choose(group);
      else if (chosen >= 0 && group < 0) on.choose(-1);
      stir();
    });
    addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      tilt.gx = e.clientX / innerWidth - .5;
      tilt.gy = e.clientY / innerHeight - .5;
      stir();
    }, { passive: true });
    document.addEventListener('visibilitychange', stir);
    addEventListener('scroll', stir, { passive: true });

    // ---- start

    const plain = () => {
      paint = null;
      back.hidden = true;
      wake();
    };
    try {
      paint = painter(back, new Float32Array(grains));
    } catch (error) {
      console.error(error);
    }
    back.addEventListener('webglcontextlost', plain);
    let late;
    new ResizeObserver(() => {
      clearTimeout(late);
      late = setTimeout(measure, 120);
    }).observe(root);
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', measure);
    new MutationObserver(measure).observe(document.documentElement, { attributeFilter: ['data-theme'] });
    measure();
    if (!paint) plain();

    return {
      replay() {
        start = 0;
        fresh = true;
        stir();
      },
      where: (s) => [s.sx, s.sy, round(s.size * Math.sqrt(cam.k) * 1.22)],
      name(group) { // the figure of the tab under the pointer
        named = group;
        stir();
      },
      choose(group) {
        if (group === chosen) return;
        chosen = group;
        name(-1);
        aim();
        stir();
      },
      match(ids) {
        hits = ids;
        stir();
      },
      light(ids) {
        lit = ids;
        stir();
      },
      point(id, from) { // the row under the pointer
        hover = byId.get(id) ?? null;
        beam = hover && from ? { star: hover, from } : null;
        stir();
      },
      pick(id, from) { // the open row
        picked = byId.get(id) ?? null;
        if (picked && from && !hover) beam = { star: picked, from };
        stir();
      },
      guest(star, from) { // a project that is being suggested
        const small = clamp(Math.min(pane.w, pane.h) / 860, .6, 1.2);
        guest = star && {
          ...star,
          group: FAR,
          at: performance.now(),
          size: clamp(1.55 * (star.count / 700) ** .42 * small, 2, 18),
        };
        beam = guest && { star: guest, from };
        stir();
      },
    };
  };
})();
