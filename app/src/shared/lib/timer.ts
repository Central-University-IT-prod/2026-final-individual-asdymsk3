import { useEffect, useState } from 'react';

export const useTimer = (initialTime: number, enabled: boolean = true) => {
  const [timeRemaining, setTimeRemaining] = useState(initialTime);
  const [isActive, setIsActive] = useState(enabled);

  useEffect(() => {
    setTimeRemaining(initialTime);
    setIsActive(enabled);
  }, [initialTime, enabled]);

  useEffect(() => {
    if (!isActive || timeRemaining <= 0) return;

    const interval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          setIsActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, timeRemaining]);

  return { timeRemaining, isExpired: timeRemaining === 0 };
};
