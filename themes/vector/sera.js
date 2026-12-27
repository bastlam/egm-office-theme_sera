// EGM Office room theme « sera » (themes/sera.js) drawn with smooth vector shapes: the company's lobby,
// after the Teams background. Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const TAU = Math.PI * 2;
  const B = {
    blue: '#2c3a9e', blueDark: '#1e2873', blueLight: '#5668d8', silver: '#e6e9ed', ink: '#26282e',
    oak: '#b98a66', oakDark: '#8a5f42', wood: '#d9a58c', woodDark: '#b98069',
    white: '#fafbfc', steel: '#8d96a1', graphite: '#2b313b', fabric: '#d3d9e0', fabricDark: '#a5aeb9',
    screen: '#10264f', green: '#46d48a', sky: '#5ab8ff', amber: '#ffb347', red: '#e5484d',
    leaf: '#4f8f4a', leafDark: '#33683a', leafLight: '#7db868',
  };
  /** The same « random » number for the same place, 0..999. */
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;
  /** Fills a rounded rectangle with a vertical gradient. */
  function fade(c, x, y, w, h, r, top, bottom) { c.fillStyle = down(c, y, y + h, top, bottom); c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }

  // ------------------------------------------------------------------------------------ the logos

  // SERA: four slanted capitals, cut by three thin horizontal gaps (its speed lines). 1047 x 262.
  const SERA = [
    'M273 70H217Q205 42 170 38H130Q105 40 108 67Q113 97 170 114Q253 132 253 177Q253 260 135 262Q3 260 3 174H65Q67 214 130 214Q195 214 195 178Q193 150 125 136Q43 112 43 67Q47 0 160 0Q260 0 273 70z',
    'M310 0H562L553 36H370L353 108H515L506 147H343L326 217H508L498 262H247z',
    'M570 0H755Q817 6 815 60Q811 132 725 149L770 217L812 262H720L655 154H600L572 262H507zM628 36L611 108H700Q743 106 747 67Q750 38 720 36z',
    'M915 0H995L1047 262H988L977 204H848L812 262H720L767 217zM945 64L880 160H963z',
  ];
  /** The SERA logo, `wide` across, its top left corner at (x, y). */
  function logo(c, x, y, wide, color) {
    at(c, x, y, () => {
      c.beginPath();
      for (const [top, tall] of [[-2, 39], [49, 19], [80, 17], [108, 156]]) c.rect(-4, top, 1060, tall);
      c.clip();
      for (const letter of SERA) shape(c, letter, color);
    }, { scale: wide / 1047 });
  }

  // Capitals drawn with a pen, 10 high: [width, path].
  const LETTERS = {
    A: [6.4, 'M0 10L3.2 0L6.4 10M1.2 6.6H5.2'], D: [6, 'M0 0H2.6Q6 0 6 5Q6 10 2.6 10H0z'], E: [5.4, 'M5.4 0H0V10H5.4M0 5H4.6'],
    F: [5.2, 'M0 10V0H5.2M0 5H4.4'], G: [6, 'M6 2.2Q5 0 3 0Q0 0 0 5Q0 10 3 10Q6 10 6 7V5.4H3.6'], I: [0, 'M0 0V10'], L: [5, 'M0 0V10H5'],
    N: [6, 'M0 10V0L6 10V0'], O: [6.8, 'M3.4 0Q0 0 0 5Q0 10 3.4 10Q6.8 10 6.8 5Q6.8 0 3.4 0z'], P: [6, 'M0 10V0H3Q6 0 6 2.8Q6 5.6 3 5.6H0'],
    R: [6.2, 'M0 10V0H3Q6 0 6 2.6Q6 5.2 3 5.2H0M3.2 5.2L6.2 10'],
    S: [6, 'M5.8 2.2Q5 0 3 0Q.2 0 .2 2.5Q.2 4.4 3 5Q6 5.6 6 7.6Q6 10 3 10Q.4 10 0 7.6'], T: [6.4, 'M0 0H6.4M3.2 0V10'],
    U: [6, 'M0 0V6.6Q0 10 3 10Q6 10 6 6.6V0'],
  };
  /** `text` in a box `wide` x `tall` at (x, y); `pen` in tenths of its height; `color` may depend on the letter. */
  function write(c, text, x, y, wide, tall, pen, color) {
    const gap = 2.6;
    const width = [...text].reduce((sum, ch) => sum + (ch === ' ' ? 3 : LETTERS[ch][0]) + gap, -gap);
    c.save();
    c.translate(x, y); c.scale(wide / width, tall / 10);
    let i = 0;
    for (const ch of text) {
      if (ch !== ' ') line(c, LETTERS[ch][1], typeof color === 'string' ? color : color(i), pen);
      c.translate((ch === ' ' ? 3 : LETTERS[ch][0]) + gap, 0);
      i += 1;
    }
    c.restore();
  }
  const chevron = (c, x, y, s, color) => at(c, x, y, () => shape(c, 'M0 0H1.1L2.5 2L1.1 4H0L1.4 2z', color), { scale: s });
  /** ALTESOFT, its O in blue, and the chevrons under the end of the word. */
  function altesoft(c, x, y, wide, color, blue = B.blue) {
    const tall = wide * 0.145;
    write(c, 'ALTESOFT', x, y, wide, tall, 0.9, (i) => (i === 5 ? blue : color));
    for (let i = 0; i < 7; i += 1) {
      c.globalAlpha = 0.3 + i * 0.115;
      chevron(c, x + wide * (0.7 + i * 0.041), y + tall * 1.2, wide * 0.018, i === 0 || i === 4 ? blue : color);
    }
    c.globalAlpha = 1;
  }

  // ------------------------------------------------------------------------------------- the room

  /** Polished concrete in large slabs, clouded, a paler way to the glass doors. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, '#b3bcc7', '#98a3b0'); c.fillRect(0, top, w, h - top);
    for (let i = 0; i < 46; i += 1) soft(c, pick(i, 3) * 0.32, top + (pick(i, 8) / 1000) * (h - top), 12 + pick(i, 5) % 22, 4 + pick(i, 6) % 7, i % 2 ? '255,255,255' : '88,102,120', 0.1);
    for (let i = 0; i < 160; i += 1) oval(c, pick(i, 21) * 0.32, top + (pick(i, 34) / 1000) * (h - top), 0.35, 0.22, i % 3 ? 'rgba(80,92,108,0.28)' : 'rgba(255,255,255,0.4)');
    c.fillStyle = 'rgba(78,92,110,0.2)';
    for (const y of [84, 131, 179]) c.fillRect(0, y, w, 0.4);
    for (const x of [40, 93, 227, 280]) c.fillRect(x, top, 0.4, h - top);
    fade(c, 148, top + 38, 24, h - top - 38, 0, 'rgba(255,255,255,0.12)', 'rgba(255,255,255,0.3)');
    c.fillStyle = down(c, top, top + 9, 'rgba(38,48,70,0.3)', 'rgba(38,48,70,0)'); c.fillRect(0, top, w, 9);
    // The sliding glass doors at the bottom edge, a blue band across.
    box(c, 144.4, h - 10.6, 31.2, 14, 1.4, '#6d7783'); box(c, 145.2, h - 10, 29.6, 14, 1, '#aab3bd');
    for (const x of [146.4, 160.6]) {
      fade(c, x, h - 8.8, 13, 12, 0.6, '#cfe6f1', '#9cc3d8');
      shape(c, `M${x + 3} ${h - 8.8}h3.6l-4 9h-2.6v-3z`, 'rgba(255,255,255,0.6)');
      box(c, x, h - 5, 13, 1.5, 0, B.blue); box(c, x, h - 3, 13, 0.4, 0, B.blueLight);
    }
    box(c, 158.2, h - 6.8, 0.7, 5, 0.35, B.graphite); box(c, 161.1, h - 6.8, 0.7, 5, 0.35, B.graphite);
  }

  /** A framed photo in light wood; `inside` draws the picture in its opening. */
  function framed(c, x, y, w, h, inside) {
    box(c, x + 0.7, y + 1, w, h, 0.5, 'rgba(38,48,80,0.28)');
    fade(c, x, y, w, h, 0.5, '#e6b7a0', B.wood);
    box(c, x, y + h - 1.4, w, 1.4, [0, 0, 0.5, 0.5], B.woodDark);
    line(c, `M${x + 3} ${y + 0.7}h${w * 0.4}M${x + w * 0.6} ${y + h - 0.7}h${w * 0.25}`, 'rgba(150,90,68,0.5)', 0.25);
    c.save();
    c.beginPath(); c.rect(x + 1.5, y + 1.5, w - 3, h - 3); c.clip();
    c.translate(x + 1.5, y + 1.5);
    inside(w - 3, h - 3);
    c.restore();
  }

  /** The electrical cabinet: three open bays, rails of terminals, black cables, a copper bar. */
  function cabinetPhoto(c, w, h) {
    c.fillStyle = down(c, 0, h, '#e9eef3', '#aeb7c0'); c.fillRect(0, 0, w, h);
    shape(c, 'M10 0H24V5z', '#2f74c4'); line(c, 'M12 0L24 4M17 0L24 2.4', '#dfeaf4', 0.5);
    [[0.6, 1, 8.4], [9.6, 2.4, 6.6], [16.8, 3.8, 5]].forEach(([x, y, wide], bay) => {
      box(c, x, y, wide, h - y - 1, 0.3, '#f7f9fb'); box(c, x + 0.7, y + 0.8, wide - 1.4, h - y - 2.6, 0.2, '#5d6874');
      for (let r = 0; r < 7; r += 1) {
        const ry = y + 2.2 + r * 2.8;
        box(c, x + 1, ry, wide - 2, 0.5, 0, '#c8d0d8');
        for (let k = 0; k < (wide - 2.4) / 0.9; k += 1) box(c, x + 1.2 + k * 0.9, ry - 0.9, 0.65, 1.1, 0.1, ['#eceff2', '#3b4552', '#eceff2', '#d2584a', '#3f86cf', '#e2ac45', '#59a56b'][pick(bay * 9 + r, k) % 7]);
      }
    });
    for (const dy of [0, 0.9, 1.8]) line(c, `M1 ${13 + dy}Q5 ${13 + dy} 6.4 ${10.4 + dy}T15 ${9.6 + dy}`, '#1d2126', 0.55);
    line(c, 'M5 13.8Q6.4 14.4 6.2 17V22', '#1d2126', 0.9); line(c, 'M19.6 9q2.4 3 .4 6', '#eef1f4', 0.5);
    line(c, 'M1.4 18.4L9.2 17', '#c7774a', 0.8);
  }

  /** Connected devices: glowing cubes on a grid, and the ALTESOFT app on a phone. */
  function devicesPhoto(c, w, h) {
    c.fillStyle = down(c, 0, h, '#2b2f86', '#1c1f63'); c.fillRect(0, 0, w, h);
    for (let i = 0; i < 5; i += 1) line(c, `M0 ${4 + i * 2.2}L26 ${6.4 + i * 2.2}`, 'rgba(110,190,230,0.16)', 0.25);
    for (const [x, y, s] of [[6, 5.6, 0.8], [14, 4.4, 0.7], [18, 8, 1]]) {
      soft(c, x, y, 5 * s, 4 * s, '90,210,240', 0.45);
      at(c, x, y, () => {
        shape(c, 'M0 -1.8L3 -.9L0 0L-3 -.9z', '#c9f4fb'); shape(c, 'M-3 -.9L0 0V2.6L-3 1.6z', '#5bb8d6'); shape(c, 'M3 -.9L0 0V2.6L3 1.6z', '#8bdcee');
        line(c, 'M-1.4 -1.4V-3', '#b8d9c8', 0.35); oval(c, -1.4, -3.6, 1.3, 0.9, '#9ccfb4');
      }, { scale: s });
    }
    box(c, w - 11, 0.7, 7, h, [1.2, 1.2, 0, 0], '#e2e6eb'); box(c, w - 10.5, 1.2, 6, h, [0.9, 0.9, 0, 0], B.white);
    box(c, w - 8.7, 1.2, 2.4, 0.6, 0.3, B.graphite);
    altesoft(c, w - 9.7, 2.8, 4.4, B.ink);
    box(c, w - 9.6, 4.8, 4.2, 0.35, 0.1, '#c3cad2'); box(c, w - 9.6, 5.8, 4.2, 0.35, 0.1, '#c3cad2'); box(c, w - 9.6, 6.8, 4.2, 1, 0.3, B.blueLight);
    for (let r = 0; r < 2; r += 1) for (let k = 0; k < 6; k += 1) box(c, w - 10 + k * 0.87, 8.8 + r * 1.1, 0.65, 0.8, 0.1, '#ccd3da');
  }

  /** The control room: a window on the plant, a row of screens, the operator from behind. */
  function controlPhoto(c, w, h) {
    c.fillStyle = '#dfe4e8'; c.fillRect(0, 0, w, h);
    c.fillStyle = down(c, 0, 5.6, '#7b7468', '#a09684'); c.fillRect(4.6, 0, w - 7, 5.6);
    for (const [x, wide, tone] of [[7, 3, '#c9c2b2'], [12, 1, '#d8a13c'], [15, 4, '#b7ae9d'], [21, 2.4, '#d6d0c4'], [27, 3.6, '#bdb4a3'], [33, 1.2, '#c96a3c']]) box(c, x, 0, wide, 5.6, 0.4, tone);
    line(c, 'M4.6 2.2H37M4.6 4H37', 'rgba(70,64,54,0.5)', 0.3);
    line(c, `M4.6 0V5.8H${w - 2.4}V0M19 0V5.8`, '#2d333c', 0.6);
    c.fillStyle = '#5d5349'; c.fillRect(0, 8.8, w, h);
    for (let i = 0; i < 4; i += 1) {
      const x = 1.6 + i * 9.3;
      box(c, x, 5, 8, 4.2, 0.3, B.graphite); box(c, x + 0.4, 5.4, 7.2, 3.2, 0.1, i % 2 ? '#d9efe0' : '#3fb7c4');
      for (let k = 0; k < 4; k += 1) box(c, x + 1 + k * 1.6, 6 + (k % 2) * 1.2, 1, 0.8, 0.1, i % 2 ? '#4fa96a' : '#c9f1d6');
      box(c, x + 3.2, 9.2, 1.6, 0.6, 0, B.graphite);
    }
    shape(c, 'M23 11Q23 7.6 26.4 7.6Q29.8 7.6 29.8 11z', '#a9c0d6'); oval(c, 26.4, 6.2, 1.35, 1.6, '#6a4a38');
  }

  /** The lobby wall: the oak panel and its logos, the photos, the long shelf. */
  function wall(c, w, height, night) {
    c.fillStyle = night ? down(c, 0, height, '#54678a', '#6a7da0') : down(c, 0, height, '#b4c6e0', '#cbd8ea'); c.fillRect(0, 0, w, height);
    if (!night) {
      // The sun through the windows, soft on the wall.
      for (const [x, wide] of [[128, 15], [186, 22], [246, 14]]) shape(c, `M${x} 4h${wide}l20 36h-${wide}z`, 'rgba(255,255,255,0.2)');
      for (let i = 0; i < 14; i += 1) oval(c, 190 + pick(i, 4) % 34, 9 + pick(i, 9) % 26, 2.6, 0.9, 'rgba(150,172,206,0.28)', 0.7);
    }
    fade(c, 0, 0, w, 3.4, 0, night ? '#7d8ca8' : '#eef2f7', night ? '#5f6f8e' : '#d3dce8');
    box(c, 0, 3.4, w, 0.5, 0, 'rgba(60,76,110,0.3)');
    // The oak panel, tall boards with their grain, under a dark cap.
    fade(c, 0, 2, 108, height - 2, 0, night ? '#7e5d4a' : '#bd8e6b', night ? '#6b4d3d' : '#a97a59');
    for (let b = 0; b < 9; b += 1) {
      c.fillStyle = `rgba(${b % 2 ? '255,226,196' : '92,54,34'},${0.03 + (pick(b, 2) % 5) * 0.012})`; c.fillRect(b * 12, 2, 12, height - 2);
      for (let g = 0; g < 5; g += 1) { const gx = b * 12 + 1.4 + g * 2.1 + (pick(b, g) % 9) * 0.1; line(c, `M${gx} 4Q${gx + 0.7} 20 ${gx - 0.2} ${height - 2}`, 'rgba(96,58,38,0.16)', 0.25); }
      box(c, b * 12, 3, 0.45, height - 3, 0, 'rgba(70,42,28,0.55)');
    }
    box(c, 107, 3, 2.2, height - 3, 0, night ? '#4b3529' : '#7a543c');
    box(c, 109.2, 4, 2.6, height - 4, 0, 'rgba(40,52,84,0.16)');
    box(c, 0, 1.6, 110, 2, 0.3, night ? '#5a4030' : '#8f6448'); box(c, 0, 1.6, 110, 0.5, 0.2, 'rgba(255,230,205,0.3)');
    // The logos, standing a little off the wood; lit from behind at night.
    if (night) { soft(c, 50, 14, 48, 15, '170,190,255', 0.75); soft(c, 50, 28, 44, 7, '235,240,255', 0.35); }
    logo(c, 14.5, 6, 72, 'rgba(48,26,18,0.35)');
    logo(c, 14, 5.4, 72, night ? '#3446c4' : B.blue);
    box(c, 14.3, 25.2, 72, 0.6, 0.2, 'rgba(48,26,18,0.35)'); box(c, 14, 24.9, 72, 0.6, 0.2, B.silver);
    write(c, 'GERARD PERRIER INDUSTRIE', 14.5, 27.4, 71.4, 3.3, 1.7, 'rgba(48,26,18,0.35)');
    write(c, 'GERARD PERRIER INDUSTRIE', 14.2, 27.1, 71.4, 3.3, 1.7, B.silver);
    altesoft(c, 59, 32.2, 26.6, night ? '#f0f2f6' : '#1f1a1a', night ? '#9aa8ff' : '#3a4be0');
    // The photos.
    framed(c, 212, 5, 26, 26.6, (fw, fh) => cabinetPhoto(c, fw, fh));
    framed(c, 261, 5, 43, 13, (fw, fh) => devicesPhoto(c, fw, fh));
    framed(c, 261, 19.4, 43, 12.6, (fw, fh) => controlPhoto(c, fw, fh));
    // The floating shelf: two white vases, a clock on its books.
    box(c, 109.2, 36.6, w - 109, 1.6, 0, 'rgba(44,56,90,0.2)');
    fade(c, 109.2, 34, w - 109, 2.6, 0, night ? '#a78570' : '#dcb698', night ? '#7e5f4d' : '#b08564');
    const vase = night ? ['#b9c2d2', '#8f9bb2'] : ['#ffffff', '#cfd8e4'];
    c.fillStyle = down(c, 22, 34, ...vase);
    c.fill(new Path2D('M113 34Q112 28.6 113.8 27.2L114 24.4H115.6L115.8 27.2Q117.6 28.6 116.6 34z'));
    c.fill(new Path2D('M118.2 34V26.6Q118.4 24.4 119.4 23.8V21.6H120.4V23.8Q121.4 24.4 121.6 26.6V34z'));
    for (const [x, y, wide, tone] of [[123, 32.7, 9, '#eef1f5'], [123.6, 31.5, 8, '#d5dce6']]) { box(c, x, y, wide, 1.2, 0.2, tone); box(c, x, y + 0.9, wide, 0.3, 0.1, 'rgba(60,76,110,0.3)'); }
    oval(c, 127.6, 28.6, 3, 3, '#aab4c1'); oval(c, 127.4, 28.5, 2.6, 2.6, '#fdfefe'); line(c, 'M127.4 26.9V28.5L128.6 29.3', B.ink, 0.45);
    box(c, 0, height - 1.4, w, 1.4, 0, night ? '#4a5a7c' : '#a3b3cb'); box(c, 0, height - 1.4, w, 0.35, 0, 'rgba(255,255,255,0.4)');
  }

  /** Slanted patches of sun on the concrete, the shade of leaves in them. */
  function sun(c) {
    for (const [x, wide] of [[20, 28], [56, 20], [188, 30], [226, 22], [264, 28]]) shape(c, `M${x} 42h${wide}l26 48h-${wide}z`, 'rgba(255,255,255,0.17)');
    for (let i = 0; i < 26; i += 1) {
      const y = 50 + pick(i, 12) % 34;
      oval(c, [26, 194, 270][i % 3] + (y - 42) * 0.54 + pick(i, 15) % 24, y, 2.6, 0.9, 'rgba(104,120,142,0.16)', 0.5 + (i % 4) * 0.3);
    }
  }

  /** A pale rug bordered with SERA blue, the chevrons on both sides of the desk. */
  function rug(c, x, y, w, h) {
    box(c, x - 11.4, y - 1, w + 24, h + 9, 2.4, 'rgba(40,52,74,0.22)');
    fade(c, x - 12, y - 2, w + 24, h + 9, 2.4, '#dde3ea', '#ccd4de');
    for (let ry = y; ry < y + h + 6; ry += 1.8) box(c, x - 11, ry, w + 22, 0.3, 0, 'rgba(120,134,154,0.16)');
    c.strokeStyle = B.blue; c.lineWidth = 1; c.beginPath(); c.roundRect(x - 9.8, y + 0.2, w + 19.6, h + 4.6, 1.4); c.stroke();
    c.strokeStyle = 'rgba(44,58,158,0.4)'; c.lineWidth = 0.4; c.beginPath(); c.roundRect(x - 8.2, y + 1.8, w + 16.4, h + 1.4, 0.8); c.stroke();
    for (const x0 of [x - 6, x + w - 5]) for (let i = 0; i < 4; i += 1) { c.globalAlpha = 0.45 + i * 0.18; chevron(c, x0 + i * 2.7, y + 14, 1.7, B.blue); }
    c.globalAlpha = 1;
  }

  /** The aquarium: a clear tank under a blue lid, on a white cupboard. */
  function aquarium(c, x, y, t) {
    box(c, x - 1.6, y - 2.4, 43.2, 19, 1.4, '#39424f');
    V.tank(c, x, y - 0.4, t, { tall: 16.2, water: ['#b9e8f6', '#5aa9d2'], sand: ['#e8dfcb', '#d9cdb5'], stones: ['#8d97a3', '#b2bac3'], weeds: ['#33784a', '#4fa566'], shine: 1.1 });
    fade(c, x - 2, y - 3.4, 44, 2.6, [1.2, 1.2, 0.3, 0.3], B.blueLight, B.blue);
    box(c, x - 2, y + 22.8, 44, 1.4, 0, 'rgba(40,52,84,0.22)');
    fade(c, x - 2, y + 15.8, 44, 7.6, 0.8, B.white, '#dbe1e8');
    box(c, x + 19.8, y + 16.6, 0.4, 6, 0, '#b4bdc8');
    box(c, x + 15.6, y + 18.6, 0.8, 2.6, 0.4, B.steel); box(c, x + 23.6, y + 18.6, 0.8, 2.6, 0.4, B.steel);
    box(c, x - 1, y + 21.4, 42, 0.6, 0, B.blue);
  }

  /** A leafy bush in a white terrazzo pot. */
  function plant(c, x, y, t) {
    const sway = Math.sin(t / 1400 + x) * 0.035;
    shadow(c, x + 6.5, y + 18, 8.4, 2.6, 0.36);
    at(c, x + 6, y + 11, () => {
      line(c, 'M0 0V-5M0 -1Q-2 -4 -3.6 -5M0 -1Q2 -4 3.4 -5.6', '#5d4a34', 0.6);
      for (let i = 0; i < 30; i += 1) {
        const a = i * 2.4; const r = Math.sqrt(i / 30);
        at(c, Math.cos(a) * r * 6, -6.2 + Math.sin(a) * r * 5.2, () => { oval(c, 0, 0, 2.1, 1.15, [B.leafDark, B.leaf, B.leaf, B.leafLight][(i * 7) % 4]); line(c, 'M-1.4 0H1.4', 'rgba(255,255,255,0.2)', 0.25); }, { turn: a + sway * 3 });
      }
    }, { turn: sway });
    c.fillStyle = down(c, y + 10, y + 18.4, '#fbfaf7', '#cfcdc8');
    c.fill(new Path2D(`M${x + 0.8} ${y + 9.8}h10.4l-1 7.6q-.2 1.2 -1.4 1.2h-5.6q-1.2 0 -1.4 -1.2z`));
    [[2.4, 11.8, '#8f98a2'], [5, 13.2, '#c7705c'], [8.6, 12, '#8f98a2'], [3.4, 15.4, '#b9a78c'], [6.8, 16, '#8f98a2'], [9, 14.8, '#c7705c'], [6.4, 11.4, '#b9a78c'], [4.8, 17.2, '#c7705c']].forEach(([dx, dy, tone], i) => oval(c, x + dx, y + dy, 0.55, 0.38, tone, i));
    box(c, x + 0.6, y + 9.4, 10.8, 1, 0.5, '#ffffff');
  }

  /** A sconce with a drum shade, as the lobby's floor lamp; the light under it takes the stage colour. */
  function lamp(c, x, light) {
    V.lampGlow(c, x, 19, light);
    box(c, x - 1.4, 23.4, 2.8, 4, 0.8, B.steel); box(c, x - 0.4, 18.6, 0.8, 6, 0.3, '#b9c1ca');
    box(c, x - 4.6, 11.4, 9.2, 7.8, 0.6, light ? '#fff7e8' : '#cfccc6');
    if (light) { c.globalAlpha = 0.45 * Math.max(0, Math.min(1, light.strength)); box(c, x - 4.6, 11.4, 9.2, 7.8, 0.6, light.color); c.globalAlpha = 1; }
    box(c, x - 4.6, 11.4, 1.6, 7.8, [0.6, 0, 0, 0.6], 'rgba(255,255,255,0.4)'); box(c, x + 2.8, 11.4, 1.8, 7.8, [0, 0.6, 0.6, 0], 'rgba(120,96,70,0.14)');
    box(c, x - 4.8, 11.1, 9.6, 0.7, 0.3, '#b6b0a6'); box(c, x - 4.8, 18.7, 9.6, 0.7, 0.3, '#b6b0a6');
  }

  /** The lobby's armchair: a wrap-around shell in pale fabric, open above its seat. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 9.6, 3, 0.26);
    fade(c, x - 8.4, y - 17.8, 16.8, 15.6, [6.4, 6.4, 3, 3], '#dfe5ec', B.fabricDark);
    c.fillStyle = 'rgba(66,78,98,0.42)'; c.beginPath(); c.ellipse(x, y - 5.4, 5, 3, 0, Math.PI, TAU); c.fill();
    fade(c, x - 6.8, y - 5.8, 13.6, 3.6, 1.6, '#e3e9ef', '#b9c2cd');
    fade(c, x - 9, y - 10.4, 2.6, 8, 1.3, '#e9eef3', '#aab3be'); fade(c, x + 6.4, y - 10.4, 2.6, 8, 1.3, '#e9eef3', '#aab3be');
    c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 0.5; c.beginPath(); c.roundRect(x - 7.6, y - 17.1, 15.2, 12, 5.8); c.stroke();
  }

  const DESK = { front: ['#cfa27a', '#a67852'], drawer: 'rgba(92,54,28,0.14)', knob: '#dfe4ea', edge: '#a87a55', top: ['#f0dabd', '#dfbb95'], shine: 'rgba(255,250,240,0.6)' };
  /** A light oak desk: a synoptic on the monitor while someone works, a SERA mug, a note in the lens colour. */
  function desk(c, x, y, accent, lit, t) {
    V.woodDesk(c, x, y, DESK);
    V.keyboard(c, x, y, ['#b4bcc6', '#f6f8fa', 'rgba(70,84,110,0.2)']);
    at(c, x - 10.4, y, () => { box(c, -3.2, -2, 6.6, 5.2, 0.5, 'rgba(70,44,26,0.22)'); box(c, -3.3, -2.3, 6.4, 5, 0.5, B.white); box(c, -3.3, -2.3, 6.4, 1.4, 0.4, accent); box(c, -2.4, 0, 4.4, 0.4, 0.2, '#b2bac6'); box(c, -2.4, 1.1, 3.2, 0.4, 0.2, '#b2bac6'); }, { turn: -0.07 });
    V.monitor(c, x, y, lit, t, { glow: '120,180,255', bright: 0.4, stand: B.steel, frame: B.graphite, on: B.screen, off: '#3c4552', text: B.screen });
    if (lit) {
      // Two tanks, their pipe with the flow running in it, a valve that blinks, a level that moves.
      const sx = x + 5.4; const sy = y - 8.7;
      box(c, sx + 0.9, sy + 1, 1.9, 3.2, 0.5, B.green); box(c, sx + 6.7, sy + 1, 1.9, 3.2, 0.5, '#23467f');
      const level = 1.7 + Math.sin(t / 700 + x) * 0.8;
      box(c, sx + 6.7, sy + 4.2 - level, 1.9, level, 0.4, B.sky);
      box(c, sx + 2.8, sy + 2.4, 3.9, 0.5, 0, '#4a7fc4');
      for (let i = 0; i < 2; i += 1) oval(c, sx + 3 + ((t / 260 + i * 1.8) % 3.5), sy + 2.65, 0.32, 0.32, '#d6ecff');
      oval(c, sx + 4.8, sy + 2.65, 0.75, 0.75, Math.floor(t / 400) % 2 ? B.amber : B.green);
      box(c, sx + 0.9, sy + 5.1, 7.7, 0.6, 0.3, '#2b538f'); box(c, sx + 0.9, sy + 5.1, 2 + ((t / 90) % 57) / 10, 0.6, 0.3, B.sky);
    }
    c.strokeStyle = B.blue; c.lineWidth = 0.7; c.beginPath(); c.arc(x + 14.3, y + 2, 0.9, 0, TAU); c.stroke();
    box(c, x + 10.6, y + 0.5, 3.6, 3.2, [0.3, 0.3, 1, 1], B.blue); box(c, x + 10.6, y + 1.7, 3.6, 0.35, 0, '#ffffff'); box(c, x + 10.6, y + 2.4, 3.6, 0.35, 0, '#ffffff');
    oval(c, x + 12.4, y + 0.6, 1.7, 0.55, '#5b3a28');
  }

  /** The report: a blue binder with its label and rings; read, it turns grey. */
  function binder(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      fade(c, -5, -4, 10, 8, 0.8, read ? '#aab1bc' : '#4556cc', read ? '#8d95a3' : B.blue);
      box(c, -5, -4, 2.2, 8, [0.8, 0, 0, 0.8], read ? '#767f8e' : B.blueDark);
      box(c, -1.8, -2.8, 5.6, 3, 0.4, read ? '#d9dde3' : '#ffffff');
      box(c, -1.1, -2, 4.2, 0.55, 0.2, read ? '#a7aebb' : B.blue); box(c, -1.1, -0.9, 2.8, 0.45, 0.2, '#b3bac6');
      box(c, -1.8, 1.5, 5.6, 0.5, 0.2, read ? '#c3c9d2' : '#8f9cf0'); box(c, -1.8, 2.5, 5.6, 0.5, 0.2, read ? '#c3c9d2' : '#8f9cf0');
      for (const ry of [-2.2, 2]) { c.strokeStyle = read ? '#c9ced6' : '#e8ecf4'; c.lineWidth = 0.55; c.beginPath(); c.arc(-3.9, ry, 0.75, 0, TAU); c.stroke(); }
    });
  }

  // ------------------------------------------------------------------------------- the costumes

  /** A white badge under a blue strip, its top middle at (x, y). */
  function card(c, x, y) {
    box(c, x - 1.4, y + 0.2, 3, 3.4, 0.45, 'rgba(20,26,60,0.3)'); box(c, x - 1.5, y, 3, 3.4, 0.45, '#ffffff'); box(c, x - 1.5, y, 3, 1, [0.45, 0.45, 0, 0], B.blueLight);
    oval(c, x - 0.6, y + 1.9, 0.5, 0.55, '#9aa4b2'); box(c, x + 0.2, y + 1.6, 1, 0.3, 0.1, '#9aa4b2'); box(c, x + 0.2, y + 2.3, 0.8, 0.3, 0.1, '#9aa4b2');
  }

  /** The project manager's navy jacket, white shirt and badge. */
  function jacket(c, { side, back }) {
    if (side) {
      fade(c, -6, 2, 11.4, 9.5, 4.2, '#33427f', '#1f2a5c');
      shape(c, 'M3 2.4L5.2 5.2V8.6L2.4 5z', '#ffffff'); line(c, 'M2 3.6L4.6 9', '#151d42', 0.7); card(c, 1.2, 6.8);
      return;
    }
    fade(c, -7, 2.4, 14, 9.1, 4, '#33427f', '#1f2a5c');
    if (back) { line(c, 'M0 6v5.2', '#151d42', 0.5); return; }
    shape(c, 'M-3.4 2.4h6.8L0 9.4z', '#ffffff');
    shape(c, 'M-3.4 2.2L0 9.6L-1.4 10L-5 4.6z', '#151d42'); shape(c, 'M3.4 2.2L0 9.6L1.4 10L5 4.6z', '#151d42');
    line(c, 'M-4.6 3.6V7', B.blueLight, 0.5); card(c, -4.4, 6.6);
    oval(c, 0, 10.5, 0.45, 0.45, '#cfd6e2');
  }

  /** His thin square glasses, pushed up on the forehead while he sleeps. */
  function glasses(c, { side, back, mode }) {
    if (back) return;
    const y = mode === 'sleep' ? 1.2 : 4.3;
    c.strokeStyle = '#27315c'; c.lineWidth = 0.6;
    const lens = (x, w) => { box(c, x, y, w, 3.4, 0.9, 'rgba(214,234,255,0.28)'); c.strokeStyle = '#27315c'; c.beginPath(); c.roundRect(x, y, w, 3.4, 0.9); c.stroke(); };
    if (side) {
      lens(1.5, 3.2);
      c.beginPath(); c.moveTo(1.5, y + 1.2); c.lineTo(-1.6, y + 0.9); c.stroke();
      return;
    }
    lens(-4.9, 4); lens(0.9, 4);
    c.beginPath(); c.moveTo(-0.9, y + 1.3); c.lineTo(0.9, y + 1.3); c.moveTo(-4.9, y + 1); c.lineTo(-6, y + 0.8); c.moveTo(4.9, y + 1); c.lineTo(6, y + 0.8); c.stroke();
  }

  /** The technician's SERA cap and badge; the shirt keeps its lens colour. */
  function technician(c, { side, back }) {
    c.fillStyle = down(c, -12.4, -7, '#4052c4', B.blue);
    if (side) {
      c.fill(new Path2D('M-5.3 -6.8Q-5.4 -12.4 0 -12.4Q4.6 -12.4 4.9 -8.3Q0 -8.4 -5.3 -6.8z'));
      line(c, 'M-.4 -12.3Q-1.6 -10.4 -1.4 -8', 'rgba(16,24,90,0.45)', 0.4);
      shape(c, 'M3.6 -9Q7.8 -9.2 9 -7.8Q6.6 -7.5 3.4 -7.9z', B.blueDark); oval(c, -0.2, -12.4, 0.8, 0.45, B.blueDark);
      line(c, 'M1.8 -10.8h2M1.5 -9.8h2', '#ffffff', 0.5);
      line(c, 'M.8 -.4L2 2.6', B.blueLight, 0.6); card(c, 2, 2.4);
      return;
    }
    if (back) {
      c.fill(new Path2D('M-5.5 -6.4Q-5.6 -12.5 0 -12.5Q5.6 -12.5 5.5 -6.4Q0 -5.2 -5.5 -6.4z'));
      c.fillStyle = V.C.fish; c.beginPath(); c.ellipse(0, -6.3, 2, 1.7, 0, Math.PI, TAU); c.fill();
      line(c, 'M-2.2 -6H2.2', B.blueDark, 0.7); line(c, 'M0 -12.4V-8.4', 'rgba(16,24,90,0.45)', 0.4); oval(c, 0, -12.5, 0.8, 0.45, B.blueDark);
      line(c, 'M-2.6 -.2Q0 .8 2.6 -.2', B.blueLight, 0.7);
      return;
    }
    c.fill(new Path2D('M-5.4 -7.7Q-5.4 -12.6 0 -12.6Q5.4 -12.6 5.4 -7.7z'));
    line(c, 'M-2.8 -12Q-3.6 -10.6 -3.6 -8.6M2.8 -12Q3.6 -10.6 3.6 -8.6', 'rgba(16,24,90,0.4)', 0.4); oval(c, 0, -12.6, 0.8, 0.45, B.blueDark);
    line(c, 'M-1.2 -11.1h2.9M-1.5 -10.1h2.9', '#ffffff', 0.55);
    shape(c, 'M-5.8 -7.7Q0 -10.4 5.8 -7.7Q4.6 -7 0 -7.5Q-4.6 -7 -5.8 -7.7z', B.blueDark);
    line(c, 'M-2.6 -.4L0 2.6L2.6 -.4', B.blueLight, 0.6); card(c, 0, 2.4);
  }

  // ---------------------------------------------------------- the little cabinet, in place of Willy

  const R = { body: ['#f3f5f8', '#bcc4ce'], shade: '#97a1ad', dark: '#6f7985', face: '#1b2434', eye: '#7ff0ff', wire: '#22262d', leg: '#59626e' };
  /** Its face on a screen: eyes that look around, blink, sleep, or turn red. */
  function face(c, x, w, t, { asleep, angry, party, side }) {
    box(c, x, -7.4, w, 5, 1, R.face); box(c, x + 0.5, -7, w - 1, 0.5, 0.25, 'rgba(255,255,255,0.16)');
    const mid = x + w / 2; const color = angry ? '#ff6b61' : R.eye;
    const look = side ? 0.7 : Math.sin(t / 900) * 0.5;
    if (asleep) { for (const k of [-1, 1]) box(c, mid + k * 1.5 - 0.8, -4.9, 1.6, 0.45, 0.2, '#4f97a5'); return; }
    if (V.blinks(t, 9)) { for (const k of [-1, 1]) box(c, mid + k * 1.5 - 0.7, -5.2, 1.4, 0.45, 0.2, color); return; }
    soft(c, mid, -5, 3.6, 2.4, angry ? '255,107,97' : '127,240,255', 0.3);
    if (party) { for (const k of [-1, 1]) at(c, mid + k * 1.5, -4.6, () => line(c, 'M-.7 .2Q0 -1.2 .7 .2', R.eye, 0.55)); return; }
    for (const k of [-1, 1]) box(c, mid + k * 1.4 + look - 0.5, -6.1, 1, 2, 0.5, color);
    if (angry) at(c, mid, -6.6, () => line(c, 'M-2.3 -.3L-.8 .5M2.3 -.3L.8 .5', color, 0.5));
    else at(c, mid + look, -3.3, () => line(c, 'M-.7 0Q0 .5 .7 0', color, 0.35));
  }

  /** Willy as a little electrical cabinet on legs, the paper cone on its roof; same moves as Willy. */
  function cabinet(c, x, y, dir, walking, seated, t, pose = {}) {
    const { asleep = false, carrying = false, angry = false, party = false } = pose;
    const side = dir === 'left' || dir === 'right';
    const back = dir === 'up';
    const swing = walking ? Math.sin((t / 480) * TAU) : 0;
    const nod = asleep ? 0.5 + Math.sin(t / 1000) * 0.5 : 0;
    if (!seated) shadow(c, x, y + 10.2, 7, 2.2);
    at(c, x, y - Math.abs(swing) * 0.6, () => {
      if (!seated) V.legs(c, walking || angry, t, side, R.leg, 2.2, 6);
      c.translate(0, nod);
      // Arms: a black cable and its plug.
      const arm = (k) => at(c, k * (side ? 0.4 : 5), 0.8, () => { line(c, 'M0 0Q.8 1.8 0 3.6', R.wire, 1.2); box(c, -1.1, 3.4, 2.2, 1.6, 0.5, R.shade); line(c, 'M-.5 5.2v.8M.5 5.2v.8', '#e2b04a', 0.4); },
        { turn: angry ? -k * (0.95 + Math.sin(t / 60 + k) * 0.3) : party ? -k * 2.5 : carrying && side ? -1.25 : side ? -swing * k * 0.7 : -k * 0.2 + swing * 0.2 });
      if (side) arm(-1);
      const w = side ? 4 : 5.2;
      box(c, -w, -9, w * 2, 16, 1.2, R.dark);
      fade(c, -w + 0.5, -8.6, w * 2 - 1, 15.2, 0.9, ...R.body);
      box(c, -w - 0.3, -9.8, w * 2 + 0.6, 1.8, 0.7, B.blue); box(c, -w - 0.3, -9.8, w * 2 + 0.6, 0.5, 0.3, B.blueLight);
      if (back) {
        // Its back: vents and the cable gland.
        for (let i = 0; i < 5; i += 1) box(c, -3, -6 + i * 1.4, 6, 0.6, 0.3, R.shade);
        oval(c, 0, 4, 1.5, 1.5, R.dark); oval(c, 0, 4, 0.8, 0.8, R.wire);
      } else {
        if (side) box(c, -3.5, -7.8, 1.7, 13.8, 0.4, 'rgba(96,108,124,0.35)');
        face(c, side ? -1 : -4, side ? 4.8 : 8, t, { asleep, angry, party, side });
        const x0 = side ? -0.8 : -3.6;
        const blink = Math.floor(t / (angry ? 140 : 500)) % 2;
        oval(c, x0 + 0.6, -0.9, 0.6, 0.6, asleep ? '#4f8a63' : angry ? B.red : B.green); oval(c, x0 + 2.4, -0.9, 0.6, 0.6, blink && !asleep ? B.amber : asleep ? '#4f8a63' : B.green);
        for (let i = 0; i < 3; i += 1) box(c, x0, 1.2 + i * 1.2, side ? 2.8 : 4.4, 0.5, 0.25, R.shade);
        box(c, side ? 2.6 : 2.6, -0.8, 0.9, 3.4, 0.45, R.dark);
        if (!side) shape(c, 'M2.9 3.4L4.1 5.4H1.7z', '#f2c230');
      }
      if (side) arm(1); else { arm(-1); arm(1); }
      if (carrying && side) { oval(c, 6.4, 2.2, 3.2, 0.8, R.shade); at(c, 5, -0.8, () => V.coffeeCup(c, 0, 0, t)); }
      if (carrying && !side && !back) { oval(c, 0, 4.8, 4, 0.9, R.shade); at(c, -2.2, 1.4, () => V.coffeeCup(c, 0, 0, t)); }
      at(c, 0, -9.8, () => V.cap(c), { scale: 0.78, turn: asleep ? 0.2 : Math.sin(t / 500) * 0.05 + swing * 0.05 });
    }, { flip: dir === 'left' });
  }

  /** The cabinet after a fall: on its back, legs kicking, crossed eyes, sparks, its cone rocking. */
  function cabinetFallen(c, x, y, dir, t) {
    shadow(c, x, y + 10, 14, 3);
    at(c, x, y + 5.6, () => {
      for (const k of [-1, 1]) at(c, -7, k * 1.9, () => { box(c, -5, -1.2, 5.6, 2.4, 1.1, R.leg); oval(c, -5.2, 0, 1, 1.7, V.C.shoe); }, { turn: k * (0.12 + Math.sin(t / 120) * 0.1) });
      line(c, 'M-1 -4.6Q1 -7 3 -6M-1 4.6Q1 6.4 3 5.8', R.wire, 1.1); box(c, 2.6, -7, 1.8, 1.8, 0.5, R.shade); box(c, 2.6, 5, 1.8, 1.8, 0.5, R.shade);
      box(c, -7.6, -5, 16, 10, 1.2, R.dark); fade(c, -7.2, -4.6, 15.2, 9.2, 0.9, ...R.body);
      box(c, 7.8, -5.3, 1.8, 10.6, 0.7, B.blue);
      box(c, 2, -3.8, 5, 7.6, 1, R.face);
      line(c, 'M3.6 -2.6l1.6 1.6M5.2 -2.6l-1.6 1.6M3.6 1l1.6 1.6M5.2 1l-1.6 1.6', R.eye, 0.6);
      oval(c, 0.4, -3, 0.6, 0.6, Math.floor(t / 250) % 2 ? B.amber : B.red); oval(c, 0.4, -1.2, 0.6, 0.6, Math.floor(t / 250) % 2 ? B.red : '#6b3434');
      for (let i = 0; i < 3; i += 1) box(c, -1.8 - i * 1.2, -3.6, 0.5, 4.4, 0.25, R.shade);
      box(c, -2, 2.6, 3.2, 0.9, 0.45, R.dark);
      if (Math.floor(t / 300) % 2) { soft(c, 11, -6, 3, 3, '255,226,110', 0.7); shape(c, 'M11 -8.4l.6 1.8l1.8 .6l-1.8 .6l-.6 1.8l-.6 -1.8l-1.8 -.6l1.8 -.6z', '#ffe26e'); oval(c, 8.6, -8, 0.45, 0.45, '#ffffff'); oval(c, 13, -3.4, 0.45, 0.45, B.amber); }
      at(c, 14.4, 4, () => V.cap(c), { turn: 1.45 + Math.sin(t / 200) * 0.09, scale: 0.75 });
    }, { flip: dir === 'left' });
  }

  V.addTheme('sera', {
    floor, wall, sun, rug, aquarium, lamps: [97.5, 197, 249.4, 313], lamp, plant, chair, desk, envelope: binder, glow: '40,70,110',
    wear: {
      goldfish: { hat: true, over: technician },
      elephant: { body: jacket, sleeve: '#2a3670', head: glasses },
      dunce: { draw: cabinet, drawFallen: cabinetFallen },
    },
  });
}());
