import { BADGES } from '../data/badges';
import { Badge } from '../types/badge';

export function calculateLevel(xp: number): number {
  // Fórmula simples e escalável
  return Math.floor(xp / 100) + 1;
}

export function unlockBadges(
  xp: number,
  level: number,
  current: Badge[]
): Badge[] {
  const unlocked = [...current];

  BADGES.forEach((badge) => {
    const already = unlocked.find((b) => b.id === badge.id);
    if (already) return;

    if (badge.id === 'first_xp' && xp > 0) {
      unlocked.push(badge);
    }

    if (badge.id === 'level_5' && level >= 5) {
      unlocked.push(badge);
    }

    if (badge.id === 'level_10' && level >= 10) {
      unlocked.push(badge);
    }
  });

  return unlocked;
}
