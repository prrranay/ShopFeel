'use client';

import React from 'react';
import Link from 'next/link';

interface BottomNavigationProps {
  activeTab: 'home' | 'orders' | 'savings' | 'profile';
}

export default function BottomNavigation({ activeTab }: BottomNavigationProps) {
  const handleTabClick = () => {
    if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(10);
    }
  };

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 max-w-md w-full z-50 flex justify-around items-center px-4 pb-6 pt-2 bg-surface-container-lowest border-t border-outline-variant/15 shadow-[0px_-4px_12px_rgba(0,0,0,0.05)] rounded-t-xl md:hidden">
      {/* Home */}
      <Link 
        href="/"
        onClick={handleTabClick}
        className={`flex flex-col items-center justify-center transition-all duration-300 active:scale-90 ${
          activeTab === 'home'
            ? 'bg-primary-container text-on-primary-container rounded-full px-5 py-1'
            : 'text-on-surface-variant px-5 py-1 hover:bg-surface-container-low rounded-full'
        }`}
      >
        <span className={`material-symbols-outlined ${activeTab === 'home' ? 'fill-icon' : ''}`}>home</span>
        <span className="font-semibold text-xs tracking-wider mt-0.5">Home</span>
      </Link>

      {/* Orders */}
      <Link 
        href="/profile?tab=orders"
        onClick={handleTabClick}
        className={`flex flex-col items-center justify-center transition-all duration-300 active:scale-90 ${
          activeTab === 'orders'
            ? 'bg-primary-container text-on-primary-container rounded-full px-5 py-1'
            : 'text-on-surface-variant px-5 py-1 hover:bg-surface-container-low rounded-full'
        }`}
      >
        <span className={`material-symbols-outlined ${activeTab === 'orders' ? 'fill-icon' : ''}`}>shopping_bag</span>
        <span className="font-semibold text-xs tracking-wider mt-0.5">Orders</span>
      </Link>

      {/* Savings */}
      <Link 
        href="/dashboard"
        onClick={handleTabClick}
        className={`flex flex-col items-center justify-center transition-all duration-300 active:scale-90 ${
          activeTab === 'savings'
            ? 'bg-primary-container text-on-primary-container rounded-full px-5 py-1'
            : 'text-on-surface-variant px-5 py-1 hover:bg-surface-container-low rounded-full'
        }`}
      >
        <span className={`material-symbols-outlined ${activeTab === 'savings' ? 'fill-icon' : ''}`}>account_balance_wallet</span>
        <span className="font-semibold text-xs tracking-wider mt-0.5">Savings</span>
      </Link>

      {/* Profile */}
      <Link 
        href="/profile"
        onClick={handleTabClick}
        className={`flex flex-col items-center justify-center transition-all duration-300 active:scale-90 ${
          activeTab === 'profile'
            ? 'bg-primary-container text-on-primary-container rounded-full px-5 py-1'
            : 'text-on-surface-variant px-5 py-1 hover:bg-surface-container-low rounded-full'
        }`}
      >
        <span className={`material-symbols-outlined ${activeTab === 'profile' ? 'fill-icon' : ''}`}>person</span>
        <span className="font-semibold text-xs tracking-wider mt-0.5">Profile</span>
      </Link>
    </nav>
  );
}
