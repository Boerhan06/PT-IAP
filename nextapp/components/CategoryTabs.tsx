'use client';

import React from 'react';
import { ProductCategory } from '@/types';
import { 
  Boxes, 
  Layers, 
  Grid, 
  Truck, 
  Wrench, 
  Package
} from 'lucide-react';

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
  const categories: { id: ProductCategory; label: string; icon: React.ReactNode }[] = [
    { id: 'all', label: 'Semua', icon: <Boxes className="w-4 h-4" /> },
    { id: 'besi', label: 'Besi SNI', icon: <Layers className="w-4 h-4" /> },
    { id: 'semen', label: 'Semen', icon: <Package className="w-4 h-4" /> },
    { id: 'pasir', label: 'Pasir & Batu', icon: <Truck className="w-4 h-4" /> },
    { id: 'atap', label: 'Baja & Atap', icon: <Grid className="w-4 h-4" /> },
    { id: 'finishing', label: 'Bata & Granit', icon: <Boxes className="w-4 h-4" /> },
    { id: 'jasa', label: 'Bor Sumur & Jasa', icon: <Wrench className="w-4 h-4" /> },
  ];

  return (
    <div className="flex items-center gap-2.5 overflow-x-auto pb-3 pt-1 scrollbar-none">
      {categories.map((cat) => {
        const isActive = activeCategory === cat.id;
        const count = categoryCounts[cat.id] || 0;

        return (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border cursor-pointer ${
              isActive
                ? 'bg-[#6E473B] text-white border-[#6E473B] shadow-apple-pill'
                : 'bg-white text-[#7a6454] border-[#BEB5A9]/50 hover:border-[#6E473B] hover:text-[#291C0E] shadow-apple'
            }`}
          >
            <span className={isActive ? 'text-[#E1D4C2]' : 'text-[#A78D78]'}>
              {cat.icon}
            </span>
            <span>{cat.label}</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
              isActive ? 'bg-white/20 text-white' : 'bg-[#E1D4C2]/40 text-[#291C0E]'
            }`}>
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
