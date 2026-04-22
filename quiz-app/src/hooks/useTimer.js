import { useState, useEffect } from "react";

export default function useTimer(limit, onExpire) {
  const [time, setTime] = useState(limit);

  useEffect(() => {
    if (limit === 0) return;
    if (time === 0) {
      onExpire();
      return;
    }
    const timer = setTimeout(() => setTime(time - 1), 1000);
    return () => clearTimeout(timer);
  }, [time]);

  return time;
}