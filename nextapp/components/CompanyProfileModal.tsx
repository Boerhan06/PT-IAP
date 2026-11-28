'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPANY_INFO } from '@/lib/products';
import { IAPLogo } from '@/components/IAPLogo';
import { APPLE_EASE } from '@/components/MotionPrimitives';
import { 
  X, 
  MapPin, 
  MessageCircle,
  ExternalLink
} from 'lucide-react';

interface CompanyProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CompanyProfileModal: React.FC<CompanyProfileModalProps> = ({
  isOpen,
  onClose
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Wide Editorial Modal Dialog Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: APPLE_EASE }}
            className="relative w-full max-w-6xl bg-white rounded-[28px] sm:rounded-[32px] shadow-apple-floating border border-[#BEB5A9] overflow-hidden z-10 flex flex-col max-h-[92vh]"
          >
        
        {/* Header Bar */}
        <div className="px-6 sm:px-8 py-4 sm:py-5 bg-[#291C0E] text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="bg-white p-1.5 rounded-2xl shadow-apple-pill shrink-0">
              <IAPLogo size={36} showText={false} />
            </div>
            <div>
              <h3 className="font-heading text-base sm:text-lg font-black tracking-tight text-white">
                PT IHSAN ABDUL PATAH
              </h3>
              <p className="text-xs text-[#E1D4C2]/85 font-medium">
                Distributor Material SNI &amp; Jasa Sumur Bor &bull; Lembang
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#E1D4C2] hover:text-white hover:bg-white/10 rounded-full transition-all cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Wide 2-Row Bento Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-5 text-[#291C0E]">
          
          {/* Row 1: Tentang Perusahaan (7 cols) + Visi (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            
            {/* Tentang Kami */}
            <div className="lg:col-span-7 bg-[#FAF7F2] rounded-3xl p-6 border border-[#BEB5A9]/70 flex flex-col justify-between space-y-5">
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-[#6E473B] uppercase tracking-wider block">
                  Tentang Perusahaan
                </span>
                <h4 className="font-heading text-xl sm:text-2xl font-black text-[#291C0E] leading-tight">
                  Material Konstruksi &amp; Sumur Bor Profesional
                </h4>
                <p className="text-xs sm:text-sm text-[#4F3B2F] leading-relaxed font-medium">
                  PT Ihsan Abdul Patah melayani pengadaan material bangunan bersertifikasi SNI dan pengeboran sumur artesis untuk kontraktor, proyek komersial, dan hunian dengan pasokan langsung dari pabrik.
                </p>
              </div>

              {/* 3 Core Strengths Strip */}
              <div className="grid grid-cols-3 gap-2.5 pt-1">
                <div className="rounded-2xl bg-white border border-[#BEB5A9]/60 p-3">
                  <span className="font-heading text-base sm:text-lg font-black text-[#291C0E] block">28+ SKU</span>
                  <span className="text-[11px] text-[#5C4438] font-semibold">Material Full SNI</span>
                </div>
                <div className="rounded-2xl bg-white border border-[#BEB5A9]/60 p-3">
                  <span className="font-heading text-base sm:text-lg font-black text-[#291C0E] block">Armada</span>
                  <span className="text-[11px] text-[#5C4438] font-semibold">Dump Truck Mandiri</span>
                </div>
                <div className="rounded-2xl bg-white border border-[#BEB5A9]/60 p-3">
                  <span className="font-heading text-base sm:text-lg font-black text-[#291C0E] block">COD</span>
                  <span className="text-[11px] text-[#5C4438] font-semibold">Bayar di Lokasi</span>
                </div>
              </div>
            </div>

            {/* Visi Perusahaan */}
            <div className="lg:col-span-5 bg-[#291C0E] text-white rounded-3xl p-6 flex flex-col justify-between shadow-apple border border-[#6E473B]/50 space-y-5">
              <div className="space-y-3">
                <span className="text-[11px] font-bold text-[#E1D4C2] uppercase tracking-wider block">
                  Visi Perusahaan
                </span>
                <p className="font-heading text-base sm:text-lg font-bold leading-relaxed text-white">
                  &ldquo;{COMPANY_INFO.visi}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-white/15 flex items-center justify-between text-xs text-[#E1D4C2]/90 font-medium">
                <span>Kemitraan Jangka Panjang</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] font-bold text-[#E1D4C2]">
                  B2B &amp; Proyek
                </span>
              </div>
            </div>

          </div>

          {/* Row 2: Misi Strategis 2x2 Grid (7 cols) + Kantor & Kontak Resmi (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            
            {/* Misi Strategis in 2x2 Bento Grid */}
            <div className="lg:col-span-7 bg-[#FAF7F2] rounded-3xl p-6 border border-[#BEB5A9]/70 space-y-4">
              <span className="text-[11px] font-bold text-[#6E473B] uppercase tracking-wider block">
                Misi Strategis
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {COMPANY_INFO.misi.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-white border border-[#BEB5A9]/60 space-y-1.5"
                  >
                    <span className="inline-block text-[10px] font-mono font-black px-2 py-0.5 rounded-full bg-[#E1D4C2]/60 text-[#291C0E]">
                      0{idx + 1}
                    </span>
                    <p className="text-xs text-[#4F3B2F] leading-relaxed font-medium">
                      {m}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Kantor Pusat & Kontak Resmi */}
            <div className="lg:col-span-5 bg-[#FAF7F2] rounded-3xl p-6 border border-[#BEB5A9]/70 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#6E473B] uppercase tracking-wider">
                    Kantor &amp; Depo Material
                  </span>
                  <a
                    href={COMPANY_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6E473B] hover:text-[#291C0E] hover:underline"
                  >
                    <span>Buka Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </a>
                </div>

                <div className="p-3.5 rounded-2xl bg-white border border-[#BEB5A9]/60 flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#6E473B] shrink-0 mt-0.5" strokeWidth={1.75} />
                  <p className="text-xs text-[#291C0E] leading-relaxed font-semibold">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-bold text-[#6E473B] uppercase tracking-wider block">
                  Kontak Resmi
                </span>
                <a 
                  href={COMPANY_INFO.whatsapp1} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-2xl bg-white hover:bg-[#E1D4C2]/30 border border-[#BEB5A9]/60 transition-colors"
                >
                  <div>
                    <span className="text-xs font-extrabold text-[#291C0E] block">{COMPANY_INFO.phone1}</span>
                    <span className="text-[11px] text-[#5C4438] font-medium">Pak Ihsan &bull; Penjualan</span>
                  </div>
                  <MessageCircle className="w-4 h-4 text-[#6E473B] shrink-0" strokeWidth={1.75} />
                </a>

                <a 
                  href={COMPANY_INFO.whatsapp2} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-2xl bg-white hover:bg-[#E1D4C2]/30 border border-[#BEB5A9]/60 transition-colors"
                >
                  <div>
                    <span className="text-xs font-extrabold text-[#291C0E] block">{COMPANY_INFO.phone2}</span>
                    <span className="text-[11px] text-[#5C4438] font-medium">Layanan RAB Proyek</span>
                  </div>
                  <MessageCircle className="w-4 h-4 text-[#6E473B] shrink-0" strokeWidth={1.75} />
                </a>
              </div>
            </div>

          </div>

        </div>

        {/* Footer Actions */}
        <div className="px-6 sm:px-8 py-4 bg-[#FAF7F2] border-t border-[#BEB5A9]/60 flex items-center justify-between gap-3">
          <a
            href={COMPANY_INFO.whatsapp1}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6E473B] text-white hover:bg-[#58372d] text-xs font-bold shadow-apple-pill transition-all"
          >
            <MessageCircle className="w-4 h-4 text-[#E1D4C2]" strokeWidth={1.75} />
            <span>Chat WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-[#291C0E] text-white hover:bg-[#1a1209] text-xs font-bold transition-all cursor-pointer shadow-apple-pill"
          >
            Tutup
          </button>
        </div>

      </motion.div>
    </div>
      )}
    </AnimatePresence>
  );
};
