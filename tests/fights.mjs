import test from 'node:test';
import assert from 'node:assert/strict';
import { fights, damage } from '../src/fights.ts';
function checkText(text, choice = false) {
  assert.match(text, /^[A-Za-z ?!.,’“”]+$/);
  if (choice) assert.ok(text.length <= 27, text);
  const limit = 26;
  const split = text.lastIndexOf(' ', limit);
  if (text.length > limit) assert.ok(split > 0 && text.length - split - 1 <= limit, text);
}

for (const fight of fights)
  test(fight.name + ' has reachable routes and three distinct scoring exchanges', () => {
    const reached = new Set(),
      visited = new Set();
    let losses = 0,
      wins = 0;
    function visit(id, hp = 3, enemy = 3, spent = []) {
      const key = [id, hp, enemy, ...spent].join('/');
      if (visited.has(key)) return;
      const beat = fight.beats[id];
      assert.ok(beat, id);
      reached.add(id);
      checkText(beat.line);
      const moves = beat.moves.map((move, i) => (spent.includes(i) ? move.comeback : move));
      assert.ok(
        moves.some((m) => m && !m.counter),
        'No viable reply to ' + beat.line,
      );
      for (const [i, m] of moves.entries()) {
        if (!m) continue;
        checkText(m.label, true);
        const target = damage(m);
        if (target === 'player') {
          checkText(m.counter);
          if (hp === 1) losses++;
          else visit(id, hp - 1, enemy, [...spent, i]);
        } else if (target === 'opponent') {
          checkText(m.concession);
          if (enemy === 1) {
            assert.equal(m.next, undefined);
            wins++;
          } else visit(m.next, hp, enemy - 1);
        } else visit(m.next, hp, enemy);
      }
      visited.add(key);
    }
    visit('open');
    assert.equal(reached.size, Object.keys(fight.beats).length);
    assert.ok(losses > 0 && wins > 0);
  });
test('Eliciting the cogito is neutral. Challenging the inference scores.', () => {
  const { doubt, thinker } = fights[0].beats;
  const toCogito = doubt.moves.find((m) => m.next === 'thinker');
  assert.ok(toCogito);
  assert.equal(damage(toCogito), null);
  assert.equal(damage(thinker.moves[2]), 'opponent');
  assert.equal(damage(thinker.moves[1]), 'player');
});
