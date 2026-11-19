'use client';

import React, { useState, useEffect, useRef } from 'react';
import { COMPANY_INFO } from '@/lib/products';
import { 
  Boxes, 
  Truck, 
  MapPin, 
  Calculator, 
  Building2, 
  MessageCircle, 
  Search, 
  ShoppingCart, 
  ChevronDown,
  Menu,
  X,
  UserCheck,
  User,
  ShieldCheck
} from 'lucide-react';
import { WhatsAppSimpleIcon } from '@/components/BottomNav';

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

  const navItems = [
    {
      id: 'katalog' as NavTab,
      label: 'Katalog',
      icon: (props: { className?: string }) => <Boxes {...props} size={22} strokeWidth={1.9} />,
      onClick: () => {
        setActiveTab('katalog');
        const el = document.getElementById('katalog');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'ongkir' as NavTab,
      label: 'Cek Ongkir',
      icon: (props: { className?: string }) => <Truck {...props} size={22} strokeWidth={1.9} />,
      onClick: () => {
        setActiveTab('ongkir');
        const el = document.getElementById('kalkulator');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'radar' as NavTab,
      label: 'Lacak GPS',
      icon: (props: { className?: string }) => <MapPin {...props} size={22} strokeWidth={1.9} />,
      onClick: () => {
        setActiveTab('radar');
        onOpenRadar();
      }
    },
    {
      id: 'rab' as NavTab,
      label: 'Hitung RAB',
      icon: (props: { className?: string }) => <Calculator {...props} size={22} strokeWidth={1.9} />,
      onClick: () => {
        setActiveTab('rab');
        onOpenBoQ();
      }
    },
    {
      id: 'profil' as NavTab,
      label: 'Profil PT',
      icon: (props: { className?: string }) => <Building2 {...props} size={22} strokeWidth={1.9} />,
      onClick: () => {
        setActiveTab('profil');
        onOpenProfile();
      }
    },
    {
      id: 'kontak' as NavTab,
      label: 'Hubungi WA',
      icon: (props: { className?: string }) => <WhatsAppSimpleIcon {...props} size={22} />,
      onClick: () => {
        setActiveTab('kontak');
        window.open(COMPANY_INFO.whatsapp1, '_blank', 'noopener,noreferrer');
      }
    }
  ];

  return (
    <header className="sticky top-0 z-40 w-full px-2 sm:px-4 pt-0 transition-all">
      <div className="max-w-7xl mx-auto bg-white/98 backdrop-blur-2xl rounded-b-[24px] sm:rounded-b-[28px] border-b border-x border-[#BEB5A9]/50 shadow-apple px-3.5 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-2 sm:gap-4 transition-all">
        
        {/* Left: Brand Monogram Round Badge with White Background + Satoshi Typography */}
        <div className="flex items-center gap-3 shrink-0">
          <a 
            href="#" 
            className="flex items-center gap-2.5 group hover:opacity-95 transition-opacity"
            title="PT IHSAN ABDUL PATAH"
          >
            {/* Circular Logo Container with White Background & Subtle Border */}
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white flex items-center justify-center p-1 shadow-apple-pill border border-[#BEB5A9]/70 group-hover:scale-105 transition-transform shrink-0 overflow-hidden ring-2 ring-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="/images/iap-logo-circle.png" 
                alt="Logo PT IHSAN ABDUL PATAH"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            
            <div className="flex flex-col">
              <span className="font-heading font-black text-base sm:text-lg tracking-tight text-[#291C0E] leading-tight">
                PT. IAP
              </span>
              <span className="hidden sm:block text-[10px] font-semibold text-[#6E473B] -mt-0.5 tracking-normal">
                PT IHSAN ABDUL PATAH
              </span>
            </div>
          </a>
        </div>

        {/* Center: Stacked Icon-on-top + Text-below Navigation Tabs (Desktop) */}
        <nav className="hidden lg:flex items-center justify-center gap-1 sm:gap-2 h-full">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={item.onClick}
                className={`relative flex flex-col items-center justify-center h-full px-3.5 py-2 group transition-all duration-200 cursor-pointer ${
                  isActive ? 'text-[#6E473B]' : 'text-[#A78D78] hover:text-[#291C0E]'
                }`}
              >
                <div className="w-[22px] h-[22px] flex items-center justify-center mb-1 transition-transform duration-200 group-hover:-translate-y-0.5">
                  <Icon 
                    className={`w-[22px] h-[22px] transition-colors duration-200 ${
                      isActive ? 'text-[#6E473B]' : 'text-[#A78D78] group-hover:text-[#6E473B]'
                    }`} 
                  />
                </div>

                <span className={`text-[11px] tracking-tight transition-colors duration-200 ${
                  isActive ? 'font-bold text-[#6E473B]' : 'font-medium text-[#7a6454] group-hover:text-[#291C0E]'
                }`}>
                  {item.label}
                </span>

                {/* Active Indicator Bar on the Bottom Edge (Warm Chestnut #6E473B) */}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-[3px] bg-[#6E473B] rounded-t-full shadow-xs animate-in fade-in duration-200" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Actions, Utilities & Dropdown Pill Button */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          
          {/* Quick WA Contact Icon */}
          <a
            href={COMPANY_INFO.whatsapp1}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 sm:p-2.5 rounded-full text-[#A78D78] hover:text-[#6E473B] hover:bg-[#E1D4C2]/30 transition-colors"
            title="Chat WhatsApp Sales"
          >
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
          </a>

          {/* Quick Search Icon */}
          <button
            onClick={onOpenSearch}
            className="p-2 sm:p-2.5 rounded-full text-[#A78D78] hover:text-[#6E473B] hover:bg-[#E1D4C2]/30 transition-colors cursor-pointer"
            title="Cari Material & Layanan (Ctrl+K)"
          >
            <Search className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Cart Drawer Trigger with Badge */}
          <button
            onClick={onOpenCart}
            className="relative p-2 sm:p-2.5 rounded-full text-[#A78D78] hover:text-[#6E473B] hover:bg-[#E1D4C2]/30 transition-colors cursor-pointer"
            title="Buka Keranjang Belanja"
          >
            <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 inline-flex items-center justify-center px-1.5 py-0.2 text-[9px] font-black bg-[#6E473B] text-white rounded-full min-w-[16px] h-4">
                {cartCount}
              </span>
            )}
          </button>

          {/* Dropdown Pill Button */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
              className={`flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full border-2 text-xs font-bold transition-all cursor-pointer shadow-xs ${
                isAccountMenuOpen
                  ? 'border-[#6E473B] bg-[#6E473B] text-white shadow-apple-pill'
                  : 'border-[#6E473B] text-[#6E473B] bg-white hover:bg-[#E1D4C2]/30'
              }`}
              title="Menu Rekanan & Akun"
            >
              <span>{isB2BMode ? 'Grosir' : 'Eceran'}</span>
              <ChevronDown 
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isAccountMenuOpen ? 'rotate-180' : ''
                }`} 
              />
            </button>

            {/* Floating Dropdown Menu */}
            {isAccountMenuOpen && (
              <div className="absolute right-0 mt-3 w-64 bg-white/98 backdrop-blur-2xl rounded-[24px] border border-[#BEB5A9] shadow-apple-floating p-2.5 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                
                {/* Wholesale / Retail Toggle */}
                <div 
                  onClick={() => {
                    onToggleB2B();
                    setIsAccountMenuOpen(false);
                  }}
                  className="p-3 rounded-2xl bg-[#E1D4C2]/30 hover:bg-[#E1D4C2]/50 transition-colors cursor-pointer mb-1 border border-[#BEB5A9]/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-[#291C0E]">
                      {isB2BMode ? 'Skema Grosir' : 'Skema Eceran'}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#6E473B] text-white">
                      Ganti
                    </span>
                  </div>
                  <p className="text-[11px] text-[#A78D78] mt-0.5">
                    {isB2BMode ? 'Diskon borongan proyek aktif' : 'Beralih ke diskon partai besar'}
                  </p>
                </div>

                {/* Login & Register Options */}
                <button
                  onClick={() => {
                    setIsAccountMenuOpen(false);
                    onOpenLogin();
                  }}
                  className="w-full text-left flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-[#E1D4C2]/30 text-xs font-bold text-[#291C0E] transition-colors cursor-pointer"
                >
                  <User className="w-4 h-4 text-[#6E473B]" />
                  <span>Login Rekanan</span>
                </button>

                <button
                  onClick={() => {
                    setIsAccountMenuOpen(false);
                    onOpenRegister();
                  }}
                  className="w-full text-left flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-[#E1D4C2]/30 text-xs font-bold text-[#291C0E] transition-colors cursor-pointer"
                >
                  <UserCheck className="w-4 h-4 text-[#6E473B]" />
                  <span>Daftar Kontraktor Baru</span>
                </button>

                <button
                  onClick={() => {
                    setIsAccountMenuOpen(false);
                    onOpenProfile();
                  }}
                  className="w-full text-left flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-[#E1D4C2]/30 text-xs font-bold text-[#291C0E] transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-[#6E473B]" />
                  <span>Legalitas &amp; Sertifikasi SNI</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-full text-[#291C0E] hover:bg-[#E1D4C2]/30 border border-[#BEB5A9] bg-white transition-all shadow-xs cursor-pointer focus:outline-none"
            aria-label="Menu Navigasi Mobile"
          >
            {isMobileMenuOpen ? (
              <X className="w-4 h-4 text-[#291C0E]" />
            ) : (
              <Menu className="w-4 h-4 text-[#291C0E]" />
            )}
          </button>

        </div>

      </div>

      {/* Mobile Drawer Panel with Icon+Text Navigation Grid */}
      {isMobileMenuOpen && (
        <div 
          ref={mobileMenuRef}
          className="lg:hidden max-w-7xl mx-auto mt-2 bg-white/98 backdrop-blur-2xl rounded-[24px] border border-[#BEB5A9] p-4 space-y-3 shadow-apple-floating animate-in slide-in-from-top-3 duration-200"
        >
          {/* Wholesale Status Banner */}
          <div 
            onClick={() => {
              onToggleB2B();
              setIsMobileMenuOpen(false);
            }}
            className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
              isB2BMode 
                ? 'bg-[#E1D4C2]/50 border-[#BEB5A9] text-[#291C0E]' 
                : 'bg-[#f8faf6] border-[#BEB5A9]/50 text-[#7a6454]'
            }`}
          >
            <div className="space-y-0.5">
              <span className="text-xs font-black text-[#291C0E] block">
                {isB2BMode ? 'Skema Borongan / Grosir (Aktif)' : 'Skema Eceran (Aktif)'}
              </span>
              <p className="text-[11px] text-[#A78D78]">
                {isB2BMode ? 'Diskon proyek & harga tangan pertama diterapkan.' : 'Klik untuk mengaktifkan potongan partai besar.'}
              </p>
            </div>
            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full uppercase bg-[#6E473B] text-white">
              Ganti
            </span>
          </div>

          {/* Navigation Grid */}
          <div className="grid grid-cols-3 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    item.onClick();
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all duration-200 cursor-pointer text-center ${
                    isActive 
                      ? 'bg-[#E1D4C2]/60 border-[#6E473B] text-[#6E473B]' 
                      : 'bg-white border-[#BEB5A9]/40 text-[#A78D78] hover:bg-[#E1D4C2]/20 hover:text-[#291C0E]'
                  }`}
                >
                  <div className="w-[22px] h-[22px] flex items-center justify-center mb-1.5">
                    <Icon className={`w-[22px] h-[22px] transition-colors duration-200 ${isActive ? 'text-[#6E473B]' : 'text-[#A78D78]'}`} />
                  </div>
                  <span className={`text-[11px] transition-colors duration-200 ${isActive ? 'font-black' : 'font-semibold'}`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Mobile Auth Buttons */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#BEB5A9]/30">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenLogin();
              }}
              className="w-full py-2.5 rounded-full border border-[#BEB5A9] text-xs font-bold text-[#291C0E] hover:bg-[#E1D4C2]/30 transition-all cursor-pointer"
            >
              Login Masuk
            </button>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenRegister();
              }}
              className="w-full py-2.5 rounded-full bg-[#6E473B] text-white hover:bg-[#58372d] text-xs font-bold shadow-apple-pill transition-all cursor-pointer"
            >
              Daftar Rekanan
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
