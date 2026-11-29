'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Product } from '@/types';
import { formatRupiah } from '@/lib/utils';
import { 
  Plus, 
  Minus, 
  ShoppingCart, 
  Check, 
  Percent, 
  ShieldCheck, 
  MessageCircle 
} from 'lucide-react';

interface ProductCardProps {
  product: Product;
  isB2BMode: boolean;
  onAddToCart: (productId: string, qty: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isB2BMode,
  onAddToCart
}) => {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const qualifiesForB2B = isB2BMode || qty >= product.moqB2B;
  const currentPrice = qualifiesForB2B ? product.priceB2B : product.priceRetail;
  const discountPercent = Math.round(((product.priceRetail - product.priceB2B) / product.priceRetail) * 100);

  const handleQtyChange = (delta: number) => {
    setQty(prev => Math.max(1, prev + delta));
  };

  const handleAdd = () => {
    onAddToCart(product.id, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  const displayImage = imgError ? product.fallbackImg : product.image;

  // Generate WhatsApp order message for single item
  const waMessage = encodeURIComponent(
    `Halo PT IHSAN ABDUL PATAH (PT. IAP),\n` +
    `Saya tertarik memesan material berikut:\n` +
    `• Produk: ${product.name}\n` +
    `• Jumlah: ${qty} ${product.unit}\n` +
    `• Skema: ${qualifiesForB2B ? 'Harga Borongan/Grosir' : 'Harga Eceran'}\n` +
    `• Estimasi Total: ${formatRupiah(currentPrice * qty)}\n\n` +
    `Mohon info ketersediaan stok & jadwal pengiriman armada. Terima kasih.`
  );

  return (
    <div className="bg-white rounded-[28px] border border-[#BEB5A9]/75 shadow-apple hover:shadow-apple-hover hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col group">
      
      {/* Product Image Media Frame (Clickable to /produk/[id]) */}
      <Link 
        href={`/produk/${product.id}`}
        className="relative h-48 w-full overflow-hidden bg-[#E1D4C2]/30 rounded-t-[28px] block cursor-pointer"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={displayImage}
          alt={product.name}
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-[#291C0E]/90 text-[#E1D4C2] backdrop-blur-md shadow-apple-pill">
            {product.badge}
          </span>
          {discountPercent > 0 && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#E1D4C2] text-[#291C0E] shadow-xs border border-[#BEB5A9]">
              -{discountPercent}%
            </span>
          )}
        </div>

        {/* Certificate Badge */}
        <div className="absolute bottom-3 right-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold bg-white/95 text-[#291C0E] backdrop-blur-md shadow-apple-pill border border-[#BEB5A9]/60">
            {product.cert}
          </span>
        </div>
      </Link>

      {/* Product Content Details */}
      <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between space-y-4">
        <div>
          <div className="text-xs font-semibold text-[#6E473B] mb-1">
            {product.subname}
          </div>
          <Link href={`/produk/${product.id}`} className="block group/title">
            <h3 className="font-heading text-base font-extrabold text-[#291C0E] group-hover/title:text-[#6E473B] group-hover/title:underline transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>
          <div className="pt-1.5">
            <Link 
              href={`/produk/${product.id}`}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6E473B] hover:text-[#291C0E] hover:underline"
            >
              <span>Detail Produk</span>
              <span className="text-[#6E473B]">↗</span>
            </Link>
          </div>
        </div>

        {/* Dual Tier Pricing Box */}
        <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#BEB5A9]/60 space-y-2">
          {/* Retail vs B2B comparison */}
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#4F3B2F] font-medium">Eceran</span>
            <span className={`font-semibold ${!qualifiesForB2B ? 'text-[#291C0E] font-bold' : 'text-[#6E473B]/75 line-through'}`}>
              {formatRupiah(product.priceRetail)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-black text-[#291C0E] block">
                Grosir
              </span>
              <span className="text-[10px] text-[#5C4438] font-semibold">{product.b2bLabel}</span>
            </div>
            <div className="text-right">
              <span className="text-base font-black text-[#6E473B]">
                {formatRupiah(product.priceB2B)}
              </span>
              <span className="text-[10px] text-[#5C4438] font-semibold block">/{product.unit}</span>
            </div>
          </div>

          {/* Active Applied Tier Notification */}
          <div className="pt-2 border-t border-[#BEB5A9]/40 flex items-center justify-between text-[11px]">
            <span className="text-[#4F3B2F] font-medium">Status</span>
            <span className={`font-bold px-2.5 py-0.5 rounded-full text-[10px] ${
              qualifiesForB2B 
                ? 'bg-[#E1D4C2] text-[#291C0E] border border-[#BEB5A9]' 
                : 'bg-[#f4efe8] text-[#6E473B] border border-[#BEB5A9]/50'
            }`}>
              {qualifiesForB2B ? 'Grosir Aktif' : 'Eceran'}
            </span>
          </div>
        </div>

        {/* Quantity Stepper & Add to Cart Action */}
        <div className="space-y-2.5 pt-1">
          <div className="flex items-center gap-2">
            <div className="flex items-center border border-[#BEB5A9] rounded-full overflow-hidden bg-white shadow-xs">
              <button
                onClick={() => handleQtyChange(-1)}
                className="p-2 text-[#291C0E] hover:bg-[#E1D4C2]/30 transition-colors"
                title="Kurangi kuantitas"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-10 text-center text-xs font-bold text-[#291C0E] focus:outline-none"
              />
              <button
                onClick={() => handleQtyChange(1)}
                className="p-2 text-[#291C0E] hover:bg-[#E1D4C2]/30 transition-colors"
                title="Tambah kuantitas"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              onClick={handleAdd}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full text-xs font-bold shadow-apple-pill transition-all transform active:scale-95 cursor-pointer ${
                added
                  ? 'bg-[#291C0E] text-white'
                  : 'bg-[#6E473B] text-white hover:bg-[#58372d]'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Masuk</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-4 text-[#E1D4C2]" />
                  <span>Tambah</span>
                </>
              )}
            </button>
          </div>

          {/* Quick WA Chat & Subtotal Row */}
          <div className="flex items-center justify-between text-[11px] pt-1 border-t border-[#BEB5A9]/20">
            <span className="text-[#A78D78]">
              Subtotal: <strong className="text-[#291C0E]">{formatRupiah(currentPrice * qty)}</strong>
            </span>

            <a
              href={`https://wa.me/6285265458819?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#6E473B] font-bold hover:text-[#291C0E] transition-colors"
              title="Pesan lewat WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#6E473B]" />
              <span>Pesan WA</span>
            </a>
          </div>
        </div>

      </div>

    </div>
  );
};
