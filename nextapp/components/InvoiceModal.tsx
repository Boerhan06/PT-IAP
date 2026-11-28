'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CartItem, ShippingMethod, PaymentMethod } from '@/types';
import { LOGISTICS_HUBS, calculateCartTotals, COMPANY_INFO } from '@/lib/products';
import { IAPLogo } from '@/components/IAPLogo';
import { APPLE_EASE } from '@/components/MotionPrimitives';
import { formatRupiah } from '@/lib/utils';
import { 
  X, 
  Printer, 
  Radio, 
  QrCode, 
  FileCheck, 
  MessageCircle,
  CheckCircle2
} from 'lucide-react';

interface InvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  isB2BMode: boolean;
  selectedLocation: string;
  shippingMethod: ShippingMethod;
  paymentMethod: PaymentMethod;
  onOpenRadar: () => void;
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({
  isOpen,
  onClose,
  cart,
  isB2BMode,
  selectedLocation,
  shippingMethod,
  paymentMethod,
  onOpenRadar
}) => {
  const totals = calculateCartTotals(cart, isB2BMode, selectedLocation, shippingMethod);
  const currentHub = LOGISTICS_HUBS[selectedLocation] || LOGISTICS_HUBS.lembang;
  
  const today = new Date();
  const invNumber = `INV/IAP/${today.getFullYear()}/${today.getMonth() + 1}/${Math.floor(1000 + Math.random() * 9000)}`;
  const dateStr = today.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

  const getPaymentLabel = () => {
    if (paymentMethod === 'va') return 'Transfer Bank / Virtual Account (BCA / Mandiri)';
    if (paymentMethod === 'manual') return 'Proforma Invoice Proyek (Termin Rekanan)';
    return 'Bayar di Lokasi (COD) saat Material Tiba';
  };

  const handlePrint = () => {
    window.print();
  };

  const handleTrackRadar = () => {
    onClose();
    onOpenRadar();
  };

  const waInvoiceMessage = encodeURIComponent(
    `Halo PT IAP, saya telah menerbitkan Faktur nomor *${invNumber}* sebesar *${formatRupiah(totals.grandTotal)}*.\nMohon verifikasi pesanan dan konfirmasi jadwal pengiriman ke ${currentHub.label}. Terima kasih!`
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs no-print"
          />

          {/* Modal Dialog Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: APPLE_EASE }}
            className="relative w-full max-w-3xl bg-white rounded-3xl shadow-apple-floating border border-[#BEB5A9] overflow-hidden z-10 flex flex-col max-h-[92vh]"
          >
        
        {/* Header Actions (Excluded in Print) */}
        <div className="px-6 py-4 bg-[#E1D4C2]/30 border-b border-[#BEB5A9]/40 flex items-center justify-between no-print">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-[#E1D4C2] text-[#291C0E] border border-[#BEB5A9]">
              <FileCheck className="w-5 h-5 text-[#6E473B]" />
            </span>
            <div>
              <h3 className="font-heading text-sm font-bold text-[#291C0E]">Faktur Pemesanan Material</h3>
              <p className="text-[11px] text-[#A78D78] font-medium">Dokumen resmi pengadaan material PT Ihsan Abdul Patah</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-[#291C0E] text-white rounded-full text-xs font-bold hover:bg-[#1a1209] transition-all shadow-apple-pill cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#E1D4C2]" />
              <span>Cetak / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-[#A78D78] hover:text-[#291C0E] rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div id="printable-invoice" className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 text-[#291C0E] bg-white">
          
          {/* Corporate Letterhead */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-2 border-[#291C0E]">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-[#E1D4C2]/30 rounded-2xl border border-[#BEB5A9]">
                <IAPLogo size={42} showText={false} />
              </div>
              <div>
                <h1 className="font-heading text-lg font-black tracking-tight text-[#291C0E]">{COMPANY_INFO.name}</h1>
                <p className="text-xs text-[#6E473B]/90 font-medium">{COMPANY_INFO.address}</p>
                <p className="text-xs text-[#6E473B]/90 font-medium">Telepon: {COMPANY_INFO.phone1} / {COMPANY_INFO.phone2}</p>
              </div>
            </div>

            <div className="text-left sm:text-right space-y-1">
              <div className="inline-block px-3 py-1 rounded-full bg-[#E1D4C2] text-[#291C0E] text-xs font-black border border-[#BEB5A9]">
                PROFORMA INVOICE
              </div>
              <div className="text-xs font-mono font-bold text-[#291C0E]">{invNumber}</div>
              <div className="text-xs text-[#A78D78] font-medium">Tanggal: {dateStr}</div>
            </div>
          </div>

          {/* Customer & Destination Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-[#E1D4C2]/20 p-4 rounded-2xl border border-[#BEB5A9]/50">
            <div>
              <span className="text-[#A78D78] text-xs font-semibold block mb-1">
                Ditujukan Kepada:
              </span>
              <div className="font-bold text-sm text-[#291C0E]">Klien Rekanan PT IAP</div>
              <div className="text-[#6E473B]/90 font-medium">Status: Terverifikasi</div>
              <div className="text-[#6E473B]/90 mt-1 font-medium">
                Keterangan: <strong className="text-[#291C0E]">Pengadaan Material Konstruksi</strong>
              </div>
            </div>

            <div>
              <span className="text-[#A78D78] text-xs font-semibold block mb-1">
                Tujuan Pengiriman &amp; Metode Bayar:
              </span>
              <div className="font-bold text-[#291C0E]">{currentHub.label}</div>
              <div className="text-[#6E473B]/90 font-medium">
                Depo Asal: Lembang ({currentHub.distanceKm} km)
              </div>
              <div className="text-[#6E473B]/90 mt-1 font-medium">
                Metode: <strong className="text-[#291C0E]">{getPaymentLabel()}</strong>
              </div>
            </div>
          </div>

          {/* Items Table */}
          <div className="border border-[#BEB5A9]/60 rounded-2xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#E1D4C2]/30 border-b border-[#BEB5A9]/60 text-[#291C0E] font-bold">
                <tr>
                  <th className="py-2.5 px-3 text-center w-10">No</th>
                  <th className="py-2.5 px-3">Nama Material</th>
                  <th className="py-2.5 px-3 text-center">Jumlah</th>
                  <th className="py-2.5 px-3 text-right">Harga Satuan</th>
                  <th className="py-2.5 px-3 text-right">Total (IDR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#BEB5A9]/30">
                {totals.itemsCalculated.map((item, idx) => (
                  <tr key={item.productId} className="hover:bg-[#E1D4C2]/10">
                    <td className="py-2.5 px-3 text-center font-bold text-[#A78D78]">{idx + 1}</td>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-[#291C0E]">{item.product.name}</div>
                      <div className="text-[10px] text-[#A78D78]">{item.product.subname} &bull; {item.product.cert}</div>
                    </td>
                    <td className="py-2.5 px-3 text-center font-bold text-[#291C0E]">
                      {item.qty} {item.product.unit.split(' ')[0]}
                    </td>
                    <td className="py-2.5 px-3 text-right font-medium text-[#6E473B]">
                      {formatRupiah(item.unitPrice)}
                    </td>
                    <td className="py-2.5 px-3 text-right font-bold text-[#291C0E]">
                      {formatRupiah(item.lineTotal)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Calculation Summary & Digital Verification */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end pt-2">
            
            {/* Digital Signature & Verification Box */}
            <div className="sm:col-span-7 bg-[#E1D4C2]/20 p-4 rounded-2xl border border-[#BEB5A9]/50 flex items-center gap-4">
              <div className="w-20 h-20 bg-white p-1.5 rounded-xl border border-[#BEB5A9] flex items-center justify-center flex-shrink-0">
                <QrCode className="w-16 h-16 text-[#291C0E]" />
              </div>
              <div className="space-y-1 text-[11px]">
                <div className="font-bold text-[#291C0E] flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6E473B]" />
                  <span>Validasi Resmi PT IHSAN ABDUL PATAH</span>
                </div>
                <div className="text-[#6E473B]/90 font-medium">
                  Pindai QR untuk validasi keaslian dokumen transaksi dan status pengiriman armada.
                </div>
                <div className="font-mono text-[9px] text-[#A78D78]">
                  REF: IAP-{Math.random().toString(36).substring(2, 10).toUpperCase()}
                </div>
              </div>
            </div>

            {/* Financial Totals */}
            <div className="sm:col-span-5 space-y-2 text-xs">
              <div className="flex justify-between text-[#6E473B]/90 font-medium">
                <span>Dasar Pengenaan Pajak (DPP):</span>
                <span className="font-bold text-[#291C0E]">{formatRupiah(totals.taxableBase)}</span>
              </div>

              {totals.b2bPartnershipDiscount > 0 && (
                <div className="flex justify-between text-[#6E473B] font-semibold">
                  <span>Diskon Borongan:</span>
                  <span>-{formatRupiah(totals.b2bPartnershipDiscount)}</span>
                </div>
              )}

              <div className="flex justify-between text-[#6E473B]/90 font-medium">
                <span>PPN 11%:</span>
                <span className="font-bold text-[#291C0E]">{formatRupiah(totals.ppn11)}</span>
              </div>

              <div className="flex justify-between text-[#6E473B]/90 font-medium">
                <span>Ongkos Kirim:</span>
                <span className="font-bold text-[#291C0E]">{formatRupiah(totals.shippingRate)}</span>
              </div>

              <div className="pt-2 border-t border-[#291C0E] flex justify-between items-baseline font-black">
                <span className="text-xs font-bold text-[#291C0E]">Total Tagihan:</span>
                <span className="text-lg text-[#6E473B]">{formatRupiah(totals.grandTotal)}</span>
              </div>
            </div>

          </div>

          {/* BAST Notice */}
          <div className="text-[11px] text-[#6E473B] p-3 rounded-xl bg-[#E1D4C2]/30 border border-[#BEB5A9] font-medium">
            <strong>Catatan Pengiriman:</strong> Material dikirim langsung dari Depo Pusat Lembang disertai Surat Jalan resmi. Penyerahan fisik diverifikasi mandor di lokasi proyek.
          </div>

        </div>

        {/* Modal Footer Controls (Excluded in Print) */}
        <div className="px-6 py-4 bg-[#E1D4C2]/20 border-t border-[#BEB5A9]/40 flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-2">
            <button
              onClick={handleTrackRadar}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#BEB5A9] text-[#291C0E] hover:bg-[#E1D4C2]/40 text-xs font-bold transition-all shadow-apple-pill active:scale-98 cursor-pointer"
            >
              <Radio className="w-4 h-4 text-[#6E473B] animate-pulse" />
              <span>Lacak Armada</span>
            </button>

            <a
              href={`https://wa.me/6285265458819?text=${waInvoiceMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6E473B] text-white hover:bg-[#58372d] text-xs font-bold transition-all shadow-apple-pill active:scale-98"
            >
              <MessageCircle className="w-4 h-4 text-[#E1D4C2]" />
              <span>Konfirmasi via WA</span>
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-5 py-2.5 rounded-full bg-[#291C0E] text-white hover:bg-[#1a1209] text-xs font-bold transition-all shadow-apple-pill active:scale-98 cursor-pointer"
            >
              Cetak PDF
            </button>
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-full bg-[#BEB5A9]/40 text-[#291C0E] hover:bg-[#BEB5A9]/60 text-xs font-bold transition-all active:scale-98 cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>

      </motion.div>
    </div>
      )}
    </AnimatePresence>
  );
};
