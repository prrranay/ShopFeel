'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import DopamineBar from '@/components/layout/DopamineBar';
import DesktopHeader from '@/components/layout/DesktopHeader';
import BottomNavigation from '@/components/layout/BottomNavigation';
import CategoryChip from '@/components/product/CategoryChip';
import ProductCard from '@/components/product/ProductCard';
import { PRODUCTS, CATEGORIES } from '@/constants/products';

export default function HomePage() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const cart = useStore((state) => state.cart);
  const hasHydrated = useStore((state) => state.hasHydrated);
  const cartCount = hasHydrated ? cart.reduce((acc, item) => acc + item.quantity, 0) : 0;

  const handleSearchFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.parentElement?.classList.add('scale-[1.015]');
  };

  const handleSearchBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    e.target.parentElement?.classList.remove('scale-[1.015]');
  };

  // Filtered lists for categories / queries
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const artisanTote = PRODUCTS.find((p) => p.id === 'leather-tote');
  const vibePro = PRODUCTS.find((p) => p.id === 'vibe-pro');
  const elixirItem = PRODUCTS.find((p) => p.id === 'lumiere-elixir');

  return (
    <>
      {/* Desktop Top Navbar */}
      <DesktopHeader />

      {/* Mobile Top AppBar */}
      <header className="bg-surface flex justify-between items-center px-5 py-4 w-full sticky top-0 z-50 border-b border-surface-container-high/10 md:hidden">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container border border-outline-variant/10">
            <Image
              src="/images/avatar.jpg"
              alt="Sarah Portrait"
              width={40}
              height={40}
              priority
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <h1 className="font-extrabold text-2xl text-primary tracking-tight">ShopFeel</h1>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => router.push('/cart')}
            className="text-primary hover:opacity-80 transition-all duration-200 active:scale-95 flex items-center justify-center relative cursor-pointer"
          >
            <span className="material-symbols-outlined">shopping_cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-primary-container text-white font-bold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center border border-surface">
                {cartCount}
              </span>
            )}
          </button>
          <button 
            onClick={() => router.push('/profile?tab=notifications')}
            className="text-primary hover:opacity-80 transition-all duration-200 active:scale-95 flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>
      </header>

      {/* Reward/Dopamine Bar */}
      <DopamineBar />

      <main className="pb-32 flex-grow max-w-7xl mx-auto w-full">
        {/* Personalized Greeting Section */}
        <section className="px-5 mt-6 space-y-4">
          <div>
            <h2 className="font-bold text-3xl md:text-4xl text-on-surface leading-tight">Hello, Sarah!</h2>
            <p className="font-semibold text-xs text-green-600 mt-1 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">shield_with_heart</span>
              <span>You resisted 5 impulse purchases this week.</span>
            </p>
          </div>

          {/* Today's Goal Card */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-gradient-to-r from-primary-container/10 to-secondary-container/10 border border-primary-container/20 rounded-[24px] p-5 flex items-center justify-between shadow-[0_2px_8px_rgba(252,128,25,0.03)]"
          >
            <div className="space-y-0.5">
              <span className="text-[9px] uppercase font-extrabold tracking-widest text-primary">Today&apos;s Goal</span>
              <h4 className="font-bold text-sm text-on-surface">Avoid one unnecessary purchase</h4>
              <p className="text-xs text-on-surface-variant">Simulate buying to claim savings.</p>
            </div>
            <div className="bg-primary text-white text-xs font-extrabold px-3.5 py-1.5 rounded-full flex items-center gap-1 shadow-sm shrink-0">
              <span className="material-symbols-outlined text-xs fill-icon animate-pulse">electric_bolt</span>
              <span>+100 XP</span>
            </div>
          </motion.div>
        </section>

        {/* Search Bar */}
        <section className="px-5 mt-5 max-w-xl md:mr-auto">
          <div className="relative group transition-transform duration-300">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-outline">search</span>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={handleSearchFocus}
              onBlur={handleSearchBlur}
              placeholder="Search for products, brands..."
              className="w-full h-[56px] bg-surface-container-lowest border-none rounded-squircle pl-[56px] pr-5 font-normal text-base shadow-[0px_4px_12px_rgba(0,0,0,0.05)] focus:outline-none focus:ring-2 focus:ring-primary-container transition-all"
            />
          </div>
        </section>

        {/* Scrolling Category Chips (Mobile Only) */}
        <section className="mt-5 md:hidden">
          <div className="flex gap-3 overflow-x-auto px-5 hide-scrollbar">
            {CATEGORIES.map((category) => (
              <CategoryChip
                key={category}
                label={category}
                active={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              />
            ))}
          </div>
        </section>

        {/* Bento Category Grid (Desktop Only) */}
        <section className="mt-8 hidden md:block px-5">
          <h3 className="font-bold text-sm text-on-surface uppercase tracking-wider mb-4">Categories</h3>
          <div className="grid grid-cols-6 gap-4">
            {[
              { id: 'All', label: 'All', icon: 'shopping_bag' },
              { id: 'Food', label: 'Food', icon: 'restaurant' },
              { id: 'Fashion', label: 'Fashion', icon: 'apparel' },
              { id: 'Electronics', label: 'Electronics', icon: 'devices' },
              { id: 'Beauty', label: 'Beauty', icon: 'face_3' },
              { id: 'Home', label: 'Home', icon: 'chair' }
            ].map((cat, idx) => (
              <motion.div 
                key={cat.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => setSelectedCategory(cat.id)}
                className={`group cursor-pointer aspect-square rounded-[24px] p-5 flex flex-col items-center justify-center gap-2 transition-all duration-300 active:scale-95 ${
                  selectedCategory === cat.id 
                    ? 'bg-secondary-container/20 text-primary border-2 border-primary' 
                    : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container-low border border-outline-variant/10 shadow-[0_2px_8px_rgba(0,0,0,0.02)]'
                }`}
              >
                <div className="w-14 h-14 bg-surface-container rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform text-primary shrink-0">
                  <span className="material-symbols-outlined text-2xl">{cat.icon}</span>
                </div>
                <span className="font-bold text-xs mt-1">{cat.label}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Today's Picks Section */}
        <section className="mt-8">
          <div className="flex justify-between items-end px-5 mb-4">
            <h3 className="font-bold text-sm text-on-surface uppercase tracking-wider">{"Today's Picks"}</h3>
            <button 
              onClick={() => setSelectedCategory('All')} 
              className="text-primary font-semibold text-xs tracking-wider uppercase hover:underline"
            >
              View All
            </button>
          </div>

          {/* Responsive Bento / Picks Grid */}
          <div className="px-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {selectedCategory === 'All' && searchQuery === '' ? (
              <>
                {artisanTote && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="col-span-2 md:col-span-2"
                  >
                    <ProductCard product={artisanTote} featured={true} />
                  </motion.div>
                )}
                {vibePro && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <ProductCard product={vibePro} />
                  </motion.div>
                )}
                {elixirItem && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                  >
                    <ProductCard product={elixirItem} />
                  </motion.div>
                )}
              </>
            ) : (
              // Filtered list grid
              filteredProducts.length > 0 ? (
                filteredProducts.map((product, idx) => (
                  <motion.div 
                    key={product.id} 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className={product.id === 'leather-tote' ? 'col-span-2' : ''}
                  >
                    <ProductCard product={product} featured={product.id === 'leather-tote'} />
                  </motion.div>
                ))
              ) : (
                <div className="col-span-2 md:col-span-3 lg:col-span-4 py-12 text-center text-on-surface-variant font-medium">
                  No products found matching your criteria.
                </div>
              )
            )}
          </div>
        </section>

        {/* Promotional Banner */}
        <section className="px-5 mt-8">
          <div className="relative w-full h-40 rounded-[24px] overflow-hidden flex items-center shadow-sm border border-outline-variant/10">
            <div className="absolute inset-0 bg-gradient-to-r from-secondary/80 to-transparent z-10"></div>
            <Image
              src="/images/gourmet.jpg"
              alt="Gourmet Food Spread"
              fill
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="relative z-20 px-6 md:px-10 max-w-[70%] md:max-w-[50%]">
              <h4 className="font-bold text-xl md:text-2xl text-white">Gourmet Weekend</h4>
              <p className="text-sm text-white/90 mt-1">20% off all food orders</p>
              <button 
                onClick={() => router.push('/product/aura-stride')} 
                className="mt-4 px-6 py-2.5 bg-white text-secondary font-bold text-xs rounded-full shadow-md active:scale-95 transition-transform cursor-pointer"
              >
                Order Now
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Action Button (FAB) (Mobile Only) */}
      <button 
        onClick={() => router.push('/dashboard')}
        className="fixed bottom-24 right-5 w-14 h-14 bg-primary-container rounded-full shadow-lg flex items-center justify-center text-white active:scale-90 transition-transform z-40 cursor-pointer md:hidden"
      >
        <span className="material-symbols-outlined text-[28px]">qr_code_scanner</span>
      </button>

      {/* Bottom Navigation */}
      <BottomNavigation activeTab="home" />
    </>
  );
}
