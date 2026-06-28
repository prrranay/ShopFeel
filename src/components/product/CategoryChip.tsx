'use client';

import React from 'react';

interface CategoryChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

export default function CategoryChip({ label, active, onClick }: CategoryChipProps) {
  return (
    <button
      onClick={onClick}
      className={`flex-shrink-0 h-8 px-5 rounded-full font-semibold text-xs flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer ${
        active
          ? 'bg-primary-container text-on-primary-container shadow-sm'
          : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
      }`}
    >
      {label}
    </button>
  );
}
