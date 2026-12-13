import type { Move } from './fights';

export function experiment(
  c: CanvasRenderingContext2D,
  name: string,
  beat: string,
  t: number,
  prop: Move['prop'],
  age: number,
) {
  const ink = '#18161e',
    paper = '#f2deb0';
  function box(color: string, x: number, y: number, w: number, h: number) {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  }
  if (name === 'Nagel') {
    const ping = prop === 'echo' && age < 850;
    const dive = ping ? Math.sin((Math.PI * age) / 850) : 0;
    const searching = beat === 'decoy' || beat === 'dinner';
    const x = Math.round(Math.sin(t / 440) * (searching ? 11 : 5)),
      y = Math.round(50 + 3 * Math.sin(t / 230) + dive * 24 + (searching ? 7 : 0));
    if (ping)
      for (let i = 0; i < 3; i++) {
        const r = Math.floor((age / 32 + i * 7) % 21);
        for (let j = -4; j <= 4; j++) box('#afe3e6', x + j * 2, y + r - Math.floor((j * j) / 4), 2, 1);
      }
    c.save();
    c.translate(x, y);
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      const flap = Math.round(Math.sin(t / 85) * 5);
      for (let i = 2; i <= 14; i++) {
        const top = Math.round(((flap - 4) * i) / 14 - 3 * Math.sin(i / 5));
        box(ink, i, top, 1, Math.max(1, Math.round((15 - i) * 0.68) - (i % 4)));
        box('#897e91', i, top, 1, 1);
      }
      box(ink, 1, -5, 2, 5);
      box(ink, 0, -2, 3, 7);
      box(paper, 1, -1, 1, 1);
      c.restore();
    }
    c.restore();
  } else if (name === 'Searle') {
    const camera = beat === 'eyes' || beat === 'fire' || prop === 'eyes' || prop === 'fire';
    const flame = beat === 'fire' || prop === 'fire';
    const slide = prop === 'letter' ? Math.round(Math.max(0, 1 - age / 650) * 32) : 0;
    box(ink, -18, 77, 36, 22);
    box('#72533d', -17, 78, 34, 19);
    box('#ac8153', -17, 78, 34, 2);
    box(ink, -14, 82, 28, 5);
    box(ink, -9 - slide, 62, 18, 23);
    box(paper, -8 - slide, 63, 16, 21);
    const mark = ['0001000', '0001000', '0101001', '0101010', '0001000', '0010100', '0100010', '1000001'];
    mark.forEach((row, j) =>
      [...row].forEach((v, i) => {
        if (v === '1') box('#842f25', i * 2 - 7 - slide, 65 + j * 2, 2, 2);
      }),
    );
    if (camera) {
      box(ink, 8, 58, 3, 19);
      box(ink, 1, 51, 17, 12);
      box('#68675e', 2, 52, 15, 9);
      box(ink, -2, 53, 6, 8);
      box('#aed7da', -1, 54, 2, 4);
      box('#dc6d43', 13, 54, 2, 2);
    }
    if (flame) {
      for (let i = -5; i <= 5; i++) {
        const h = 14 - Math.abs(i) * 2 + Math.round(Math.sin(t / 90 + i) * 2);
        box('#c75429', i - 12, 62 - h, 1, h);
        if (h > 6) box('#ffce61', i - 12, 68 - h, 1, h - 6);
      }
    }
  }
}
