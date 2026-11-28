'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { APPLE_EASE } from '@/components/MotionPrimitives';
import { 
  X, 
  Calculator, 
  FileSpreadsheet, 
  UploadCloud, 
  CheckCircle2, 
  ArrowRight,
  Loader2
} from 'lucide-react';
import { formatRupiah } from '@/lib/utils';

interface BoQUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportAllToCart: (items: { productId: string; qty: number }[]) => void;
}

export const BoQUploadModal: React.FC<BoQUploadModalProps> = ({
  isOpen,
  onClose,
  onImportAllToCart
}) => {
  const [selectedFile, setSelectedFile] = useState<string | null>('RAB_Proyek_Rumah_Lembang.xlsx');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progressStep, setProgressStep] = useState(0);
  const [analyzed, setAnalyzed] = useState(false);

  const steps = [
    'Memindai format tabel & sel RAB...',
    'Mencocokkan spesifikasi besi SNI & semen ke katalog PT IAP...',
    'Menghitung potongan harga borongan volume...',
    'Analisis selesai: 4 material utama terpetakan!'
  ];

  const parsedItems = [
    {
      productId: 'besi-full-sni-10',
      name: 'Besi Beton Full SNI 10mm',
      qty: 60,
      unit: 'Batang',
      unitPrice: 72000,
      total: 4320000
    },
    {
      productId: 'semen-padang-50kg',
      name: 'Semen Padang 50kg (PCC)',
      qty: 50,
      unit: 'Zak',
      unitPrice: 63000,
      total: 3150000
    },
    {
      productId: 'pasir-pasang-truk',
      name: 'Pasir Pasang Super (1 Truk)',
      qty: 2,
      unit: 'Truk',
      unitPrice: 1450000,
      total: 2900000
    },
    {
      productId: 'baja-ringan-c75-075e',
      name: 'Baja Ringan C75 x 0.75 (E)',
      qty: 40,
      unit: 'Batang',
      unitPrice: 75000,
      total: 3000000
    }
  ];

  const handleStartAnalysis = () => {
    setIsAnalyzing(true);
    setProgressStep(0);
    setAnalyzed(false);

    let current = 0;
    const interval = setInterval(() => {
      current++;
      if (current < steps.length) {
        setProgressStep(current);
      } else {
        clearInterval(interval);
        setIsAnalyzing(false);
        setAnalyzed(true);
      }
    }, 550);
  };

  const handleImport = () => {
    const itemsToImport = parsedItems.map(item => ({
      productId: item.productId,
      qty: item.qty
    }));
    onImportAllToCart(itemsToImport);
    onClose();
  };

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
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: APPLE_EASE }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-apple-floating border border-[#BEB5A9] overflow-hidden z-10 flex flex-col max-h-[90vh]"
          >
        
        {/* Header */}
        <div className="px-6 py-4 bg-[#291C0E] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-white/10 text-[#E1D4C2]">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-base font-bold text-white">Hitung RAB Otomatis</h3>
              <p className="text-xs text-[#BEB5A9] font-medium">
                Pindai file RAB Excel untuk mencocokkan stok dan diskon borongan.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#BEB5A9] hover:text-white rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Upload Area */}
          <div className="border-2 border-dashed border-[#BEB5A9] rounded-3xl p-6 text-center bg-[#E1D4C2]/20 hover:border-[#6E473B] transition-colors">
            <UploadCloud className="w-10 h-10 mx-auto text-[#6E473B] mb-2" />
            <div className="text-xs font-bold text-[#291C0E]">
              Pilih dokumen RAB (.xlsx, .xls, .csv) atau gunakan sampel di bawah
            </div>
            <p className="text-[11px] text-[#A78D78] mt-1 font-medium">
              Sistem memetakan volume besi beton, semen, pasir, dan baja ringan secara otomatis.
            </p>

            {/* Sample Presets */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <button
                onClick={() => setSelectedFile('RAB_Proyek_Rumah_Lembang.xlsx')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all flex items-center gap-1.5 cursor-pointer ${
                  selectedFile === 'RAB_Proyek_Rumah_Lembang.xlsx'
                    ? 'bg-[#E1D4C2] text-[#291C0E] border-[#6E473B] font-bold shadow-xs'
                    : 'bg-white text-[#6E473B] border-[#BEB5A9]'
                }`}
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-[#6E473B]" />
                <span>RAB_Proyek_Rumah_Lembang.xlsx</span>
              </button>

              <button
                onClick={() => setSelectedFile('BoQ_Ruko_Bandung_Barat.xlsx')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all flex items-center gap-1.5 cursor-pointer ${
                  selectedFile === 'BoQ_Ruko_Bandung_Barat.xlsx'
                    ? 'bg-[#E1D4C2] text-[#291C0E] border-[#6E473B] font-bold shadow-xs'
                    : 'bg-white text-[#6E473B] border-[#BEB5A9]'
                }`}
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-[#6E473B]" />
                <span>BoQ_Ruko_Bandung_Barat.xlsx</span>
              </button>
            </div>
          </div>

          {/* Action Trigger */}
          {!analyzed && (
            <div className="text-center">
              <button
                onClick={handleStartAnalysis}
                disabled={isAnalyzing}
                className="px-6 py-3.5 rounded-full bg-[#6E473B] text-white hover:bg-[#58372d] text-xs font-bold shadow-apple-pill disabled:opacity-50 transition-all flex items-center justify-center gap-2 mx-auto cursor-pointer"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#E1D4C2]" />
                    <span>Menganalisis Dokumen ({progressStep + 1}/4)...</span>
                  </>
                ) : (
                  <>
                    <Calculator className="w-4 h-4 text-[#E1D4C2]" />
                    <span>Hitung Diskon RAB</span>
                  </>
                )}
              </button>

              {isAnalyzing && (
                <p className="text-xs text-[#6E473B] font-medium mt-3 animate-pulse">
                  {steps[progressStep]}
                </p>
              )}
            </div>
          )}

          {/* Parsed Results Table */}
          <AnimatePresence>
            {analyzed && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.28, ease: APPLE_EASE }}
                className="space-y-4"
              >
              <div className="flex items-center justify-between pb-2 border-b border-[#BEB5A9]/50">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#291C0E]">
                  <CheckCircle2 className="w-4 h-4 text-[#6E473B]" />
                  <span>Material Berhasil Dipetakan</span>
                </div>
                <span className="text-[11px] bg-[#E1D4C2] text-[#291C0E] px-2.5 py-0.5 rounded-full font-bold border border-[#BEB5A9]">
                  Diskon Borongan Aktif
                </span>
              </div>

              <div className="border border-[#BEB5A9]/60 rounded-2xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#E1D4C2]/30 border-b border-[#BEB5A9]/60 text-[#291C0E] font-bold">
                    <tr>
                      <th className="py-2.5 px-3">Material</th>
                      <th className="py-2.5 px-3 text-center">Volume</th>
                      <th className="py-2.5 px-3 text-right">Harga Grosir</th>
                      <th className="py-2.5 px-3 text-right">Estimasi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#BEB5A9]/30">
                    {parsedItems.map((item) => (
                      <tr key={item.productId} className="hover:bg-[#E1D4C2]/10">
                        <td className="py-2.5 px-3 font-semibold text-[#291C0E]">
                          {item.name}
                        </td>
                        <td className="py-2.5 px-3 text-center font-bold text-[#291C0E]">
                          {item.qty} {item.unit}
                        </td>
                        <td className="py-2.5 px-3 text-right text-[#A78D78] font-medium">
                          {formatRupiah(item.unitPrice)}
                        </td>
                        <td className="py-2.5 px-3 text-right font-black text-[#6E473B]">
                          {formatRupiah(item.total)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Total mapped estimate */}
              <div className="p-4 rounded-2xl bg-[#E1D4C2]/20 border border-[#BEB5A9] flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-[#291C0E] block">Total Anggaran RAB:</span>
                  <span className="text-[11px] text-[#A78D78] font-medium">Harga grosir resmi PT IAP</span>
                </div>
                <div className="text-base font-black text-[#6E473B]">
                  {formatRupiah(13370000)}
                </div>
              </div>

              {/* Import Button */}
              <button
                onClick={handleImport}
                className="w-full py-3.5 px-4 rounded-full bg-[#291C0E] text-white hover:bg-[#1a1209] text-xs sm:text-sm font-bold shadow-apple-pill flex items-center justify-center gap-2 transition-all transform active:scale-95 cursor-pointer"
              >
                <span>Impor ke Keranjang</span>
                <ArrowRight className="w-4 h-4 text-[#E1D4C2]" />
              </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </motion.div>
    </div>
      )}
    </AnimatePresence>
  );
};
