import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { readHighScore, saveHighScore } from './fishingGameScores.js';

test('high score persists and never decreases', () => {
  const data = new Map();
  const storage = {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
  };

  assert.equal(readHighScore(storage), 0);
  assert.equal(saveHighScore(storage, 8), 8);
  assert.equal(readHighScore(storage), 8);
  assert.equal(saveHighScore(storage, 3), 8);
  assert.equal(readHighScore(storage), 8);
  assert.equal(saveHighScore(storage, 12), 12);
});

test('the previous fish-count record is not interpreted as points', () => {
  const data = new Map([['phishy-fishing-high-score', '20']]);
  const storage = {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
  };
  assert.equal(readHighScore(storage), 0);
  assert.equal(saveHighScore(storage, 3), 3);
  assert.equal(data.get('phishy-fishing-high-score'), '20');
});

test('invalid or unavailable storage reports an error', () => {
  assert.throws(() => readHighScore({ getItem: () => 'invalid' }), /Invalid saved high score/);
  assert.throws(() => saveHighScore({
    getItem: () => null,
    setItem: () => { throw new Error('Storage unavailable'); },
  }, 1), /Storage unavailable/);
});
