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
      <Link href={`/product/${product.id}`} className="col-span-2 block">
        <motion.div 
          whileHover={{ y: -6, boxShadow: '0px 12px 30px rgba(0,0,0,0.1)' }}
          whileTap={{ scale: 0.985 }}
          className="bg-surface-container-lowest rounded-[24px] overflow-hidden shadow-[0px_4px_12px_rgba(0,0,0,0.05)] border border-surface-container/30 group transition-all duration-300"
        >
          <div className="relative h-64 w-full">
            <Image 
              src={`/images/${product.image}`}
              alt={product.name}
              fill
              priority
              className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            />
            <button 
              onClick={handleFavoriteClick}
              className={`absolute top-4 right-4 w-10 h-10 rounded-full backdrop-blur-md flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-90 ${
                fav 
                  ? 'bg-primary-container/10 text-primary-container' 
                  : 'bg-white/85 text-on-surface-variant'
              }`}
            >
              <span className={`material-symbols-outlined text-xl ${fav ? 'fill-icon text-primary-container' : ''}`}>
                favorite
              </span>
            </button>
          </div>
          <div className="p-6">
            <div className="flex justify-between items-end">
              <div>
                <h4 className="font-bold text-lg text-on-surface group-hover:text-primary transition-colors">{product.name}</h4>
                <p className="font-normal text-sm text-on-surface-variant mt-1 line-clamp-1">{product.description}</p>
              </div>
              <div className="text-right shrink-0">
                <span className="text-[9px] text-on-surface-variant font-bold uppercase tracking-wider block leading-none mb-1">Potential Saving</span>
                <span className="font-extrabold text-lg text-primary">${product.price.toFixed(2)}</span>
              </div>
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
    <Link href={`/product/${product.id}`} className="block">
      <motion.div 
        whileHover={{ y: -6, boxShadow: '0px 12px 30px rgba(0,0,0,0.1)' }}
        whileTap={{ scale: 0.97 }}
        className="bg-surface-container-lowest rounded-[24px] overflow-hidden shadow-[0px_4px_12px_rgba(0,0,0,0.05)] border border-surface-container/30 group flex flex-col h-full transition-all duration-300"
      >
        <div className="relative h-48 w-full">
          <Image 
            src={`/images/${product.image}`}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
          />
          <button 
            onClick={handleFavoriteClick}
            className={`absolute top-3 right-3 w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-90 ${
              fav 
                ? 'bg-primary-container/10 text-primary-container' 
                : 'bg-white/85 text-on-surface-variant'
            }`}
          >
            <span className={`material-symbols-outlined text-[18px] ${fav ? 'fill-icon text-primary-container' : ''}`}>
              favorite
            </span>
          </button>
        </div>
        <div className="p-4 flex-grow flex flex-col justify-between">
          <div>
            <h4 className="font-bold text-base text-on-surface truncate group-hover:text-primary transition-colors">{product.name}</h4>
            <div className="mt-1.5">
              <span className="text-[8px] text-on-surface-variant font-bold uppercase tracking-wider block leading-none mb-0.5">Potential Saving</span>
              <span className="font-extrabold text-sm text-primary">${product.price.toFixed(2)}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 mt-2.5">
            <span className="material-symbols-outlined text-[#FFD700] text-[14px] fill-icon">star</span>
            <span className="font-semibold text-xs text-on-surface-variant">{product.rating}</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
