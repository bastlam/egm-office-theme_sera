// EGM Office room theme « sera » (SERA – Gérard Perrier Industrie): a local branding trial.
// A company theme in its own extension: EGM Office loads it after its own themes and files it
// under « bastlam.egm-office-theme-sera/sera » (see EGM Office's media/themes/COMPANY-THEMES.md).
(function () {
  'use strict';
  const S = window.EGMSprites;
  const { rect, mix, P } = S;
  const C = S.characters;
  const { hash, headY, stepOf, mirrored, bobOf, sparkle, INK } = window.EGMThemeKit;

  // ---------------------------------------------------------------------------------------------
  // SERA: the company's lobby, after the Teams background. On the left an oak panel with the
  // backlit SERA logo, « GERARD PERRIER INDUSTRIE » and ALTESOFT; a pale blue wall with framed
  // photos (an electrical cabinet, connected devices, a control room), a long floating shelf,
  // drum-shade sconces, grey concrete in the sun. Light oak desks with a monitor showing a
  // synoptic while the reviewer works, grey armchairs, terrazzo pots, a modern aquarium. The
  // Elephant is the project manager (glasses, navy jacket, badge), the Goldfish are technicians
  // (SERA cap, badge), the dunce is a little electrical cabinet on legs, its paper cone on top.
  const B = {
    blue: '#2b3fbf', blueDark: '#1c2a86', blueStripe: '#7f8fe8', silver: '#e3e6ea', ink: '#33363d',
    ceiling: '#dfe5ec', ceilingShade: '#c7cfd9', wall: '#bccbe0', wallShade: '#a9bad3', night: '#0b1430',
    oak: '#b07c56', oakLight: '#c99a72', oakDark: '#8e6040', oakDeep: '#6e4a31',
    frame: '#d6a08a', frameLight: '#ebc1ad', cabinet: '#d3d9e0', rail: '#9aa3ad', wire: '#26292f', copper: '#c7774a',
    iot: '#2c2f8f', iotCube: '#7fd6e8', phone: '#f4f6f8', room: '#c9ced3', screen: '#3fae6a', screenBlue: '#4f9fe0',
    concrete: '#a9b2bb', concreteDark: '#98a1ab', concreteLight: '#b9c1c9', sunlight: '#ffffff', shadow: '#5d6875',
    vase: '#eceef0', clock: '#f6f7f8', book: '#d8dde3',
    deskTop: '#d9b38e', deskLight: '#ead0b2', deskFront: '#b8875f', deskEdge: '#94694a',
    monitor: '#22262e', screenOff: '#2c323c', screenOn: '#0f2a5a', synGreen: '#3fd17a', synBlue: '#5ab8ff', synAmber: '#ffb347', keyboard: '#e9ecef', keyShade: '#b9bfc6', glow: '#7fb6ff',
    fabric: '#b5bcc4', fabricShade: '#99a1aa', fabricLight: '#cdd3d9',
    rug: '#c5ccd6', rugLight: '#d3d9e1',
    pot: '#e8e6e1', potShade: '#cfccc5', chip: '#9aa0a6', chipRed: '#c96f5a', leaf: '#4f8f4a', leafDark: '#376b36', leafLight: '#79b464',
    tank: '#3a414d', water: '#5fb0df', waterLight: '#bfe6f7', gravel: '#d9cdb5', weed: '#3f9a5a', cupboard: '#eef0f2', cupboardShade: '#c4c9cf',
    door: '#6f7884', glass: '#9fc3da', glassShine: '#d6ebf5',
    shade: '#f4efe4', shadeOff: '#d8d4cc', shadeRim: '#bdb7ab', stem: '#8a9099',
    jacket: '#1f2a5c', jacketShade: '#151d42', lens: '#3a4560', card: '#ffffff', capStripe: '#ffffff', visor: '#16207a',
    robot: '#d5d9de', robotShade: '#a7aeb6', robotEdge: '#7d858e', face: '#2a3140', eye: '#7ff0ff', ledGreen: '#46d36a', ledAmber: '#ffb347', spark: '#fff36a', leg: '#5a616b',
  };

  // The logo, bold 8×7 glyphs drawn 2 px wide and 2 px tall, slanted, with two light speed stripes.
  const LOGO = {
    S: ['.#######', '##......', '##......', '.######.', '......##', '......##', '#######.'],
    E: ['########', '##......', '##......', '#######.', '##......', '##......', '########'],
    R: ['#######.', '##....##', '##....##', '#######.', '##.##...', '##..##..', '##...##.'],
    A: ['..####..', '.##..##.', '##....##', '########', '##....##', '##....##', '##....##'],
  };
  function logo(ctx, x, y) {
    let lx = x;
    for (const ch of 'SERA') {
      const g = LOGO[ch];
      for (let r = 0; r < 7; r += 1) {
        for (let c = 0; c < 8; c += 1) {
          if (g[r][c] !== '#') continue;
          for (let s = 0; s < 2; s += 1) {
            const row = r * 2 + s;
            const shift = Math.floor((13 - row) / 3);
            rect(ctx, lx + c * 2 + shift, y + row, 2, 1, s === 1 && (r === 1 || r === 4) ? B.blueStripe : B.blue);
          }
        }
      }
      lx += 19;
    }
  }

  // A 3×5 pixel font for the lines under the logo.
  const FONT = {
    A: ['.#.', '#.#', '###', '#.#', '#.#'], D: ['##.', '#.#', '#.#', '#.#', '##.'], E: ['###', '#..', '##.', '#..', '###'],
    F: ['###', '#..', '##.', '#..', '#..'], G: ['.##', '#..', '#.#', '#.#', '.##'], I: ['###', '.#.', '.#.', '.#.', '###'],
    L: ['#..', '#..', '#..', '#..', '###'], N: ['#.#', '###', '###', '#.#', '#.#'], O: ['.#.', '#.#', '#.#', '#.#', '.#.'],
    P: ['##.', '#.#', '##.', '#..', '#..'], R: ['##.', '#.#', '##.', '#.#', '#.#'], S: ['.##', '#..', '.#.', '..#', '##.'],
    T: ['###', '.#.', '.#.', '.#.', '.#.'], U: ['#.#', '#.#', '#.#', '#.#', '###'],
  };
  function text(ctx, x, y, str, color) {
    let cx = x;
    for (const ch of str) {
      const g = FONT[ch];
      if (g) for (let r = 0; r < 5; r += 1) for (let c = 0; c < 3; c += 1) if (g[r][c] === '#') rect(ctx, cx + c, y + r, 1, 1, color);
      cx += 4;
    }
  }

  /** Grey polished concrete, specks, the sun through the windows in soft slanted patches. */
  function seraFloor(ctx, w, h, top) {
    rect(ctx, 0, top, w, h - top, B.concrete);
    for (let y = top; y < h; y += 5) {
      for (let x = 0; x < w; x += 7) {
        const n = hash(x, y);
        if (n % 4 === 0) rect(ctx, x + (n % 5), y + ((n >>> 4) % 4), 2, 1, B.concreteDark);
        else if (n % 4 === 1) rect(ctx, x + (n % 5), y + ((n >>> 4) % 4), 1, 1, B.concreteLight);
      }
    }
    for (const x0 of [30, 196, 262]) {
      for (let y = top + 4; y < top + 44; y += 2) {
        const dx = x0 + Math.floor((y - top) / 2);
        ctx.globalAlpha = 0.13;
        rect(ctx, dx, y, 30, 2, B.sunlight);
        ctx.globalAlpha = 0.1;
        rect(ctx, dx + 14, y, 2, 2, B.shadow);
      }
    }
    ctx.globalAlpha = 1;
    rect(ctx, 0, top, w, 1, B.concreteDark);
  }

  /** A framed photo: light wood frame, the picture drawn by `inside` in the opening. */
  function framed(ctx, x, y, w, h, dim, inside) {
    rect(ctx, x, y, w, h, dim(B.frame));
    rect(ctx, x, y, w, 1, dim(B.frameLight));
    inside(x + 2, y + 2, w - 4, h - 4);
  }

  /** The lobby wall: ceiling, oak panel with the logo, pale blue wall, photos and the shelf. */
  function seraWall(ctx, w, height, night = 0) {
    const dim = (c, k = 0.6) => (night ? mix(c, B.night, night * k) : c);
    rect(ctx, 0, 0, w, 4, dim(B.ceiling)); rect(ctx, 0, 4, w, 1, dim(B.ceilingShade));
    rect(ctx, 0, 5, w, height - 5, dim(B.wall));
    // Sunlight slanting across the wall by day.
    if (night < 1) {
      ctx.globalAlpha = 0.16 * (1 - night);
      for (const sx of [118, 186, 250]) for (let i = 0; i < 14; i += 1) rect(ctx, sx + i * 2, 6 + i * 2, 16, 2, B.sunlight);
      ctx.globalAlpha = 1;
    }
    // The oak panel, vertical boards, a darker cap; the backlit logo stays bright at night.
    rect(ctx, 0, 2, 108, height - 2, dim(B.oak));
    for (let x = 12; x < 108; x += 12) rect(ctx, x, 4, 1, height - 4, dim(B.oakDark));
    for (let i = 0; i < 40; i += 1) rect(ctx, hash(i, 17) % 106, 5 + (hash(i, 23) % (height - 7)), 1, 2, dim(B.oakLight));
    rect(ctx, 0, 2, 110, 2, dim(B.oakDeep)); rect(ctx, 106, 4, 2, height - 4, dim(B.oakDeep));
    logo(ctx, 14, 6);
    rect(ctx, 10, 21, 90, 1, dim(B.silver, 0.3));
    text(ctx, 8, 23, 'GERARD PERRIER INDUSTRIE', dim(B.silver, 0.3));
    text(ctx, 68, 30, 'ALTESOFT', dim(B.ink, 0.3));
    for (let i = 0; i < 3; i += 1) { rect(ctx, 100 + i * 2, 34, 1, 1, B.blue); rect(ctx, 101 + i * 2, 35, 1, 1, B.blue); rect(ctx, 100 + i * 2, 36, 1, 1, B.blue); }
    // The photos: an electrical cabinet, connected devices, a control room.
    framed(ctx, 220, 5, 24, 27, dim, (x, y, fw, fh) => {
      rect(ctx, x, y, fw, fh, dim(B.cabinet));
      for (let c = 0; c < 3; c += 1) {
        rect(ctx, x + c * 7, y, 1, fh, dim(B.rail));
        for (let r = 3; r < fh; r += 5) rect(ctx, x + c * 7 + 1, y + r, 6, 1, dim(B.rail));
        rect(ctx, x + c * 7 + 3, y + 1, 1, fh - 2, dim(B.wire));
        rect(ctx, x + c * 7 + 2, y + 6 + c * 3, 2, 2, dim(['#d24b3c', '#2f7fd1', '#e0a43a'][c]));
      }
      rect(ctx, x + 1, y + fh - 6, fw - 2, 1, dim(B.copper));
    });
    framed(ctx, 268, 5, 42, 14, dim, (x, y, fw, fh) => {
      rect(ctx, x, y, fw, fh, dim(B.iot));
      for (const [cx, cy] of [[4, 5], [11, 3], [17, 6]]) { rect(ctx, x + cx, y + cy, 4, 3, dim(B.iotCube)); rect(ctx, x + cx + 1, y + cy - 2, 1, 2, dim(B.leafLight)); }
      rect(ctx, x + fw - 9, y + 1, 6, fh - 2, dim(B.phone)); rect(ctx, x + fw - 8, y + 3, 4, 1, dim(B.blue)); rect(ctx, x + fw - 8, y + 6, 4, 3, dim(B.rail));
    });
    framed(ctx, 268, 21, 42, 12, dim, (x, y, fw, fh) => {
      rect(ctx, x, y, fw, fh, dim(B.room));
      rect(ctx, x, y + fh - 3, fw, 3, dim(B.monitor));
      for (let i = 0; i < 4; i += 1) { rect(ctx, x + 2 + i * 9, y + 2, 7, 4, dim(B.monitor)); rect(ctx, x + 3 + i * 9, y + 3, 5, 2, dim(i % 2 ? B.screenBlue : B.screen)); }
      rect(ctx, x + 26, y + 4, 4, 5, dim(B.face)); rect(ctx, x + 27, y + 2, 2, 2, dim(B.face));
    });
    // The long floating shelf, two white vases, a clock and books on it.
    rect(ctx, 108, 34, w - 108, 2, dim(B.oakLight)); rect(ctx, 108, 36, w - 108, 1, dim(B.oakDark));
    rect(ctx, 112, 28, 3, 6, dim(B.vase)); rect(ctx, 113, 26, 1, 2, dim(B.vase)); rect(ctx, 117, 26, 2, 8, dim(B.vase)); rect(ctx, 117, 25, 2, 1, dim(B.cupboardShade));
    rect(ctx, 121, 32, 7, 2, dim(B.book)); rect(ctx, 122, 28, 5, 4, dim(B.clock)); rect(ctx, 124, 29, 1, 2, dim(B.ink)); rect(ctx, 125, 30, 1, 1, dim(B.ink));
    rect(ctx, 0, height - 1, w, 1, dim(B.wallShade));
  }

  /** A modern aquarium on a white cupboard, a blue lid: the Goldfish's home, one swimming in it. */
  function seraAquarium(ctx, x, y, t) {
    rect(ctx, x + 1, y + 14, 38, 8, B.cupboard); rect(ctx, x + 1, y + 21, 38, 1, B.cupboardShade);
    rect(ctx, x + 20, y + 15, 1, 6, B.cupboardShade); rect(ctx, x + 17, y + 17, 1, 2, B.robotEdge); rect(ctx, x + 23, y + 17, 1, 2, B.robotEdge);
    rect(ctx, x, y, 40, 15, B.tank);
    rect(ctx, x + 1, y + 2, 38, 12, B.water); rect(ctx, x + 1, y + 2, 38, 1, B.waterLight);
    rect(ctx, x + 1, y + 12, 38, 2, B.gravel);
    for (const [px, ph] of [[4, 6], [7, 4], [31, 7], [34, 5]]) rect(ctx, x + px, y + 12 - ph, 1, ph, B.weed);
    rect(ctx, x, y, 40, 1, B.blue);
    S.swimmer(ctx, x + 16, y + 3, t);
  }

  /** A leafy plant in a white terrazzo pot. */
  function seraPlant(ctx, x, y) {
    rect(ctx, x + 1, y + 12, 10, 8, B.pot); rect(ctx, x + 1, y + 19, 10, 1, B.potShade);
    for (const [cx, cy, c] of [[2, 14, B.chip], [6, 13, B.chipRed], [8, 16, B.chip], [4, 17, B.chipRed], [9, 13, B.chip]]) rect(ctx, x + cx, y + cy, 1, 1, c);
    rect(ctx, x + 2, y + 3, 8, 9, B.leaf);
    rect(ctx, x, y + 6, 4, 5, B.leaf); rect(ctx, x + 8, y + 5, 4, 6, B.leaf); rect(ctx, x + 4, y, 4, 4, B.leaf);
    rect(ctx, x + 1, y + 9, 3, 2, B.leafDark); rect(ctx, x + 7, y + 9, 4, 2, B.leafDark); rect(ctx, x + 4, y + 7, 3, 3, B.leafDark);
    rect(ctx, x + 3, y + 3, 2, 2, B.leafLight); rect(ctx, x + 8, y + 5, 2, 1, B.leafLight); rect(ctx, x + 5, y, 2, 1, B.leafLight); rect(ctx, x + 1, y + 6, 1, 2, B.leafLight);
  }

  /** Sliding glass doors in an aluminium frame, a SERA blue band across. */
  function seraDoor(ctx, x, y) {
    rect(ctx, x - 2, y - 2, 28, 14, B.door);
    rect(ctx, x, y, 24, 12, B.glass);
    rect(ctx, x + 11, y, 2, 12, B.door);
    rect(ctx, x + 2, y + 1, 1, 7, B.glassShine); rect(ctx, x + 15, y + 1, 1, 7, B.glassShine);
    rect(ctx, x, y + 5, 11, 1, B.blue); rect(ctx, x + 13, y + 5, 11, 1, B.blue);
  }

  /** A grey upholstered armchair behind the seated character. */
  function seraChair(ctx, x, y) {
    rect(ctx, x - 7, y - 15, 14, 10, B.fabricShade);
    rect(ctx, x - 6, y - 15, 12, 8, B.fabric); rect(ctx, x - 5, y - 15, 10, 1, B.fabricLight);
    rect(ctx, x - 8, y - 10, 2, 5, B.fabricShade); rect(ctx, x + 6, y - 10, 2, 5, B.fabricShade);
    rect(ctx, x - 8, y - 10, 2, 1, B.fabricLight); rect(ctx, x + 6, y - 10, 2, 1, B.fabricLight);
  }

  /**
   * A light oak desk: a monitor on the right (the office's monitor) showing a synoptic while the
   * reviewer works, a keyboard, a SERA mug, and a note marked with the lens colour.
   */
  function seraDesk(ctx, x, y, accent, lit, t) {
    rect(ctx, x - 14, y + 2, 28, 12, B.deskFront);
    rect(ctx, x - 14, y, 28, 11, B.deskTop);
    rect(ctx, x - 14, y, 28, 1, B.deskLight); rect(ctx, x - 14, y + 10, 28, 1, B.deskEdge);
    if (lit) {
      ctx.globalAlpha = 0.18;
      rect(ctx, x + 1, y - 12, 16, 12, B.glow);
      ctx.globalAlpha = 1;
    }
    rect(ctx, x + 3, y - 10, 12, 9, B.monitor);
    rect(ctx, x + 4, y - 9, 10, 7, lit ? B.screenOn : B.screenOff);
    if (lit) {
      const blink = Math.floor(t / 400) % 2;
      rect(ctx, x + 5, y - 8, 2, 3, B.synGreen); rect(ctx, x + 7, y - 7, 4, 1, B.synBlue);
      rect(ctx, x + 11, y - 8, 2, 3, blink ? B.synAmber : B.synGreen); rect(ctx, x + 5, y - 4, 8, 1, B.synBlue);
    }
    rect(ctx, x + 8, y - 1, 2, 1, B.monitor); rect(ctx, x + 6, y, 6, 1, B.screenOff);
    rect(ctx, x - 4, y + 3, 9, 2, B.keyboard); rect(ctx, x - 4, y + 5, 9, 1, B.keyShade);
    rect(ctx, x + 9, y + 3, 3, 3, B.blue); rect(ctx, x + 12, y + 4, 1, 1, B.blue); rect(ctx, x + 9, y + 3, 3, 1, B.blueStripe);
    rect(ctx, x - 13, y + 2, 6, 5, P.paper);
    rect(ctx, x - 13, y + 1, 4, 1, accent);
  }

  /** A pale grey rug, a SERA blue border and ALTESOFT's chevrons in the middle. */
  function seraRug(ctx, x, y, w, h) {
    rect(ctx, x, y, w, h, B.rug);
    rect(ctx, x + 2, y + 2, w - 4, 1, B.blue); rect(ctx, x + 2, y + h - 3, w - 4, 1, B.blue);
    rect(ctx, x + 2, y + 2, 1, h - 4, B.blue); rect(ctx, x + w - 3, y + 2, 1, h - 4, B.blue);
    for (let i = 0; i < 12; i += 1) rect(ctx, x + 4 + (hash(i, 5) % (w - 8)), y + 4 + (hash(i, 9) % (h - 8)), 2, 1, B.rugLight);
    const cx = x + Math.floor(w / 2) - 5;
    const cy = y + Math.floor(h / 2) - 2;
    for (let i = 0; i < 3; i += 1) {
      rect(ctx, cx + i * 3, cy, 1, 1, B.blue); rect(ctx, cx + i * 3 + 1, cy + 1, 1, 1, B.blue);
      rect(ctx, cx + i * 3 + 2, cy + 2, 1, 1, B.blue); rect(ctx, cx + i * 3 + 1, cy + 3, 1, 1, B.blue); rect(ctx, cx + i * 3, cy + 4, 1, 1, B.blue);
    }
  }

  /** A drum-shade sconce on the wall; it takes the stage colour. */
  function seraLamp(ctx, x, light) {
    rect(ctx, x, 27, 1, 3, B.stem);
    rect(ctx, x - 4, 30, 9, 5, light ? B.shade : B.shadeOff);
    rect(ctx, x - 4, 34, 9, 1, B.shadeRim);
    if (!light) return;
    rect(ctx, x - 3, 35, 7, 1, light.color);
    ctx.globalAlpha = 0.25 * light.strength;
    rect(ctx, x - 6, 36, 13, 3, light.color);
    ctx.globalAlpha = 0.12 * light.strength;
    rect(ctx, x - 10, 39, 21, 4, light.color);
    ctx.globalAlpha = 1;
  }

  /** A white badge on a blue lanyard. */
  function badge(ctx, x, y) {
    rect(ctx, x, y, 3, 3, B.card); rect(ctx, x, y, 3, 1, B.blue);
  }

  function managerElephant(ctx, x, y, mode, t, walk = null) {
    C.elephant(ctx, x, y, mode, t, walk);
    const h = headY(y, mode, t);
    const dir = walk?.dir ?? 'down';
    // A navy jacket over the body, the trunk hanging between the lapels.
    if (dir === 'up') { rect(ctx, x - 6, h + 4, 12, 7, B.jacket); rect(ctx, x, h + 5, 1, 6, B.jacketShade); return; }
    const ex = dir === 'left' ? -2 : dir === 'right' ? 2 : 0;
    rect(ctx, x - 6, h + 4, 4 + ex, 7, B.jacket); rect(ctx, x + 2 + ex, h + 4, 4 - ex, 7, B.jacket);
    rect(ctx, x - 3 + ex, h + 4, 1, 3, B.jacketShade); rect(ctx, x + 2 + ex, h + 4, 1, 3, B.jacketShade);
    badge(ctx, dir === 'left' ? x + 3 : x - 6, h + 7);
    // Thin square glasses around the eyes.
    if (mode !== 'sleep') {
      for (const lx of [x - 5 + ex, x + 1 + ex]) {
        rect(ctx, lx, h - 4, 4, 1, B.lens); rect(ctx, lx, h - 1, 4, 1, B.lens);
        rect(ctx, lx, h - 3, 1, 2, B.lens); rect(ctx, lx + 3, h - 3, 1, 2, B.lens);
      }
      rect(ctx, x - 1 + ex, h - 3, 2, 1, B.lens);
    }
  }

  function technicianGoldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha) {
    C.goldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha);
    ctx.globalAlpha = alpha;
    // A SERA blue cap over the tail fin, a white mark in front, the visor forward.
    rect(ctx, x - 4, y - 11, 8, 2, B.blue); rect(ctx, x - 2, y - 12, 4, 1, B.blue);
    if (dir !== 'up') {
      const ex = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
      rect(ctx, x - 1 + ex, y - 11, 2, 1, B.capStripe);
      rect(ctx, x - 5 + ex, y - 9, 10, 1, B.visor);
    }
    // The badge on its lanyard (the shirt, its lens colour, stays in view).
    if (dir !== 'up') {
      rect(ctx, x - 3, y, 1, 2, B.blue); rect(ctx, x + 2, y, 1, 2, B.blue);
      badge(ctx, x - 1, y + 2);
    }
    ctx.globalAlpha = 1;
  }

  /** Willy's paper cone on top of the cabinet. */
  function cone(ctx, x, y, tilt) {
    rect(ctx, x - 2, y - 11, 4, 2, P.paper); rect(ctx, x - 1 + tilt, y - 14, 2, 3, P.paper); rect(ctx, x + tilt, y - 16, 1, 2, P.paper);
    rect(ctx, x - 1 + tilt, y - 13, 2, 1, P.bad); rect(ctx, x - 2, y - 10, 4, 1, '#c9c4b0');
  }

  /** Willy as a little electrical cabinet on legs: a screen face, LEDs, a door handle. */
  function cabinetBot(ctx, x, y, dir, walking, seated, t, asleep = false) {
    if (asleep) y += Math.floor(t / 1600) % 2;
    const step = stepOf(walking, t, 180);
    if (!seated) {
      rect(ctx, x - 3, y + 7, 2, 3 - step, B.leg); rect(ctx, x + 1, y + 7, 2, 2 + step, B.leg);
      rect(ctx, x - 4, y + 10 - step, 3, 1, B.face); rect(ctx, x + 1, y + 9 + step, 3, 1, B.face);
    }
    rect(ctx, x - 6, y + 1 + step, 1, 4, B.wire); rect(ctx, x + 5, y + 2 - step, 1, 4, B.wire);
    rect(ctx, x - 5, y - 9, 10, 17, B.robotEdge);
    rect(ctx, x - 4, y - 8, 8, 15, B.robot); rect(ctx, x + 2, y - 8, 2, 15, B.robotShade);
    rect(ctx, x - 5, y - 9, 10, 1, B.blue);
    if (dir !== 'up') {
      const ex = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
      rect(ctx, x - 3, y - 6, 6, 4, B.face);
      if (asleep) { rect(ctx, x - 2 + ex, y - 4, 2, 1, B.eye); rect(ctx, x + 1 + ex, y - 4, 1, 1, B.eye); }
      else { rect(ctx, x - 2 + ex, y - 5, 1, 2, B.eye); rect(ctx, x + 1 + ex, y - 5, 1, 2, B.eye); }
      rect(ctx, x - 3, y, 1, 1, B.ledGreen); rect(ctx, x - 1, y, 1, 1, Math.floor(t / 500) % 2 ? B.ledAmber : B.ledGreen);
      rect(ctx, x + 2, y - 1, 1, 4, B.robotEdge);
      rect(ctx, x - 3, y + 3, 5, 1, B.robotShade); rect(ctx, x - 3, y + 5, 5, 1, B.robotShade);
    }
    cone(ctx, x, y + 1, asleep ? 1 : Math.round(Math.sin(t / 500)));
  }

  function cabinetBotFallen(ctx, x, y, dir, t) {
    const at = mirrored(ctx, x, y, dir === 'left');
    const kick = Math.floor(t / 180) % 2;
    at(-9, 4, 17, 8, B.robotEdge); at(-8, 5, 15, 6, B.robot); at(-8, 9, 15, 2, B.robotShade);
    at(8, 4, 1, 8, B.blue);
    at(-6, 1 + kick, 2, 3, B.leg); at(-1, 2 - kick, 2, 2, B.leg); // legs in the air
    at(-6, 1 + kick, 2, 1, B.face); at(-1, 2 - kick, 2, 1, B.face);
    at(2, 5, 4, 4, B.face); at(3, 6, 2, 1, B.eye); at(3, 8, 2, 1, B.eye); // the eyes crossed out
    at(-4, 6, 1, 1, Math.floor(t / 250) % 2 ? B.ledAmber : '#d24b3c');
    if (Math.floor(t / 300) % 2) { at(9, 2, 1, 1, B.spark); at(11, 1, 1, 1, B.spark); at(10, 3, 1, 1, B.ledAmber); }
    // The paper cone, rolled away, rocking.
    const rock = Math.round(Math.sin(t / 200));
    at(13, 8 + rock, 2, 2, P.paper); at(15, 7, 3, 3, P.paper); at(18, 8 - rock, 2, 2, P.paper);
    at(15, 8, 1, 2, P.bad); at(13, 10, 7, 1, P.outline);
  }

  // The report waiting on a desk (same footprint as the envelope).
  /** SERA: a blue binder with a white label and its rings; read, it turns grey. */
  function binder(ctx, x, y, read, t) {
    const top = y - 1 - bobOf(read, t);
    rect(ctx, x, top, 8, 8, INK);
    rect(ctx, x + 1, top + 1, 6, 6, read ? '#9aa2b0' : '#2b3fbf');
    rect(ctx, x + 1, top + 1, 1, 6, read ? '#7d8594' : '#1c2a86');
    rect(ctx, x + 3, top + 2, 3, 2, read ? '#d4d8de' : '#f6f8ff');
    rect(ctx, x + 3, top + 5, 3, 1, read ? '#b7bdc7' : '#7f8fe8');
    rect(ctx, x, top + 2, 1, 1, read ? '#b7bdc7' : '#d8dde8'); rect(ctx, x, top + 5, 1, 1, read ? '#b7bdc7' : '#d8dde8');
    if (read) return;
    sparkle(ctx, x, top, t);
  }

  S.addTheme('sera', {
    floor: seraFloor, wall: seraWall, aquarium: seraAquarium, plant: seraPlant, door: seraDoor,
    chair: seraChair, desk: seraDesk, rug: seraRug, lamp: seraLamp, night: B.night,
    characters: { elephant: managerElephant, goldfish: technicianGoldfish, dunce: cabinetBot, dunceFallen: cabinetBotFallen },
    envelope: binder,
  });
}());
