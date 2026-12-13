import { experiment } from './experiments';
import '@fontsource/press-start-2p/latin-400.css';
import { lettering } from './letters';
import './style.css';
import { backdrop, fighter } from './art';
import { impact, traces } from './impact';

import { damage, fights, type Move } from './fights';

const app = document.querySelector<HTMLElement>('#app')!;
app.innerHTML =
  '<canvas aria-label="Mortal Qualia. You play as Daniel Dennett on the left."></canvas><div class="sr" aria-live="polite"></div><button aria-label="Toggle sound"></button><button aria-label="Restart game"></button><button></button><button></button><button></button>';
const canvas = app.querySelector('canvas')!,
  c = canvas.getContext('2d')!;
const buttons = [...app.querySelectorAll('button')];
const choices = buttons.slice(2);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let width = 320,
  height = 198,
  small = false,
  top = 20;
let endMenu = false;
function resize() {
  small = innerWidth < 660;
  width = small ? Math.max(196, Math.min(220, Math.floor(innerWidth / 4) * 2)) : 320;
  height = small ? 268 : 198;
  top = small ? 32 : 20;
  canvas.width = width;
  canvas.height = height;
  const scale = Math.min(innerWidth / width, (innerHeight - 32) / height);
  app.style.width =
    (small
      ? Math.min(innerWidth, width * 3, Math.max(1.5, scale) * width)
      : Math.max(2, Math.min(5, Math.floor(scale))) * width) + 'px';
  function area(i: number, x: number, y: number, w: number, h: number) {
    Object.assign(buttons[i]!.style, {
      left: (x / width) * 100 + '%',
      top: (y / height) * 100 + '%',
      width: (w / width) * 100 + '%',
      height: (h / height) * 100 + '%',
    });
  }
  area(0, 0, 0, 21, top);
  area(1, width - 21, 0, 21, top);
  for (let i = 0; i < 3; i++)
    area(i + 2, 0, (small ? 176 : 146) + (i + (endMenu ? 1 : 0)) * (small ? 29 : 17), width, small ? 29 : 17);
}
resize();
window.addEventListener('resize', resize);
const ink = '#141718',
  paper = '#e9dfc8',
  player = '#accede',
  gold = '#d4b375',
  edge = '#938671';
function rect(v: string, x: number, y: number, w: number, h: number) {
  c.fillStyle = v;
  c.fillRect(x, y, w, h);
}
function frame(x: number, y: number, w: number, h: number, fill: string, border = edge) {
  rect(border, x + 2, y, w - 4, h);
  rect(border, x, y + 2, w, h - 4);
  rect(fill, x + 2, y + 2, w - 4, h - 4);
}
// Rasterize once at native size, snapping antialiased font edges to the palette.
const cache = new Map<string, HTMLCanvasElement>();
function text(str: string, x: number, y: number, color = paper, size = 0, center = false, limit = Infinity) {
  if (!size) return lettering(c, str, x, y, color, limit);
  const key = [str, color, size].join('|');
  let tile = cache.get(key);
  if (!tile) {
    tile = document.createElement('canvas');
    const font = size + 'px "Press Start 2P"';
    const g = tile.getContext('2d', { willReadFrequently: true })!;
    g.font = font;
    tile.width = Math.ceil(g.measureText(str).width) + 1;
    tile.height = size;
    g.font = font;
    g.fillStyle = color;
    g.fillText(str, 0, size);
    const pixels = g.getImageData(0, 0, tile.width, tile.height);
    for (let j = 3; j < pixels.data.length; j += 4) pixels.data[j] = pixels.data[j]! > 130 ? 255 : 0;
    g.putImageData(pixels, 0, 0);
    cache.set(key, tile);
  }
  const w = Math.min(tile.width, limit);
  if (w > 0)
    c.drawImage(tile, 0, 0, w, tile.height, x - (center ? Math.floor(tile.width / 2) : 0), y, w, tile.height);
}
let audio: AudioContext | undefined,
  sound = false;
function tone(freq: number, end: number, duration = 0.12) {
  if (!audio || !sound) return;
  const osc = audio.createOscillator(),
    gain = audio.createGain(),
    t = audio.currentTime;
  osc.type = 'square';
  osc.frequency.setValueAtTime(freq, t);
  osc.frequency.exponentialRampToValueAtTime(end, t + duration);
  gain.gain.setValueAtTime(0.035, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
  osc.connect(gain).connect(audio.destination);
  osc.start();
  osc.stop(t + duration);
}
buttons[0]!.onclick = () => {
  audio ??= new AudioContext();
  void audio.resume();
  sound = !sound;
  buttons[0]!.ariaPressed = String(sound);
  tone(300, 600);
};
let stage = 0,
  beat = 'open',
  hp = 3,
  enemy = 3,
  selected = 0,
  shownAt = 0,
  reply = '',
  busy = false;
type Attack = {
  time: number;
  contact: number;
  answer: number;
  move: Move;
};
let swing: Attack | undefined;
let scene = backdrop(fights[0]!.name);
let fruit: 'apple' | 'banana' | undefined;
let bookDown = false;
const used = new Set<number>();
const available = (i: number) => {
  const move = current().moves[i]!;
  return used.has(i) ? move.comeback : move;
};
const fight = () => fights[stage]!;
const current = () => fight().beats[beat]!;
const over = () => hp === 0 || enemy === 0;
const advancing = () => enemy === 0 && stage < fights.length - 1;
const intermission = 2100;
function lines() {
  if (advancing()) return [];
  if (over()) return [hp === 0 ? 'Retry fight' : 'Play again'];
  return current().moves.map((m, i) => available(i)?.label ?? m.label);
}
const speech = () => reply || current().line;
let continued = false;
function present() {
  continued = !!swing && !swing.move.concession && !reduced.matches;
  shownAt = performance.now();
  busy = false;
  swing = undefined;
  if (over()) used.clear();
  if (advancing()) {
    const win = shownAt;
    setTimeout(() => {
      if (shownAt === win && advancing()) start(stage + 1);
    }, intermission);
  }
  selected = !over() && used.has(selected) && available(selected) ? selected : 0;
  while (!over() && !available(selected)) selected++;
  app.querySelector('.sr')!.textContent =
    fight().name + ': ' + speech() + ' Dennett ' + hp + ', ' + fight().name + ' ' + enemy + '.';
  const labels = lines();
  if (endMenu !== over()) {
    endMenu = over();
    resize();
  }
  choices.forEach((b, i) => {
    b.hidden = !labels[i];
    b.disabled = !over() && !available(i);
    b.textContent = labels[i] || '';
  });
}
function start(level: number) {
  stage = level;
  fruit = undefined;
  bookDown = false;
  beat = 'open';
  hp = enemy = 3;
  reply = '';
  used.clear();
  scene = backdrop(fight().name);
  present();
}
buttons[1]!.onclick = () => start(0);
function impactSound(heavy: boolean) {
  if (!audio || !sound) return;
  const seconds = heavy ? 0.19 : 0.09;
  const buffer = audio.createBuffer(1, Math.floor(audio.sampleRate * seconds), audio.sampleRate);
  const samples = buffer.getChannelData(0);
  let prev = 0;
  for (let i = 0; i < samples.length; i++) {
    prev = prev * 0.55 + (Math.random() - 0.5) * 0.45;
    samples[i] = prev * (1 - i / samples.length) ** 4;
  }
  const noise = audio.createBufferSource();
  noise.buffer = buffer;
  noise.connect(audio.destination);
  noise.start();
  tone(heavy ? 125 : 230, 36, heavy ? 0.24 : 0.12);
}
function choose(i: number) {
  if (busy || !lines()[i]) return;
  if (over()) {
    start(hp === 0 ? stage : 0);
    return;
  }
  const move = available(i);
  if (!move) return;
  selected = i;
  busy = true;
  const read = move.prop
    ? move.prop === 'echo'
      ? 850
      : ['punch', 'book', 'banana', 'apple'].includes(move.prop)
        ? 330
        : 650
    : Math.max(740, 42 * move.label.length);
  const target = damage(move);
  const response = move.concession ?? move.counter;
  // Let the player read the line that earns a hit before removing the heart.
  const answer = read;
  const contact = read + (response ? response.length * 13 + 80 : 0);
  const action: Attack = (swing = { move, time: performance.now(), contact, answer });
  const after = (ms: number, fn: () => void) =>
    setTimeout(
      () => {
        if (swing === action) fn();
      },
      reduced.matches ? 0 : ms,
    );
  const punch = move.prop === 'punch';
  if (punch) tone(95, 480, 0.26);
  else if (move.prop === 'echo') tone(1350, 420, 0.28);
  else if (move.prop === 'scan') tone(140, 920, 0.58);
  else tone(310, 255, 0.07);
  after(answer, () => {
    if (move.next) {
      beat = move.next;
      used.clear();
    }
    reply = response ?? '';
    if (move.prop === 'apple' || move.prop === 'banana') fruit = move.prop;
    if (punch || move.prop === 'book') bookDown = true;
    if (move.counter) used.add(i);
    if (move.concession) app.querySelector('.sr')!.textContent = fight().name + ': ' + move.concession;
  });
  after(contact, () => {
    if (target === 'player') hp--;
    if (target === 'opponent') enemy--;
    if (target || punch) impactSound(punch || over());
  });
  if (punch) {
    after(contact + 395, () => tone(95, 38, 0.07));
    after(contact + 535, () => tone(70, 38, 0.07));
  }
  setTimeout(
    () => {
      if (swing !== action) return;
      if (over()) tone(hp ? 360 : 210, hp ? 850 : 55, 0.45);
      if (move.concession && move.next) reply = '';
      present();
    },
    move.concession && move.next ? contact + 1100 : reduced.matches ? 60 : contact + 620,
  );
}
choices.forEach((b, i) => {
  b.onclick = () => choose(i);
  b.onpointermove = b.onfocus = () => {
    if (!busy && !b.disabled && selected !== i) {
      selected = i;
      tone(465, 410, 0.04);
    }
  };
});
document.addEventListener('keydown', (e) => {
  if (advancing() || e.repeat || e.metaKey || e.ctrlKey || e.altKey || busy) return;
  if (['1', '2', '3'].includes(e.key)) choose(Number(e.key) - 1);
  if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
    e.preventDefault();
    const n = lines().length;
    do {
      selected = (selected + (e.key === 'ArrowDown' ? 1 : n - 1)) % n;
    } while (!over() && !available(selected));
    choices[selected]!.focus();
    tone(450, 400, 0.04);
  }
  if (e.key === 'Enter' || e.key === ' ') {
    if (buttons.slice(0, 2).includes(document.activeElement as HTMLButtonElement)) return;
    e.preventDefault();
    choose(selected);
  }
});
function hud(distance: number, elapsed: number) {
  const center = width / 2;
  const sceneY = top + (small ? 16 : 0);
  for (const right of [false, true]) {
    const x = center + (right ? distance : -distance);
    const name = right ? fight().name.toUpperCase() : 'DENNETT';
    const life = right ? enemy : hp;
    const light = right ? '#edb08e' : player;
    const nameY = sceneY + 104;
    for (const [dx, dy] of [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
      [0, 2],
    ] as const)
      text(name, x + dx, nameY + dy, '#110f0d', 8, true);
    text(name, x, nameY, light, 8, true);
    const left = right ? width - 18 : 9;
    for (let i = 0; i < 3; i++) {
      const heartY = sceneY + 40 + i * 13;
      const draining =
        !reduced.matches &&
        swing &&
        damage(swing.move) === (right ? 'opponent' : 'player') &&
        i === life &&
        elapsed >= 0 &&
        elapsed < 320;
      const fill = i < life ? 8 : draining ? Math.ceil(8 * (1 - elapsed / 320)) : 0;
      const rows = [
        0b011101110, 0b111111111, 0b111111111, 0b111111111, 0b011111110, 0b001111100, 0b000111000,
        0b000010000,
      ];
      rows.forEach((bits, y) => {
        for (let j = 0; j < 9; j++) if (bits & (1 << j)) rect('#141210', left + j - 1, heartY + y - 1, 3, 3);
      });
      rows.forEach((bits, y) => {
        for (let j = 0; j < 9; j++)
          if (bits & (1 << j)) {
            const color =
              y < 8 - fill
                ? '#4a413b'
                : draining && elapsed < 95
                  ? paper
                  : y < 4
                    ? light
                    : right
                      ? '#b96d58'
                      : '#6f98ae';
            rect(color, left + j, heartY + y, 1, 1);
          }
      });
      if (draining) {
        for (let j = 0; j < 9; j++) {
          const a = j * 2.4,
            radius = 4 + elapsed / 22;
          rect(
            light,
            left + 4 + Math.round(Math.cos(a) * radius),
            heartY + 4 + Math.round(Math.sin(a) * radius),
            2,
            2,
          );
        }
      }
      if (fill === 8) rect('#fff4d8', left + 1, heartY + 1, 2, 1);
    }
  }
}
function header() {
  const center = width / 2,
    y = small ? 10 : 1,
    size = small ? 12 : 16;
  const title = 'MORTAL QUALIA';
  text(title, center, y + 1, '#655038', size, true);
  text(title, center, y, paper, size, true);
  // Speaker and reset, drawn on the same grid as the title.
  const v = buttons[0]!.matches(':hover,:focus-visible') ? gold : edge;
  rect(v, 3, y + 6, 4, 5);
  for (let j = 0; j < 5; j++) rect(v, 6 + j, y + 6 - j, 1, 5 + 2 * j);
  if (sound) {
    rect(v, 12, y + 6, 2, 5);
    rect(v, 16, y + 4, 2, 9);
  } else
    for (let j = 0; j < 5; j++) {
      rect(v, 13 + j, y + 6 + j, 1, 1);
      rect(v, 13 + j, y + 10 - j, 1, 1);
    }
  const u = buttons[1]!.matches(':hover,:focus-visible') ? gold : edge;
  rect(u, width - 14, y + 3, 9, 2);
  rect(u, width - 6, y + 5, 2, 8);
  rect(u, width - 15, y + 13, 9, 2);
  rect(u, width - 17, y + 10, 2, 3);
  for (let j = 0; j < 5; j++) rect(u, width - 19 + j, y + 4 - j, 1, 1 + j * 2);
}
// The book drops from the nearest shelf, hits the floor and stays there.
function fallingBook(x: number, ms: number) {
  const elapsed = Math.max(0, ms - 60);
  const fall = Math.min(1, elapsed / 335);
  const bounce = Math.max(0, 1 - Math.abs(elapsed - 405) / 70);
  const px = x + Math.round(9 * fall + 3 * Math.min(1, elapsed / 480));
  const py = 39 + Math.round(58 * fall * fall - 5 * bounce);
  const angle = (Math.min(8, Math.floor(elapsed / 44)) * Math.PI) / 16;
  const co = Math.cos(angle),
    si = Math.sin(angle);
  // Sample the book on the logical pixel grid, including at the quarter turn.
  for (let y = -13; y <= 13; y++)
    for (let u = -13; u <= 13; u++) {
      const a = Math.round(u * co + y * si),
        b = Math.round(y * co - u * si);
      if (a < 0 || a > 5 || b > 0 || b < -11) continue;
      const cover = a === 0 || a === 5 || b === 0;
      rect(cover ? '#572d20' : b === -10 ? '#d2b37d' : '#ac9575', px + u, py + y, 1, 1);
    }
}
function drawFruit(cx: number, ms: number, kind: 'apple' | 'banana') {
  const phase = Math.min(1, Math.max(0, ms / 370));
  const bounce = Math.max(0, 1 - Math.abs(ms - 460) / 90);
  const x = cx - Math.round((1 - phase) * 23);
  const y =
    top + (small ? 16 : 0) + 84 - Math.round(22 * (1 - phase) + 48 * phase * (1 - phase) + 6 * bounce);
  rect(ink, x - 9, top + (small ? 16 : 0) + 97, 18, 2);
  if (kind === 'banana') {
    for (let i = -13; i <= 13; i++) {
      const bend = Math.floor((i - 2) ** 2 / 18);
      const thick = 2 + Math.floor((13 - Math.abs(i)) * 0.44);
      rect(ink, x + i, y + 12 - bend - thick, 1, thick + 2);
      rect('#3150c3', x + i, y + 13 - bend - thick, 1, thick);
      rect('#81cdff', x + i, y + 13 - bend - thick, 1, 1);
    }
    rect('#3d3224', x - 14, y - 5, 2, 5);
    return;
  }
  rect(ink, x - 7, y, 14, 14);
  rect(ink, x - 9, y + 3, 18, 8);
  rect('#912b23', x - 6, y + 1, 12, 12);
  rect('#c83628', x - 8, y + 3, 16, 8);
  rect('#db4230', x - 6, y + 1, 11, 8);
  rect('#ffc694', x - 5, y + 3, 3, 2);
  rect(ink, x - 1, y - 4, 2, 6);
  rect('#434438', x + 1, y - 4, 4, 2);
}
function arena(now: number) {
  const center = width / 2,
    d = small ? 49 : 72,
    t = reduced.matches ? 2100 : now;
  const age = swing ? now - swing.time : Infinity;
  const attack = reduced.matches ? undefined : swing;
  const elapsed = age - (swing?.contact ?? 0);
  const punch = attack?.move.prop === 'punch';
  const bookX = small ? 73 : 99;
  c.save();
  c.beginPath();
  c.rect(0, top, width, height - top);
  c.clip();
  c.translate(center, top + (small ? 16 : 0));
  c.drawImage(scene, -160, -16);
  for (let j = 0; j < 15; j++) {
    const x = ((j * 31 + Math.floor(t / 520)) % 63) - 31;
    const y = 77 - ((j * 11 + Math.floor(t / 180)) % 47);
    rect('#e2d4b8', x, y, 1, 1);
  }
  if (fight().name !== 'Mary' || attack?.move.prop === 'book' || bookDown) {
    rect('#221e1b', bookX, 28, 6, 12);
    fallingBook(
      bookX,
      attack?.move.prop === 'book' ? age : punch && !attack.move.counter ? elapsed : bookDown ? Infinity : 0,
    );
  }
  experiment(c, fight().name, beat, t, attack?.move.prop, age);
  fighter(c, -d, 0);
  fighter(c, d, fight().portrait);
  if (attack) {
    const move = attack.move;
    if (move.prop === 'scan' && elapsed < 25) traces(c, age);
    const target = damage(move);
    if (target || punch) impact(c, d, elapsed, target === 'player', punch || over());
  }
  c.restore();
  if (fight().name === 'Mary') {
    const pixels = c.getImageData(0, top, width, height - top),
      p = pixels.data;
    for (let i = 0; i < p.length; i += 4) p[i] = p[i + 1] = p[i + 2] = (p[i]! + p[i + 1]! + p[i + 2]!) / 3;
    c.putImageData(pixels, 0, top);
    if (fruit) drawFruit(center, attack?.move.prop === fruit ? elapsed : Infinity, fruit);
  }
  hud(d, elapsed);
  if (!busy && over()) {
    frame(center - 36, top + 43, 72, 25, ink, gold);
    text('K.O.', center, top + 47, gold, 16, true);
    const winner = hp ? 'DENNETT WINS' : fight().name.toUpperCase() + ' WINS';
    const y = small ? 176 : 146;
    text(winner, center, y + 4, paper, 8, true);
  }
}
function bubble(line: string, right: boolean, age: number) {
  const limit = Math.floor((width - 36) / 6);
  const cut = line.length > limit ? line.lastIndexOf(' ', limit) : line.length;
  const rows = cut < line.length ? [line.slice(0, cut), line.slice(cut + 1)] : [line];
  const w = Math.max(...rows.map((s) => s.length)) * 6 + 16;
  const h = rows.length * 12 + 8;
  const dir = right ? 1 : -1;
  const tip = width / 2 + dir * (small ? 49 : 72);
  const x = Math.max(6, Math.min(width - w - 6, tip - Math.round(w / 2) - dir * 10));
  const y = top + (small ? 40 : 26) - h;
  for (let j = 0; j < h; j++) {
    const edgeDistance = Math.min(j, h - j - 1);
    const pad = [7, 4, 2, 2, 1, 1, 1][edgeDistance] ?? 0;
    rect(ink, x + pad - 1, y + j, w - 2 * pad + 2, 1);
    if (edgeDistance > 0) rect(paper, x + pad + 1, y + j, w - 2 * pad - 2, 1);
  }
  for (let j = 0; j < 9; j++) {
    const mid = tip - dir * (8 - j);
    rect(ink, mid - 6 + Math.floor(j / 2), y + h + j - 2, 12 - j, 1);
    if (j < 7) rect(paper, mid - 4 + Math.floor(j / 2), y + h + j - 2, 8 - j, 1);
  }
  let reveal = reduced.matches ? Infinity : Math.floor(age / 13) * 6;
  rows.forEach((s, i) => {
    text(s, x + 8, y + 2 + i * 12, ink, 0, false, reveal);
    reveal -= s.length * 6;
  });
}
function menu(now: number) {
  const age = reduced.matches ? Number.MAX_SAFE_INTEGER : now - shownAt;
  const m = small ? 176 : 146,
    h = small ? 29 : 17;
  if (swing) {
    const elapsed = now - swing.time;
    if (elapsed < swing.answer) {
      if (!swing.move.prop) bubble(swing.move.label, false, elapsed);
      return;
    }
    bubble(speech(), true, elapsed - swing.answer);
    return;
  }
  const line = speech();
  bubble(line, true, continued ? Infinity : age);
  const labels = lines();
  labels.forEach((label, i) => {
    if (age < (continued ? 0 : Math.min(350, line.length * 12)) + i * 65) return;
    const yy = m + h * (i + (over() ? 1 : 0)),
      active = selected === i,
      off = !over() && !available(i);
    const ty = yy + Math.floor((h - 15) / 2);
    if (active)
      for (let j = 0; j < 5; j++) rect(player, 5 + j + Math.floor((age / 300) % 2), ty + 3 + j, 1, 9 - 2 * j);
    text(String(i + 1), 15, ty + 4, off ? '#766e61' : active ? player : edge, 8);
    const comeback = used.has(i) && !off;
    const reveal = comeback && !reduced.matches ? Math.floor(age / 12) * 6 : Infinity;
    text(
      label,
      30,
      ty,
      off ? '#898172' : comeback && age < 550 ? gold : active ? player : paper,
      0,
      false,
      reveal,
    );
  });
}
let last = 0;
function draw(now: number) {
  if (now - last < 30) {
    requestAnimationFrame(draw);
    return;
  }
  last = now;
  rect('#101213', 0, 0, width, height);
  header();
  arena(now);
  menu(now);
  if (advancing() && !busy && !reduced.matches) {
    const progress = Math.max(0, Math.min(1, (now - shownAt - intermission + 240) / 240));
    const strip = Math.ceil((progress * (height - top)) / 2);
    rect('#101213', 0, top, width, strip);
    rect('#101213', 0, height - strip, width, strip);
  }
  requestAnimationFrame(draw);
}
Promise.all([document.fonts.load('8px "Press Start 2P"')]).then(() => {
  start(0);
  requestAnimationFrame(draw);
});
