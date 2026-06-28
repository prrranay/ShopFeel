'use client';

import React, { useEffect, useState } from 'react';

interface AnimatedCounterProps {
  value: number;
  startValue?: number;
  duration?: number;
  prefix?: string;
  decimals?: number;
}

export default function AnimatedCounter({ 
  value, 
  startValue = 0,
  duration = 1.0, 
  prefix = '', 
  decimals = 0 
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(startValue);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const start = startValue;
    const endValue = value;
    
    if (endValue === start) {
      const t = setTimeout(() => setDisplayValue(endValue), 0);
      return () => clearTimeout(t);
    }

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      
      // Easing function (easeOutQuad)
      const easeProgress = progress * (2 - progress);
      const currentValue = start + easeProgress * (endValue - start);
      
      setDisplayValue(currentValue);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setDisplayValue(endValue);
      }
    };

    window.requestAnimationFrame(step);
  }, [value, duration, startValue]);

  const formatted = displayValue.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return <span>{prefix}{formatted}</span>;
}
