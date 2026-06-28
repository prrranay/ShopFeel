'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { useStore } from '@/store/useStore';
import BottomNavigation from '@/components/layout/BottomNavigation';
import DopamineBar from '@/components/layout/DopamineBar';
import DesktopHeader from '@/components/layout/DesktopHeader';

function ProfileContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') || 'history';
  
  const [activeTab, setActiveTab] = useState<'history' | 'notifications' | 'settings'>(
    initialTab === 'notifications' 
      ? 'notifications' 
      : initialTab === 'settings' 
        ? 'settings' 
        : 'history'
  );
  
  const [isClient, setIsClient] = useState(false);

  const orders = useStore((state) => state.orders);
  const savedAmount = useStore((state) => state.savedAmount);
  const points = useStore((state) => state.points);
  const level = useStore((state) => state.level);
  const streak = useStore((state) => state.streak);
  const clearCart = useStore((state) => state.clearCart);
  const hasHydrated = useStore((state) => state.hasHydrated);

  useEffect(() => {
    const timer = setTimeout(() => setIsClient(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      if (initialTab === 'notifications') setActiveTab('notifications');
      else if (initialTab === 'settings') setActiveTab('settings');
      else setActiveTab('history');
    }, 0);
    return () => clearTimeout(t);
  }, [initialTab]);

  const handleReset = () => {
    if (confirm('Are you sure you want to reset the simulator? This will clear your order history and reset savings to $8,430.')) {
      localStorage.clear();
      window.location.href = '/';
    }
  };

  if (!isClient || !hasHydrated) {
    return (
      <div className="min-h-screen bg-surface flex flex-col justify-center items-center">
        <span className="material-symbols-outlined text-primary text-[48px] animate-spin">sync</span>
      </div>
    );
  }

  // Pre-compiled mock notifications
  const mockNotifications = [
    {
      id: 1,
      title: 'Dopamine Burst! ⚡',
      body: 'You successfully simulated saving money on your last checkout. Total savings updated!',
      time: 'Just now',
      unread: true,
      icon: 'electric_bolt'
    },
    {
      id: 2,
      title: 'Badge Unlocked! 🏆',
      body: 'Congratulations! You unlocked the "Impulse Conqueror" badge for bypassing 3 checkout triggers.',
      time: '1 hour ago',
      unread: false,
      icon: 'workspace_premium'
    },
    {
      id: 3,
      title: 'Wallet Safety Shield Active 🛡️',
      body: 'ShopFeel simulated checkouts have protected your credit card details. Keep saving!',
      time: 'Yesterday',
      unread: false,
      icon: 'verified_user'
    }
  ];

  // XP progress calculation
  const progressPercent = Math.min((points / 1000) * 100, 100);

  return (
    <div className="min-h-screen bg-background pb-32 flex flex-col relative">
      {/* Desktop Header */}
      <DesktopHeader />

      {/* Dopamine Bar */}
      <DopamineBar />

      {/* Main Responsive Grid Layout */}
      <main className="max-w-7xl mx-auto px-5 py-6 w-full flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Column 1: Profile card & Left Sidebar Tabs selector */}
          <div className="space-y-6">
            {/* Profile Header Card */}
            <section className="bg-surface-container-lowest rounded-[32px] p-6 shadow-[0px_4px_12px_rgba(0,0,0,0.05)] border border-surface-container/20 flex flex-col items-center text-center">
              <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-primary-container shadow-md">
                <Image
                  src="/images/avatar.jpg"
                  alt="Sarah profile picture"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
              <h2 className="font-bold text-xl text-on-surface mt-3">Sarah Jenkins</h2>
              <p className="text-xs text-on-surface-variant font-medium mt-0.5">Level {level} Collector</p>
              
              {/* XP Progress Bar */}
              <div className="w-full mt-4 space-y-1.5">
                <div className="flex justify-between text-[10px] text-on-surface-variant font-bold">
                  <span>VOUCHER PROGRESS</span>
                  <span>{points}/1000 XP</span>
                </div>
                <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-primary transition-all duration-1000 ease-out" style={{ width: `${progressPercent}%` }} />
                </div>
              </div>
              
              {/* Mini Stats Grid */}
              <div className="mt-6 flex gap-6 text-center w-full justify-center border-t border-outline-variant/10 pt-4">
                <div>
                  <p className="text-lg font-extrabold text-primary">${savedAmount.toLocaleString()}</p>
                  <p className="text-[9px] text-on-surface-variant font-bold uppercase tracking-wider">Saved Balance</p>
                </div>
                <div className="w-[1px] bg-outline-variant/20"></div>
                <div>
                  <p className="text-lg font-extrabold text-secondary">{orders.length}</p>
                  <p className="text-[9px] text-on-surface-variant font-bold uppercase tracking-wider">Unboxed Wins</p>
                </div>
                <div className="w-[1px] bg-outline-variant/20"></div>
                <div>
                  <p className="text-lg font-extrabold text-[#E25822]">{streak}d</p>
                  <p className="text-[9px] text-on-surface-variant font-bold uppercase tracking-wider">Active Streak</p>
                </div>
              </div>
            </section>

            {/* Mobile Tabs selector (pills) */}
            <section className="block lg:hidden">
              <div className="flex bg-surface-container rounded-full p-1 border border-outline-variant/10">
                {(['history', 'notifications', 'settings'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-2.5 rounded-full font-bold text-xs transition-all duration-200 cursor-pointer ${
                      activeTab === tab
                        ? 'bg-white text-primary shadow-sm'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {tab === 'history' ? 'History' : tab === 'notifications' ? 'Alerts' : 'Settings'}
                  </button>
                ))}
              </div>
            </section>

            {/* Desktop Sidebar Selector (List selector) */}
            <section className="hidden lg:block bg-surface-container-lowest rounded-[24px] p-4 border border-outline-variant/15 shadow-sm space-y-1">
              {([
                { id: 'history', label: 'Unboxing History', icon: 'history' },
                { id: 'notifications', label: 'Alerts & Messages', icon: 'notifications' },
                { id: 'settings', label: 'Developer Settings', icon: 'settings' }
              ] as const).map((tab) => (
                <div
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${
                    activeTab === tab.id
                      ? 'bg-primary-container/10 text-primary font-bold border-l-4 border-primary'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">{tab.icon}</span>
                  <span className="text-xs font-semibold">{tab.label}</span>
                </div>
              ))}
            </section>
          </div>

          {/* Right Column: Panel Details (spanning 2 columns on desktop) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Active Tab Panel: History */}
            {activeTab === 'history' && (
              <section className="space-y-4">
                <h3 className="font-bold text-sm text-on-surface uppercase tracking-wider px-1">Simulation History</h3>
                
                {/* Stats Bento Block */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-surface-container-lowest p-4 rounded-2xl border border-outline-variant/10 shadow-xs">
                    <span className="text-[9px] font-extrabold uppercase text-on-surface-variant tracking-wider block">Favorite Category</span>
                    <span className="font-bold text-base text-primary mt-1 block">Fashion</span>
                  </div>
                  <div className="bg-surface-container-lowest p-4 rounded-2xl border border-outline-variant/10 shadow-xs">
                    <span className="text-[9px] font-extrabold uppercase text-on-surface-variant tracking-wider block">Streaks multiplier</span>
                    <span className="font-bold text-base text-secondary mt-1 block">1.5x Multiplier</span>
                  </div>
                </div>

                {orders.length === 0 ? (
                  <div className="text-center py-12 bg-surface-container-lowest rounded-[24px] border border-outline-variant/15 p-5">
                    <span className="material-symbols-outlined text-outline text-[40px] mb-2">worksheets</span>
                    <p className="text-xs text-on-surface-variant font-medium">No simulated checkouts completed yet.</p>
                  </div>
                ) : (
                  orders.slice().reverse().map((ord) => {
                    const price = ord.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
                    return (
                      <div 
                        key={ord.id} 
                        onClick={() => router.push(`/order/${ord.id}`)}
                        className="bg-surface-container-lowest rounded-[24px] p-4 shadow-[0px_4px_12px_rgba(0,0,0,0.03)] border border-surface-container/20 flex justify-between items-center cursor-pointer hover:bg-surface-container-low/20 transition-all active:scale-[0.99]"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-surface-container rounded-xl overflow-hidden relative shrink-0">
                            {ord.items[0] && (
                              <Image
                                src={`/images/${ord.items[0].image}`}
                                alt="Product thumbnail"
                                fill
                                className="object-cover"
                              />
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-sm text-on-surface truncate max-w-[150px] md:max-w-[300px]">
                              {ord.items[0]?.name || 'Simulated Order'}
                            </p>
                            <p className="text-[10px] text-on-surface-variant font-semibold mt-0.5">
                              {ord.items.length > 1 ? `+${ord.items.length - 1} other items • ` : ''}Order #{ord.id}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-extrabold text-sm text-primary">${price.toFixed(2)}</p>
                          <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full font-bold text-[9px] bg-green-50 text-green-700 border border-green-200/40">
                            {ord.unboxed ? 'Unboxed' : 'Delivered'}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </section>
            )}

            {/* Active Tab Panel: Alerts */}
            {activeTab === 'notifications' && (
              <section className="space-y-4">
                <h3 className="font-bold text-sm text-on-surface uppercase tracking-wider px-1">Alerts</h3>
                <div className="space-y-3">
                  {mockNotifications.map((notif) => (
                    <div 
                      key={notif.id}
                      className={`bg-surface-container-lowest rounded-[24px] p-5 shadow-sm border border-surface-container/20 flex gap-4 items-start ${
                        notif.unread ? 'border-l-4 border-l-primary' : ''
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center shrink-0 text-primary">
                        <span className="material-symbols-outlined text-lg">{notif.icon}</span>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between items-center gap-4">
                          <h4 className="font-bold text-sm text-on-surface">{notif.title}</h4>
                          <span className="text-[9px] font-medium text-on-surface-variant">{notif.time}</span>
                        </div>
                        <p className="text-xs text-on-surface-variant leading-relaxed">{notif.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Active Tab Panel: Settings */}
            {activeTab === 'settings' && (
              <section className="space-y-4">
                <h3 className="font-bold text-sm text-on-surface uppercase tracking-wider px-1">Developer Controls</h3>
                
                <div className="bg-surface-container-lowest rounded-[32px] border border-outline-variant/15 shadow-sm overflow-hidden divide-y divide-outline-variant/10">
                  {/* Reset Engine */}
                  <div 
                    onClick={handleReset}
                    className="p-4 flex justify-between items-center cursor-pointer hover:bg-surface-container-low transition-colors"
                  >
                    <div className="flex items-center gap-3 text-error">
                      <span className="material-symbols-outlined">restart_alt</span>
                      <span className="font-bold text-xs">Reset Simulator Data</span>
                    </div>
                    <span className="material-symbols-outlined text-xs">arrow_forward_ios</span>
                  </div>

                  {/* App Version */}
                  <div className="p-4 flex justify-between items-center">
                    <div className="flex items-center gap-3 text-on-surface">
                      <span className="material-symbols-outlined">developer_mode</span>
                      <span className="font-semibold text-xs">ShopFeel Engine Version</span>
                    </div>
                    <span className="font-bold text-xs text-on-surface">1.0.0-pwa</span>
                  </div>

                  {/* Clean Cart */}
                  <div 
                    onClick={() => {
                      clearCart();
                      alert('Cart cleared.');
                    }}
                    className="p-4 flex justify-between items-center cursor-pointer hover:bg-surface-container-low transition-colors"
                  >
                    <div className="flex items-center gap-3 text-on-surface">
                      <span className="material-symbols-outlined">delete_sweep</span>
                      <span className="font-semibold text-xs">Clear Pending Cart</span>
                    </div>
                    <span className="material-symbols-outlined text-xs">arrow_forward_ios</span>
                  </div>
                </div>
              </section>
            )}

          </div>

        </div>
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation activeTab="profile" />
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-surface flex flex-col justify-center items-center">
        <span className="material-symbols-outlined text-primary text-[48px] animate-spin">sync</span>
      </div>
    }>
      <ProfileContent />
    </Suspense>
  );
}
