'use client';

import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  MessageCircle, 
  Copy, 
  Check
} from 'lucide-react';

interface HeroDiscountSliderProps {
  onScrollToCatalog?: () => void;
}

const DISCOUNT_CARDS = [
  {
    id: 1,
    badgeText: 'PROYEK',
    heroValue: '15%',
    heroLabel: 'DISKON',
    tagline: 'Besi SNI & Semen Pabrik',
    title: 'Diskon Borongan 15%',
    description: 'Min. 50 batang besi atau 100 sak semen.',
    savingHighlight: 'Hemat Rp 1,5 Jt/rit',
    voucherCode: 'BORONGAN15',
    quotaStatus: 'Sisa 8 kuota',
    buttonText: 'Klaim Promo',
    waText: 'Halo PT. IAP, saya ingin klaim Diskon Borongan Besi & Semen (Kode: BORONGAN15) untuk pesanan proyek saya.',
    stubClass: 'bg-[#6E473B] text-white',
    stubLabelClass: 'text-[#E1D4C2]'
  },
  {
    id: 2,
    badgeText: 'ONGKIR',
    heroValue: 'FREE',
    heroLabel: 'ONGKIR',
    tagline: 'Pasir, Split & Hebel',
    title: 'Gratis Ongkir Truk',
    description: 'Gratis kirim 1 truk penuh area Bandung Utara.',
    savingHighlight: 'Bebas Ongkir Truk',
    voucherCode: 'FREEONGKIRTRUK',
    quotaStatus: '4 armada siaga',
    buttonText: 'Pesan Truk',
    waText: 'Halo PT. IAP, saya ingin klaim Promo Bebas Ongkir Dump Truck (Kode: FREEONGKIRTRUK) untuk muatan pasir / hebel.',
    stubClass: 'bg-[#291C0E] text-white',
    stubLabelClass: 'text-[#E1D4C2]'
  },
  {
    id: 3,
    badgeText: 'PAKET',
    heroValue: '750rb',
    heroLabel: 'POTONGAN',
    tagline: 'Sumur Bor & Besi Pondasi',
    title: 'Sumur Bor & Pondasi',
    description: 'Sumur bor bergaransi plus besi cakar ayam SNI.',
    savingHighlight: 'Gratis survei + cashback',
    voucherCode: 'SUMURPONDASI',
    quotaStatus: '2 tim siaga',
    buttonText: 'Booking Survei',
    waText: 'Halo PT. IAP, saya ingin konsultasi Paket Sumur Bor & Besi Pondasi (Kode: SUMURPONDASI).',
    stubClass: 'bg-[#58372D] text-white',
    stubLabelClass: 'text-[#E1D4C2]'
  }
];

export const HeroDiscountSlider: React.FC<HeroDiscountSliderProps> = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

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
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const delta = touchStartX - touchEndX;
    if (delta > 40) handleNext();
    else if (delta < -40) handlePrev();
    setTouchStartX(null);
    setIsPaused(false);
  };

  const handleCopyCode = (code: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(code);
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div 
      className="h-full relative bg-white rounded-[28px] sm:rounded-[32px] border border-[#BEB5A9]/70 p-5 sm:p-6 shadow-apple flex flex-col justify-between space-y-4 overflow-hidden transition-all select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Header Controls */}
      <div className="flex items-center justify-between pb-2.5 border-b border-[#BEB5A9]/40">
        <div>
          <span className="text-[10px] uppercase font-bold text-[#6E473B] tracking-wider block">
            Promo
          </span>
          <h4 className="font-heading text-sm sm:text-base font-extrabold text-[#291C0E]">
            Kupon Proyek
          </h4>
        </div>

        {/* Counter and Navigation Chevrons */}
        <div className="flex items-center gap-1.5">
          <div className="text-[10px] font-mono font-bold text-[#A78D78] bg-[#E1D4C2]/30 px-2.5 py-1 rounded-full border border-[#BEB5A9]/50">
            <span key={currentIndex} className="inline-block text-[#291C0E]">
              0{currentIndex + 1}
            </span>
            <span> / 0{DISCOUNT_CARDS.length}</span>
          </div>
          <button
            type="button"
            onClick={handlePrev}
            className="p-1.5 rounded-full border border-[#BEB5A9] text-[#6E473B] hover:text-[#291C0E] hover:bg-[#E1D4C2]/30 active:scale-90 transition-all cursor-pointer"
            title="Kupon Sebelumnya"
            aria-label="Kupon Sebelumnya"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="p-1.5 rounded-full border border-[#BEB5A9] text-[#6E473B] hover:text-[#291C0E] hover:bg-[#E1D4C2]/30 active:scale-90 transition-all cursor-pointer"
            title="Kupon Berikutnya"
            aria-label="Kupon Berikutnya"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Horizontal Sliding Voucher Track */}
      <div className="overflow-hidden w-full min-w-0 flex-1 flex items-center">
        <div 
          className="flex w-full min-w-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {DISCOUNT_CARDS.map((card, idx) => {
            const isActive = currentIndex === idx;
            return (
              <div 
                key={card.id}
                className={`w-full min-w-full shrink-0 space-y-3 transition-opacity duration-500 ${
                  isActive ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
              >
                {/* Tactile 2-Part Perforated Voucher Ticket */}
                <div className="relative flex flex-col sm:flex-row rounded-2xl border border-[#BEB5A9]/60 bg-[#FAF7F2] overflow-hidden">
                  
                  {/* Left Ticket Stub: Big Hero Discount */}
                  <div className={`relative sm:w-[132px] shrink-0 px-4 py-4 sm:py-5 flex flex-row sm:flex-col items-center justify-between sm:justify-center text-center ${card.stubClass} border-b sm:border-b-0 sm:border-r border-dashed border-[#E1D4C2]/40`}>
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${card.stubLabelClass}`}>
                      {card.heroLabel}
                    </span>
                    <span className="font-heading text-3xl sm:text-[32px] font-black tracking-tight leading-none sm:mt-1">
                      {card.heroValue}
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/15 text-[#E1D4C2] sm:mt-2">
                      {card.badgeText}
                    </span>

                    {/* Semicircular Ticket Cutout Notches (Desktop Vertical Split) */}
                    <span className="hidden sm:block absolute -top-2.5 -right-2.5 w-5 h-5 rounded-full bg-white border border-[#BEB5A9]/60" />
                    <span className="hidden sm:block absolute -bottom-2.5 -right-2.5 w-5 h-5 rounded-full bg-white border border-[#BEB5A9]/60" />
                  </div>

                  {/* Right Ticket Body: Details & Quota */}
                  <div className="flex-1 p-4 flex flex-col justify-between space-y-2.5">
                    <div>
                      <span className="text-[10px] font-bold text-[#6E473B] uppercase tracking-wider block">
                        {card.tagline}
                      </span>
                      <h3 className="font-heading text-base sm:text-lg font-black text-[#291C0E] leading-snug mt-0.5">
                        {card.title}
                      </h3>
                      <p className="text-xs text-[#4F3B2F] mt-1 leading-relaxed font-medium">
                        {card.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-dashed border-[#BEB5A9]/50">
                      <span className="text-xs font-extrabold text-[#6E473B]">
                        {card.savingHighlight}
                      </span>
                      <span className="text-[10px] font-bold text-[#291C0E] bg-[#E1D4C2]/50 px-2.5 py-0.5 rounded-full border border-[#BEB5A9]/50">
                        {card.quotaStatus}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Coupon Code Strip + Direct Claim CTA */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  {/* Dashed Copyable Coupon Code Box */}
                  <button
                    type="button"
                    onClick={() => handleCopyCode(card.voucherCode)}
                    className="flex-1 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-full bg-[#FAF7F2] hover:bg-[#E1D4C2]/30 border border-dashed border-[#6E473B]/50 transition-all cursor-pointer active:scale-[0.99]"
                    title="Klik untuk salin kode kupon"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-[10px] font-bold uppercase text-[#A78D78]">Kode</span>
                      <span className="text-xs font-mono font-black tracking-wider text-[#291C0E] truncate">
                        {card.voucherCode}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6E473B] shrink-0">
                      {copiedCode === card.voucherCode ? (
                        <>
                          <Check className="w-3.5 h-3.5" strokeWidth={2} />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
                          <span>Salin</span>
                        </>
                      )}
                    </span>
                  </button>

                  {/* Primary Action CTA */}
                  <a
                    href={`https://wa.me/6285265458819?text=${encodeURIComponent(card.waText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sm:w-auto px-5 py-2.5 rounded-full bg-[#6E473B] text-white hover:bg-[#58372d] font-bold text-xs shadow-apple-pill transition-all transform active:scale-95 flex items-center justify-center gap-2 shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 text-[#E1D4C2]" strokeWidth={1.75} />
                    <span>{card.buttonText}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Indicator Dots */}
      <div className="flex items-center justify-between pt-2 border-t border-[#BEB5A9]/30">
        <span className="text-[11px] text-[#7a6454] font-medium">
          Berlaku untuk pesanan Depo Lembang
        </span>
        <div className="flex items-center gap-2">
          {DISCOUNT_CARDS.map((item, idx) => {
            const isActive = currentIndex === idx;
            return (
              <button
                type="button"
                key={item.id}
                onClick={() => setCurrentIndex(idx)}
                className={`relative h-2 rounded-full transition-all duration-500 overflow-hidden cursor-pointer ${
                  isActive 
                    ? 'w-8 bg-[#BEB5A9]' 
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
