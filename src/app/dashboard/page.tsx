'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import DesktopHeader from '@/components/layout/DesktopHeader';
import BottomNavigation from '@/components/layout/BottomNavigation';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

export default function SavingsDashboardPage() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  const savedAmount = useStore((state) => state.savedAmount);
  const streak = useStore((state) => state.streak);
  const longestStreak = useStore((state) => state.longestStreak);
  const impulsePurchasesAvoided = useStore((state) => state.impulsePurchasesAvoided);
  const orders = useStore((state) => state.orders);
  const hasHydrated = useStore((state) => state.hasHydrated);

  useEffect(() => {
    const timer = setTimeout(() => setIsClient(true), 0);
    return () => clearTimeout(timer);
  }, []);

  if (!isClient || !hasHydrated) {
    return (
      <div className="min-h-screen bg-surface flex flex-col justify-center items-center">
        <span className="material-symbols-outlined text-primary text-[48px] animate-spin">sync</span>
      </div>
    );
  }

  const totalSaved = savedAmount;
  const thisMonthSaved = orders.length * 120.0; // Mock monthly savings calculated for demonstration

  return (
    <div className="min-h-screen bg-background pb-32 flex flex-col relative">
      {/* Desktop Header */}
      <DesktopHeader />

      {/* Top App Bar (Mobile Only) */}
      <header className="bg-surface flex justify-between items-center px-5 py-4 w-full sticky top-0 z-50 border-b border-surface-container-high/15 md:hidden">
        <div className="flex items-center gap-3">
          <button 
            className="transition-all duration-200 active:scale-95 text-primary flex items-center justify-center cursor-pointer"
            onClick={() => router.back()}
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-bold text-xl text-primary tracking-tight">Savings</h1>
        </div>
        <button 
          onClick={() => router.push('/profile')}
          className="w-10 h-10 rounded-full overflow-hidden bg-surface-container border border-outline-variant/10 cursor-pointer"
        >
          <Image
            src="/images/avatar.jpg"
            alt="Sarah Sarah portrait"
            width={40}
            height={40}
            className="w-full h-full object-cover"
          />
        </button>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-7xl mx-auto px-5 py-6 w-full">
        {/* Responsive Bento Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Column 1: Financial Streak & Wallet */}
          <div className="space-y-6">
            {/* Wallet Savings Card */}
            <section className="bg-surface-container-lowest rounded-[32px] p-6 shadow-[0px_4px_12px_rgba(0,0,0,0.05)] border border-surface-container/20 flex flex-col justify-between h-[210px] relative overflow-hidden">
              <div className="absolute right-4 bottom-4 w-28 h-28 opacity-10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[100px] fill-icon">savings</span>
              </div>
              <div className="flex justify-between items-start z-10">
                <div>
                  <h3 className="font-bold text-xs text-on-surface-variant uppercase tracking-wider">Lifetime Savings</h3>
                  <p className="text-[10px] text-green-600 font-bold mt-0.5">Real money kept in bank</p>
                </div>
                <span className="material-symbols-outlined text-primary text-xl">payments</span>
              </div>
              <div className="mt-4 z-10">
                <p className="font-extrabold text-4xl text-on-surface tracking-tight">
                  <AnimatedCounter value={totalSaved} prefix="$" decimals={2} duration={1.5} />
                </p>
                <div className="flex items-center gap-1 mt-2 text-[10px] font-bold text-green-600 bg-green-50 px-2.5 py-1.5 rounded-lg border border-green-200/40 w-fit">
                  <span className="material-symbols-outlined text-[12px]">trending_up</span>
                  <span>+18% growth this week</span>
                </div>
              </div>
            </section>

            {/* Daily Streak Card */}
            <section className="bg-surface-container-lowest rounded-[32px] p-6 shadow-[0px_4px_12px_rgba(0,0,0,0.05)] border border-surface-container/20 flex gap-4 items-center h-[120px]">
              <div className="w-14 h-14 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary-container shadow-inner shrink-0 relative">
                <span className="material-symbols-outlined text-3xl fill-icon text-[#E25822]">local_fire_department</span>
                <span className="absolute -top-1 -right-1 bg-primary text-white font-extrabold text-[9px] w-5 h-5 rounded-full flex items-center justify-center border border-white">
                  <AnimatedCounter value={streak} duration={1.0} />
                </span>
              </div>
              <div>
                <h3 className="font-bold text-sm text-on-surface">
                  <AnimatedCounter value={streak} duration={1.0} />-Day Savings Streak!
                </h3>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Longest: <span className="font-extrabold text-on-surface">{longestStreak} days</span>. Avoid checkouts to multiply XP.
                </p>
              </div>
            </section>
          </div>

          {/* Column 2: Growth Chart & Monthly Summary */}
          <div className="space-y-6">
            <section className="bg-surface-container-lowest rounded-[32px] p-6 shadow-[0px_4px_12px_rgba(0,0,0,0.05)] border border-surface-container/20 h-[354px] flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-xs text-on-surface-variant uppercase tracking-wider">Monthly Summary</h3>
                    <p className="font-bold text-sm text-on-surface mt-0.5">
                      Resisted <span className="text-green-600 font-extrabold"><AnimatedCounter value={impulsePurchasesAvoided} duration={1.0} /></span> purchases (saved ${thisMonthSaved.toFixed(2)})
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-primary">analytics</span>
                </div>
              </div>

              {/* Six-Month HTML/CSS Growth Graph */}
              <div className="h-36 flex items-end justify-between gap-3 px-1">
                {[
                  { label: 'JAN', height: '30%' },
                  { label: 'FEB', height: '45%' },
                  { label: 'MAR', height: '40%' },
                  { label: 'APR', height: '70%' },
                  { label: 'MAY', height: '60%' },
                  { label: 'JUN', height: '90%', active: true, value: `$${totalSaved.toFixed(0)}` }
                ].map((bar, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                    <div 
                      className={`w-full rounded-t-lg transition-all duration-500 relative group cursor-pointer ${
                        bar.active 
                          ? 'bg-primary-container shadow-md' 
                          : 'bg-primary-fixed-dim hover:bg-primary-container'
                      }`}
                      style={{ height: bar.height }}
                    >
                      {bar.value && (
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-on-surface text-white text-[9px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md pointer-events-none z-20">
                          {bar.value}
                        </div>
                      )}
                    </div>
                    <span className={`font-bold text-[9px] ${bar.active ? 'text-on-surface' : 'text-on-surface-variant opacity-80'}`}>
                      {bar.label}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Column 3: Challenges, Badges & Recent Wins */}
          <div className="md:col-span-2 lg:col-span-1 space-y-6">
            
            {/* Weekly Challenge Card */}
            <section className="bg-surface-container-lowest rounded-[32px] p-6 shadow-[0px_4px_12px_rgba(0,0,0,0.05)] border border-surface-container/20">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <span className="text-[9px] uppercase font-extrabold tracking-widest text-primary block">Weekly Challenge</span>
                  <h4 className="font-bold text-sm text-on-surface mt-1">Conquer 3 impulse urges</h4>
                </div>
                <div className="bg-primary/10 text-primary text-[10px] font-extrabold px-2.5 py-1 rounded-full shrink-0">
                  +250 XP
                </div>
              </div>
              <div className="space-y-2 mt-4">
                <div className="flex justify-between text-xs text-on-surface-variant font-semibold">
                  <span>Progress</span>
                  <span>{orders.length >= 3 ? '3/3' : `${orders.length}/3`}</span>
                </div>
                <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-1000 ease-out" 
                    style={{ width: `${Math.min((orders.length / 3) * 100, 100)}%` }}
                  />
                </div>
              </div>
            </section>

            {/* Achievement Badges Cabinet */}
            <section className="bg-surface-container-lowest rounded-[32px] p-6 shadow-[0px_4px_12px_rgba(0,0,0,0.05)] border border-surface-container/20">
              <h2 className="font-bold text-sm text-on-surface uppercase tracking-wider mb-4">Badge Cabinet</h2>
              <div className="flex gap-4 overflow-x-auto pb-2 hide-scrollbar snap-x">
                {/* Badge 1 */}
                <motion.div 
                  whileHover={{ y: -2 }}
                  className="flex-shrink-0 w-28 h-36 bg-white border border-outline-variant/20 rounded-[24px] flex flex-col items-center justify-center p-3 text-center shadow-sm snap-start"
                >
                  <div className="w-12 h-12 bg-secondary-fixed rounded-full flex items-center justify-center mb-3 shadow-inner">
                    <span className="material-symbols-outlined text-secondary text-2xl fill-icon" style={{ animationDuration: '3s' }}>
                      workspace_premium
                    </span>
                  </div>
                  <h4 className="font-bold text-[10px] text-on-surface leading-tight">Impulse Conqueror</h4>
                </motion.div>
                
                {/* Badge 2 */}
                <motion.div 
                  whileHover={{ y: -2 }}
                  className="flex-shrink-0 w-28 h-36 bg-white border border-outline-variant/20 rounded-[24px] flex flex-col items-center justify-center p-3 text-center shadow-sm snap-start"
                >
                  <div className="w-12 h-12 bg-primary-fixed rounded-full flex items-center justify-center mb-3 shadow-inner">
                    <span className="material-symbols-outlined text-primary text-2xl fill-icon">bedtime</span>
                  </div>
                  <h4 className="font-bold text-[10px] text-on-surface leading-tight">Midnight Saver</h4>
                </motion.div>

                {/* Badge 3 */}
                <motion.div 
                  whileHover={{ y: -2 }}
                  className="flex-shrink-0 w-28 h-36 bg-white border border-outline-variant/20 rounded-[24px] flex flex-col items-center justify-center p-3 text-center shadow-sm snap-start"
                >
                  <div className="w-12 h-12 bg-surface-container flex items-center justify-center mb-3 shadow-inner">
                    <span className="material-symbols-outlined text-outline text-2xl fill-icon">shield</span>
                  </div>
                  <h4 className="font-bold text-[10px] text-outline leading-tight">Wallet Shield</h4>
                </motion.div>
              </div>
            </section>

            {/* Recent Simulated Orders */}
            <section className="bg-surface-container-lowest rounded-[32px] p-6 shadow-[0px_4px_12px_rgba(0,0,0,0.05)] border border-surface-container/20">
              <h2 className="font-bold text-sm text-on-surface uppercase tracking-wider mb-4">Recent Savings Wins</h2>
              <div className="space-y-3">
                {orders.length === 0 ? (
                  <p className="text-xs text-on-surface-variant text-center py-4">No completed orders yet. Add items to cart to start saving!</p>
                ) : (
                  orders.slice(-3).reverse().map((ord) => {
                    const price = ord.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
                    return (
                      <div key={ord.id} className="flex justify-between items-center p-3 rounded-xl bg-surface-container-low border border-outline-variant/10">
                        <div className="flex items-center gap-3">
                          <span className="material-symbols-outlined text-green-600 fill-icon text-lg">check_circle</span>
                          <div>
                            <p className="font-bold text-xs text-on-surface">Avoided Purchase</p>
                            <p className="text-[10px] text-on-surface-variant">{ord.timestamp}</p>
                          </div>
                        </div>
                        <span className="font-extrabold text-xs text-green-600">+${price.toFixed(2)}</span>
                      </div>
                    );
                  })
                )}
              </div>
            </section>
          </div>

        </div>
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation activeTab="savings" />
    </div>
  );
}
