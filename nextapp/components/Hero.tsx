'use client';

import React from 'react';
import { COMPANY_INFO } from '@/lib/products';
import { 
  CheckCircle2, 
  ArrowRight, 
  MessageCircle, 
  Building2, 
  Search, 
  MapPin,
  ShieldCheck,
  Truck
} from 'lucide-react';
import { HeroDiscountSlider } from '@/components/HeroDiscountSlider';

interface HeroProps {
  onOpenBoQ: () => void;
  onOpenProfile: () => void;
  onScrollToCatalog: () => void;
}

export const Hero: React.FC<HeroProps> = ({ 
  onOpenBoQ, 
  onOpenProfile, 
  onScrollToCatalog 
}) => {
  return (
    <section className="relative overflow-hidden pt-6 pb-12 sm:pt-8 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Main Architectural Hero Card */}
        <div className="relative rounded-[32px] sm:rounded-[40px] overflow-hidden min-h-[440px] sm:min-h-[500px] lg:min-h-[540px] shadow-apple-floating border border-[#BEB5A9]/50 flex items-center">
          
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
          <div className="relative z-10 p-6 sm:p-12 lg:p-16 max-w-2xl space-y-5">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[#E1D4C2] text-xs font-bold shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#E1D4C2]" />
              <span>Distributor Resmi SNI &bull; Depo Lembang</span>
            </div>

            {/* Concise, Powerful Headline */}
            <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08]">
              Material Bangunan untuk Bisnis &amp; Proyek
            </h1>

            {/* Informative & Lean Sub-headline */}
            <p className="font-sans text-sm sm:text-base lg:text-lg text-white/90 leading-relaxed font-normal max-w-lg">
              Suplai besi SNI, semen pabrik, pasir truk penuh, dan sumur bor. Harga tangan pertama, armada siap antar se-Bandung Raya.
            </p>

            {/* Direct, Active Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={onScrollToCatalog}
                className="px-8 py-4 rounded-full bg-white text-[#291C0E] hover:bg-[#E1D4C2]/40 text-xs sm:text-sm font-extrabold shadow-apple-pill transition-all transform active:scale-95 cursor-pointer flex items-center justify-center gap-2 group"
              >
                <span>Lihat Katalog</span>
                <ArrowRight className="w-4 h-4 text-[#6E473B] transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <a
                href={COMPANY_INFO.whatsapp1}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-md border border-white/25 text-xs sm:text-sm font-bold transition-all transform active:scale-95 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#E1D4C2]" />
                <span>Konsultasi WA</span>
              </a>

              <button
                onClick={onOpenProfile}
                className="px-5 py-4 rounded-full bg-transparent hover:bg-white/10 text-white/90 hover:text-white text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Building2 className="w-4 h-4 text-white/80" />
                <span>Profil PT</span>
              </button>
            </div>

            {/* Concise Trust Assurance Pills */}
            <div className="pt-3 flex flex-wrap items-center gap-2 text-xs font-semibold text-white/85">
              <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#E1D4C2]" />
                <span>Besi Full SNI</span>
              </div>
              <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                <Truck className="w-3.5 h-3.5 text-[#E1D4C2]" />
                <span>Armada Milik Sendiri</span>
              </div>
              <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#E1D4C2]" />
                <span>Bayar COD di Lokasi</span>
              </div>
            </div>

          </div>

        </div>

        {/* Quick Search & Promo Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-2">
          
          {/* Quick Search Card */}
          <div className="lg:col-span-7 rounded-[32px] bg-white border border-[#BEB5A9]/50 p-6 sm:p-7 shadow-apple flex flex-col justify-between space-y-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-[#6E473B] uppercase tracking-wider block">
                Pencarian Material Proyek
              </span>
              <h3 className="font-heading text-lg sm:text-xl font-black text-[#291C0E]">
                Cek Ketersediaan Stok
              </h3>
              <p className="text-xs text-[#A78D78]">
                Ketik nama bahan untuk cek stok langsung di Depo Lembang.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full pt-1">
              <div className="w-full sm:flex-1 bg-[#E1D4C2]/25 rounded-full px-5 py-3.5 flex items-center gap-2.5 border border-[#BEB5A9]/50">
                <Search className="w-4 h-4 text-[#6E473B] shrink-0" />
                <input
                  type="text"
                  placeholder="Ketik besi 10, semen padang, pasir pasang..."
                  className="w-full bg-transparent text-xs sm:text-sm font-medium text-[#291C0E] placeholder:text-[#A78D78] focus:outline-none"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') onScrollToCatalog();
                  }}
                />
              </div>

              <div className="w-full sm:w-auto bg-[#E1D4C2]/25 rounded-full px-4 py-3.5 flex items-center gap-2 border border-[#BEB5A9]/50 shrink-0">
                <MapPin className="w-4 h-4 text-[#6E473B] shrink-0" />
                <span className="text-xs font-bold text-[#291C0E] whitespace-nowrap">
                  Depo Lembang (Se-Jabar)
                </span>
              </div>

              <button
                onClick={onScrollToCatalog}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#6E473B] text-white hover:bg-[#58372d] font-bold text-xs sm:text-sm shadow-apple-pill transition-all transform active:scale-95 whitespace-nowrap shrink-0 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Cari</span>
                <ArrowRight className="w-4 h-4 text-[#E1D4C2]" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-2 text-[11px] text-[#A78D78]">
              <span className="font-semibold text-[#291C0E]">Paling Dicari:</span>
              <button onClick={onScrollToCatalog} className="hover:underline text-[#6E473B] font-medium cursor-pointer">Besi 10 SNI</button>
              <span>&bull;</span>
              <button onClick={onScrollToCatalog} className="hover:underline text-[#6E473B] font-medium cursor-pointer">Semen Padang 50kg</button>
              <span>&bull;</span>
              <button onClick={onScrollToCatalog} className="hover:underline text-[#6E473B] font-medium cursor-pointer">Pasir 1 Truk</button>
              <span>&bull;</span>
              <button onClick={onScrollToCatalog} className="hover:underline text-[#6E473B] font-medium cursor-pointer">Bata Hebel</button>
            </div>
          </div>

          {/* Interactive Promo Vouchers Carousel */}
          <div className="lg:col-span-5">
            <HeroDiscountSlider onScrollToCatalog={onScrollToCatalog} />
          </div>

        </div>

      </div>
    </section>
  );
};
