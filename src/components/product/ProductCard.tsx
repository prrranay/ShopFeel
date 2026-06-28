'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { Product } from '@/constants/products';

interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

export default function ProductCard({ product, featured = false }: ProductCardProps) {
  const toggleFavorite = useStore((state) => state.toggleFavorite);
  const isFavorite = useStore((state) => state.isFavorite);
  const hasHydrated = useStore((state) => state.hasHydrated);

  const fav = hasHydrated ? isFavorite(product.id) : false;

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(15);
    }
    toggleFavorite(product.id);
  };

  if (featured) {
    // Large, full-width bento card (Artisan Leather Tote style on Home)
    return (
      <Link href={`/product/${product.id}`} className="col-span-2">
        <motion.div 
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.99 }}
          className="bg-surface-container-lowest rounded-[24px] overflow-hidden shadow-[0px_4px_12px_rgba(0,0,0,0.05)] border border-surface-container/30 group"
        >
          <div className="relative h-64 w-full">
            <Image 
              src={`/images/${product.image}`}
              alt={product.name}
              fill
              priority
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <button 
              onClick={handleFavoriteClick}
              className={`absolute top-4 right-4 w-10 h-10 rounded-full backdrop-blur-md flex items-center justify-center transition-transform active:scale-90 ${
                fav 
                  ? 'bg-primary-container/10 text-primary-container' 
                  : 'bg-white/80 text-on-surface-variant'
              }`}
            >
              <span className={`material-symbols-outlined ${fav ? 'fill-icon text-primary-container' : ''}`}>
                favorite
              </span>
            </button>
          </div>
          <div className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-lg text-on-surface">{product.name}</h4>
                <p className="font-normal text-sm text-on-surface-variant mt-1 line-clamp-1">{product.description}</p>
              </div>
              <span className="font-bold text-lg text-primary">${product.price}</span>
            </div>
            <div className="flex items-center gap-1 mt-3">
              <span className="material-symbols-outlined text-[#FFD700] text-[18px] fill-icon">star</span>
              <span className="font-semibold text-xs text-on-surface-variant">{product.rating} ({product.reviewsCount})</span>
            </div>
          </div>
        </motion.div>
      </Link>
    );
  }

  // Standard grid card (headphones & skincare style on Home)
  return (
    <Link href={`/product/${product.id}`}>
      <motion.div 
        whileHover={{ y: -4 }}
        whileTap={{ scale: 0.97 }}
        className="bg-surface-container-lowest rounded-[24px] overflow-hidden shadow-[0px_4px_12px_rgba(0,0,0,0.05)] border border-surface-container/30 group flex flex-col h-full"
      >
        <div className="relative h-48 w-full">
          <Image 
            src={`/images/${product.image}`}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <button 
            onClick={handleFavoriteClick}
            className={`absolute top-3 right-3 w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-transform active:scale-90 ${
              fav 
                ? 'bg-primary-container/10 text-primary-container' 
                : 'bg-white/80 text-on-surface-variant'
            }`}
          >
            <span className={`material-symbols-outlined text-[18px] ${fav ? 'fill-icon text-primary-container' : ''}`}>
              favorite
            </span>
          </button>
        </div>
        <div className="p-4 flex-grow flex flex-col justify-between">
          <div>
            <h4 className="font-bold text-base text-on-surface truncate">{product.name}</h4>
            <p className="font-semibold text-sm text-on-surface-variant mt-0.5">${product.price}</p>
          </div>
          <div className="flex items-center gap-1 mt-2">
            <span className="material-symbols-outlined text-[#FFD700] text-[14px] fill-icon">star</span>
            <span className="font-semibold text-xs text-on-surface-variant">{product.rating}</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
