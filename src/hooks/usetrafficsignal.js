
import { useEffect, useState, useRef } from 'react';

const Light_Sequence = [
  { color: 'red', duration: 3000 },
  { color: 'yellow', duration: 500 },
  { color: 'green', duration: 4000 },
];

// Custom hook to manage traffic signal state
function useTrafficSignal() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [remaining, setRemaining] = useState(Light_Sequence[0].duration);
  const timeoutRef = useRef(null);
  const intervalRef = useRef(null);
  const lights = Light_Sequence.map(l => l.color);

  useEffect(() => {
    setRemaining(Light_Sequence[currentIndex].duration);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (intervalRef.current) clearInterval(intervalRef.current);

    // Countdown interval
    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1000) return 0;
        return prev - 1000;
      });
    }, 1000);

    // Light change timeout
    timeoutRef.current = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % Light_Sequence.length);
    }, Light_Sequence[currentIndex].duration);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [currentIndex]);

  return {
    currentLight: Light_Sequence[currentIndex].color,
    lights,
    remaining,
  };
}

export default useTrafficSignal;