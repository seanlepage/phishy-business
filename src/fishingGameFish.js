export function chooseFish(randomValue) {
  if (randomValue < 0.65) return { variant: 'attacker', color: 'red', points: 1 };
  if (randomValue < 0.95) return { variant: 'defender', color: 'blue', points: 3 };
  return { variant: 'gold', color: 'gold', points: 10 };
}
