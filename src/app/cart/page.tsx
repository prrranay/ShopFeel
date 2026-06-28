'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import DesktopHeader from '@/components/layout/DesktopHeader';

export default function CartPage() {
  const router = useRouter();
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [isClient, setIsClient] = useState(false);

  const cart = useStore((state) => state.cart);
  const updateQuantity = useStore((state) => state.updateQuantity);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const hasHydrated = useStore((state) => state.hasHydrated);

  useEffect(() => {
    const timer = setTimeout(() => setIsClient(true), 0);
    return () => clearTimeout(timer);
  }, []);

  const handleApplyPromo = () => {
    if (promoCode.trim().toLowerCase() === 'dopamine' && !promoApplied) {
      setPromoApplied(true);
      setPromoDiscount(15); // 15% discount
      if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate(20);
      }
    } else {
      alert('Try promo code: "DOPAMINE"');
    }
  };

  if (!isClient || !hasHydrated) {
    return (
      <div className="min-h-screen bg-surface flex flex-col justify-center items-center">
        <span className="material-symbols-outlined text-primary text-[48px] animate-spin">sync</span>
      </div>
    );
  }

  // Calculations
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountAmount = promoApplied ? (subtotal * promoDiscount) / 100 : 0;
  const tax = subtotal > 0 ? 12.50 : 0;
  const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 15.00;
  const total = subtotal - discountAmount + tax + shipping;

  // Free shipping progress
  const progressPercent = Math.min((subtotal / 150) * 100, 100);
  const remainingForFreeShipping = Math.max(150 - subtotal, 0);

  return (
    <div className="min-h-screen bg-background pb-36 flex flex-col relative">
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
          <h1 className="font-bold text-xl text-primary tracking-tight">Your Cart</h1>
        </div>
        <span className="font-bold text-xs text-on-surface-variant bg-surface-container px-3 py-1 rounded-full">
          {cart.length} {cart.length === 1 ? 'Item' : 'Items'}
        </span>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl mx-auto px-5 py-6 w-full">
        {cart.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-outline-variant/30 rounded-[32px] bg-surface-container-lowest max-w-md mx-auto p-8 relative overflow-hidden flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary shadow-inner">
              <span className="material-symbols-outlined text-[40px] animate-bounce" style={{ animationDuration: '3s' }}>shopping_cart_off</span>
            </div>
            <h2 className="font-bold text-lg text-on-surface">Your Cart is Empty</h2>
            <p className="text-xs text-on-surface-variant mt-2 max-w-[280px] mx-auto leading-relaxed">
              Explore our curated collections and experience simulated shopping to accumulate reward points and build savings!
            </p>
            <button 
              onClick={() => router.push('/')}
              className="mt-6 px-6 py-3 bg-primary-container text-white rounded-full font-bold text-xs shadow-md active:scale-95 transition-all cursor-pointer hover:brightness-105"
            >
              Browse Catalog
            </button>
          </div>
        ) : (
          /* Split grid for Desktop */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Left 2 Columns: Items list & progress */}
            <div className="lg:col-span-2 space-y-6">
              {/* Free Shipping Alert */}
              <section className="bg-surface-container-lowest rounded-[24px] p-5 shadow-[0px_4px_12px_rgba(0,0,0,0.05)] border border-surface-variant/30">
                <div className="flex justify-between items-center mb-2">
                  <p className="font-bold text-xs text-on-surface">
                    {subtotal >= 150 
                      ? '🎉 You unlocked simulated free shipping!' 
                      : `Add $${remainingForFreeShipping.toFixed(2)} more for simulated free shipping!`
                    }
                  </p>
                  <span className="text-[10px] font-bold text-primary">{Math.round(progressPercent)}%</span>
                </div>
                <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary-container transition-all duration-1000 ease-out" 
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </section>

              {/* Cart Items List */}
              <section className="space-y-4">
                <AnimatePresence>
                  {cart.map((item, index) => (
                    <motion.div 
                      key={`${item.id}-${item.size}-${index}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      className="bg-surface-container-lowest rounded-[24px] p-4 shadow-[0px_4px_12px_rgba(0,0,0,0.05)] flex gap-4 border border-surface-variant/35"
                    >
                      <div className="w-20 h-20 bg-surface-container rounded-xl overflow-hidden relative shrink-0 border border-outline-variant/10">
                        <Image
                          src={`/images/${item.image}`}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-col justify-between flex-grow">
                        <div>
                          <div className="flex justify-between items-start">
                            <h3 className="font-bold text-sm text-on-surface line-clamp-1 max-w-[150px] md:max-w-[300px]">{item.name}</h3>
                            <button 
                              onClick={() => removeFromCart(item.id, item.size)}
                              className="text-outline hover:text-error transition-colors cursor-pointer flex items-center"
                            >
                              <span className="material-symbols-outlined text-[20px]">delete</span>
                            </button>
                          </div>
                          <p className="text-xs text-on-surface-variant mt-0.5">Size: {item.size}</p>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <span className="font-bold text-base text-on-surface">${item.price}</span>
                          <div className="flex items-center bg-surface-container-low rounded-full px-1 py-0.5 border border-outline-variant/30">
                            <button 
                              className="w-7 h-7 flex items-center justify-center text-primary active:scale-90 transition-transform cursor-pointer"
                              onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                            >
                              <span className="material-symbols-outlined text-[16px]">remove</span>
                            </button>
                            <span className="w-6 text-center font-bold text-sm text-on-surface">{item.quantity}</span>
                            <button 
                              className="w-7 h-7 flex items-center justify-center text-primary active:scale-90 transition-transform cursor-pointer"
                              onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                            >
                              <span className="material-symbols-outlined text-[16px]">add</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </section>
            </div>

            {/* Right Column: Checkout Summary & Promo */}
            <div className="space-y-6">
              {/* Promo Code Apply */}
              <section className="bg-surface-container-lowest rounded-[24px] p-5 shadow-[0px_4px_12px_rgba(0,0,0,0.05)] border border-surface-variant/35">
                <h3 className="font-bold text-sm text-on-surface uppercase tracking-wider mb-3">Apply Coupon</h3>
                <div className="relative flex items-center">
                  <input
                    type="text"
                    placeholder="Promo code (e.g. DOPAMINE)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    disabled={promoApplied}
                    className="w-full h-[56px] rounded-squircle bg-surface-container-low border-none shadow-inner pl-5 pr-24 focus:outline-none focus:ring-2 focus:ring-primary transition-all font-normal text-sm disabled:opacity-75"
                  />
                  <button 
                    onClick={handleApplyPromo}
                    disabled={promoApplied}
                    className="absolute right-2 bg-on-surface text-surface px-5 py-2 rounded-[14px] font-semibold text-xs active:scale-95 transition-all cursor-pointer disabled:bg-green-600 disabled:text-white"
                  >
                    {promoApplied ? 'Applied' : 'Apply'}
                  </button>
                </div>
                {promoApplied && (
                  <p className="text-green-600 text-xs font-semibold mt-2 px-2">
                    {"Code \"DOPAMINE\" applied! Saved 15% off your simulated order."}
                  </p>
                )}
              </section>

              {/* Summary Block */}
              <section className="bg-surface-container-lowest rounded-[24px] p-5 shadow-[0px_4px_12px_rgba(0,0,0,0.05)] border border-surface-variant/35 flex flex-col gap-4">
                <h2 className="font-bold text-sm text-on-surface uppercase tracking-wider">Order Summary</h2>
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-center font-medium text-sm text-on-surface-variant">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between items-center font-semibold text-sm text-green-600">
                      <span>Promo Discount (15%)</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center font-medium text-sm text-on-surface-variant">
                    <span>Estimated Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center font-medium text-sm text-on-surface-variant">
                    <span>Simulated Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="h-[1px] bg-outline-variant/15 my-1"></div>
                  <div className="flex justify-between items-center font-extrabold text-base text-on-surface">
                    <span>Total Cost</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center font-bold text-xs text-green-600 bg-green-50 p-3 rounded-xl mt-2 border border-green-200/50">
                    <span>Estimated Money Saved:</span>
                    <span>+${(subtotal - discountAmount).toFixed(2)}</span>
                  </div>
                </div>

                {/* Desktop-only Proceed Button */}
                <button
                  onClick={() => router.push('/checkout')}
                  className="hidden lg:block w-full py-4 bg-primary-container text-white font-bold text-sm rounded-squircle shadow-lg hover:brightness-105 active:scale-95 transition-all cursor-pointer mt-4 animate-pulse"
                >
                  Proceed to Checkout
                </button>
              </section>
            </div>

          </div>
        )}
      </main>

      {/* Bottom Sticky Action Bar (Mobile Only) */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 max-w-md w-full p-5 bg-white/90 backdrop-blur-xl border-t border-outline-variant/15 z-50 lg:hidden">
          <div className="flex justify-between items-center gap-4">
            <div className="text-left">
              <p className="font-semibold text-xs text-on-surface-variant">Total Cost</p>
              <p className="font-extrabold text-xl text-on-surface">${total.toFixed(2)}</p>
            </div>
            <button 
              onClick={() => router.push('/checkout')}
              className="flex-grow h-14 bg-primary-container text-white font-bold text-sm rounded-[18px] shadow-lg active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Checkout</span>
              <span className="material-symbols-outlined text-lg">trending_flat</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
