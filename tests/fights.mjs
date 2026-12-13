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
  test(fight.name + ' always deals one hit per choice and ends in three to five turns', () => {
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
      const moves = beat.moves.map((move, i) => (spent.includes(i) ? undefined : move));
      assert.ok(
        moves.some((m) => m?.target === 'opponent'),
        'No viable reply to ' + beat.line,
      );
      for (const [i, m] of moves.entries()) {
        if (!m) continue;
        checkText(m.label, true);
        checkText(m.reply);
        const target = m.target;
        assert.ok(['player', 'opponent'].includes(target));
        assert.ok(hp + enemy >= 2 && hp + enemy <= 6);
        if (target === 'player') {
          assert.equal(m.next, undefined);
          if (hp === 1) losses++;
          else visit(id, hp - 1, enemy, [...spent, i]);
        } else {
          if (enemy === 1) {
            assert.equal(m.next, undefined);
            wins++;
          } else visit(m.next, hp, enemy - 1);
        }
      }
      visited.add(key);
    }
    visit('open');
    assert.equal(reached.size, Object.keys(fight.beats).length);
    assert.ok(losses > 0 && wins > 0);
  });
test('The cogito is a challenge. The reply determines the hit.', () => {
  const { thinker } = fights[0].beats;
  assert.equal(thinker.line, 'I think, therefore I am.');
  assert.equal(thinker.moves[2].target, 'opponent');
  assert.equal(thinker.moves[1].target, 'player');
});
