'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  rotation: number;
  delay: number;
  duration: number;
  isCircle: boolean;
}

const COLORS = ['#FC8019', '#FEB246', '#732EE4', '#BA1A1A', '#4CAF50', '#2196F3'];

export default function ConfettiEffect({ active }: { active: boolean }) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (!active) {
      // Wrap state updates in setTimeout/requestAnimationFrame to prevent React 19 synchronous render warning
      const timer = setTimeout(() => setParticles([]), 0);
      return () => clearTimeout(timer);
    }

    // Generate 50 confetti particles with random trajectories
    const newParticles = Array.from({ length: 55 }).map((_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const velocity = 50 + Math.random() * 150;
      return {
        id: i,
        // Start from center
        x: Math.cos(angle) * velocity,
        y: Math.sin(angle) * velocity - 100,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 5 + Math.random() * 8,
        rotation: Math.random() * 360,
        delay: Math.random() * 0.2,
        duration: 1.5 + Math.random() * 1,
        isCircle: Math.random() > 0.5,
      };
    });

    const timer = setTimeout(() => setParticles(newParticles), 0);
    return () => clearTimeout(timer);
  }, [active]);

  if (!active) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-50 flex items-center justify-center">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
          animate={{
            x: p.x,
            y: p.y + 250,
            scale: [0, 1, 0.8, 0],
            rotate: p.rotation + 360,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeOut',
          }}
          style={{
            position: 'absolute',
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: p.isCircle ? '50%' : '2px',
          }}
        />
      ))}
    </div>
  );
}
