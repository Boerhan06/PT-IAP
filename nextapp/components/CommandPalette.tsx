'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CATALOG_PRODUCTS, COMPANY_INFO } from '@/lib/products';
import { APPLE_EASE } from '@/components/MotionPrimitives';
import { formatRupiah } from '@/lib/utils';
import { 
  Search, 
  X, 
  Package, 
  FileSpreadsheet, 
  ShoppingCart, 
  ArrowRight,
  Radio,
  Building2,
  MessageCircle
} from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (productId: string) => void;
  onOpenCart: () => void;
  onOpenRadar: () => void;
  onOpenBoQ: () => void;
  onOpenProfile: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onOpenCart,
  onOpenRadar,
  onOpenBoQ,
  onOpenProfile
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredProducts = CATALOG_PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.subname.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Palette Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.24, ease: APPLE_EASE }}
            className="relative w-full max-w-xl bg-white rounded-3xl shadow-apple-floating border border-[#BEB5A9] overflow-hidden z-10 flex flex-col"
          >
        
        {/* Search Input Bar */}
        <div className="p-4 border-b border-[#BEB5A9]/40 flex items-center gap-3 bg-[#E1D4C2]/30">
          <Search className="w-5 h-5 text-[#6E473B]" />
          <input
            type="text"
            autoFocus
            placeholder="Cari besi beton, semen, pasir truk, bata, sumur bor..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm font-semibold text-[#291C0E] placeholder:text-[#A78D78] focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#A78D78] hover:text-[#291C0E] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-3 space-y-4 text-xs">
          
          {/* Quick Actions */}
          <div>
            <div className="text-xs font-bold text-[#A78D78] px-2 mb-1.5 uppercase tracking-wider">
              Akses Cepat
            </div>
            <div className="space-y-1">
              <a
                href={COMPANY_INFO.whatsapp1}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-2.5 rounded-2xl hover:bg-[#E1D4C2]/30 text-left transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-[#6E473B]" />
                  <span className="font-bold text-[#291C0E]">Chat WhatsApp Tim Penjualan</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#A78D78]" />
              </a>

              <button
                onClick={() => { onClose(); onOpenProfile(); }}
                className="w-full flex items-center justify-between p-2.5 rounded-2xl hover:bg-[#E1D4C2]/30 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Building2 className="w-4 h-4 text-[#6E473B]" />
                  <span className="font-bold text-[#291C0E]">Profil Perusahaan &amp; Visi Misi</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#A78D78]" />
              </button>

              <button
                onClick={() => { onClose(); onOpenCart(); }}
                className="w-full flex items-center justify-between p-2.5 rounded-2xl hover:bg-[#E1D4C2]/30 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <ShoppingCart className="w-4 h-4 text-[#6E473B]" />
                  <span className="font-bold text-[#291C0E]">Buka Keranjang Pesanan</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#A78D78]" />
              </button>

              <button
                onClick={() => { onClose(); onOpenRadar(); }}
                className="w-full flex items-center justify-between p-2.5 rounded-2xl hover:bg-[#E1D4C2]/30 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Radio className="w-4 h-4 text-[#6E473B] animate-pulse" />
                  <span className="font-bold text-[#291C0E]">Lacak Posisi Truk GPS</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#A78D78]" />
              </button>

              <button
                onClick={() => { onClose(); onOpenBoQ(); }}
                className="w-full flex items-center justify-between p-2.5 rounded-2xl hover:bg-[#E1D4C2]/30 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <FileSpreadsheet className="w-4 h-4 text-[#6E473B]" />
                  <span className="font-bold text-[#291C0E]">Kalkulator RAB Proyek</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[#A78D78]" />
              </button>
            </div>
          </div>

          {/* Catalog Products */}
          <div>
            <div className="text-xs font-bold text-[#A78D78] px-2 mb-1.5 uppercase tracking-wider">
              Material ({filteredProducts.length})
            </div>
            {filteredProducts.length === 0 ? (
              <div className="p-4 text-center text-[#A78D78] font-medium">
                Material tidak ditemukan. Coba kata kunci lain.
              </div>
            ) : (
              <div className="space-y-1">
                {filteredProducts.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onSelectProduct(p.id);
                      onClose();
                    }}
                    className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-[#E1D4C2]/30 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <Package className="w-4 h-4 text-[#6E473B]" />
                      <div>
                        <div className="font-bold text-[#291C0E]">{p.name}</div>
                        <div className="text-[10px] text-[#A78D78]">{p.subname} &bull; {p.cert}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-black text-[#6E473B]">{formatRupiah(p.priceB2B)}</div>
                      <div className="text-[9px] text-[#A78D78] font-medium">Grosir /{p.unit}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Footer shortcuts */}
        <div className="p-3 bg-[#E1D4C2]/20 border-t border-[#BEB5A9]/40 flex items-center justify-between text-[11px] text-[#A78D78] font-medium">
          <span>Tekan <kbd className="px-1.5 py-0.5 rounded bg-white border border-[#BEB5A9] font-mono font-bold text-[#291C0E]">Esc</kbd> untuk menutup</span>
          <span>Shortcut: <kbd className="px-1.5 py-0.5 rounded bg-white border border-[#BEB5A9] font-mono font-bold text-[#291C0E]">Ctrl+K</kbd></span>
        </div>

      </motion.div>
    </div>
      )}
    </AnimatePresence>
  );
};
