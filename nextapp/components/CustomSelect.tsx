'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';
import { APPLE_EASE } from '@/components/MotionPrimitives';

export interface SelectOption {
  value: string;
  label: string;
  sublabel?: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  variant?: 'pill' | 'rounded';
  size?: 'sm' | 'md';
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  value,
  onChange,
  options,
  placeholder = 'Pilih opsi...',
  variant = 'rounded',
  size = 'sm',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const triggerRadius = variant === 'pill' ? 'rounded-full' : 'rounded-2xl';
  const triggerPadding =
    size === 'md' ? 'px-5 py-3.5 text-xs sm:text-sm' : 'px-3.5 py-2.5 text-xs';

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`w-full flex items-center justify-between gap-2 text-left bg-[#FAF7F2] hover:bg-white border transition-all cursor-pointer font-semibold text-[#291C0E] ${triggerRadius} ${triggerPadding} ${
          isOpen
            ? 'bg-white border-[#6E473B] ring-2 ring-[#6E473B]/15 shadow-apple-pill'
            : 'border-[#BEB5A9] shadow-xs'
        }`}
      >
        <span className="truncate">{selected?.label || placeholder}</span>
        <ChevronDown
          className={`w-4 h-4 text-[#6E473B] shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          strokeWidth={2}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: APPLE_EASE }}
            style={{ transformOrigin: 'top center' }}
            className="absolute left-0 right-0 mt-2 z-[500] bg-white rounded-[22px] border border-[#BEB5A9] shadow-apple-floating p-1.5 max-h-64 overflow-y-auto space-y-0.5"
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <li key={opt.value} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#6E473B] text-white font-bold shadow-xs'
                        : 'text-[#291C0E] hover:bg-[#E1D4C2]/45 font-medium'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="block text-xs sm:text-[13px] leading-snug truncate">
                        {opt.label}
                      </span>
                      {opt.sublabel && (
                        <span
                          className={`block text-[10px] mt-0.5 truncate ${
                            isSelected ? 'text-[#E1D4C2]' : 'text-[#5C4438]'
                          }`}
                        >
                          {opt.sublabel}
                        </span>
                      )}
                    </div>
                    {isSelected && (
                      <Check className="w-4 h-4 text-[#E1D4C2] shrink-0" strokeWidth={2.25} />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};
