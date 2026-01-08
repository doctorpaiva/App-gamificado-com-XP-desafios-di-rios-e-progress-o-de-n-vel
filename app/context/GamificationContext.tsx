export function getLevelFromXP(xp: number) {
  return Math.floor(xp / 100) + 1;
}

export function getXPForNextLevel(xp: number) {
  const level = getLevelFromXP(xp);
  return level * 100;
}

export function getProgressPercentage(xp: number) {
  const levelXP = (getLevelFromXP(xp) - 1) * 100;
  const nextXP = getXPForNextLevel(xp);
  return ((xp - levelXP) / (nextXP - levelXP)) * 100;
}
