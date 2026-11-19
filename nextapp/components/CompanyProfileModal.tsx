'use client';

import React from 'react';
import { COMPANY_INFO } from '@/lib/products';
import { IAPLogo } from '@/components/IAPLogo';
import { 
  X, 
  Target, 
  Compass, 
  Building2, 
  MapPin, 
  CheckCircle2, 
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
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        onClick={onClose} 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" 
      />

      {/* Modal Dialog Window */}
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-apple border border-[#BEB5A9] overflow-hidden z-10 flex flex-col max-h-[90vh]">
        
        {/* Header with Uxintace Espresso Bar */}
        <div className="px-6 py-5 bg-[#291C0E] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-2xl shadow-apple-pill">
              <IAPLogo size={34} showText={false} />
            </div>
            <div>
              <h3 className="font-heading text-base font-black tracking-tight text-white">
                Profil Perusahaan PT IAP
              </h3>
              <p className="text-xs text-[#BEB5A9]">
                PT IHSAN ABDUL PATAH : Perdagangan Umum &amp; Jasa Terpercaya
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#BEB5A9] hover:text-white hover:bg-white/10 rounded-full transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 text-[#291C0E]">
          
          {/* Tentang Kami Card */}
          <div className="bg-[#E1D4C2]/20 rounded-2xl p-6 border border-[#BEB5A9]/50 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#6E473B]">
              <Building2 className="w-4 h-4 text-[#6E473B]" />
              <span>Tentang Perusahaan</span>
            </div>
            <h4 className="font-heading text-lg sm:text-xl font-black text-[#291C0E] leading-tight">
              Penyedia Material Konstruksi dan Jasa Sumur Bor Profesional
            </h4>
            <p className="text-xs sm:text-sm text-[#6E473B]/90 leading-relaxed font-medium">
              PT Ihsan Abdul Patah melayani pengadaan material konstruksi bersertifikasi SNI dan jasa pengeboran sumur artesis untuk kontraktor, proyek komersial, dan hunian pribadi.
            </p>
            <p className="text-xs sm:text-sm text-[#6E473B]/90 leading-relaxed font-medium">
              Kami menjamin pasokan stabil, akurasi timbangan, pengiriman tepat waktu dengan armada mandiri, dan metode pembayaran fleksibel termasuk COD di lokasi proyek.
            </p>
          </div>

          {/* Visi & Misi Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Visi */}
            <div className="md:col-span-5 bg-[#291C0E] text-white rounded-2xl p-6 flex flex-col justify-between shadow-apple">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 text-[#E1D4C2] flex items-center justify-center font-black">
                  <Target className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-bold text-[#BEB5A9] uppercase tracking-wider">
                  Visi Perusahaan
                </h4>
                <p className="text-sm sm:text-base font-bold leading-relaxed text-[#E1D4C2]">
                  &ldquo;{COMPANY_INFO.visi}&rdquo;
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center gap-2 text-xs text-[#BEB5A9]">
                <CheckCircle2 className="w-4 h-4 text-[#E1D4C2]" />
                <span>Kemitraan Jangka Panjang</span>
              </div>
            </div>

            {/* Misi */}
            <div className="md:col-span-7 bg-[#E1D4C2]/20 rounded-2xl p-6 border border-[#BEB5A9]/50 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#6E473B]">
                <Compass className="w-4 h-4 text-[#6E473B]" />
                <span>Misi Strategis PT IAP</span>
              </div>

              <div className="space-y-2.5">
                {COMPANY_INFO.misi.map((m, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-[#291C0E]">
                    <div className="w-5 h-5 rounded-full bg-[#E1D4C2] text-[#291C0E] flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5 border border-[#BEB5A9]">
                      {idx + 1}
                    </div>
                    <p className="leading-relaxed text-[#6E473B]/90 font-medium">{m}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Alamat & Kontak Resmi Lembang */}
          <div className="bg-[#E1D4C2]/30 rounded-2xl p-6 border border-[#BEB5A9] space-y-4">
            <h4 className="text-xs font-bold text-[#6E473B] uppercase tracking-wider">
              Kantor Pusat &amp; Depo Material
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="flex items-start gap-2 text-[#291C0E]">
                <MapPin className="w-4 h-4 text-[#6E473B] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-sm text-[#291C0E]">Alamat Depo:</strong>
                  <p className="text-[#6E473B]/90 mt-0.5 font-medium">{COMPANY_INFO.address}</p>
                </div>
              </div>

              <div className="space-y-2">
                <strong className="block text-sm text-[#291C0E]">Kontak Resmi:</strong>
                <a 
                  href={COMPANY_INFO.whatsapp1} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#6E473B] font-bold hover:underline"
                >
                  <MessageCircle className="w-4 h-4 text-[#6E473B]" />
                  <span>{COMPANY_INFO.phone1} (Pak Ihsan : Penjualan)</span>
                </a>
                <a 
                  href={COMPANY_INFO.whatsapp2} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#6E473B] font-bold hover:underline"
                >
                  <MessageCircle className="w-4 h-4 text-[#6E473B]" />
                  <span>{COMPANY_INFO.phone2} (Layanan RAB Proyek)</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-[#E1D4C2]/20 border-t border-[#BEB5A9] flex items-center justify-between">
          <a
            href={COMPANY_INFO.whatsapp1}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6E473B] text-white hover:bg-[#58372d] text-xs font-bold shadow-apple-pill transition-all"
          >
            <MessageCircle className="w-4 h-4 text-[#E1D4C2]" />
            <span>Chat WhatsApp</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-full bg-[#291C0E] text-white hover:bg-[#1a1209] text-xs font-bold transition-all cursor-pointer shadow-apple-pill"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
};
