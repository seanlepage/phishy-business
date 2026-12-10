const highScoreKey = 'phishy-fishing-high-score-points';

export function readHighScore(storage) {
  const stored = storage.getItem(highScoreKey);
  if (stored === null) return 0;
  const score = Number(stored);
  if (!/^\d+$/.test(stored) || !Number.isSafeInteger(score)) {
    throw new Error('Invalid saved high score');
  }
  return score;
}

export function saveHighScore(storage, score) {
  const best = Math.max(score, readHighScore(storage));
  storage.setItem(highScoreKey, String(best));
  return best;
}
