'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import ConfettiEffect from '@/components/ui/ConfettiEffect';
import DesktopHeader from '@/components/layout/DesktopHeader';
import { PRODUCTS } from '@/constants/products';

export default function ProductDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  
  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  
  // Determine if size selector is needed (e.g., sneaker)
  const isShoe = product.id === 'aura-stride';
  
  const [activeImage, setActiveImage] = useState(product.gallery[0] || product.image);
  const [selectedSize, setSelectedSize] = useState('10');
  const [isAdding, setIsAdding] = useState(false);
  const [confettiActive, setConfettiActive] = useState(false);
  const [isClient, setIsClient] = useState(false);

  const addToCart = useStore((state) => state.addToCart);
  const toggleFavorite = useStore((state) => state.toggleFavorite);
  const isFavorite = useStore((state) => state.isFavorite);
  const addPoints = useStore((state) => state.addPoints);
  const cart = useStore((state) => state.cart);
  const hasHydrated = useStore((state) => state.hasHydrated);

  const fav = hasHydrated ? isFavorite(product.id) : false;
  const isInCart = hasHydrated && cart.some((item) => item.id === product.id);
  const cartCount = hasHydrated ? cart.reduce((acc, item) => acc + item.quantity, 0) : 0;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsClient(true);
      // Reset active image if product changes
      setActiveImage(product.gallery[0] || product.image);
    }, 0);
    return () => clearTimeout(timer);
  }, [product]);

  // Dynamic products recommendation
  const recommendedLarge = PRODUCTS.find((p) => p.id === 'urban-backpack') || PRODUCTS[4];
  const recommendedSmall1 = PRODUCTS.find((p) => p.id === 'socks') || PRODUCTS[7];
  const recommendedSmall2 = PRODUCTS.find((p) => p.id === 'care-kit') || PRODUCTS[8];

  const handleAddToCart = () => {
    if (isAdding) return;
    
    setIsAdding(true);
    setConfettiActive(true);
    
    // Add to Zustand Cart
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      size: isShoe ? selectedSize : 'One Size',
      image: product.image,
      category: product.category,
      description: product.description,
    });

    // Add dopamine points!
    addPoints(50);

    if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate([20, 50, 20]);
    }

    setTimeout(() => {
      setConfettiActive(false);
    }, 2000);

    setTimeout(() => {
      setIsAdding(false);
    }, 2500);
  };

  const handleButtonClick = () => {
    if (isInCart) {
      router.push('/cart');
    } else {
      handleAddToCart();
    }
  };

  const handleFavoriteClick = () => {
    if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(15);
    }
    toggleFavorite(product.id);
  };

  return (
    <div className="min-h-screen pb-36 bg-background relative">
      {/* Confetti Explosion Layer */}
      <ConfettiEffect active={confettiActive} />

      {/* Desktop Top Navbar */}
      <DesktopHeader />

      {/* Dopamine Meter */}
      <div className="fixed top-0 left-0 max-w-[390px] w-full h-1 z-[60] bg-surface-container md:hidden">
        <div 
          className="h-full dopamine-progress transition-all duration-1000 ease-out" 
          style={{ width: isClient && hasHydrated ? `${(useStore.getState().points / 1000) * 100}%` : '75%' }}
        />
      </div>

      {/* Sticky Top Nav (Mobile Only) */}
      <nav className="flex justify-between items-center px-5 py-4 w-full sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-surface-container-high/20 md:hidden">
        <button 
          className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-lowest shadow-sm hover:opacity-80 transition-all active:scale-95 cursor-pointer" 
          onClick={() => router.back()}
        >
          <span className="material-symbols-outlined text-on-surface">arrow_back</span>
        </button>
        <h1 className="font-extrabold text-2xl text-primary tracking-tight">ShopFeel</h1>
        <div className="flex gap-2">
          <button 
            onClick={() => router.push('/cart')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-lowest shadow-sm hover:opacity-80 transition-all active:scale-95 cursor-pointer relative"
          >
            <span className="material-symbols-outlined text-on-surface text-base">shopping_cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary-container text-white font-bold text-[8px] w-4 h-4 rounded-full flex items-center justify-center border border-surface">
                {cartCount}
              </span>
            )}
          </button>
          <button 
            onClick={handleFavoriteClick}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-lowest shadow-sm hover:opacity-80 transition-all active:scale-95 cursor-pointer"
          >
            <span className={`material-symbols-outlined text-on-surface ${fav ? 'fill-icon text-primary-container' : ''}`}>
              favorite
            </span>
          </button>
        </div>
      </nav>

      {/* Main Section */}
      <main className="px-5 mt-4 max-w-7xl mx-auto w-full">
        {/* Split Grid for Desktop layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Column 1: Image Gallery */}
          <div>
            {/* Hero Image Card */}
            <section className="relative w-full aspect-square rounded-[32px] overflow-hidden bg-surface-container shadow-md">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImage}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full relative"
                >
                  <Image
                    src={`/images/${activeImage}`}
                    alt={product.name}
                    fill
                    priority
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-sm z-10">
                <span className="material-symbols-outlined text-[#FFD700] text-sm fill-icon">star</span>
                <span className="font-bold text-xs text-on-surface">{product.rating} ({product.reviewsCount})</span>
              </div>
            </section>

            {/* Horizontal Gallery */}
            {product.gallery.length > 1 && (
              <section className="flex gap-3 mt-4 overflow-x-auto hide-scrollbar snap-x">
                {product.gallery.map((img, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveImage(img)}
                    className={`flex-shrink-0 w-20 h-20 rounded-2xl overflow-hidden snap-start cursor-pointer border-2 transition-all ${
                      activeImage === img
                        ? 'border-primary-container scale-95 opacity-100'
                        : 'border-outline-variant/30 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={`/images/${img}`}
                      alt={`${product.name} thumb ${idx}`}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                ))}
              </section>
            )}
          </div>

          {/* Column 2: Product Info & Actions */}
          <div className="flex flex-col justify-between space-y-6">
            <section className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  {product.tag && (
                    <span className="font-bold text-[10px] text-primary uppercase tracking-widest">
                      {product.tag}
                    </span>
                  )}
                  <h2 className="font-bold text-2xl lg:text-3xl text-on-surface mt-1">{product.name}</h2>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider block leading-none mb-1">Potential Saving</span>
                  <span className="font-extrabold text-2xl text-primary">${product.price.toFixed(2)}</span>
                </div>
              </div>

              {/* Info Badges */}
              <div className="bg-surface-container-low p-4 rounded-2xl space-y-3">
                <div className="flex items-center gap-3 text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary">local_shipping</span>
                  <span className="text-xs font-medium">
                    Express Delivery: <span className="font-bold text-on-surface">{product.expressDelivery}</span>
                  </span>
                </div>
                <div className="flex items-center gap-3 text-on-surface-variant">
                  <span className="material-symbols-outlined text-secondary">verified</span>
                  <span className="text-xs font-semibold text-on-surface">ShopFeel Authenticity Guaranteed</span>
                </div>
              </div>

              <p className="text-on-surface-variant text-sm leading-relaxed">
                {product.description}
              </p>

              {/* Size Selector */}
              {isShoe && (
                <div className="pt-2">
                  <h3 className="font-semibold text-sm mb-3 text-on-surface">Select Size</h3>
                  <div className="flex flex-wrap gap-3">
                    {['7', '8', '9', '10', '11'].map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 rounded-xl font-bold text-xs flex items-center justify-center transition-all cursor-pointer ${
                          selectedSize === size
                            ? 'bg-primary-container text-white shadow-sm'
                            : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high border border-outline-variant/10'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Desktop-only Add to Cart / Checkout Actions */}
            <section className="hidden lg:block pt-6 border-t border-surface-container-high/30">
              <div className="flex items-center justify-between mb-4">
                <span className="font-bold text-sm text-on-surface-variant">Total Potential Saving</span>
                <span className="font-extrabold text-2xl text-on-surface">${product.price.toFixed(2)}</span>
              </div>
              <div className="flex gap-4 items-center">
                <button
                  onClick={handleFavoriteClick}
                  className={`w-14 h-14 rounded-squircle flex items-center justify-center border transition-all cursor-pointer ${
                    fav 
                      ? 'bg-primary-container/10 border-primary-container text-primary-container' 
                      : 'bg-surface border-outline-variant/35 text-on-surface-variant hover:bg-surface-container-low'
                  }`}
                >
                  <span className={`material-symbols-outlined ${fav ? 'fill-icon' : ''}`}>favorite</span>
                </button>
                <div className="flex-grow flex flex-col items-center">
                  <button 
                    onClick={handleButtonClick}
                    className={`w-full h-14 rounded-squircle font-bold flex items-center justify-center gap-2 shadow-lg transition-all duration-300 cursor-pointer ${
                      isAdding 
                        ? 'bg-green-600 text-white' 
                        : isInCart
                          ? 'bg-tertiary text-white hover:brightness-110 dopamine-progress-glow'
                          : 'bg-primary-container text-white hover:brightness-110 dopamine-progress-glow'
                    }`}
                  >
                    <span className="material-symbols-outlined">
                      {isAdding ? 'check_circle' : isInCart ? 'shopping_bag' : 'shopping_cart'}
                    </span>
                    <span>{isAdding ? 'EXPERIENCING...' : isInCart ? 'GO TO CART' : 'EXPERIENCE SHOPPING'}</span>
                  </button>
                  <span className="text-[10px] text-on-surface-variant font-semibold mt-1.5 opacity-70">Add item - No payment required</span>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Recommended Products */}
        <section className="pt-8 mt-10 border-t border-surface-container-high/30">
          <h3 className="font-bold text-lg mb-4 text-on-surface">Recommended For You</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Large Card */}
            {recommendedLarge && (
              <Link href={`/product/${recommendedLarge.id}`} className="col-span-2">
                <div className="relative h-44 rounded-3xl overflow-hidden bg-surface-container shadow-sm group">
                  <Image
                    src={`/images/${recommendedLarge.image}`}
                    alt={recommendedLarge.name}
                    fill
                    className="object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-5">
                    <span className="text-white/80 font-bold text-[10px] uppercase tracking-wider">Perfect Pair</span>
                    <h4 className="text-white font-bold text-base mt-0.5">{recommendedLarge.name}</h4>
                  </div>
                </div>
              </Link>
            )}

            {/* Small Card 1 */}
            {recommendedSmall1 && (
              <Link href={`/product/${recommendedSmall1.id}`} className="block">
                <div className="bg-white rounded-3xl p-1 border border-outline-variant/10 shadow-sm group">
                  <div className="aspect-square relative rounded-2xl overflow-hidden mb-2">
                    <Image
                      src={`/images/${recommendedSmall1.image}`}
                      alt={recommendedSmall1.name}
                      fill
                      className="object-cover group-hover:scale-102 transition-transform duration-500"
                    />
                  </div>
                  <div className="px-2 pb-2">
                    <p className="text-xs text-on-surface-variant font-medium truncate">{recommendedSmall1.name}</p>
                    <p className="font-bold text-sm text-on-surface mt-0.5">${recommendedSmall1.price}</p>
                  </div>
                </div>
              </Link>
            )}

            {/* Small Card 2 */}
            {recommendedSmall2 && (
              <Link href={`/product/${recommendedSmall2.id}`} className="block">
                <div className="bg-white rounded-3xl p-1 border border-outline-variant/10 shadow-sm group">
                  <div className="aspect-square relative rounded-2xl overflow-hidden mb-2">
                    <Image
                      src={`/images/${recommendedSmall2.image}`}
                      alt={recommendedSmall2.name}
                      fill
                      className="object-cover group-hover:scale-102 transition-transform duration-500"
                    />
                  </div>
                  <div className="px-2 pb-2">
                    <p className="text-xs text-on-surface-variant font-medium truncate">{recommendedSmall2.name}</p>
                    <p className="font-bold text-sm text-on-surface mt-0.5">${recommendedSmall2.price}</p>
                  </div>
                </div>
              </Link>
            )}
          </div>
        </section>
      </main>

      {/* Bottom Bar / Add to Cart CTA (Mobile Only) */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 max-w-md w-full bg-white/95 backdrop-blur-xl px-5 pt-3 pb-8 z-50 border-t border-surface-container-highest flex justify-between items-center shadow-lg lg:hidden">
        <div className="text-left">
          <p className="font-semibold text-xs text-on-surface-variant">Potential Saving</p>
          <p className="font-bold text-xl text-on-surface">${product.price}</p>
        </div>
        <div className="flex flex-col items-center">
          <motion.button 
            id="addToCart"
            onClick={handleButtonClick}
            whileTap={{ scale: 0.96 }}
            className={`h-14 px-6 rounded-full font-bold flex items-center justify-center gap-2 shadow-lg transition-all duration-300 cursor-pointer ${
              isAdding 
                ? 'bg-green-600 text-white w-[180px]' 
                : isInCart
                  ? 'bg-tertiary text-white w-[180px] hover:brightness-110'
                  : 'bg-primary-container text-white w-[180px] hover:brightness-110 dopamine-progress-glow'
            }`}
          >
            <span className="material-symbols-outlined">
              {isAdding ? 'check_circle' : isInCart ? 'shopping_bag' : 'shopping_cart'}
            </span>
            <span>{isAdding ? 'ADDED!' : isInCart ? 'GO TO CART' : 'EXPERIENCE SHOPPING'}</span>
          </motion.button>
          <span className="text-[9px] text-on-surface-variant font-semibold mt-1 opacity-70">No payment required</span>
        </div>
      </div>
    </div>
  );
}
