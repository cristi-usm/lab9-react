import { useState, useEffect } from "react";

export default function useTimer(limit, onExpire) {
  const [time, setTime] = useState(limit);

  useEffect(() => {
    if (time <= 0) {
      if (onExpire) onExpire();
      return;
    }

    const timer = setTimeout(() => setTime(time - 1), 1000);
    return () => clearTimeout(timer);
  }, [time, limit, onExpire]);

  const reset = () => setTime(limit);

  return { time, reset };
}   