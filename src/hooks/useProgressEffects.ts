import { useEffect, useState } from 'react';

type Progress = {
  level: number;
};

export function useProgressEffects(progress: Progress) {
  const previousLevel = useRef(progress.level);

  const [levelUp, setLevelUp] = useState<number | null>(
    null
  );

  useEffect(() => {
    if (progress.level > previousLevel.current) {
      setLevelUp(progress.level);
      previousLevel.current = progress.level;
    }
  }, [progress.level]);

  function clearLevelUp() {
    setLevelUp(null);
  }

  return {
    levelUp,
    clearLevelUp,
  };
}
