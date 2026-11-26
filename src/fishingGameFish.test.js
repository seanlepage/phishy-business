import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { chooseFish } from './fishingGameFish.js';

test('fish colors and points follow the spawn-rate boundaries', () => {
  assert.deepEqual(chooseFish(0), { variant: 'attacker', color: 'red', points: 1 });
  assert.equal(chooseFish(0.64999).color, 'red');
  assert.deepEqual(chooseFish(0.65), { variant: 'defender', color: 'blue', points: 3 });
  assert.equal(chooseFish(0.94999).color, 'blue');
  assert.deepEqual(chooseFish(0.95), { variant: 'gold', color: 'gold', points: 10 });
});
