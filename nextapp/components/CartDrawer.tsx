'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CartItem, ShippingMethod, PaymentMethod } from '@/types';
import { LOGISTICS_HUBS, calculateCartTotals, COMPANY_INFO } from '@/lib/products';
import { supabase } from '@/lib/supabase';
import { APPLE_EASE } from '@/components/MotionPrimitives';
import { CustomSelect } from '@/components/CustomSelect';
import { formatRupiah } from '@/lib/utils';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Truck, 
  CreditCard, 
  Percent,
  ArrowRight,
  MessageCircle
} from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQty: (productId: string, newQty: number) => void;
  onRemoveItem: (productId: string) => void;
  isB2BMode: boolean;
  selectedLocation: string;
  onSelectLocation: (locKey: string) => void;
  shippingMethod: ShippingMethod;
  onSelectShippingMethod: (method: ShippingMethod) => void;
  paymentMethod: PaymentMethod;
  onSelectPaymentMethod: (method: PaymentMethod) => void;
  onProceedToInvoice: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  isB2BMode,
  selectedLocation,
  onSelectLocation,
  shippingMethod,
  onSelectShippingMethod,
  paymentMethod,
  onSelectPaymentMethod,
  onProceedToInvoice
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [orderNotes, setOrderNotes] = useState('');

  const totals = calculateCartTotals(cart, isB2BMode, selectedLocation, shippingMethod);
  const currentHub = LOGISTICS_HUBS[selectedLocation] || LOGISTICS_HUBS.lembang;

  const saveOrderToSupabase = async () => {
    if (cart.length === 0) return;
    try {
      const now = new Date();
      const ym = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}`;
      const rand = Math.floor(1000 + Math.random() * 9000);
      const orderNumber = `IAP-${ym}-${rand}`;

      const cleanPhone = customerPhone.replace(/[^0-9]/g, '') || '085265458819';
      const normalizedPhone = cleanPhone.startsWith('0')
        ? `62${cleanPhone.slice(1)}`
        : cleanPhone.startsWith('62')
        ? cleanPhone
        : `62${cleanPhone}`;

      await supabase.from('orders').insert({
        order_number: orderNumber,
        customer_name: customerName.trim() || 'Pelanggan Web PT. IAP',
        customer_phone: normalizedPhone,
        delivery_location: currentHub.label,
        shipping_method: shippingMethod,
        payment_method: paymentMethod,
        items: totals.itemsCalculated.map((item) => ({
          product_id: item.productId,
          product_name: item.product.name,
          qty: item.qty,
          unit_price: item.unitPrice,
          line_total: item.lineTotal,
        })),
        subtotal: totals.subtotal,
        discount: totals.b2bPartnershipDiscount,
        shipping_rate: totals.shippingRate,
        tax: totals.ppn11,
        grand_total: totals.grandTotal,
        notes: orderNotes.trim() || '',
        status: 'pending',
      });
    } catch {
      // Tetap lanjut buka WA / Invoice meski jaringan lambat
    }
  };

  // Format WhatsApp Message for direct ordering
  const itemsText = totals.itemsCalculated
    .map((item, idx) => `${idx + 1}. ${item.product.name} (${item.qty} ${item.product.unit}) = ${formatRupiah(item.lineTotal)}`)
    .join('\n');

  const waCartMessage = encodeURIComponent(
    `Halo PT IAP, saya ingin memesan material berikut:\n\n` +
      (customerName.trim() ? `*Pemesan:* ${customerName.trim()}\n` : '') +
      (customerPhone.trim() ? `*No. WA:* ${customerPhone.trim()}\n` : '') +
      `${itemsText}\n\n*Lokasi Kirim:* ${currentHub.label}\n*Subtotal:* ${formatRupiah(totals.subtotal)}\n*Diskon Borongan:* -${formatRupiah(totals.b2bPartnershipDiscount)}\n*Ongkos Kirim:* ${formatRupiah(totals.shippingRate)}\n*Total Perkiraan:* ${formatRupiah(totals.grandTotal)}\n\nCatatan: ${orderNotes || 'Mohon konfirmasi stok dan jadwal kirim. Terima kasih!'}`
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Dark backdrop blur overlay */}
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />

          {/* Drawer Container */}
          <motion.div
            key="cart-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 340, mass: 0.9 }}
            className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col z-10 border-l border-[#BEB5A9]/50"
          >
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#BEB5A9]/40 flex items-center justify-between bg-[#E1D4C2]/30">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#291C0E] text-white">
              <ShoppingBag className="w-5 h-5 text-[#E1D4C2]" />
            </div>
            <div>
              <h2 className="font-heading text-base font-bold text-[#291C0E]">Keranjang Pesanan</h2>
              <div className="flex items-center gap-2 text-xs text-[#A78D78] font-medium">
                <span>{totals.uniqueProductsCount} Jenis Material</span>
                <span className="w-1 h-1 rounded-full bg-[#BEB5A9]" />
                <span className="font-bold text-[#6E473B] bg-[#E1D4C2] px-2 py-0.5 rounded-full text-[10px] border border-[#BEB5A9]">
                  {isB2BMode ? 'Harga Borongan' : 'Harga Eceran'}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#A78D78] hover:text-[#291C0E] hover:bg-white rounded-full transition-all cursor-pointer"
            title="Tutup Keranjang"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Items & Settings Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <motion.div
              key="cart-empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: APPLE_EASE }}
              className="text-center py-16 space-y-3"
            >
              <div className="w-16 h-16 mx-auto bg-[#E1D4C2]/30 rounded-full flex items-center justify-center text-[#A78D78]">
                <ShoppingBag className="w-8 h-8 opacity-40" />
              </div>
              <h3 className="font-heading text-base font-bold text-[#291C0E]">Keranjang Masih Kosong</h3>
              <p className="text-xs text-[#A78D78] max-w-xs mx-auto font-medium">
                Pilih material konstruksi atau perlengkapan sumur bor dari katalog untuk mulai memesan.
              </p>
            </motion.div>
          ) : (
            <>
              {/* Item List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-[#6E473B]">
                  <span>Daftar Material</span>
                  <span className="text-[10px] text-[#A78D78] font-medium">
                    (diskon grosir otomatis)
                  </span>
                </div>
                <AnimatePresence initial={false} mode="popLayout">
                  {totals.itemsCalculated.map((item) => (
                    <motion.div
                      layout
                      key={item.productId}
                      initial={{ opacity: 0, x: 24, scale: 0.97 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 40, scale: 0.95 }}
                      transition={{ duration: 0.24, ease: APPLE_EASE }}
                      className="p-3.5 rounded-2xl border border-[#BEB5A9]/50 bg-white hover:border-[#6E473B]/30 transition-colors flex gap-3 items-start shadow-xs"
                    >
                    <div className="w-14 h-14 rounded-xl bg-[#E1D4C2]/20 overflow-hidden flex-shrink-0 border border-[#BEB5A9]/30">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="text-xs font-bold text-[#291C0E] truncate">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.productId)}
                          className="text-[#A78D78] hover:text-red-600 transition-colors p-1 cursor-pointer"
                          title="Hapus material"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-[11px] text-[#A78D78] font-medium">
                        {formatRupiah(item.unitPrice)} /{item.product.unit}
                        {item.isB2BPrice && (
                          <span className="ml-1 text-[10px] text-[#6E473B] font-bold bg-[#E1D4C2] px-1.5 py-0.2 rounded-full border border-[#BEB5A9]">
                            Grosir
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        {/* Stepper */}
                        <div className="flex items-center border border-[#BEB5A9] rounded-full bg-[#E1D4C2]/20">
                          <button
                            onClick={() => onUpdateQty(item.productId, item.qty - 1)}
                            className="p-1 px-2 hover:bg-white text-[#291C0E] rounded-l-full transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-[#291C0E]">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => onUpdateQty(item.productId, item.qty + 1)}
                            className="p-1 px-2 hover:bg-white text-[#291C0E] rounded-r-full transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Line total */}
                        <div className="text-xs font-black text-[#291C0E]">
                          {formatRupiah(item.lineTotal)}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
                </AnimatePresence>
              </div>

              {/* Destination & Logistics Selection */}
              <div className="p-4 rounded-2xl bg-[#E1D4C2]/20 border border-[#BEB5A9]/50 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-[#291C0E]">
                  <span className="flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-[#6E473B]" />
                    <span>Tujuan Pengiriman</span>
                  </span>
                  <span className="text-[11px] text-[#A78D78] font-normal">
                    {currentHub.distanceKm} km dari Depo
                  </span>
                </div>

                <CustomSelect
                  value={selectedLocation}
                  onChange={onSelectLocation}
                  variant="rounded"
                  size="sm"
                  options={Object.values(LOGISTICS_HUBS).map((hub) => ({
                    value: hub.id,
                    label: hub.label,
                    sublabel: `${hub.distanceKm} km dari Depo`,
                  }))}
                />

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => onSelectShippingMethod('armada')}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-left cursor-pointer ${
                      shippingMethod === 'armada'
                        ? 'bg-white border-[#6E473B] ring-1 ring-[#6E473B]'
                        : 'bg-white/60 border-[#BEB5A9]'
                    }`}
                  >
                    <div className="text-[10px] text-[#A78D78]">Armada PT IAP:</div>
                    <div className="text-[#291C0E]">{formatRupiah(currentHub.armadaRate)}</div>
                  </button>

                  <button
                    onClick={() => onSelectShippingMethod('kargo')}
                    className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-left cursor-pointer ${
                      shippingMethod === 'kargo'
                        ? 'bg-white border-[#6E473B] ring-1 ring-[#6E473B]'
                        : 'bg-white/60 border-[#BEB5A9]'
                    }`}
                  >
                    <div className="text-[10px] text-[#A78D78]">Ekspedisi Kargo:</div>
                    <div className="text-[#291C0E]">{formatRupiah(currentHub.kargoRate)}</div>
                  </button>
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="p-4 rounded-2xl bg-[#E1D4C2]/20 border border-[#BEB5A9]/50 space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#291C0E]">
                  <CreditCard className="w-4 h-4 text-[#6E473B]" />
                  <span>Metode Pembayaran</span>
                </div>

                <div className="space-y-2 text-xs">
                  <label
                    onClick={() => onSelectPaymentMethod('cod')}
                    className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'cod'
                        ? 'bg-white border-[#6E473B] ring-1 ring-[#6E473B]'
                        : 'bg-white/60 border-[#BEB5A9]'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-[#291C0E]">Bayar di Lokasi (COD)</div>
                      <div className="text-[10px] text-[#A78D78]">Pelunasan tunai setelah barang diverifikasi</div>
                    </div>
                    <input 
                      type="radio" 
                      name="payMethod" 
                      checked={paymentMethod === 'cod'} 
                      onChange={() => onSelectPaymentMethod('cod')}
                      className="accent-[#6E473B]"
                    />
                  </label>

                  <label
                    onClick={() => onSelectPaymentMethod('va')}
                    className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'va'
                        ? 'bg-white border-[#6E473B] ring-1 ring-[#6E473B]'
                        : 'bg-white/60 border-[#BEB5A9]'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-[#291C0E]">Transfer Bank / VA</div>
                      <div className="text-[10px] text-[#A78D78]">BCA / Mandiri resmi perusahaan</div>
                    </div>
                    <input 
                      type="radio" 
                      name="payMethod" 
                      checked={paymentMethod === 'va'} 
                      onChange={() => onSelectPaymentMethod('va')}
                      className="accent-[#6E473B]"
                    />
                  </label>

                  <label
                    onClick={() => onSelectPaymentMethod('manual')}
                    className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'manual'
                        ? 'bg-white border-[#6E473B] ring-1 ring-[#6E473B]'
                        : 'bg-white/60 border-[#BEB5A9]'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-[#291C0E]">Proforma Invoice Proyek</div>
                      <div className="text-[10px] text-[#A78D78]">Termin resmi untuk kontraktor rekanan</div>
                    </div>
                    <input 
                      type="radio" 
                      name="payMethod" 
                      checked={paymentMethod === 'manual'} 
                      onChange={() => onSelectPaymentMethod('manual')}
                      className="accent-[#6E473B]"
                    />
                  </label>
                </div>
              </div>

              {/* Customer Info & Order Notes */}
              <div className="space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-xs font-bold text-[#291C0E] mb-1">
                      Nama / PIC Proyek
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: Pak Budi"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-[#E1D4C2]/20 border border-[#BEB5A9] rounded-xl px-3.5 py-2 text-xs text-[#291C0E] focus:outline-none focus:border-[#6E473B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#291C0E] mb-1">
                      No. WhatsApp
                    </label>
                    <input
                      type="tel"
                      placeholder="08xxxxxxxxxx"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-[#E1D4C2]/20 border border-[#BEB5A9] rounded-xl px-3.5 py-2 text-xs text-[#291C0E] focus:outline-none focus:border-[#6E473B]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#291C0E] mb-1">
                    Catatan Lokasi / Bongkar
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Masuk gang 3 meter, bongkar jam 10 pagi"
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    className="w-full bg-[#E1D4C2]/20 border border-[#BEB5A9] rounded-xl px-3.5 py-2 text-xs text-[#291C0E] focus:outline-none focus:border-[#6E473B]"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Financial Summary & Dual Action Buttons */}
        <AnimatePresence>
          {cart.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.24, ease: APPLE_EASE }}
              className="p-6 border-t border-[#BEB5A9]/40 bg-[#E1D4C2]/20 space-y-4"
            >
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#6E473B]/90 font-medium">
                <span>Subtotal Material:</span>
                <span className="font-semibold text-[#291C0E]">{formatRupiah(totals.subtotal)}</span>
              </div>

              {totals.b2bPartnershipDiscount > 0 && (
                <div className="flex justify-between text-[#6E473B] font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Percent className="w-3.5 h-3.5 text-[#6E473B]" />
                    <span>Diskon Borongan:</span>
                  </span>
                  <span>-{formatRupiah(totals.b2bPartnershipDiscount)}</span>
                </div>
              )}

              <div className="flex justify-between text-[#6E473B]/90 font-medium">
                <span>PPN 11%:</span>
                <span className="font-semibold text-[#291C0E]">{formatRupiah(totals.ppn11)}</span>
              </div>

              <div className="flex justify-between text-[#6E473B]/90 font-medium">
                <span>Ongkos Kirim Armada:</span>
                <span className="font-semibold text-[#291C0E]">{formatRupiah(totals.shippingRate)}</span>
              </div>

              <div className="pt-2 border-t border-[#BEB5A9]/40 flex justify-between items-baseline">
                <div>
                  <span className="text-xs font-bold text-[#291C0E] block">Total Tagihan:</span>
                  <span className="text-[10px] text-[#A78D78]">Termasuk PPN dan diskon volume</span>
                </div>
                <div className="text-xl font-black text-[#6E473B]">
                  {formatRupiah(totals.grandTotal)}
                </div>
              </div>
            </div>

            {/* Dual CTAs: WhatsApp Direct & Proforma Invoice */}
            <div className="space-y-2.5">
              <a
                href={`https://wa.me/6285265458819?text=${waCartMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  saveOrderToSupabase();
                }}
                className="w-full py-3.5 px-5 rounded-full bg-[#6E473B] text-white hover:bg-[#58372d] font-bold text-xs sm:text-sm shadow-apple-pill flex items-center justify-center gap-2 transition-all transform active:scale-98"
              >
                <MessageCircle className="w-4 h-4 text-[#E1D4C2]" />
                <span>Pesan via WhatsApp</span>
              </a>

              <button
                onClick={() => {
                  saveOrderToSupabase();
                  onProceedToInvoice();
                }}
                className="w-full py-3 px-5 rounded-full bg-[#291C0E] text-white hover:bg-[#1a1209] font-bold text-xs shadow-apple-pill flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer"
              >
                <span>Cetak Invoice</span>
                <ArrowRight className="w-4 h-4 text-[#BEB5A9]" />
              </button>
            </div>
          </motion.div>
          )}
        </AnimatePresence>

      </motion.div>
    </div>
      )}
    </AnimatePresence>
  );
};
