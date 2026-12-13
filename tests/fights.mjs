import test from 'node:test';
import assert from 'node:assert/strict';
import { wrap } from '../src/dialogue.ts';
import { fights } from '../src/fights.ts';

function checkText(text, choice = false) {
  assert.match(text, /^[A-Za-z ?!.,’“”]+$/);
  assert.ok(wrap(text, 26).length <= 3, text);
  assert.ok(wrap(text, 47).length <= 2, text);
  if (choice) {
    assert.ok(wrap(text, 27).length <= 2, text);
    assert.ok(text.length <= 47, text);
  }
}

for (const fight of fights)
  test(fight.name + ' gives two fresh choices after hits and counters until knockout', () => {
    const reached = new Set();
    checkText(fight.opening);
    let losses = 0,
      wins = 0;
    function visit(id, hp, enemy, history, offered) {
      const moves = fight.beats[id];
      assert.ok(moves, id);
      reached.add(id);
      assert.deepEqual(moves.map((m) => m.target).sort(), ['opponent', 'player']);
      const labels = moves.map((m) => m.label);
      assert.notEqual(labels[0], labels[1]);
      for (const move of moves) {
        checkText(move.label, true);
        checkText(move.reply);
        assert.ok(!offered.includes(move.label), 'Stale choice: ' + move.label);
        assert.ok(!history.includes(move.reply), 'Repeated reply: ' + move.reply);
        const h = hp - Number(move.target === 'player');
        const e = enemy - Number(move.target === 'opponent');
        const transcript = [...history, move.label, move.reply];
        assert.equal(Boolean(move.finisher), e === 0, 'Only the last hit has a closing line');
        if (move.finisher) {
          checkText(move.finisher);
          assert.ok(!transcript.includes(move.finisher));
        }
        if (h && e) {
          assert.ok(move.next, transcript.join('\n'));
          visit(move.next, h, e, transcript, [...offered, ...labels]);
        } else {
          assert.equal(move.next, undefined);
          const turns = (transcript.length - 1) / 2;
          assert.ok(turns >= 3 && turns <= 5);
          if (e === 0) wins++;
          else losses++;
          if (process.env.SHOW_FIGHTS)
            console.log(fight.name, [...transcript, move.finisher].filter(Boolean).join('\n'));
        }
      }
    }
    visit('open', 3, 3, [fight.opening], []);
    assert.equal(reached.size, Object.keys(fight.beats).length);
    assert.deepEqual([wins, losses], [10, 10]);
  });
