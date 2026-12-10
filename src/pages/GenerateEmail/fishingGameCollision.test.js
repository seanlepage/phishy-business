import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { lureHitsDebris } from './fishingGameCollision.js';

const pond = { width: 400, height: 260 };
const lure = { width: 38, height: 27 };

test('debris must reach the smaller email hitbox, not the fish', () => {
  assert.equal(lureHitsDebris({ x: 0.413, depth: 50 }, 0.475, 0.475, pond, lure), true);
  assert.equal(lureHitsDebris({ x: 0.411, depth: 50 }, 0.475, 0.475, pond, lure), false);
  assert.equal(lureHitsDebris({ x: 0.5, depth: 34 }, 0.475, 0.475, pond, lure), false);
});

test('a fast reel-in detects debris along the email path', () => {
  assert.equal(lureHitsDebris({ x: 0.5, depth: 50 }, 0.8, 0.1, pond, lure), true);
  assert.equal(lureHitsDebris({ x: 0.4, depth: 50 }, 0.8, 0.1, pond, lure), false);
});
