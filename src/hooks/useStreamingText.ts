import { useState, useEffect, useCallback, useRef } from 'react';
import { STREAMING_SPEED_MS } from '@/lib/constants';

export function useStreamingText(
  fullText: string,
  speed = STREAMING_SPEED_MS,
  autoStart = true,
) {
  const [displayed, setDisplayed] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [isStarted, setIsStarted] = useState(autoStart);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const indexRef = useRef(0);

  const skip = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setDisplayed(fullText);
    setIsComplete(true);
    indexRef.current = fullText.length;
  }, [fullText]);

  const start = useCallback(() => {
    setIsStarted(true);
  }, []);

  const reset = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setDisplayed('');
    setIsComplete(false);
    setIsStarted(autoStart);
    indexRef.current = 0;
  }, [autoStart]);

  useEffect(() => {
    if (!isStarted || isComplete) return;

    intervalRef.current = setInterval(() => {
      indexRef.current += 1;
      if (indexRef.current >= fullText.length) {
        setDisplayed(fullText);
        setIsComplete(true);
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      } else {
        setDisplayed(fullText.slice(0, indexRef.current));
      }
    }, speed);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [fullText, speed, isStarted, isComplete]);

  return { displayed, isComplete, skip, start, reset };
}
