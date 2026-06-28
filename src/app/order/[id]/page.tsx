'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter, useParams } from 'next/navigation';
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

  const [progress, setProgress] = useState(65);
  const [minutesLeft, setMinutesLeft] = useState(12);
  const [currentStep, setCurrentStep] = useState<number>(4); // 0-indexed, 4 is "On the Way"
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsClient(true), 0);
    return () => clearTimeout(timer);
  }, []);

  // Simulate rider progress in real time
  useEffect(() => {
    if (!isClient) return;
    
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        
        const nextProgress = prev + 5;
        
        // Update minutes remaining
        if (nextProgress >= 95) {
          setMinutesLeft(0);
          setCurrentStep(5); // Delivered
        } else if (nextProgress >= 85) {
          setMinutesLeft(2);
        } else if (nextProgress >= 75) {
          setMinutesLeft(6);
        }
        
        return nextProgress;
      });
    }, 1500); // Progress updates every 1.5 seconds

    return () => clearInterval(interval);
  }, [isClient]);

  // When progress hits 100%, trigger delivery and redirect to unboxing screen
  useEffect(() => {
    if (progress >= 100) {
      if (order && order.status !== 'Delivered') {
        updateOrderStatus(id, 'Delivered', 100);
      }
      
      const timeout = setTimeout(() => {
        router.push(`/order/${id}/delivered`);
      }, 1500); // Wait 1.5 seconds for visual feedback, then unbox
      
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

  // Get first product for display snippet
  const primaryItem = order.items[0];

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
        {/* Shimmering Dopamine Progress Bar */}
        <div className="mb-6">
          <div className="relative w-full h-2.5 bg-surface-container rounded-full overflow-hidden mb-2 mt-2">
            <div 
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-secondary-container to-primary-container reward-meter-glow transition-all duration-1000 ease-out"
              style={{ width: `${progress}%` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
          </div>
          <div className="flex justify-between items-center">
            <p className="font-extrabold text-xs text-primary uppercase tracking-widest">
              {minutesLeft > 0 ? `Arrival in ${minutesLeft} Mins` : 'Rider Arrived!'}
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
                    {progress >= 100 ? 'Rider has arrived!' : 'Almost there!'}
                  </h2>
                  <p className="text-xs text-on-surface-variant">
                    {progress >= 100 ? 'Check your doorstep.' : `Your rider is just ${(2.4 * (1 - (progress - 65)/35)).toFixed(1)} km away.`}
                  </p>
                </div>
                <div className="bg-primary-container text-white px-4 py-1.5 rounded-full font-bold text-xs animate-pulse">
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
                <div 
                  className="absolute bg-primary-container rounded-full flex items-center justify-center text-white status-line-glow p-2 transition-all duration-1000"
                  style={{ 
                    top: `${45 - (progress - 65) * 0.4}%`, 
                    left: `${45 + (progress - 65) * 0.5}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <span className="material-symbols-outlined fill-icon text-lg">delivery_dining</span>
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
                  <h3 className="font-bold text-sm text-on-surface truncate">Marcus Rodriguez</h3>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="material-symbols-outlined text-secondary-container fill-icon text-xs">star</span>
                    <span className="font-semibold text-[10px] text-on-surface-variant">4.9 (2k+ deliveries)</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <a href="tel:123" className="w-9 h-9 rounded-full bg-white flex items-center justify-center border border-outline-variant shadow-sm transition-all active:scale-90">
                    <span className="material-symbols-outlined text-primary text-base">call</span>
                  </a>
                  <button className="w-9 h-9 rounded-full bg-white flex items-center justify-center border border-outline-variant shadow-sm transition-all active:scale-90">
                    <span className="material-symbols-outlined text-primary text-base">chat_bubble</span>
                  </button>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Live Status timeline */}
          <div className="space-y-6">
            <section className="bg-surface-container-lowest rounded-[24px] p-5 shadow-[0px_4px_12px_rgba(0,0,0,0.05)] border border-surface-container/25">
              <h3 className="font-bold text-sm text-on-surface uppercase tracking-wider mb-5">Live Status</h3>
              <div className="space-y-0 pl-1">
                {[
                  { title: 'Order Confirmed', subtitle: '12:10 PM', icon: 'check', done: true },
                  { title: 'Preparing', subtitle: '12:15 PM', icon: 'check', done: true },
                  { title: 'Packed', subtitle: '12:30 PM', icon: 'check', done: true },
                  { title: 'Rider Assigned', subtitle: 'Marcus is on his way', icon: 'check', done: true },
                  { title: 'On the Way', subtitle: minutesLeft > 0 ? `Estimated arrival in ${minutesLeft} mins` : 'Arrived at location', icon: 'delivery_dining', done: true, active: currentStep === 4 },
                  { title: 'Delivered', subtitle: 'Wait for the doorbell!', icon: 'home', done: currentStep >= 5, disabled: currentStep < 5 }
                ].map((step, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div 
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs z-10 ${
                          step.active 
                            ? 'bg-primary-container status-line-glow animate-bounce' 
                            : step.disabled 
                              ? 'bg-surface-container-highest text-on-surface-variant' 
                              : 'bg-primary'
                        }`}
                      >
                        <span className="material-symbols-outlined text-sm font-semibold">{step.icon === 'check' ? 'check' : step.icon}</span>
                      </div>
                      {idx < 5 && (
                        <div 
                          className={`w-0.5 h-12 ${
                            idx < currentStep ? 'bg-primary' : 'bg-surface-container-highest'
                          }`}
                        />
                      )}
                    </div>
                    <div className="pt-0.5 pb-4">
                      <p className={`font-bold text-sm ${step.disabled ? 'text-on-surface-variant opacity-60' : step.active ? 'text-primary' : 'text-on-surface'}`}>
                        {step.title}
                      </p>
                      <p className="text-xs text-on-surface-variant opacity-80 mt-0.5">{step.subtitle}</p>
                    </div>
                  </div>
                ))}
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
