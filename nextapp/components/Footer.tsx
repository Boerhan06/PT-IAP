'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { COMPANY_INFO } from '@/lib/products';
import { 
  ArrowUpRight, 
  MapPin, 
  Phone, 
  MessageCircle, 
  CloudSun
} from 'lucide-react';
import { Reveal } from '@/components/MotionPrimitives';

interface FooterProps {
  onOpenProfile?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenProfile }) => {
  const [currentTime, setCurrentTime] = useState<string>('05:00 WIB');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format WIB (UTC+7)
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      setCurrentTime(`${hours}:${minutes} WIB`);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="w-full px-4 sm:px-6 lg:px-8 pt-6 pb-36 sm:pb-24 mt-8">
      <div className="max-w-[1840px] mx-auto">
      
      {/* Main Apple / Editorial White Card Container */}
      <Reveal className="relative bg-white rounded-[36px] sm:rounded-[48px] border border-[#BEB5A9]/75 shadow-apple p-7 sm:p-12 lg:p-14 overflow-hidden">
        
        {/* Top 4-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 relative z-10">
          
          {/* Column 1: Brand Statement (4 cols) */}
          <div className="lg:col-span-4 pr-0 lg:pr-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/iap-logo-hd.png?v=3"
              alt="Logo PT. IAP"
              className="h-10 sm:h-11 w-auto object-contain mb-3.5"
            />
            <h3 className="font-heading text-lg sm:text-xl font-bold text-[#291C0E] leading-snug">
              Distributor resmi material konstruksi di Lembang.
            </h3>
            <p className="text-xs text-[#7a6454] mt-3 leading-relaxed">
              Besi SNI, semen, pasir, dan sumur bor se-Bandung Raya.
            </p>
          </div>

          {/* Column 2: Explore Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-xs font-bold text-[#A78D78] uppercase tracking-wider block">
              Explore
            </span>
            <ul className="space-y-2 text-xs sm:text-sm font-medium text-[#291C0E]">
              <li>
                <a href="#katalog" className="hover:text-[#6E473B] transition-colors">
                  Katalog Material
                </a>
              </li>
              <li>
                <a href="#ongkir" className="hover:text-[#6E473B] transition-colors">
                  Cek Ongkir Depo
                </a>
              </li>
              <li>
                <a href="#kalkulator" className="hover:text-[#6E473B] transition-colors">
                  Prediksi Ongkir
                </a>
              </li>
              <li>
                <a href="#boq" className="hover:text-[#6E473B] transition-colors">
                  Kalkulator RAB
                </a>
              </li>
              <li>
                {onOpenProfile ? (
                  <button 
                    onClick={onOpenProfile}
                    className="hover:text-[#6E473B] transition-colors cursor-pointer text-left"
                  >
                    Profil Perusahaan
                  </button>
                ) : (
                  <a href="#profil" className="hover:text-[#6E473B] transition-colors">
                    Profil Perusahaan
                  </a>
                )}
              </li>
            </ul>
          </div>

          {/* Column 3: Follow us / Channels (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-xs font-bold text-[#A78D78] uppercase tracking-wider block">
              Follow Us
            </span>
            <div className="flex flex-wrap gap-2">
              <a
                href={COMPANY_INFO.whatsapp1}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF7F2] hover:bg-[#E1D4C2]/50 border border-[#BEB5A9]/50 text-xs font-semibold text-[#291C0E] transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#6E473B]" strokeWidth={1.75} />
                <span>@pt.iap.wa</span>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF7F2] hover:bg-[#E1D4C2]/50 border border-[#BEB5A9]/50 text-xs font-semibold text-[#291C0E] transition-all"
              >
                <span>@pt.iap.id</span>
              </a>

              <a
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF7F2] hover:bg-[#E1D4C2]/50 border border-[#BEB5A9]/50 text-xs font-semibold text-[#291C0E] transition-all"
              >
                <MapPin className="w-4 h-4 text-[#6E473B]" strokeWidth={1.75} />
                <span>Depo Lembang</span>
              </a>

              <a
                href={`tel:${COMPANY_INFO.phone1}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF7F2] hover:bg-[#E1D4C2]/50 border border-[#BEB5A9]/50 text-xs font-semibold text-[#291C0E] transition-all"
              >
                <Phone className="w-4 h-4 text-[#6E473B]" strokeWidth={1.75} />
                <span>(022) 278-6204</span>
              </a>
            </div>
          </div>

          {/* Column 4: Quick Action CTAs (3 cols) */}
          <div className="lg:col-span-3 flex flex-col justify-start space-y-5 pt-1">
            
            {/* CTA 1: Call / WA Sales */}
            <a
              href={COMPANY_INFO.whatsapp1}
              target="_blank"
              rel="noopener noreferrer"
              className="group block space-y-0.5"
            >
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-extrabold text-base sm:text-lg text-[#d9532f] group-hover:underline">
                  Hubungi Kami
                </span>
                <ArrowUpRight className="w-[18px] h-[18px] text-[#d9532f] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
              </div>
              <p className="text-xs text-[#A78D78] font-medium">
                Order cepat via WhatsApp
              </p>
            </a>

            {/* CTA 2: Catalog & Official Quotes */}
            <a
              href="#katalog"
              className="group block space-y-0.5"
            >
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-extrabold text-base sm:text-lg text-[#291C0E] group-hover:underline">
                  Lihat Katalog
                </span>
                <ArrowUpRight className="w-[18px] h-[18px] text-[#291C0E] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
              </div>
              <p className="text-xs text-[#A78D78] font-medium">
                Daftar harga grosir
              </p>
            </a>

          </div>

        </div>

        {/* Center Giant Typography: "pt.iap" (Full Visible) */}
        <div className="relative mt-8 sm:mt-10 pb-2 sm:pb-4 select-none pointer-events-none w-full">
          <div className="font-heading font-black text-[22vw] sm:text-[20vw] lg:text-[220px] xl:text-[260px] leading-[1.05] tracking-tighter text-[#291C0E] text-left">
            pt.iap
          </div>
        </div>

      </Reveal>

      {/* Bottom Sub-Bar: Copyright & Lembang Realtime Weather/Status */}
      <div className="mt-4 px-2 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-[#4F3B2F] font-semibold text-canvas-shadow">
        <div className="flex items-center gap-2 font-medium">
          <span>PT. IAP &copy; {new Date().getFullYear()}</span>
          <span>&bull;</span>
          <span className="hover:underline cursor-pointer">Kebijakan Privasi</span>
          <span>&bull;</span>
          <span className="hover:underline cursor-pointer">Syarat &amp; Ketentuan</span>
        </div>

        <div className="flex items-center gap-2 font-medium text-[#291C0E]">
          <span>Lembang, Bandung Barat</span>
          <span>&bull;</span>
          <span className="font-mono">{currentTime}</span>
          <span>&bull;</span>
          <span className="flex items-center gap-1 text-[#6E473B]">
            <CloudSun className="w-3.5 h-3.5" />
            <span>19&deg;C Sejuk</span>
          </span>
        </div>
      </div>

      </div>
    </footer>
  );
};
