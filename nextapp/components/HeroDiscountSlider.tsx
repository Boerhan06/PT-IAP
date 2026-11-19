'use client';

import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '@/lib/products';
import { 
  Percent, 
  Truck, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  MessageCircle, 
  Copy, 
  Check, 
  Tag, 
  Clock, 
  ArrowRight
} from 'lucide-react';

interface HeroDiscountSliderProps {
  onScrollToCatalog?: () => void;
}

const DISCOUNT_CARDS = [
  {
    id: 1,
    badgeText: 'DISKON PROYEK',
    discountAmount: 'POTONG 15%',
    tagline: 'Besi Beton SNI & Semen Pabrik',
    title: 'Diskon Borongan s/d 15%',
    description: 'Beli minimal 50 batang besi atau 100 sak semen. Harga grosir tangan pertama langsung tertera di faktur resmi.',
    savingHighlight: 'Hemat s/d Rp 1,5 Juta per rit',
    voucherCode: 'BORONGAN15',
    quotaStatus: 'Sisa 8 kuota kontraktor hari ini',
    buttonText: 'Klaim Diskon WA',
    waText: 'Halo PT. IAP, saya ingin klaim Diskon Borongan Besi & Semen (Kode: BORONGAN15) untuk pesanan proyek saya.',
    accentColor: '#6E473B',
    badgeColor: 'bg-[#6E473B] text-white',
    icon: <Percent className="w-5 h-5 text-[#6E473B]" />
  },
  {
    id: 2,
    badgeText: 'BEBAS ONGKIR',
    discountAmount: 'FREE ONGKIR',
    tagline: 'Pasir, Batu Belah, Split, & Hebel',
    title: 'Gratis Kirim Dump Truck',
    description: 'Bebas biaya kirim 1 truk bak kayu penuh dari Depo Lembang ke Lembang, Cimahi, dan Bandung Utara.',
    savingHighlight: 'Gratis Ongkos Kirim + Muatan Bak Penuh',
    voucherCode: 'FREEONGKIRTRUK',
    quotaStatus: 'Siaga 4 armada truk hari ini',
    buttonText: 'Kunci Jadwal Truk',
    waText: 'Halo PT. IAP, saya ingin klaim Promo Bebas Ongkir Dump Truck (Kode: FREEONGKIRTRUK) untuk muatan pasir / hebel.',
    accentColor: '#291C0E',
    badgeColor: 'bg-[#291C0E] text-[#E1D4C2]',
    icon: <Truck className="w-5 h-5 text-[#6E473B]" />
  },
  {
    id: 3,
    badgeText: 'PAKET HEMAT',
    discountAmount: 'POTONGAN RP 750 RB',
    tagline: 'Sumur Bor Air Bersih + Besi Pondasi',
    title: 'Paket Sumur Bor & Pondasi',
    description: 'Pengeboran sumur bergaransi air bersih deras plus pengadaan besi cakar ayam SNI.',
    savingHighlight: 'Gratis survei geolistrik + cashback Rp 750.000',
    voucherCode: 'SUMURPONDASI',
    quotaStatus: 'Siaga 2 tim pengeboran ahli',
    buttonText: 'Jadwalkan Survei',
    waText: 'Halo PT. IAP, saya ingin konsultasi Paket Sumur Bor & Besi Pondasi (Kode: SUMURPONDASI).',
    accentColor: '#A78D78',
    badgeColor: 'bg-[#A78D78] text-[#291C0E]',
    icon: <Sparkles className="w-5 h-5 text-[#6E473B]" />
  }
];

export const HeroDiscountSlider: React.FC<HeroDiscountSliderProps> = ({ onScrollToCatalog }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  // Auto-slide loop every 4.5 seconds
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % DISCOUNT_CARDS.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPaused, currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % DISCOUNT_CARDS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + DISCOUNT_CARDS.length) % DISCOUNT_CARDS.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX !== null) {
      const touchEndX = e.changedTouches[0].clientX;
      const diff = touchStartX - touchEndX;
      if (diff > 45) {
        handleNext();
      } else if (diff < -45) {
        handlePrev();
      }
    }
    setTouchStartX(null);
    setIsPaused(false);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const activeCard = DISCOUNT_CARDS[currentIndex];

  return (
    <div 
      className="relative bg-white/95 backdrop-blur-2xl rounded-[32px] border border-[#BEB5A9]/50 p-6 sm:p-7 shadow-apple space-y-5 overflow-hidden transition-all group select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Soft Organic Dynamic Ambient Glow */}
      <div 
        className="absolute -top-16 -right-16 w-56 h-56 rounded-full blur-3xl pointer-events-none -z-10 transition-colors duration-700"
        style={{
          backgroundColor: currentIndex === 0 
            ? 'rgba(110, 71, 59, 0.16)' 
            : currentIndex === 1 
            ? 'rgba(41, 28, 14, 0.18)' 
            : 'rgba(167, 141, 120, 0.20)'
        }}
      />

      {/* Top Header Controls: Title & Navigation Arrows */}
      <div className="flex items-center justify-between pb-3.5 border-b border-[#BEB5A9]/30">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-xl bg-[#E1D4C2]/50 text-[#6E473B] transition-transform duration-300 group-hover:scale-105">
            <Tag className="w-4 h-4 text-[#6E473B]" />
          </span>
          <div>
            <span className="text-[10px] uppercase font-bold text-[#A78D78] tracking-wider block">
              Promo Khusus
            </span>
            <h4 className="font-heading text-sm font-extrabold text-[#291C0E]">
              Kupon Diskon Proyek
            </h4>
          </div>
        </div>

        {/* Counter and Navigation Chevrons */}
        <div className="flex items-center gap-2">
          <div className="relative overflow-hidden text-[11px] font-mono font-bold text-[#A78D78] bg-[#E1D4C2]/30 px-2.5 py-1 rounded-full border border-[#BEB5A9]/50">
            <span key={currentIndex} className="inline-block animate-in fade-in zoom-in-95 duration-200 text-[#291C0E]">
              0{currentIndex + 1}
            </span>
            <span> / 0{DISCOUNT_CARDS.length}</span>
          </div>
          <button
            onClick={handlePrev}
            className="p-1.5 rounded-full border border-[#BEB5A9] text-[#6E473B] hover:text-[#291C0E] hover:bg-[#E1D4C2]/30 active:scale-90 transition-all cursor-pointer"
            title="Kupon Sebelumnya"
            aria-label="Kupon Sebelumnya"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            className="p-1.5 rounded-full border border-[#BEB5A9] text-[#6E473B] hover:text-[#291C0E] hover:bg-[#E1D4C2]/30 active:scale-90 transition-all cursor-pointer"
            title="Kupon Berikutnya"
            aria-label="Kupon Berikutnya"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Sliding Carousel Track */}
      <div className="overflow-hidden w-full">
        <div 
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {DISCOUNT_CARDS.map((card, idx) => {
            const isActive = currentIndex === idx;
            return (
              <div 
                key={card.id}
                className={`w-full shrink-0 space-y-4 px-0.5 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive 
                    ? 'opacity-100 scale-100 filter-none pointer-events-auto' 
                    : 'opacity-20 scale-[0.96] blur-[0.5px] pointer-events-none'
                }`}
              >
                {/* Badges Row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider ${card.badgeColor} shadow-apple-pill transition-transform duration-300 hover:scale-105`}>
                      {card.discountAmount}
                    </span>
                    <span className="text-[11px] font-bold text-[#6E473B] bg-[#E1D4C2]/40 px-2.5 py-0.5 rounded-full border border-[#BEB5A9]/50">
                      {card.badgeText}
                    </span>
                  </div>

                  {/* Copyable Voucher Code Pill */}
                  <button
                    onClick={() => handleCopyCode(card.voucherCode)}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E1D4C2]/20 hover:bg-[#E1D4C2]/50 active:scale-95 border border-[#BEB5A9] text-[11px] font-mono font-bold text-[#291C0E] transition-all cursor-pointer"
                    title="Klik untuk salin kode kupon"
                  >
                    {copiedCode === card.voucherCode ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#6E473B]" />
                        <span className="text-[#6E473B] font-semibold">Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-[#A78D78]" />
                        <span>{card.voucherCode}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Title and Subtitle */}
                <div>
                  <span className="text-[11px] font-bold text-[#A78D78] block mb-0.5">
                    {card.tagline}
                  </span>
                  <h3 className="font-heading text-lg sm:text-xl font-black text-[#291C0E] leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#7a6454] mt-2 leading-relaxed min-h-[36px]">
                    {card.description}
                  </p>
                </div>

                {/* Key Highlight Value Box */}
                <div className="p-3.5 rounded-2xl bg-[#E1D4C2]/20 border border-[#BEB5A9]/40 flex items-center gap-3 transition-colors duration-300 hover:bg-[#E1D4C2]/30">
                  <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-xs border border-[#BEB5A9]/50">
                    {card.icon}
                  </div>
                  <div>
                    <div className="text-xs font-black text-[#291C0E]">
                      {card.savingHighlight}
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-[#A78D78] mt-0.5">
                      <Clock className="w-3 h-3 text-[#6E473B]" />
                      <span>{card.quotaStatus}</span>
                    </div>
                  </div>
                </div>

                {/* Action Button: WhatsApp Direct Claim */}
                <div className="pt-1">
                  <a
                    href={`https://wa.me/6285265458819?text=${encodeURIComponent(card.waText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-5 rounded-full bg-[#6E473B] text-white hover:bg-[#58372d] font-bold text-xs sm:text-sm shadow-apple-pill transition-all transform active:scale-95 flex items-center justify-center gap-2 group/btn"
                  >
                    <MessageCircle className="w-4 h-4 text-[#E1D4C2] transition-transform duration-300 group-hover/btn:scale-110" />
                    <span>{card.buttonText}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Looping Indicator Dots with Progress Animation */}
      <div className="flex items-center justify-between pt-2 border-t border-[#BEB5A9]/30">
        <span className="text-[10px] text-[#A78D78] font-medium flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full transition-colors ${isPaused ? 'bg-amber-600' : 'bg-[#6E473B] animate-pulse'}`} />
          {isPaused ? 'Timer dijeda' : 'Bergeser otomatis tiap 4.5 detik'}
        </span>
        <div className="flex items-center gap-2">
          {DISCOUNT_CARDS.map((item, idx) => {
            const isActive = currentIndex === idx;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentIndex(idx)}
                className={`relative h-2 rounded-full transition-all duration-500 overflow-hidden cursor-pointer ${
                  isActive 
                    ? 'w-9 bg-[#BEB5A9]' 
                    : 'w-2 bg-[#BEB5A9]/50 hover:bg-[#BEB5A9]'
                }`}
                title={`Buka Promo ${idx + 1}`}
                aria-label={`Buka Promo ${idx + 1}`}
              >
                {isActive && (
                  <div
                    key={`progress-${idx}-${currentIndex}`}
                    className="h-full bg-[#6E473B] rounded-full animate-slider-progress"
                    style={{
                      animationPlayState: isPaused ? 'paused' : 'running'
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
};
