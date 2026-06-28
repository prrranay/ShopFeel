'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter, useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import ConfettiEffect from '@/components/ui/ConfettiEffect';
import DesktopHeader from '@/components/layout/DesktopHeader';

export default function PackageDeliveredPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const orders = useStore((state) => state.orders);
  const addPoints = useStore((state) => state.addPoints);
  const hasHydrated = useStore((state) => state.hasHydrated);

  const order = orders.find((o) => o.id === id);

  const [isUnboxing, setIsUnboxing] = useState(false);
  const [unboxed, setUnboxed] = useState(false);
  const [confettiActive, setConfettiActive] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsClient(true), 0);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenPackage = () => {
    if (isUnboxing || unboxed) return;
    setIsUnboxing(true);

    if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate([50, 150]);
    }

    setTimeout(() => {
      setIsUnboxing(false);
      setUnboxed(true);
      setConfettiActive(true);
      
      // Grant unboxing achievement points!
      addPoints(100);

      if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate([10, 50, 10, 50, 200]);
      }
    }, 2000);
  };

  if (!isClient || !hasHydrated || !order) {
    return (
      <div className="min-h-screen bg-surface flex flex-col justify-center items-center">
        <span className="material-symbols-outlined text-primary text-[48px] animate-spin">sync</span>
      </div>
    );
  }

  const savedAmt = order.items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-background flex flex-col overflow-x-hidden relative">
      {/* Confetti Explosion Layer */}
      <ConfettiEffect active={confettiActive} />

      {/* Desktop Header */}
      <DesktopHeader />

      {/* Top progress bar (Mobile Only) */}
      <div className="fixed top-0 left-0 w-full h-1 z-[60] bg-surface-container-highest md:hidden">
        <div className="h-full bg-gradient-to-r from-secondary to-primary-container shadow-[0_0_8px_rgba(252,128,25,0.6)] w-full transition-all duration-1000 ease-out"></div>
      </div>

      <main className="flex-grow flex flex-col items-center justify-center w-full relative z-10 max-w-md mx-auto p-5 py-10">
        {/* Celebratory Image Section */}
        <div className="relative w-full aspect-square flex items-center justify-center mb-6">
          {/* Background Halo */}
          <div className="absolute w-64 h-64 bg-primary-container/10 rounded-full blur-3xl animate-pulse"></div>
          
          {/* Box Character Card */}
          <motion.div 
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, -1, 1, 0]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative z-10 w-60 h-60 rounded-[32px] overflow-hidden shadow-lg bg-surface-container-lowest flex items-center justify-center p-6 border border-surface-container/20"
          >
            <Image
              src="/images/box_character.jpg"
              alt="Happy Box Character"
              fill
              className="object-contain p-4"
            />
          </motion.div>
        </div>

        {/* Success Header */}
        <div className="text-center mb-8">
          <h1 className="font-extrabold text-3xl text-primary tracking-tight mb-2">Delivered!</h1>
          <p className="text-sm text-on-surface-variant max-w-[280px] mx-auto leading-relaxed">
            The dopamine hit is free. <br />
            <span className="font-bold text-on-surface">Your money is safe.</span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="w-full space-y-4">
          <button 
            onClick={handleOpenPackage}
            className="w-full h-14 bg-primary-container text-white font-bold text-base rounded-squircle shadow-md transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 cursor-pointer hover:brightness-105"
          >
            <span className="material-symbols-outlined fill-icon">inventory_2</span>
            Open Package
          </button>
          
          <button 
            onClick={() => router.push('/')}
            className="w-full h-14 bg-surface-container-low text-on-surface-variant font-bold text-sm rounded-squircle transition-all duration-200 active:scale-95 flex items-center justify-center cursor-pointer hover:bg-surface-container-high"
          >
            Back to Home
          </button>
        </div>

        {/* Unboxing Simulation Popover Overlay */}
        <AnimatePresence>
          {isUnboxing && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-5"
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-white rounded-[32px] p-8 w-full max-w-sm text-center shadow-2xl relative border border-outline-variant/10"
              >
                {/* Simulated shake box animation */}
                <motion.div
                  animate={{ 
                    x: [-4, 4, -4, 4, 0],
                    rotate: [-1, 1, -1, 1, 0]
                  }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 0.5 
                  }}
                  className="w-24 h-24 bg-surface-container rounded-full mx-auto flex items-center justify-center mb-6 text-primary"
                >
                  <span className="material-symbols-outlined text-[48px] animate-pulse">inventory_2</span>
                </motion.div>
                <h3 className="font-extrabold text-xl text-on-surface mb-2">Unboxing Package...</h3>
                <p className="text-xs text-on-surface-variant">Opening your simulated shipping box. Enjoy the rush!</p>
              </motion.div>
            </motion.div>
          )}

          {unboxed && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-5"
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-white rounded-[32px] p-6 w-full max-w-sm text-center shadow-2xl relative border border-outline-variant/10"
              >
                <span className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-green-500 text-white rounded-full flex items-center justify-center shadow-xl border-4 border-white">
                  <span className="material-symbols-outlined text-[48px] fill-icon">done_all</span>
                </span>
                
                <div className="pt-12 mb-6">
                  <h3 className="font-extrabold text-2xl text-on-surface mb-1">Package Unboxed!</h3>
                  <p className="text-xs text-green-600 font-bold tracking-widest uppercase mb-4">Impulse Avoided</p>
                  
                  {/* Stats list */}
                  <div className="bg-surface-container-low p-4 rounded-2xl space-y-3 text-left">
                    <div className="flex justify-between items-center text-xs text-on-surface-variant font-medium">
                      <span>Simulated Savings Wallet:</span>
                      <span className="font-extrabold text-sm text-green-600">+${savedAmt.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-on-surface-variant font-medium">
                      <span>Voucher Progress Points:</span>
                      <span className="font-extrabold text-sm text-primary">+100 pts</span>
                    </div>
                    <div className="h-[1px] bg-outline-variant/20 my-1"></div>
                    <p className="text-[10px] text-center text-on-surface-variant italic font-normal leading-relaxed">
                      {"You successfully simulated this purchase. That is real money saved in your bank account!"}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <button 
                    onClick={() => router.push('/dashboard')}
                    className="w-full h-14 bg-primary-container text-white font-bold text-sm rounded-squircle shadow-md active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2 hover:brightness-105"
                  >
                    <span>View Savings Dashboard</span>
                    <span className="material-symbols-outlined text-base">analytics</span>
                  </button>
                  <button 
                    onClick={() => {
                      setUnboxed(false);
                      router.push('/');
                    }}
                    className="w-full h-12 bg-surface-container-low text-on-surface-variant font-bold text-xs rounded-squircle active:scale-95 transition-all cursor-pointer hover:bg-surface-container-high"
                  >
                    Back to Catalog
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
