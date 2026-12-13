// Effects run on the same integer grid as the scene. The impact holds for
// two frames before the paper, sparks and dust move off in different directions.
export function impact(
  c: CanvasRenderingContext2D,
  distance: number,
  ms: number,
  counter: boolean,
  heavy: boolean,
) {
  if (ms < -150 || ms > 560) return;
  const dir = counter ? -1 : 1;
  const ink = '#211c19',
    bright = '#fff5cd',
    accent = counter ? '#ee9675' : '#add9df';
  const x = distance - 12,
    y = heavy ? 53 : 62;
  c.save();
  c.scale(dir, 1);
  function r(a: number, b: number, w: number, h: number, color: string) {
    c.fillStyle = color;
    c.fillRect(Math.round(a), Math.round(b), w, h);
  }
  if (ms < 0) {
    // Converging speed lines leave the point of contact clear.
    const t = (150 + ms) / 150;
    for (let j = 0; j < 8; j++) {
      const offset = (j - 3.5) * 5;
      const tip = x - 12 - (1 - t) * (distance * 2 - 42) + (j % 3) * 3;
      const length = Math.floor(((j % 3) + 2) * t * 9);
      r(tip - length, y + offset * (1.3 - t * 0.7), length, 1, j % 2 ? bright : ink);
    }
    c.restore();
    return;
  }
  const t = Math.max(0, ms - 85) / 475;
  if (ms < 180) {
    const size = (heavy ? 15 : 10) * (1 - t * 3);
    for (let row = -Math.floor(size); row <= size; row++) {
      const half = Math.floor(size - Math.abs(row));
      r(x - half - 1, y + row, half * 2 + 3, 1, ink);
      r(x - half, y + row, half * 2 + 1, 1, bright);
    }
  }
  for (let i = 0; i < (heavy ? 19 : 12); i++) {
    const angle = i * 2.4;
    const length = (heavy ? 22 : 14) + (i % 4) * 4;
    const start = 5 + t * length * 2;
    const end = length * (1 + t * 0.5);
    for (let j = Math.floor(start); j < end; j++) {
      const a = x + Math.cos(angle) * j,
        b = y + Math.sin(angle) * j * 0.76;
      const size = j < end * 0.65 ? 3 : 1;
      r(a, b, size + 1, size + 1, ink);
      r(a, b, size, size, i % 3 === 0 ? accent : bright);
    }
  }
  // Paper fragments curl, hang briefly and fall.
  for (let i = 0; i < 16; i++) {
    const a = x + (i % 2 ? 1 : -1) * (8 + ((i * 29) % 56) * t);
    const b = y - ((i * 37) % 77) * t + 93 * t * t;
    if (b > 96) continue;
    const w = 1 + ((Math.floor(ms / 48) + i) % 4);
    r(a, b, w, 2, i % 3 ? bright : accent);
    r(a + w, b - 1, 1, 1, '#aa8c67');
  }
  if (ms > 85) {
    for (let i = 0; i < 12; i++) {
      const a = distance + (i % 2 ? 1 : -1) * (10 + ((i * 11) % 34) * t);
      const b = 97 - Math.sin(t * Math.PI) * ((i % 4) + 1) * 2;
      r(a, b, Math.ceil(7 * (1 - t)), 1, i % 2 ? '#b59773' : '#e3cf9b');
    }
  }
  c.restore();
}

// A paired trace makes it visible why scanning the zombie finds no difference.
export function traces(c: CanvasRenderingContext2D, ms: number) {
  const points = Math.min(48, Math.floor(ms / 11));
  c.fillStyle = '#192725';
  c.fillRect(-25, 47, 51, 30);
  for (let i = 0; i < points; i++) {
    const pulse = [0, 0, 1, 0, 0, -1, 4, -3, 1, 0, 0, 0][i % 12]!;
    c.fillStyle = '#a5d6bd';
    for (const y of [55, 68]) c.fillRect(i - 24, y + Math.min(pulse, 0), 1, Math.abs(pulse) + 1);
  }
}
