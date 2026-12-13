// Dark oak, leaded glass and a distant skyline.
export function backdrop(name: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 240;
  const c = canvas.getContext('2d')!;
  function rect(v: string, x: number, y: number, w: number, h: number) {
    c.fillStyle = v;
    c.fillRect(Math.floor(x), Math.floor(y), w, h);
  }
  c.translate(0, 16);
  let seed = 81;
  const random = (n: number) => Math.floor(((seed = (seed * 16807) % 2147483647) / 2147483647) * n);
  const oak = '#49382f',
    shade = '#251f1e',
    brass = '#a2835b';
  rect(shade, 0, -16, 320, 126);
  for (let row = -2; row < 5; row++) {
    const shelf = 26 + row * 14;
    for (let x = 0; x < 320;) {
      const w = 2 + random(4),
        h = 7 + random(6);
      rect(['#51473b', '#52423b', '#3e4543', '#5a3931', '#3d3633'][random(5)]!, x, shelf - h, w - 1, h);
      rect('#76604a', x, shelf - h + 2, w - 1, 1);
      if (random(3) === 0) rect('#927456', x, shelf - 2, w - 1, 1);
      x += w;
    }
    rect('#171718', 0, shelf, 320, 3);
    rect('#765941', 0, shelf, 320, 1);
  }
  for (const center of [15, 160, 305]) {
    const left = center - 34;
    rect(oak, left - 4, -16, 76, 103);
    rect('#1f2020', left - 1, -16, 70, 99);
    rect(name === 'Chalmers' ? '#687c85' : '#8a9491', left, -16, 68, 95);
    rect(name === 'Chalmers' ? '#9ca8a7' : '#beb9a6', left, 43, 68, 36);
    rect(name === 'Chalmers' ? '#bdc1b6' : '#dfcba6', left, 54, 68, 25);
    for (let i = 0; i < 15; i++) rect('#a6a99d', left + random(47), 30 + random(20), 5 + random(16), 1);
    for (let x = left; x < left + 68; x += 4) {
      const h = random(9) + 6;
      rect('#878982', x, 79 - h, 4, h);
      rect('#878982', x + 2, 76 - h, 1, 4);
    }
    for (const x of [center - 21, center + 10]) {
      rect('#646f6f', x, 59, 9, 20);
      for (let j = 0; j < 14; j++)
        rect('#646f6f', x + Math.floor(j / 3), 59 - j, 9 - 2 * Math.floor(j / 3), 1);
      for (const i of [2, 6]) rect('#bdb9a4', x + i, 62, 1, 4);
    }
    if (name === 'Nagel') {
      rect('#233144', left, -16, 68, 95);
      rect('#37465a', left, 52, 68, 27);
      for (let j = 0; j < 39; j++) rect('#d5ccb2', left + random(68), random(70), 1, 1);
      if (center === 160) {
        rect('#e7dcb6', center - 12, 32, 8, 7);
        rect('#e7dcb6', center - 11, 31, 6, 9);
        rect('#233144', center - 9, 30, 6, 8);
      }
    }
    for (let x = left; x <= left + 68; x += 17) {
      rect('#373435', x, -16, 2, 97);
      rect('#61584c', x + 2, -16, 1, 97);
    }
    for (let y = -10; y <= 80; y += 13) rect('#3d3b39', left, y, 68, 2);
    rect('#191919', left - 4, 79, 76, 7);
    rect(brass, left - 4, 79, 76, 1);
  }
  for (const x of [0, 48, 114, 194, 260, 310]) {
    rect(shade, x, -16, 12, 104);
    rect(oak, x + 1, -16, 8, 101);
    rect('#74583e', x + 2, -16, 1, 100);
    rect('#312523', x + 6, -16, 2, 100);
    for (const y of [26, 29, 79, 83]) {
      rect(shade, x - 3, y, 18, 4);
      rect('#806346', x - 3, y, 18, 1);
    }
  }
  rect('#493f37', 0, 87, 320, 33);
  for (const y of [87, 90, 94, 100, 108]) {
    rect('#211e1d', 0, y, 320, 1);
    rect('#716151', 0, y + 1, 320, 1);
    for (let j = 0; j < 20; j++) rect('#5f5244', random(320), y + 2 + random(2), random(25), 1);
  }
  for (let y = 88; y < 120; y++)
    for (let j = -9; j <= 9; j++) rect('#242021', 160 + j * (19 + (y - 88) * 1.5), y, 1, 1);
  return canvas;
}
export function fighter(c: CanvasRenderingContext2D, x: number, kind: number) {
  function rect(v: string, x: number, y: number, w: number, h: number) {
    c.fillStyle = v;
    c.fillRect(x, y, w, h);
  }
  c.save();
  c.translate(x, 98);
  c.scale(kind === 0 ? 1 : -1, 1);
  c.fillStyle = '#211d1a';
  c.beginPath();
  c.ellipse(0, -1, 29, 3, 0, 0, 7);
  c.fill();
  const ink = '#161617',
    white = '#f0e6cf',
    shade = '#a6a69e',
    skin = '#e1b48f',
    blush = '#a76e52';
  const dark = ['#23333e', '#321f20', '#696e70', '#272f28', '#443932', '#202733'][kind]!;
  const mid = ['#466276', '#663b32', '#c2c2b9', '#4e594d', '#887155', '#384c61'][kind]!;
  const light = ['#92aaba', '#ac7358', '#f4f3e7', '#98a291', '#c3ab84', '#748693'][kind]!;
  const box = (color: string, x: number, y: number, w: number, h: number) => rect(color, x, -y, w, h);
  // Filled stepped polygons keep all diagonal edges aligned to pixels.
  function shape(color: string, ...points: number[]) {
    for (let y = 0; y < 70; y++) {
      const cuts: number[] = [];
      for (let i = 0; i < points.length; i += 2) {
        const j = (i + 2) % points.length,
          a = points[i + 1]!,
          b = points[j + 1]!;
        if (a > y !== b > y)
          cuts.push(Math.round(points[i]! + ((points[j]! - points[i]!) * (y - a)) / (b - a)));
      }
      cuts.sort((a, b) => a - b);
      for (let i = 0; i < cuts.length; i += 2) box(color, cuts[i]!, y, cuts[i + 1]! - cuts[i]!, 1);
    }
  }
  const hair = kind === 0 ? white : kind === 2 ? '#5d3328' : '#241e1b';
  if (kind === 1) {
    shape(ink, -8, 44, -34, 11, -11, 7, 2, 34);
    shape(dark, -8, 40, -31, 12, -14, 10, 1, 35);
    shape(mid, -9, 39, -28, 13, -21, 15, -9, 24);
    shape(light, -8, 42, -30, 13, -24, 18);
  }
  for (const side of [-1, 1]) {
    c.save();
    c.scale(side, 1);
    shape(ink, -5, 24, 8, 26, 17, 17, 20, 5, 25, 4, 26, 0, 10, 0, 7, 12, -4, 18);
    shape('#343635', -3, 22, 7, 24, 15, 16, 17, 6, 12, 6, 8, 15);
    shape('#575750', 5, 23, 14, 17, 16, 9, 13, 13, 12, 16, 4, 19);
    box('#686256', 14, 4, 7, 1);
    box('#958977', 20, 3, 3, 1);
    c.restore();
  }
  shape(ink, -15, 39, -6, 45, 6, 44, 12, 38, 9, 24, 14, 17, 1, 20, -13, 15, -11, 27);
  shape(dark, -13, 38, -5, 44, 6, 42, 10, 37, 7, 24, 11, 19, 1, 22, -11, 18);
  shape(mid, -10, 38, -6, 42, 5, 42, 9, 36, 6, 26, 1, 24, -6, 26);
  shape(white, -4, 42, 7, 42, 5, 28);
  shape(shade, -3, 42, 2, 40, 5, 30);
  shape(light, -7, 42, -3, 42, 2, 29, -5, 36, -3, 36);
  box(ink, -8, 25, 16, 3);
  box('#c4a36a', 2, 25, 4, 2);
  // Raised guard.
  shape(ink, 7, 39, 14, 32, 19, 41, 25, 37, 18, 24, 13, 23, 7, 27);
  shape(mid, 9, 36, 15, 29, 20, 38, 23, 36, 17, 26, 14, 25, 9, 28);
  shape(light, 9, 37, 14, 32, 18, 37, 15, 29);
  shape(ink, -10, 42, -17, 37, -19, 27, -14, 23, -7, 23, 3, 32, -1, 39, -10, 33);
  shape(mid, -10, 40, -15, 36, -17, 28, -13, 25, -8, 25, 1, 32, -2, 36, -11, 30);
  shape(light, -10, 41, -16, 36, -16, 33, -12, 37, -9, 38);
  shape(dark, -15, 29, -9, 30, -3, 34, -8, 27, -13, 26);
  function fist(x: number, y: number) {
    box(ink, x - 1, y + 1, 10, 8);
    box(ink, x + 1, y + 2, 6, 10);
    box(white, x, y - 5, 7, 2);
    box(blush, x, y, 8, 5);
    box(skin, x + 1, y + 1, 6, 4);
    box(white, x + 2, y + 1, 4, 1);
    box(ink, x + 5, y - 2, 2, 1);
    box(skin, x + 4, y - 3, 4, 2);
  }
  fist(18, 45);
  fist(-4, 39);
  // Faces, in profile.
  shape(ink, -12, 56, -7, 62, 4, 62, 10, 57, 10, 51, 13, 47, 10, 46, 9, 41, 3, 39, -8, 43, -13, 50);
  shape(blush, -10, 55, -6, 60, 4, 60, 8, 56, 8, 51, 11, 48, 8, 47, 7, 42, -4, 43, -9, 48);
  shape(skin, -6, 56, -4, 60, 4, 60, 8, 56, 8, 51, 11, 48, 6, 49, 6, 45, 0, 46, -4, 51);
  if (kind === 0) {
    box(white, -4, 60, 8, 1);
    box('#f1ceaa', -3, 59, 9, 2);
    shape(shade, -11, 56, -6, 58, -6, 50, -2, 46, 8, 46, 9, 41, 4, 35, -3, 37, -10, 45);
    shape(
      white,
      -11,
      55,
      -7,
      57,
      -8,
      51,
      -4,
      48,
      -2,
      44,
      6,
      46,
      9,
      43,
      7,
      39,
      6,
      41,
      4,
      36,
      0,
      39,
      -1,
      38,
      -6,
      44,
    );
    box(ink, -6, 53, 16, 2);
    box(ink, 0, 53, 8, 5);
    box('#9fadae', 1, 52, 5, 2);
    box(white, 1, 52, 2, 2);
    box(ink, 3, 44, 4, 1);
  } else if (kind === 4 || kind === 5) {
    shape(ink, -13, 50, -14, 57, -8, 63, -1, 62, -4, 52, -6, 44, -11, 43);
    shape(shade, -12, 50, -13, 57, -7, 62, -2, 61, -5, 52, -6, 45, -11, 44);
    box(white, -11, 56, 4, 6);
    box(ink, 2, 53, 6, 1);
    box(white, 3, 52, 5, 2);
    box(ink, 6, 52, 2, 2);
    box(ink, 3, 44, 5, 1);
    if (kind === 4) {
      shape(ink, -13, 57, -9, 64, 3, 66, 10, 62, 7, 56, -4, 58, -8, 52);
      shape('#95918a', -12, 57, -8, 63, 3, 65, 9, 62, 6, 58, -5, 59, -9, 53);
      shape('#d3cec1', -9, 60, -5, 63, 4, 64, 7, 62, 0, 62);
      box(ink, -6, 53, 16, 1);
      box(ink, 0, 53, 1, 5);
      box(ink, 1, 49, 7, 1);
      box(ink, 8, 53, 1, 4);
      box('#795236', 1, 41, 3, 8);
    } else {
      shape(white, -12, 57, -8, 62, -2, 61, -6, 57, -7, 51);
      box(blush, 0, 56, 7, 1);
      box(white, 0, 54, 8, 1);
      shape('#9b4239', 0, 41, 5, 41, 3, 38, 5, 30, 2, 33, 2, 38);
    }
  } else {
    shape(
      ink,
      -14,
      55,
      -9,
      62,
      3,
      64,
      10,
      59,
      11,
      54,
      4,
      55,
      -4,
      50,
      -4,
      41,
      -10,
      37,
      -16,
      40,
      -14,
      46,
      -17,
      45,
    );
    shape(hair, -13, 54, -8, 61, 3, 62, 9, 57, 2, 57, -6, 50, -6, 42, -12, 39, -10, 47, -15, 44);
    shape(kind === 2 ? '#96604c' : '#523b2e', -12, 54, -7, 60, 3, 61, -5, 58, -10, 52, -12, 46);
    box(ink, 1, 54, 6, 1);
    box(ink, 5, 53, 3, 1);
    box(white, 2, 52, 5, 2);
    box(ink, 5, 52, 2, 2);
    box(ink, 4, 44, 4, 1);
    if (kind === 1) {
      shape(ink, -1, 44, 5, 48, 10, 46, 11, 43, 6, 46);
      shape(ink, 1, 43, 8, 42, 5, 38);
      shape(white, -6, 44, 4, 39, 9, 41, 11, 35, 3, 37, 0, 35);
    }
    if (kind === 3) for (let i = 0; i < 4; i++) box('#403328', -15 + i * 3, 45 + i, 2, 10);
  }
  box(blush, -7, 50, 3, 4);
  box(skin, -7, 50, 2, 2);
  c.restore();
}
