// Run with node --test tests/fights.mjs (Node 22.18+).
import test from 'node:test';
import assert from 'node:assert/strict';
import { fights } from '../src/fights.ts';

function checkText(text, choice = false) {
  assert.match(text, /^[A-Za-z ?!.,’“”]+$/);
  if (choice) assert.ok(text.length <= 27, text);
  const limit = 26;
  const split = text.lastIndexOf(' ', limit);
  if (text.length > limit) assert.ok(split > 0 && text.length - split - 1 <= limit, text);
}

for (const fight of fights)
  test(fight.name + ' has reachable, playable branches that fit the narrowest phone', () => {
    const reached = new Set();
    const endings = new Set();
    let losses = 0;
    function visit(id, hp = 3, enemy = 3, spent = [], depth = 0) {
      assert.ok(depth < 12, 'Unexpected loop at ' + id);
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
        assert.equal([m.counter, m.ending, m.next].filter(Boolean).length, 1);
        if (m.counter) {
          checkText(m.counter);
          if (hp === 1) losses++;
          else visit(id, hp - 1, enemy, [...spent, i], depth + 1);
        } else if (m.ending) {
          assert.equal(enemy, 1, m.ending);
          checkText(m.ending);
          endings.add(m.ending);
        } else {
          assert.ok(m.setup || enemy > 1, m.label);
          visit(m.next, hp, enemy - (m.setup ? 0 : 1), [], depth + 1);
        }
      }
    }
    visit('open');
    assert.equal(reached.size, Object.keys(fight.beats).length);
    assert.ok(losses > 0);
    assert.ok(endings.size >= 6);
    console.log(fight.name, reached.size, 'exchanges', endings.size, 'endings');
  });
