import { useState, useEffect } from 'react';

export function useDelayedReveal(
  itemCount: number,
  delayMs: number,
  autoStart = true,
) {
  const [revealedCount, setRevealedCount] = useState(0);

  useEffect(() => {
    if (!autoStart || revealedCount >= itemCount) return;

    const timer = setTimeout(() => {
      setRevealedCount((c) => c + 1);
    }, delayMs);

    return () => clearTimeout(timer);
  }, [autoStart, revealedCount, itemCount, delayMs]);

  const isRevealed = (index: number) => index < revealedCount;
  const allRevealed = revealedCount >= itemCount;

  return { revealedCount, isRevealed, allRevealed };
}
