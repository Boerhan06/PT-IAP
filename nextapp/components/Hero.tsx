'use client';

import React from 'react';
import Link from 'next/link';
import { COMPANY_INFO } from '@/lib/products';
import { Product } from '@/types';
import { formatRupiah } from '@/lib/utils';
import { 
  ArrowRight, 
  MessageCircle, 
  Search, 
  MapPin,
  Upload,
  X
} from 'lucide-react';
import { HeroDiscountSlider } from '@/components/HeroDiscountSlider';
import { motion } from 'framer-motion';
import { APPLE_EASE } from '@/components/MotionPrimitives';

interface HeroProps {
  products: Product[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  onOpenBoQ: () => void;
  onOpenProfile: () => void;
  onScrollToCatalog: () => void;
}

const POPULAR_IDS = ['besi-full-sni-10', 'semen-padang-50kg', 'pasir-pasang-truk', 'hebel-platinum'];

export const Hero: React.FC<HeroProps> = ({ 
  products,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onOpenBoQ, 
  onOpenProfile, 
  onScrollToCatalog 
}) => {
  const trimmedQuery = searchQuery.trim().toLowerCase();

  const matchedProducts = trimmedQuery
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmedQuery) ||
          p.subname.toLowerCase().includes(trimmedQuery) ||
          p.category.toLowerCase().includes(trimmedQuery) ||
          p.description.toLowerCase().includes(trimmedQuery)
      )
    : POPULAR_IDS.map((id) => products.find((p) => p.id === id)).filter(Boolean) as Product[];

  const displayItems = (matchedProducts.length > 0 || trimmedQuery ? matchedProducts : products).slice(0, 4);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    onSearchSubmit(searchQuery);
  };

  const scrollToEstimator = () => {
    const el = document.getElementById('kalkulator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <section className="relative overflow-hidden pt-5 pb-2.5 sm:pt-6 sm:pb-3.5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1840px] mx-auto space-y-4 sm:space-y-5">
        
        {/* Main Architectural Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: APPLE_EASE }}
          className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden min-h-[350px] sm:min-h-[380px] lg:min-h-[410px] shadow-apple-floating border border-[#BEB5A9]/70 flex items-center"
        >
          
          {/* Architectural Background */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="/images/hero-building.jpg" 
            alt="Proyek Konstruksi dan Material PT. IAP"
            className="absolute inset-0 w-full h-full object-cover object-right lg:object-center transform scale-105 hover:scale-100 transition-transform duration-1000 ease-out"
          />

          {/* Deep Espresso Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#291C0E]/95 via-[#291C0E]/75 to-transparent sm:from-[#291C0E]/90 sm:via-[#291C0E]/60 sm:to-black/20" />
          
          {/* Ambient Warm Glow */}
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#6E473B]/30 rounded-full blur-3xl pointer-events-none" />

          {/* Hero Content */}
          <div className="relative z-10 p-5 sm:p-8 lg:p-10 max-w-2xl space-y-3.5 sm:space-y-4">
            
            {/* Concise, Powerful Headline */}
            <h1 className="font-heading text-2xl sm:text-4xl lg:text-[40px] font-black text-white tracking-tight leading-[1.12]">
              Material Proyek &amp; Bisnis
            </h1>

            {/* Informative & Lean Sub-headline */}
            <p className="font-sans text-xs sm:text-sm lg:text-[15px] text-white/90 leading-relaxed font-normal max-w-lg">
              Besi SNI, semen pabrik, pasir truk penuh, dan sumur bor.
            </p>

            {/* Direct, Active Action Buttons */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <button
                onClick={onScrollToCatalog}
                className="px-6 py-2.5 sm:py-3 rounded-full bg-white text-[#291C0E] hover:bg-[#E1D4C2]/40 text-xs sm:text-sm font-extrabold shadow-apple-pill transition-all transform active:scale-95 cursor-pointer flex items-center justify-center gap-2 group"
              >
                <span>Lihat Katalog</span>
                <ArrowRight className="w-[18px] h-[18px] text-[#6E473B] transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.75} />
              </button>

              <a
                href={COMPANY_INFO.whatsapp1}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 sm:py-3 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-md border border-white/25 text-xs sm:text-sm font-bold transition-all transform active:scale-95 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-[18px] h-[18px] text-[#E1D4C2]" strokeWidth={1.75} />
                <span>Chat WA</span>
              </a>

              <button
                onClick={onOpenProfile}
                className="px-4 py-2.5 sm:py-3 rounded-full bg-transparent hover:bg-white/10 text-white/90 hover:text-white text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center cursor-pointer"
              >
                <span>Profil PT</span>
              </button>
            </div>

            {/* Concise Trust Assurance Pills */}
            <div className="pt-1 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-white/85">
              <span className="bg-black/30 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                Full SNI
              </span>
              <span className="bg-black/30 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                Armada Sendiri
              </span>
              <span className="bg-black/30 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                Bayar COD
              </span>
            </div>

          </div>

        </motion.div>

        {/* Quick Search & Promo Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch pt-0.5">
          
          {/* Quick Search Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: APPLE_EASE }}
            className="lg:col-span-7 rounded-[28px] sm:rounded-[32px] bg-white border border-[#BEB5A9]/70 p-5 sm:p-6 shadow-apple flex flex-col justify-between space-y-4"
          >
            
            {/* Header Row with Live Stock Indicator */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#BEB5A9]/40">
              <div>
                <span className="text-[10px] font-bold text-[#6E473B] uppercase tracking-wider block">
                  Cari Material
                </span>
                <h3 className="font-heading text-sm sm:text-base font-extrabold text-[#291C0E]">
                  Cek Stok Depo
                </h3>
              </div>

              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E1D4C2]/45 border border-[#BEB5A9]/70 text-[10px] font-bold text-[#291C0E]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6E473B] animate-pulse" />
                <span>{products.length} Ready</span>
              </div>
            </div>

            {/* Search Input Bar */}
            <div className="flex flex-col sm:flex-row items-center gap-2 w-full">
              <div className="w-full sm:flex-1 bg-[#FAF7F2] focus-within:bg-white focus-within:border-[#6E473B] rounded-full px-4 py-2.5 flex items-center gap-2 border border-[#BEB5A9]/60 transition-colors">
                <Search className="w-4 h-4 text-[#6E473B] shrink-0" strokeWidth={1.75} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSubmit();
                    }
                  }}
                  placeholder="Cari besi, semen, pasir, hebel..."
                  className="w-full bg-transparent text-xs sm:text-[13px] font-medium text-[#291C0E] placeholder:text-[#A78D78] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="p-0.5 rounded-full text-[#A78D78] hover:text-[#291C0E] hover:bg-[#E1D4C2]/40 transition-colors cursor-pointer"
                    aria-label="Hapus pencarian"
                  >
                    <X className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={scrollToEstimator}
                title="Cek estimasi ongkir dari Depo Lembang"
                className="w-full sm:w-auto bg-[#E1D4C2]/25 hover:bg-[#E1D4C2]/50 rounded-full px-3.5 py-2.5 flex items-center justify-center gap-1.5 border border-[#BEB5A9]/50 shrink-0 transition-colors cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#6E473B] shrink-0" strokeWidth={1.75} />
                <span className="text-xs font-bold text-[#291C0E] whitespace-nowrap">
                  Depo Lembang
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleSubmit()}
                className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#6E473B] text-white hover:bg-[#58372d] font-bold text-xs shadow-apple-pill transition-all transform active:scale-95 whitespace-nowrap shrink-0 flex items-center justify-center cursor-pointer"
              >
                <span>Cari</span>
              </button>
            </div>

            {/* Quick Access Popular / Live Filtered Materials Grid */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-[#291C0E]">
                  {trimmedQuery
                    ? `Hasil "${searchQuery.trim()}" (${matchedProducts.length})`
                    : 'Paling Dicari'}
                </span>
                <button
                  type="button"
                  onClick={() => handleSubmit()}
                  className="text-[#6E473B] hover:underline font-semibold cursor-pointer"
                >
                  {trimmedQuery ? `Lihat di Katalog →` : `Semua (${products.length}) →`}
                </button>
              </div>

              {displayItems.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {displayItems.map((item) => (
                    <Link
                      key={item.id}
                      href={`/produk/${item.id}`}
                      className="text-left p-2.5 rounded-2xl bg-[#FAF7F2] hover:bg-[#E1D4C2]/30 border border-[#BEB5A9]/40 hover:border-[#6E473B]/40 transition-all cursor-pointer block"
                    >
                      <span className="inline-block text-[10px] font-bold text-[#6E473B] bg-[#E1D4C2]/45 px-2 py-0.5 rounded-full border border-[#BEB5A9]/60 mb-1">
                        Ready
                      </span>
                      <div className="text-xs font-extrabold text-[#291C0E] truncate" title={item.name}>
                        {item.name}
                      </div>
                      <div className="text-[11px] font-semibold text-[#6E473B] mt-0.5 truncate">
                        {formatRupiah(item.priceB2B)}/{item.unit.split(' ')[0]}
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#BEB5A9]/40 flex items-center justify-between text-xs text-[#7a6454]">
                  <span>Material &ldquo;{searchQuery.trim()}&rdquo; tidak ditemukan.</span>
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="font-bold text-[#6E473B] hover:underline cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              )}
            </div>

            {/* Bottom Utility Bar: Quick BoQ / RAB Upload */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[#BEB5A9]/40">
              <span className="text-[11px] text-[#4F3B2F] font-semibold">
                Punya daftar RAB proyek?
              </span>
              <button
                onClick={onOpenBoQ}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E1D4C2]/60 hover:bg-[#E1D4C2] text-[#291C0E] text-[11px] font-bold border border-[#BEB5A9]/70 transition-all cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-[#6E473B]" strokeWidth={1.75} />
                <span>Upload RAB</span>
              </button>
            </div>
          </motion.div>

          {/* Interactive Promo Vouchers Carousel */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: APPLE_EASE }}
            className="lg:col-span-5"
          >
            <HeroDiscountSlider onScrollToCatalog={onScrollToCatalog} />
          </motion.div>

        </div>

      </div>
    </section>
  );
};
