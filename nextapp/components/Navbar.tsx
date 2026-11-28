'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPANY_INFO } from '@/lib/products';
import { APPLE_EASE } from '@/components/MotionPrimitives';
import { 
  ShoppingBag, 
  Search, 
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  UserCheck,
  User,
  ShieldCheck,
  Lock
} from 'lucide-react';

interface NavbarProps {
  isB2BMode: boolean;
  onToggleB2B: () => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenRadar: () => void;
  onOpenBoQ: () => void;
  onOpenProfile: () => void;
  onOpenLogin: () => void;
  onOpenRegister: () => void;
}

type NavTab = 'katalog' | 'ongkir' | 'radar' | 'rab' | 'profil' | 'kontak';

export const Navbar: React.FC<NavbarProps> = ({
  isB2BMode,
  onToggleB2B,
  cartCount,
  onOpenCart,
  onOpenSearch,
  onOpenRadar,
  onOpenBoQ,
  onOpenProfile,
  onOpenLogin,
  onOpenRegister
}) => {
  const [activeTab, setActiveTab] = useState<NavTab>('katalog');
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLinks = [
    {
      id: 'katalog' as NavTab,
      label: 'Katalog',
      hasDropdown: true,
      onClick: () => {
        setActiveTab('katalog');
        const el = document.getElementById('katalog');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'ongkir' as NavTab,
      label: 'Ongkir',
      hasDropdown: false,
      onClick: () => {
        setActiveTab('ongkir');
        const el = document.getElementById('kalkulator');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'radar' as NavTab,
      label: 'Peta Ongkir',
      hasDropdown: false,
      onClick: () => {
        setActiveTab('radar');
        onOpenRadar();
      }
    },
    {
      id: 'rab' as NavTab,
      label: 'RAB',
      hasDropdown: false,
      onClick: () => {
        setActiveTab('rab');
        onOpenBoQ();
      }
    },
    {
      id: 'profil' as NavTab,
      label: 'Profil',
      hasDropdown: true,
      onClick: () => {
        setActiveTab('profil');
        onOpenProfile();
      }
    },
    {
      id: 'kontak' as NavTab,
      label: 'WhatsApp',
      hasDropdown: false,
      onClick: () => {
        setActiveTab('kontak');
        window.open(COMPANY_INFO.whatsapp1, '_blank', 'noopener,noreferrer');
      }
    }
  ];

  return (
    <header className="sticky top-2 sm:top-2.5 z-40 w-full px-4 sm:px-6 lg:px-8 transition-all">
      {/* 
        Dark Pill Container (Warna bar bawah di referensi pengguna)
        Isi elemen & tata letak: bar atas di referensi pengguna
      */}
      <div className="max-w-[1840px] mx-auto bg-[#1c1510]/95 backdrop-blur-2xl rounded-full border border-white/10 shadow-2xl px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-6 transition-all">
        
        {/* Left: Circular White Logo Badge + Brand Name */}
        <div className="flex items-center gap-3 shrink-0">
          <a 
            href="#" 
            className="flex items-center gap-2.5 group hover:opacity-95 transition-opacity"
            title="PT IHSAN ABDUL PATAH"
          >
            {/* Circular Logo Container with Pure White Background */}
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white flex items-center justify-center p-1 shadow-md border border-white/20 group-hover:scale-105 transition-transform shrink-0 overflow-hidden ring-2 ring-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="/images/iap-logo-circle.png" 
                alt="Logo PT IHSAN ABDUL PATAH"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            
            <div className="flex flex-col">
              <span className="font-heading font-black text-base sm:text-lg tracking-tight text-white leading-tight">
                PT. IAP
              </span>
              <span className="hidden sm:block text-[10px] font-medium text-[#BEB5A9] -mt-0.5 tracking-normal">
                Material &amp; Jasa
              </span>
            </div>
          </a>
        </div>

        {/* Center: Clean Horizontal Text Navigation Links (Isi Nav Atas) */}
        <nav className="hidden lg:flex items-center justify-center gap-1 xl:gap-2">
          {navLinks.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={item.onClick}
                className={`relative flex items-center gap-1 px-3.5 py-2 text-xs font-semibold rounded-full transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-white font-bold'
                    : 'text-white/80 hover:text-white hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-white/15 rounded-full z-0"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
                {item.hasDropdown && (
                  <ChevronDown className="relative z-10 w-3 h-3 text-white/50 group-hover:text-white transition-colors" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Shopping Bag + Search + Divider + Login + White Pill Button */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          
          {/* Quick Search Trigger */}
          <button
            onClick={onOpenSearch}
            className="p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Cari Material & Layanan (Ctrl+K)"
          >
            <Search className="w-4 h-4 sm:w-5 sm:h-5 text-white/90" />
          </button>

          {/* Cart Drawer Trigger with Badge */}
          <button
            onClick={onOpenCart}
            className="relative p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Buka Keranjang Pesanan"
          >
            <ShoppingBag className="w-5 h-5 text-white/90" />
            <AnimatePresence mode="popLayout">
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 520, damping: 24 }}
                  className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center px-1.5 py-0.2 text-[9px] font-black bg-[#6E473B] text-white rounded-full min-w-[16px] h-4 border border-[#1c1510] shadow-sm"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Vertical Subtle Divider */}
          <div className="hidden sm:block h-4 w-px bg-white/20 mx-0.5" />

          {/* Text Login Link */}
          <button
            onClick={onOpenLogin}
            className="hidden sm:inline-block text-xs font-semibold text-white/80 hover:text-white transition-colors cursor-pointer px-2 py-1.5"
          >
            Masuk
          </button>

          {/* White Pill Primary Action Button with Arrow (Gaya Bar Bawah) */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
              className="flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white text-[#1c1510] hover:bg-[#E1D4C2] text-xs font-bold shadow-md transition-all transform active:scale-95 cursor-pointer"
              title="Menu Skema Grosir & Akun"
            >
              <span>{isB2BMode ? 'Grosir' : 'Eceran'}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#1c1510]" />
            </button>

            {/* Floating Dropdown Menu in Matching Dark Glass */}
            <AnimatePresence>
              {isAccountMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.2, ease: APPLE_EASE }}
                  style={{ transformOrigin: 'top right' }}
                  className="absolute right-0 mt-3 w-64 bg-[#1c1510] rounded-[24px] border border-[#E1D4C2]/20 shadow-apple-floating p-2.5 z-50 text-white"
                >
                
                {/* Wholesale / Retail Toggle */}
                <div 
                  onClick={() => {
                    onToggleB2B();
                    setIsAccountMenuOpen(false);
                  }}
                  className="p-3 rounded-2xl bg-white/10 hover:bg-white/15 transition-colors cursor-pointer mb-1 border border-white/10"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-white">
                      {isB2BMode ? 'Skema Grosir' : 'Skema Eceran'}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-[#1c1510]">
                      Ganti
                    </span>
                  </div>
                  <p className="text-[11px] text-[#BEB5A9] mt-0.5">
                    {isB2BMode ? 'Diskon borongan proyek aktif' : 'Beralih ke diskon partai besar'}
                  </p>
                </div>

                {/* Login & Register Options */}
                <button
                  onClick={() => {
                    setIsAccountMenuOpen(false);
                    onOpenLogin();
                  }}
                  className="w-full text-left flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-white/10 text-xs font-bold text-white transition-colors cursor-pointer"
                >
                  <User className="w-4 h-4 text-[#E1D4C2]" />
                  <span>Login Rekanan</span>
                </button>

                <button
                  onClick={() => {
                    setIsAccountMenuOpen(false);
                    onOpenRegister();
                  }}
                  className="w-full text-left flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-white/10 text-xs font-bold text-white transition-colors cursor-pointer"
                >
                  <UserCheck className="w-4 h-4 text-[#E1D4C2]" />
                  <span>Daftar Kontraktor Baru</span>
                </button>

                <button
                  onClick={() => {
                    setIsAccountMenuOpen(false);
                    onOpenProfile();
                  }}
                  className="w-full text-left flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-white/10 text-xs font-bold text-white transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-[#E1D4C2]" />
                  <span>Legalitas &amp; Sertifikasi SNI</span>
                </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Hamburger Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-full text-white/90 hover:bg-white/10 transition-all cursor-pointer focus:outline-none"
            aria-label="Menu Navigasi Mobile"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 text-white" />
            ) : (
              <Menu className="w-5 h-5 text-white" />
            )}
          </button>

        </div>

      </div>

      {/* Mobile Drawer Panel with Matching Dark Theme */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            ref={mobileMenuRef}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: APPLE_EASE }}
            className="lg:hidden max-w-[1840px] mx-auto mt-2 bg-[#1c1510] rounded-[28px] border border-[#E1D4C2]/20 p-5 space-y-4 shadow-apple-floating text-white"
          >
          {/* Wholesale Status Banner */}
          <div 
            onClick={() => {
              onToggleB2B();
              setIsMobileMenuOpen(false);
            }}
            className="p-3.5 rounded-2xl bg-white/10 border border-white/15 transition-all cursor-pointer flex items-center justify-between"
          >
            <div className="space-y-0.5">
              <span className="text-xs font-black text-white block">
                {isB2BMode ? 'Skema Borongan / Grosir (Aktif)' : 'Skema Eceran (Aktif)'}
              </span>
              <p className="text-[11px] text-[#BEB5A9]">
                {isB2BMode ? 'Diskon proyek & harga tangan pertama diterapkan.' : 'Klik untuk mengaktifkan potongan partai besar.'}
              </p>
            </div>
            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full uppercase bg-white text-[#1c1510]">
              Ganti
            </span>
          </div>

          {/* Navigation Links Grid */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  item.onClick();
                  setIsMobileMenuOpen(false);
                }}
                className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-left font-semibold text-white/90 transition-colors flex items-center justify-between"
              >
                <span>{item.label}</span>
                {item.hasDropdown && <ChevronDown className="w-3 h-3 text-white/50" />}
              </button>
            ))}
          </div>

          {/* Mobile Auth Buttons */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenLogin();
              }}
              className="w-full py-2.5 rounded-full border border-white/20 text-xs font-bold text-white hover:bg-white/10 transition-all cursor-pointer"
            >
              Masuk
            </button>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenRegister();
              }}
              className="w-full py-2.5 rounded-full bg-white text-[#1c1510] hover:bg-[#E1D4C2] text-xs font-bold shadow-md transition-all cursor-pointer"
            >
              Daftar Rekanan
            </button>
          </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
