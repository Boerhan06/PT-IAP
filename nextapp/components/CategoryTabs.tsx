'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ProductCategory } from '@/types';

interface CategoryTabsProps {
  activeCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  categoryCounts: Record<string, number>;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  activeCategory,
  onSelectCategory,
  categoryCounts
}) => {
  const categories: { id: ProductCategory; label: string }[] = [
    { id: 'all', label: 'Semua' },
    { id: 'besi', label: 'Besi SNI' },
    { id: 'semen', label: 'Semen' },
    { id: 'pasir', label: 'Pasir & Batu' },
    { id: 'atap', label: 'Baja & Atap' },
    { id: 'finishing', label: 'Bata & Granit' },
    { id: 'jasa', label: 'Bor Sumur & Jasa' },
  ];

  return (
    <div className="flex items-center gap-2.5 overflow-x-auto pb-1.5 pt-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      {categories.map((cat) => {
        const isActive = activeCategory === cat.id;
        const count = categoryCounts[cat.id] || 0;

        return (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`relative flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors border cursor-pointer ${
              isActive
                ? 'text-white border-[#6E473B]'
                : 'bg-[#FAF7F2] text-[#6E473B] border-[#BEB5A9]/50 hover:bg-[#E1D4C2]/40 hover:text-[#291C0E] hover:border-[#6E473B]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="category-active-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 bg-[#6E473B] rounded-full shadow-apple-pill z-0"
              />
            )}
            <span className="relative z-10">{cat.label}</span>
            <span className={`relative z-10 px-2 py-0.5 rounded-full text-[10px] font-black ${
              isActive ? 'bg-white/20 text-white' : 'bg-[#E1D4C2]/50 text-[#291C0E]'
            }`}>
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
