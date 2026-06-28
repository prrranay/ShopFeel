'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import ConfettiEffect from '@/components/ui/ConfettiEffect';
import DesktopHeader from '@/components/layout/DesktopHeader';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

export default function PackageDeliveredPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const orders = useStore((state) => state.orders);
  const claimSavings = useStore((state) => state.claimSavings);
  const savedAmount = useStore((state) => state.savedAmount);
  const points = useStore((state) => state.points);
  const hasHydrated = useStore((state) => state.hasHydrated);

  const order = orders.find((o) => o.id === id);

  const [isLidDragged, setIsLidDragged] = useState(false);
  const [unboxed, setUnboxed] = useState(false);
  const [confettiActive, setConfettiActive] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsClient(true), 0);
    return () => clearTimeout(timer);
  }, []);

  // If already unboxed in store, skip unboxing ceremony
  useEffect(() => {
    if (hasHydrated && order && order.unboxed) {
      const t = setTimeout(() => setUnboxed(true), 0);
      return () => clearTimeout(t);
    }
  }, [hasHydrated, order]);

  const handleOpenPackage = () => {
    if (isLidDragged || unboxed) return;
    setIsLidDragged(true);

    if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate([55, 120]);
    }

    // Trigger unboxing success after lid flies away
    setTimeout(() => {
      setUnboxed(true);
      setConfettiActive(true);
      
      // Claim savings and points in the store!
      if (order && !order.unboxed) {
        claimSavings(order.id, order.savedPrice, 100);
      }

      if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate([20, 50, 20, 80, 250]);
      }
    }, 1000);
  };

  if (!isClient || !hasHydrated || !order) {
    return (
      <div className="min-h-screen bg-surface flex flex-col justify-center items-center">
        <span className="material-symbols-outlined text-primary text-[48px] animate-spin">sync</span>
      </div>
    );
  }

  const savedAmt = order.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  
  // Calculate start values for the counters (previous balance right before unboxing claims)
  const prevSavings = order.unboxed ? savedAmount - savedAmt : savedAmount;
  const targetSavings = order.unboxed ? savedAmount : savedAmount + savedAmt;

  const prevPoints = order.unboxed ? Math.max(points - 100, 0) : points;
  const targetPoints = order.unboxed ? points : points + 100;

  const primaryItem = order.items[0] || { name: 'Item', image: 'tote.jpg' };

  return (
    <div className="min-h-screen bg-background flex flex-col overflow-x-hidden relative">
      {/* Confetti Explosion Layer */}
      <ConfettiEffect active={confettiActive} />

      {/* Desktop Header */}
      <DesktopHeader />

      {/* Top progress bar */}
      <div className="fixed top-0 left-0 w-full h-1 z-[60] bg-surface-container-highest">
        <div className="h-full bg-gradient-to-r from-secondary to-primary-container shadow-[0_0_8px_rgba(252,128,25,0.6)] w-full"></div>
      </div>

      <main className="flex-grow flex flex-col items-center justify-center w-full relative z-10 max-w-md mx-auto p-5 py-10">
        
        {/* Unboxing Ceremony Area */}
        {!unboxed ? (
          <div className="flex flex-col items-center space-y-8 w-full">
            {/* Header prompt */}
            <div className="text-center">
              <h1 className="font-extrabold text-2xl md:text-3xl text-primary tracking-tight mb-2">Package Arrived!</h1>
              <p className="text-sm text-on-surface-variant max-w-[280px] mx-auto leading-relaxed">
                Your package has arrived at your doorstep. <br />
                <span className="font-bold text-on-surface">Ready to unbox?</span>
              </p>
            </div>

            {/* Interactive Package Box */}
            <div className="relative w-64 h-64 flex justify-center items-center">
              {/* Background Halo */}
              <div className="absolute w-56 h-56 bg-primary-container/10 rounded-full blur-2xl animate-pulse" />

              {/* Box Base (Static) */}
              <div className="absolute bottom-6 w-44 h-24 bg-amber-800 rounded-b-2xl border-t border-amber-700/50 shadow-inner flex items-center justify-center text-amber-900/30 z-10">
                <span className="material-symbols-outlined text-[48px]">inventory_2</span>
              </div>

              {/* Box Lid (Draggable upwards!) */}
              <motion.div
                drag="y"
                dragConstraints={{ top: -300, bottom: 0 }}
                dragElastic={0.1}
                onDragEnd={(e, info) => {
                  // If dragged up by 60px, open!
                  if (info.offset.y < -60) {
                    handleOpenPackage();
                  }
                }}
                animate={isLidDragged ? { y: -350, opacity: 0, rotate: -15 } : { y: 0 }}
                transition={{ type: 'spring', damping: 15 }}
                className="absolute bottom-22 w-46 h-12 bg-amber-700 rounded-t-xl shadow-md border-b-2 border-amber-800 cursor-grab active:cursor-grabbing flex flex-col justify-center items-center text-white z-20"
              >
                <motion.span 
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="material-symbols-outlined text-sm font-bold"
                >
                  keyboard_double_arrow_up
                </motion.span>
                <span className="text-[8px] font-extrabold uppercase tracking-widest leading-none">Swipe Up to Unbox</span>
              </motion.div>
            </div>

            {/* Bouncing Open Button fallback */}
            <motion.button 
              onClick={handleOpenPackage}
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ repeat: Infinity, duration: 2.0, ease: 'easeInOut' }}
              className="w-full h-14 bg-primary-container text-white font-bold text-base rounded-squircle shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer hover:brightness-105"
            >
              <span className="material-symbols-outlined fill-icon">inventory_2</span>
              Open Package
            </motion.button>
          </div>
        ) : (
          /* Unboxed Success Card */
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-[32px] p-6 w-full text-center shadow-2xl relative border border-outline-variant/10 flex flex-col items-center mt-6"
          >
            {/* Emerging Product Image */}
            <motion.div 
              initial={{ y: 50, scale: 0.5, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              transition={{ type: 'spring', damping: 12, delay: 0.2 }}
              className="w-32 h-32 relative rounded-2xl overflow-hidden shadow-md border border-outline-variant/10 -mt-16 bg-white shrink-0"
            >
              <Image
                src={`/images/${primaryItem.image}`}
                alt={primaryItem.name}
                fill
                className="object-cover"
              />
            </motion.div>

            <div className="pt-6 mb-6 w-full">
              <h3 className="font-extrabold text-2xl text-on-surface mb-1">Package Unboxed!</h3>
              <p className="text-xs text-green-600 font-extrabold tracking-widest uppercase mb-4">Impulse Bypassed Successfully</p>
              
              {/* Savings Details Card */}
              <div className="bg-surface-container-low p-5 rounded-2xl space-y-3.5 text-left w-full">
                <div className="flex justify-between items-center text-xs text-on-surface-variant font-medium">
                  <span>Your Money Saved:</span>
                  <span className="font-extrabold text-sm text-green-600 flex items-center gap-0.5">
                    +${savedAmt.toFixed(2)}
                  </span>
                </div>
                
                <div className="flex justify-between items-center text-xs text-on-surface-variant font-medium">
                  <span>Wallet Balance:</span>
                  <span className="font-extrabold text-sm text-on-surface">
                    <AnimatedCounter value={targetSavings} startValue={prevSavings} prefix="$" decimals={2} duration={1.5} />
                  </span>
                </div>

                <div className="h-[1px] bg-outline-variant/15 my-1" />

                <div className="flex justify-between items-center text-xs text-on-surface-variant font-medium">
                  <span>Voucher Progress Points:</span>
                  <span className="font-extrabold text-sm text-primary flex items-center gap-0.5">
                    +100 XP
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs text-on-surface-variant font-medium">
                  <span>Total XP Score:</span>
                  <span className="font-extrabold text-sm text-on-surface">
                    <AnimatedCounter value={targetPoints} startValue={prevPoints} duration={1.5} /> XP
                  </span>
                </div>

                <div className="h-[1px] bg-outline-variant/15 my-1" />
                <p className="text-[10px] text-center text-on-surface-variant italic font-normal leading-relaxed">
                  {"Nice choice! You experienced the excitement of shopping without spending real money. Your wallet thanks you!"}
                </p>
              </div>
            </div>

            <div className="space-y-3 w-full">
              <button 
                onClick={() => router.push('/dashboard')}
                className="w-full h-14 bg-primary-container text-white font-bold text-sm rounded-squircle shadow-md active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2 hover:brightness-105"
              >
                <span>View Savings Dashboard</span>
                <span className="material-symbols-outlined text-base">analytics</span>
              </button>
              <button 
                onClick={() => router.push('/')}
                className="w-full h-12 bg-surface-container-low text-on-surface-variant font-bold text-xs rounded-squircle active:scale-95 transition-all cursor-pointer hover:bg-surface-container-high"
              >
                Back to Catalog
              </button>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
