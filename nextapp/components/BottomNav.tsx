'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { COMPANY_INFO } from '@/lib/products';
import { 
  Boxes, 
  Truck, 
  MapPin, 
  Calculator, 
  Building2 
} from 'lucide-react';

export type NavTabId = 'katalog' | 'ongkir' | 'radar' | 'rab' | 'profil' | 'kontak';

// Official WhatsApp icon from Simple Icons
export const WhatsAppSimpleIcon: React.FC<{ className?: string; size?: number }> = ({ 
  className = 'w-[22px] h-[22px]', 
  size = 22 
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

interface BottomNavProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
  onOpenRadar: () => void;
  onOpenBoQ: () => void;
  onOpenProfile: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  onOpenRadar,
  onOpenBoQ,
  onOpenProfile
}) => {
  const navItems = [
    {
      id: 'katalog' as NavTabId,
      label: 'Katalog',
      icon: (props: { className?: string }) => (
        <Boxes {...props} size={22} strokeWidth={1.9} />
      ),
      onClick: () => {
        onSelectTab('katalog');
        const el = document.getElementById('katalog');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'ongkir' as NavTabId,
      label: 'Cek Ongkir',
      icon: (props: { className?: string }) => (
        <Truck {...props} size={22} strokeWidth={1.9} />
      ),
      onClick: () => {
        onSelectTab('ongkir');
        const el = document.getElementById('kalkulator');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    {
      id: 'radar' as NavTabId,
      label: 'Peta Ongkir',
      icon: (props: { className?: string }) => (
        <MapPin {...props} size={22} strokeWidth={1.9} />
      ),
      onClick: () => {
        onSelectTab('radar');
        onOpenRadar();
      }
    },
    {
      id: 'rab' as NavTabId,
      label: 'Hitung RAB',
      icon: (props: { className?: string }) => (
        <Calculator {...props} size={22} strokeWidth={1.9} />
      ),
      onClick: () => {
        onSelectTab('rab');
        onOpenBoQ();
      }
    },
    {
      id: 'profil' as NavTabId,
      label: 'Profil PT',
      icon: (props: { className?: string }) => (
        <Building2 {...props} size={22} strokeWidth={1.9} />
      ),
      onClick: () => {
        onSelectTab('profil');
        onOpenProfile();
      }
    },
    {
      id: 'kontak' as NavTabId,
      label: 'Hubungi WA',
      icon: (props: { className?: string }) => (
        <WhatsAppSimpleIcon {...props} size={22} />
      ),
      onClick: () => {
        onSelectTab('kontak');
        window.open(COMPANY_INFO.whatsapp1, '_blank', 'noopener,noreferrer');
      }
    }
  ];

  return (
    <nav 
      aria-label="Navigasi Menu Bawah"
      className="lg:hidden fixed bottom-3 inset-x-2 sm:inset-x-6 z-40 max-w-lg mx-auto pb-[max(0.25rem,env(safe-area-inset-bottom))]"
    >
      {/* Floating Apple Island Dock Container */}
      <div className="bg-white/95 backdrop-blur-2xl rounded-full border border-[#BEB5A9]/70 shadow-apple-floating px-2 py-1.5 flex items-center justify-between transition-all">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const IconComponent = item.icon;

          return (
            <button
              key={item.id}
              onClick={item.onClick}
              className={`relative flex-1 flex flex-col items-center justify-center py-1 px-0.5 rounded-full transition-all duration-200 cursor-pointer group active:scale-95 ${
                isActive 
                  ? 'text-[#6E473B]' 
                  : 'text-[#A78D78] hover:text-[#291C0E]'
              }`}
            >
              {/* Icon Container with consistent 22px dimension and alignment */}
              <div className="w-[22px] h-[22px] flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5">
                <IconComponent 
                  className={`w-[22px] h-[22px] transition-colors duration-200 ${
                    isActive 
                      ? 'text-[#6E473B]' 
                      : 'text-[#A78D78] group-hover:text-[#291C0E]'
                  }`} 
                />
              </div>

              {/* Label */}
              <span className={`text-[9.5px] tracking-tight mt-0.5 transition-colors duration-200 text-center leading-tight whitespace-nowrap ${
                isActive 
                  ? 'font-bold text-[#6E473B]' 
                  : 'font-medium text-[#A78D78] group-hover:text-[#291C0E]'
              }`}>
                {item.label}
              </span>

              {/* Subtle Apple-style Active Indicator Dot */}
              <div className="h-1.5 flex items-center justify-center mt-0.5">
                {isActive && (
                  <motion.span
                    layoutId="bottom-nav-dot"
                    transition={{ type: 'spring', stiffness: 460, damping: 30 }}
                    className="w-1 h-1 rounded-full bg-[#6E473B] shadow-xs"
                  />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
