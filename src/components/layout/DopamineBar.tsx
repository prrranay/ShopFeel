'use client';

import React from 'react';
import { useStore } from '@/store/useStore';

export default function DopamineBar() {
  const points = useStore((state) => state.points);
  const level = useStore((state) => state.level);
  const hasHydrated = useStore((state) => state.hasHydrated);

  // Render a visual fallback matching Stitch's static values to prevent hydration flashes
  const currentPoints = hasHydrated ? points : 750;
  const currentLevel = hasHydrated ? level : 12;
  const percentage = (currentPoints / 1000) * 100;

  React.useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then((reg) => console.log('ShopFeel Service Worker registered:', reg.scope))
        .catch((err) => console.error('ShopFeel Service Worker registration failed:', err));
    }
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-5 mt-2 w-full">
      {/* Outer container */}
      <div className="w-full h-1 bg-surface-container rounded-full overflow-hidden">
        {/* Progress Fill with gradient and glow */}
        <div 
          className="dopamine-progress h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      {/* Label and Subtext */}
      <div className="flex justify-between items-center mt-1">
        <span className="font-semibold text-xs text-secondary tracking-wider">
          Level {currentLevel} Collector
        </span>
        <span className="font-semibold text-xs text-primary tracking-wider">
          {currentPoints} / 1000 pts
        </span>
      </div>
    </div>
  );
}
