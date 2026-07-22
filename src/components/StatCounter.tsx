import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'motion/react';

interface StatCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
  displayFallback?: string;
}

export const StatCounter: React.FC<StatCounterProps> = ({
  value,
  suffix = '',
  prefix = '',
  duration = 2,
  className = '',
  displayFallback
}) => {
  const ref = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || !value) return;

    let start = 0;
    const end = value;
    const stepTime = Math.abs(Math.floor((duration * 1000) / end));
    
    // For large numbers like 2022 or 2026, count up faster
    const increment = end > 1000 ? Math.ceil(end / 60) : Math.max(1, Math.floor(end / 30));

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime > 10 ? stepTime : 16);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {isInView && value ? count.toLocaleString() : (displayFallback || '0')}
      {suffix}
    </span>
  );
};
