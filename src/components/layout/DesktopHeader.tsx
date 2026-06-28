'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useStore } from '@/store/useStore';

function DesktopHeaderContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeTab = searchParams.get('tab');

  const cart = useStore((state) => state.cart);
  const points = useStore((state) => state.points);
  const level = useStore((state) => state.level);
  const hasHydrated = useStore((state) => state.hasHydrated);

  const cartCount = hasHydrated ? cart.reduce((acc, item) => acc + item.quantity, 0) : 0;
  const currentPoints = hasHydrated ? points : 750;
  const currentLevel = hasHydrated ? level : 12;

  // Active link helper
  const isLinkActive = (path: string, tab?: string) => {
    if (tab) {
      return pathname === path && activeTab === tab;
    }
    return pathname === path && !activeTab;
  };

  const handleTabClick = () => {
    if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(10);
    }
  };

  return (
    <header className="hidden md:flex justify-between items-center px-8 py-4 w-full sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-surface-container-high/15 shadow-sm">
      {/* Brand logo & nav links */}
      <div className="flex items-center gap-10">
        <Link 
          href="/" 
          onClick={handleTabClick}
          className="font-extrabold text-2xl text-primary tracking-tight active:scale-95 transition-all"
        >
          ShopFeel
        </Link>
        <nav className="flex items-center gap-6">
          <Link 
            href="/"
            onClick={handleTabClick}
            className={`font-bold text-sm transition-all hover:text-primary ${
              isLinkActive('/') 
                ? 'text-primary' 
                : 'text-on-surface-variant'
            }`}
          >
            Home
          </Link>
          <Link 
            href="/profile?tab=orders"
            onClick={handleTabClick}
            className={`font-bold text-sm transition-all hover:text-primary ${
              isLinkActive('/profile', 'orders') 
                ? 'text-primary' 
                : 'text-on-surface-variant'
            }`}
          >
            Orders
          </Link>
          <Link 
            href="/dashboard"
            onClick={handleTabClick}
            className={`font-bold text-sm transition-all hover:text-primary ${
              isLinkActive('/dashboard') 
                ? 'text-primary' 
                : 'text-on-surface-variant'
            }`}
          >
            Savings
          </Link>
        </nav>
      </div>

      {/* Right side items */}
      <div className="flex items-center gap-6">
        {/* Points Display */}
        <div 
          onClick={() => router.push('/dashboard')}
          className="flex items-center gap-2 bg-primary-container/10 border border-primary-container/20 px-3.5 py-1.5 rounded-full cursor-pointer hover:bg-primary-container/15 transition-all"
        >
          <span className="material-symbols-outlined text-primary text-sm fill-icon animate-pulse">electric_bolt</span>
          <span className="font-extrabold text-xs text-primary">Lvl {currentLevel} • {currentPoints} pts</span>
        </div>

        {/* Cart Icon */}
        <button 
          onClick={() => router.push('/cart')}
          className="text-primary hover:opacity-80 transition-all duration-200 active:scale-95 flex items-center justify-center relative cursor-pointer"
        >
          <span className="material-symbols-outlined">shopping_cart</span>
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-primary-container text-white font-bold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center border border-white">
              {cartCount}
            </span>
          )}
        </button>

        {/* Notifications Icon */}
        <button 
          onClick={() => router.push('/profile?tab=notifications')}
          className="text-primary hover:opacity-80 transition-all duration-200 active:scale-95 flex items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined">notifications</span>
        </button>

        {/* Divider */}
        <div className="w-[1px] h-6 bg-outline-variant/30"></div>

        {/* Profile Avatar */}
        <Link 
          href="/profile"
          className="w-10 h-10 rounded-full overflow-hidden bg-surface-container border-2 border-primary-container hover:opacity-90 active:scale-95 transition-all flex-shrink-0 relative block"
        >
          <Image
            src="/images/avatar.jpg"
            alt="Sarah Jenkins profile"
            fill
            className="object-cover"
          />
        </Link>
      </div>
    </header>
  );
}

export default function DesktopHeader() {
  return (
    <React.Suspense fallback={<div className="h-20 bg-white hidden md:block w-full border-b border-outline-variant/10 shadow-sm" />}>
      <DesktopHeaderContent />
    </React.Suspense>
  );
}
