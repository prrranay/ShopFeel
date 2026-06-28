'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import DesktopHeader from '@/components/layout/DesktopHeader';

export default function CheckoutPage() {
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState<'securing' | 'authorizing' | 'success'>('securing');
  const [isDone, setIsDone] = useState(false);
  const [isClient, setIsClient] = useState(false);

  const cart = useStore((state) => state.cart);
  const createOrder = useStore((state) => state.createOrder);
  const hasHydrated = useStore((state) => state.hasHydrated);

  useEffect(() => {
    const timer = setTimeout(() => setIsClient(true), 0);
    if (hasHydrated && cart.length === 0 && !isProcessing && !isDone) {
      router.replace('/cart');
    }
    return () => clearTimeout(timer);
  }, [cart, hasHydrated, router, isProcessing, isDone]);

  // Calculations
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal > 0 ? 12.50 : 0;
  const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 15.00;
  const total = subtotal + tax + shipping;

  const handlePlaceOrder = () => {
    if (isProcessing || isDone) return;
    
    setIsProcessing(true);
    setProcessingStep('securing');

    if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(50);
    }

    // Step 1: Securing Connection (0ms - 800ms)
    setTimeout(() => {
      setProcessingStep('authorizing');
      if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate(30);
      }
      
      // Step 2: Authorizing Card (800ms - 1700ms)
      setTimeout(() => {
        setProcessingStep('success');
        if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
          window.navigator.vibrate([10, 50, 10, 50, 150]);
        }
        
        // Step 3: Success Completion (1700ms - 2500ms)
        setTimeout(() => {
          setIsProcessing(false);
          setIsDone(true);
          
          // Create the simulated order inside Zustand
          const orderId = createOrder(
            '402, Sunshine Apartments, 7th Cross, Koramangala, Bengaluru, Karnataka 560034',
            paymentMethod === 'upi' ? 'UPI (Google Pay/PhonePe)' : paymentMethod === 'card' ? 'Credit Card' : 'ShopFeel Wallet'
          );

          router.push(`/order/${orderId}`);
        }, 1200);

      }, 1100);

    }, 800);
  };

  if (!isClient || !hasHydrated || cart.length === 0) {
    return (
      <div className="min-h-screen bg-surface flex flex-col justify-center items-center">
        <span className="material-symbols-outlined text-primary text-[48px] animate-spin">sync</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-36 flex flex-col relative">
      
      {/* Immersive Payment Gateway Processing Modal Overlay */}
      <AnimatePresence>
        {isProcessing && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-[200] flex items-center justify-center p-5"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              className="bg-white rounded-[32px] p-8 w-full max-w-sm text-center shadow-2xl border border-outline-variant/15 flex flex-col items-center space-y-6 overflow-hidden"
            >
              {/* Animated Icon Loader Area */}
              <div className="relative w-28 h-28 flex items-center justify-center">
                {processingStep === 'securing' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="w-24 h-24 rounded-full border-4 border-surface-container-high border-t-primary animate-spin" />
                    <span className="material-symbols-outlined text-[36px] text-primary absolute">shield_lock</span>
                  </motion.div>
                )}

                {processingStep === 'authorizing' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center"
                  >
                    {/* Simulated Card Reader */}
                    <div className="w-16 h-8 bg-on-surface rounded-t-md border-b border-surface/30 relative flex items-center justify-center">
                      <div className="w-10 h-1 bg-green-500 rounded-full animate-pulse" />
                    </div>
                    {/* Sliding Credit Card */}
                    <motion.div 
                      animate={{ y: [-15, 0, -15] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-12 h-8 bg-primary rounded-sm shadow-md mt-1 flex items-center p-1"
                    >
                      <div className="w-3 h-2 bg-yellow-400 rounded-xs" />
                    </motion.div>
                  </motion.div>
                )}

                {processingStep === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1, rotate: [0, -10, 10, 0] }}
                    className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg"
                  >
                    <span className="material-symbols-outlined text-[48px] fill-icon">done</span>
                  </motion.div>
                )}
              </div>

              {/* Status Copywriting */}
              <div className="space-y-1">
                <h3 className="font-extrabold text-lg text-on-surface">
                  {processingStep === 'securing' && 'Securing Connection'}
                  {processingStep === 'authorizing' && 'Authorizing Payment'}
                  {processingStep === 'success' && 'Payment Approved!'}
                </h3>
                <p className="text-xs text-on-surface-variant max-w-[240px] mx-auto leading-relaxed">
                  {processingStep === 'securing' && 'Connecting to secure gateway. Please wait...'}
                  {processingStep === 'authorizing' && 'Verifying payment credentials with your bank...'}
                  {processingStep === 'success' && 'Transaction completed successfully! Preparing invoice...'}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Header */}
      <DesktopHeader />

      {/* Dopamine Bar (Mobile Only) */}
      <div className="sticky top-0 z-[60] w-full bg-surface h-1 md:hidden">
        <div 
          className="h-full bg-gradient-to-r from-secondary-container to-primary-container dopamine-progress-glow transition-all duration-1000 ease-out" 
          style={{ width: '85%' }}
        />
      </div>

      {/* Top App Bar (Mobile Only) */}
      <header className="bg-surface flex justify-between items-center px-5 py-4 w-full sticky top-0 z-50 border-b border-surface-container-high/15 md:hidden">
        <div className="flex items-center gap-3">
          <button 
            className="transition-all duration-200 active:scale-95 text-primary flex items-center justify-center cursor-pointer"
            onClick={() => router.back()}
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-bold text-xl text-primary tracking-tight">Checkout</h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-on-surface-variant font-bold text-[10px] uppercase tracking-wider">Secure</span>
          <span className="material-symbols-outlined text-primary fill-icon text-sm">lock</span>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl mx-auto px-5 py-6 w-full">
        {/* Split Grid for Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Left Column: Address, Map, and Payments */}
          <div className="space-y-6">
            {/* Delivery Address Section */}
            <section className="space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-sm text-on-surface uppercase tracking-wider">Delivery Address</h3>
                <button className="text-primary font-bold text-xs uppercase cursor-pointer hover:underline">Change</button>
              </div>
              <div className="bg-surface-container-lowest rounded-[24px] p-5 shadow-[0px_4px_12px_rgba(0,0,0,0.05)] flex gap-4 items-start border border-surface-container/20">
                <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-on-primary-fixed fill-icon">location_on</span>
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-sm text-on-surface">Home</p>
                  <p className="text-on-surface-variant text-xs leading-relaxed">
                    402, Sunshine Apartments, 7th Cross, Koramangala, Bengaluru, Karnataka 560034
                  </p>
                </div>
              </div>
              
              {/* Map Preview */}
              <div className="w-full h-44 rounded-[24px] overflow-hidden relative group cursor-pointer shadow-sm border border-outline-variant/10">
                <div className="absolute inset-0 bg-black/5 z-10"></div>
                <Image
                  src="/images/map_checkout.jpg"
                  alt="Bengaluru Location Map"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div className="bg-primary text-white p-2 rounded-full shadow-lg animate-bounce flex items-center justify-center">
                    <span className="material-symbols-outlined fill-icon text-lg">location_on</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Payment Methods Section */}
            <section className="space-y-3">
              <h3 className="font-bold text-sm text-on-surface uppercase tracking-wider">Payment Methods</h3>
              <div className="space-y-3">
                {/* UPI */}
                <div className="relative group cursor-pointer">
                  <input
                    type="radio"
                    id="upi"
                    name="payment"
                    checked={paymentMethod === 'upi'}
                    onChange={() => setPaymentMethod('upi')}
                    className="peer hidden"
                  />
                  <label 
                    htmlFor="upi"
                    className="flex items-center justify-between p-4 rounded-[24px] border-2 bg-surface-container-lowest transition-all duration-300 cursor-pointer border-transparent peer-checked:border-primary peer-checked:bg-primary-container/10 shadow-[0px_4px_12px_rgba(0,0,0,0.03)] border-outline-variant/10"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined font-bold">account_balance_wallet</span>
                      </div>
                      <div>
                        <p className="font-bold text-sm text-on-surface">UPI</p>
                        <p className="text-primary font-semibold text-[10px]">Google Pay, PhonePe, Paytm</p>
                      </div>
                    </div>
                    <div className="w-5 h-5 rounded-full border-2 border-outline flex items-center justify-center peer-checked:border-primary">
                      <div className={`w-2.5 h-2.5 rounded-full bg-primary transition-opacity ${paymentMethod === 'upi' ? 'opacity-100' : 'opacity-0'}`}></div>
                    </div>
                  </label>
                </div>

                {/* Credit Card */}
                <div className="relative group cursor-pointer">
                  <input
                    type="radio"
                    id="card"
                    name="payment"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="peer hidden"
                  />
                  <label 
                    htmlFor="card"
                    className="flex items-center justify-between p-4 rounded-[24px] border-2 bg-surface-container-lowest transition-all duration-300 cursor-pointer border-transparent peer-checked:border-primary peer-checked:bg-primary-container/10 shadow-[0px_4px_12px_rgba(0,0,0,0.03)] border-outline-variant/10"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
                        <span className="material-symbols-outlined">credit_card</span>
                      </div>
                      <div>
                        <p className="font-bold text-sm text-on-surface">Credit / Debit Card</p>
                        <p className="text-on-surface-variant font-semibold text-[10px]">Visa, Mastercard, AMEX</p>
                      </div>
                    </div>
                    <div className="w-5 h-5 rounded-full border-2 border-outline flex items-center justify-center peer-checked:border-primary">
                      <div className={`w-2.5 h-2.5 rounded-full bg-primary transition-opacity ${paymentMethod === 'card' ? 'opacity-100' : 'opacity-0'}`}></div>
                    </div>
                  </label>
                </div>

                {/* Wallet */}
                <div className="relative group cursor-pointer">
                  <input
                    type="radio"
                    id="wallet"
                    name="payment"
                    checked={paymentMethod === 'wallet'}
                    onChange={() => setPaymentMethod('wallet')}
                    className="peer hidden"
                  />
                  <label 
                    htmlFor="wallet"
                    className="flex items-center justify-between p-4 rounded-[24px] border-2 bg-surface-container-lowest transition-all duration-300 cursor-pointer border-transparent peer-checked:border-primary peer-checked:bg-primary-container/10 shadow-[0px_4px_12px_rgba(0,0,0,0.03)] border-outline-variant/10"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
                        <span className="material-symbols-outlined">savings</span>
                      </div>
                      <div>
                        <p className="font-bold text-sm text-on-surface">ShopFeel Wallet</p>
                        <p className="text-on-surface-variant font-semibold text-[10px]">Balance: $120.00</p>
                      </div>
                    </div>
                    <div className="w-5 h-5 rounded-full border-2 border-outline flex items-center justify-center peer-checked:border-primary">
                      <div className={`w-2.5 h-2.5 rounded-full bg-primary transition-opacity ${paymentMethod === 'wallet' ? 'opacity-100' : 'opacity-0'}`}></div>
                    </div>
                  </label>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Order Summary & Place Order */}
          <div className="space-y-6">
            {/* Order Summary Card */}
            <section className="bg-surface-container-lowest rounded-[24px] p-5 shadow-[0px_4px_12px_rgba(0,0,0,0.05)] border border-surface-container/20">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-sm text-on-surface uppercase tracking-wider">Order Summary</h2>
                <span className="text-primary font-bold text-sm">{cart.length} {cart.length === 1 ? 'Item' : 'Items'}</span>
              </div>

              {/* Cart thumbnails scroll */}
              <div className="flex gap-3 mb-4 overflow-x-auto hide-scrollbar">
                {cart.map((item, index) => (
                  <div 
                    key={`${item.id}-${index}`}
                    className="w-16 h-16 rounded-xl bg-surface-container overflow-hidden border border-outline-variant/10 relative flex-shrink-0"
                  >
                    <Image
                      src={`/images/${item.image}`}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-surface-variant/20 flex justify-between items-center">
                <span className="text-on-surface-variant text-sm font-medium">Total Amount</span>
                <span className="text-on-surface font-bold text-lg">${total.toFixed(2)}</span>
              </div>

              {/* Desktop-only Place Order CTA */}
              <button 
                onClick={handlePlaceOrder}
                className="hidden lg:flex w-full py-4 rounded-[18px] font-bold text-sm bg-primary-container text-white hover:brightness-105 active:scale-[0.98] transition-all duration-300 items-center justify-center gap-2 shadow-lg cursor-pointer mt-6"
              >
                <span>Place Order</span>
                <span className="material-symbols-outlined text-lg">trending_flat</span>
              </button>
            </section>
          </div>

        </div>
      </main>

      {/* Bottom Sticky Action Bar (Mobile Only) */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 max-w-md w-full p-5 bg-white/95 backdrop-blur-xl border-t border-surface-variant/20 z-50 lg:hidden">
        <button 
          onClick={handlePlaceOrder}
          className="w-full py-4 rounded-[18px] font-bold text-sm bg-primary-container text-white hover:shadow-lg active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Place Order</span>
          <span className="material-symbols-outlined text-lg">trending_flat</span>
        </button>
      </div>
    </div>
  );
}
