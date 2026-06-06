import { useState, useEffect } from 'react';

interface UseCountUpProps {
  end: number;
  duration?: number;
  decimals?: number;
  shouldStart?: boolean;
}

export function useCountUp({
  end,
  duration = 1.5,
  decimals = 0,
  shouldStart = true,
}: UseCountUpProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;

    let start = 0;
    const totalMiliseconds = duration * 1000;
    const intervalTime = 25; // 25ms interval
    const totalSteps = totalMiliseconds / intervalTime;
    const stepIncrement = end / totalSteps;

    const timer = setInterval(() => {
      start += stepIncrement;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(parseFloat(start.toFixed(decimals)));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [shouldStart, end, duration, decimals]);

  return count;
}
