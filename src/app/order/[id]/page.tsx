'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import DesktopHeader from '@/components/layout/DesktopHeader';
import BottomNavigation from '@/components/layout/BottomNavigation';

export default function OrderTrackingPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const orders = useStore((state) => state.orders);
  const updateOrderStatus = useStore((state) => state.updateOrderStatus);
  const hasHydrated = useStore((state) => state.hasHydrated);

  const order = orders.find((o) => o.id === id);

  const [progress, setProgress] = useState(10);
  const [minutesLeft, setMinutesLeft] = useState(15);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsClient(true), 0);
    return () => clearTimeout(timer);
  }, []);

  // Simulate delivery progress sequentially
  useEffect(() => {
    if (!isClient) return;
    
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        
        const nextProgress = prev + 10;
        
        // Progress to steps mapping
        if (nextProgress >= 100) {
          setMinutesLeft(0);
          setCurrentStep(6); // Delivered
        } else if (nextProgress >= 85) {
          setMinutesLeft(2);
          setCurrentStep(5); // Almost There
        } else if (nextProgress >= 70) {
          setMinutesLeft(5);
          setCurrentStep(4); // Out for Delivery
        } else if (nextProgress >= 55) {
          setMinutesLeft(9);
          setCurrentStep(3); // Rider Assigned
        } else if (nextProgress >= 40) {
          setMinutesLeft(11);
          setCurrentStep(2); // Packed
        } else if (nextProgress >= 25) {
          setMinutesLeft(13);
          setCurrentStep(1); // Preparing
        } else {
          setMinutesLeft(15);
          setCurrentStep(0); // Confirmed
        }
        
        return nextProgress;
      });
    }, 1500); // Progress updates every 1.5 seconds

    return () => clearInterval(interval);
  }, [isClient]);

  // When progress hits 100%, trigger delivery and redirect to delivered screen
  useEffect(() => {
    if (progress >= 100) {
      if (order && order.status !== 'Delivered') {
        updateOrderStatus(id, 'Delivered', 100);
      }
      
      const timeout = setTimeout(() => {
        router.push(`/order/${id}/delivered`);
      }, 1500);
      
      return () => clearTimeout(timeout);
    }
  }, [progress, id, order, router, updateOrderStatus]);

  if (!isClient || !hasHydrated || !order) {
    return (
      <div className="min-h-screen bg-surface flex flex-col justify-center items-center">
        <span className="material-symbols-outlined text-primary text-[48px] animate-spin">sync</span>
      </div>
    );
  }

  const primaryItem = order.items[0];

  const stages = [
    { title: 'Order Confirmed', subtitle: '12:10 PM', icon: 'check', stepIdx: 0 },
    { title: 'Preparing Your Order', subtitle: 'Chef is preparing', icon: 'restaurant', stepIdx: 1 },
    { title: 'Packed', subtitle: 'Quality checked & sealed', icon: 'inventory_2', stepIdx: 2 },
    { title: 'Driver Assigned', subtitle: 'Marcus is on his way', icon: 'person', stepIdx: 3 },
    { title: 'Out for Delivery', subtitle: 'Driver heading to destination', icon: 'delivery_dining', stepIdx: 4 },
    { title: 'Almost There', subtitle: 'Approaching your sector', icon: 'near_me', stepIdx: 5 },
    { title: 'Delivered', subtitle: 'Arrived at destination', icon: 'home', stepIdx: 6 }
  ];

  return (
    <div className="min-h-screen bg-background pb-32 flex flex-col relative">
      {/* Desktop Header */}
      <DesktopHeader />

      {/* Top App Bar (Mobile Only) */}
      <header className="bg-surface flex justify-between items-center px-5 py-4 w-full sticky top-0 z-50 border-b border-surface-container-high/10 md:hidden">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => router.push('/')}
            className="transition-all duration-200 active:scale-95 hover:opacity-80 flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-primary">arrow_back</span>
          </button>
          <h1 className="font-extrabold text-lg text-primary tracking-tight">Order #{id}</h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary">notifications</span>
          <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center overflow-hidden border border-outline-variant/10">
            <Image
              src="/images/avatar.jpg"
              alt="Avatar profile"
              width={40}
              height={40}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-7xl mx-auto px-5 pt-3 w-full">
        {/* Shimmering Progress Bar */}
        <div className="mb-6">
          <div className="relative w-full h-2.5 bg-surface-container rounded-full overflow-hidden mb-2 mt-2">
            <motion.div 
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-secondary-container to-primary-container reward-meter-glow"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
          </div>
          <div className="flex justify-between items-center">
            <p className="font-extrabold text-xs text-primary uppercase tracking-widest">
              {minutesLeft > 0 ? `Arrival in ${minutesLeft} Mins` : 'Driver Arrived!'}
            </p>
            <p className="font-bold text-xs text-on-surface-variant">{Math.round(progress)}% Progress</p>
          </div>
        </div>

        {/* Split layout for Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Left Column: Live Map and Rider details */}
          <div className="space-y-6">
            <section className="bg-surface-container-lowest rounded-[24px] p-5 shadow-[0px_4px_12px_rgba(0,0,0,0.05)] border border-surface-container/25 relative overflow-hidden">
              <div className="flex justify-between items-start mb-5">
                <div>
                  <h2 className="font-bold text-lg text-on-surface mb-1">
                    {progress >= 100 ? 'Driver has arrived!' : 'Almost there!'}
                  </h2>
                  <p className="text-xs text-on-surface-variant">
                    {progress >= 100 ? 'Check your doorstep.' : `Your driver is just ${(3.2 * (1 - progress/100)).toFixed(1)} km away.`}
                  </p>
                </div>
                <div className="bg-primary-container text-white px-4 py-1.5 rounded-full font-bold text-xs">
                  {order.timestamp}
                </div>
              </div>

              {/* Map Preview */}
              <div className="relative w-full h-64 rounded-xl overflow-hidden mb-5 border border-outline-variant/10 shadow-inner">
                <Image
                  src="/images/map_tracking.jpg"
                  alt="Rider tracking map"
                  fill
                  className="object-cover"
                />
                
                {/* Rider Icon Animate */}
                <motion.div 
                  className="absolute bg-primary-container rounded-full flex items-center justify-center text-white status-line-glow p-2.5 z-20 shadow-md"
                  animate={{ 
                    top: `${40 - (progress / 100) * 15}%`, 
                    left: `${35 + (progress / 100) * 45}%`,
                  }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                >
                  <span className="material-symbols-outlined fill-icon text-lg">delivery_dining</span>
                </motion.div>

                {/* Destination Pin */}
                <div className="absolute top-[25%] left-[80%] bg-green-600 text-white p-1.5 rounded-full shadow-md z-10 flex items-center justify-center">
                  <span className="material-symbols-outlined fill-icon text-sm">home</span>
                </div>

                <div className="absolute bottom-3 left-3 glass-card px-3 py-1 rounded-lg flex items-center gap-1">
                  <span className="material-symbols-outlined text-primary text-xs">near_me</span>
                  <span className="font-bold text-[10px] text-on-surface">5th Avenue</span>
                </div>
              </div>

              {/* Delivery Partner info */}
              <div className="flex items-center gap-4 p-4 bg-surface-container-low rounded-xl border border-outline-variant/10">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary-fixed flex-shrink-0">
                  <Image
                    src="/images/delivery_guy.jpg"
                    alt="Rider Portrait"
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm text-on-surface truncate font-sans">Marcus Rodriguez</h3>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="material-symbols-outlined text-secondary-container fill-icon text-xs animate-bounce" style={{ animationDuration: '2s' }}>star</span>
                    <span className="font-semibold text-[10px] text-on-surface-variant">4.9 (2k+ deliveries)</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <a href="tel:123" className="w-9 h-9 rounded-full bg-white flex items-center justify-center border border-outline-variant shadow-sm transition-all active:scale-90 hover:bg-surface-container-low">
                    <span className="material-symbols-outlined text-primary text-base">call</span>
                  </a>
                  <button className="w-9 h-9 rounded-full bg-white flex items-center justify-center border border-outline-variant shadow-sm transition-all active:scale-90 hover:bg-surface-container-low">
                    <span className="material-symbols-outlined text-primary text-base">chat_bubble</span>
                  </button>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Live Status timeline */}
          <div className="space-y-6">
            <section className="bg-surface-container-lowest rounded-[24px] p-5 shadow-[0px_4px_12px_rgba(0,0,0,0.05)] border border-surface-container/25">
              <h3 className="font-bold text-sm text-on-surface uppercase tracking-wider mb-5">Delivery Timeline</h3>
              <div className="space-y-0 pl-1">
                {stages.map((step, idx) => {
                  const isActive = currentStep === step.stepIdx;
                  const isCompleted = currentStep > step.stepIdx;
                  const isDisabled = currentStep < step.stepIdx;

                  return (
                    <div key={idx} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div 
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs z-10 transition-all duration-300 ${
                            isActive 
                              ? 'bg-primary-container status-line-glow animate-bounce' 
                              : isCompleted 
                                ? 'bg-primary' 
                                : 'bg-surface-container-highest text-on-surface-variant'
                          }`}
                        >
                          <span className="material-symbols-outlined text-sm font-semibold">
                            {isCompleted ? 'check' : step.icon}
                          </span>
                        </div>
                        {idx < 6 && (
                          <div 
                            className={`w-0.5 h-12 transition-all duration-500 ${
                              isCompleted ? 'bg-primary' : 'bg-surface-container-highest'
                            }`}
                          />
                        )}
                      </div>
                      <div className="pt-0.5 pb-4">
                        <p className={`font-bold text-sm transition-colors duration-300 ${isDisabled ? 'text-on-surface-variant opacity-60' : isActive ? 'text-primary' : 'text-on-surface'}`}>
                          {step.title}
                        </p>
                        <p className="text-xs text-on-surface-variant opacity-80 mt-0.5">{step.subtitle}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Order Snippet */}
            {primaryItem && (
              <section className="bg-surface-container-lowest rounded-[24px] p-5 flex items-center justify-between border border-surface-container/25 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-white border border-outline-variant/10 flex-shrink-0">
                    <Image
                      src={`/images/${primaryItem.image}`}
                      alt={primaryItem.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-sm text-on-surface truncate max-w-[200px]">{primaryItem.name}</h4>
                    <p className="font-semibold text-[10px] text-on-surface-variant">Qty: {primaryItem.quantity} • ${primaryItem.price}</p>
                  </div>
                </div>
                <button 
                  onClick={() => router.push(`/product/${primaryItem.id}`)}
                  className="text-primary font-bold text-xs uppercase cursor-pointer hover:underline"
                >
                  View Product
                </button>
              </section>
            )}
          </div>

        </div>
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation activeTab="orders" />
    </div>
  );
}
