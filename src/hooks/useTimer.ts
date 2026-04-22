import { useState, useEffect, useRef, useCallback } from 'react';

export const useTimer = (initialTime: number | null, onTimeUp: () => void) => {
  const [timeLeft, setTimeLeft] = useState<number | null>(initialTime);
  const timerRef = useRef<number | null>(null);

  const startTimer = useCallback(() => {
    if (initialTime === null) return;
    
    setTimeLeft(initialTime);
    if (timerRef.current) clearInterval(timerRef.current);
    
    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev !== null && prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          onTimeUp();
          return 0;
        }
        return prev !== null ? prev - 1 : null;
      });
    }, 1000);
  }, [initialTime, onTimeUp]);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return { timeLeft, startTimer, stopTimer, setTimeLeft };
};
