'use client';

import React from 'react';
import { LOGISTICS_HUBS, COMPANY_INFO } from '@/lib/products';
import { ShippingMethod } from '@/types';
import { formatRupiah } from '@/lib/utils';
import { 
  MapPin, 
  Truck, 
  Navigation, 
  Clock, 
  ChevronRight,
  Boxes,
  MessageCircle
} from 'lucide-react';
import { Reveal } from '@/components/MotionPrimitives';
import { CustomSelect } from '@/components/CustomSelect';

interface DeliveryEstimatorProps {
  selectedLocation: string;
  onSelectLocation: (locKey: string) => void;
  shippingMethod: ShippingMethod;
  onSelectShippingMethod: (method: ShippingMethod) => void;
  onOpenRadar: () => void;
}

export const DeliveryEstimator: React.FC<DeliveryEstimatorProps> = ({
  selectedLocation,
  onSelectLocation,
  shippingMethod,
  onSelectShippingMethod,
  onOpenRadar
}) => {
  const currentHub = LOGISTICS_HUBS[selectedLocation] || LOGISTICS_HUBS.lembang;

  return (
    <section id="kalkulator" className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1840px] mx-auto">
        
        {/* Section Header (Direct on white canvas -> text-canvas-shadow + high contrast) */}
        <Reveal className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#291C0E] tracking-tight font-heading text-canvas-shadow">
            Estimasi Ongkir
          </h2>
          <p className="mt-1 text-xs text-[#4F3B2F] leading-relaxed font-semibold text-canvas-shadow">
            Hitung tarif kirim armada Depo Lembang ke lokasi.
          </p>
        </Reveal>

        {/* Apple Island Bento Card */}
        <Reveal delay={0.08} className="bg-white rounded-[28px] sm:rounded-[32px] border border-[#BEB5A9]/75 p-5 sm:p-7 lg:p-8 shadow-apple">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Options Form */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Location Select Dropdown */}
              <div>
                <label className="block text-xs font-bold text-[#291C0E] mb-2">
                  Wilayah Proyek
                </label>
                <CustomSelect
                  value={selectedLocation}
                  onChange={onSelectLocation}
                  variant="pill"
                  size="md"
                  options={Object.values(LOGISTICS_HUBS).map((hub) => ({
                    value: hub.id,
                    label: hub.label,
                    sublabel: `${hub.distanceKm} km dari Depo Lembang • ${hub.armadaEta}`,
                  }))}
                />
              </div>

              {/* Delivery Service Tier Selector */}
              <div>
                <label className="block text-xs font-bold text-[#291C0E] mb-2">
                  Armada
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  
                  {/* Armada Sendiri */}
                  <div
                    onClick={() => onSelectShippingMethod('armada')}
                    className={`cursor-pointer p-4 rounded-[22px] border transition-all duration-300 ${
                      shippingMethod === 'armada'
                        ? 'bg-[#E1D4C2]/40 border-[#6E473B] shadow-apple-pill ring-2 ring-[#6E473B]/20'
                        : 'bg-white border-[#BEB5A9]/60 hover:border-[#6E473B]/40 shadow-xs'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Truck className={`w-5 h-5 ${shippingMethod === 'armada' ? 'text-[#6E473B]' : 'text-[#A78D78]'}`} />
                        <span className="font-bold text-xs text-[#291C0E]">Truk IAP</span>
                      </div>
                      <span className="text-[10px] bg-[#E1D4C2] text-[#291C0E] px-2.5 py-0.5 rounded-full font-bold border border-[#BEB5A9]">
                        COD
                      </span>
                    </div>
                    <div className="text-base font-extrabold text-[#291C0E]">
                      {formatRupiah(currentHub.armadaRate)}
                    </div>
                    <div className="text-[11px] text-[#A78D78] mt-1 font-medium">
                      {currentHub.armadaEta}
                    </div>
                  </div>

                  {/* Kargo Rekanan */}
                  <div
                    onClick={() => onSelectShippingMethod('kargo')}
                    className={`cursor-pointer p-4 rounded-[22px] border transition-all duration-300 ${
                      shippingMethod === 'kargo'
                        ? 'bg-[#E1D4C2]/40 border-[#6E473B] shadow-apple-pill ring-2 ring-[#6E473B]/20'
                        : 'bg-white border-[#BEB5A9]/60 hover:border-[#6E473B]/40 shadow-xs'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Boxes className={`w-5 h-5 ${shippingMethod === 'kargo' ? 'text-[#6E473B]' : 'text-[#A78D78]'}`} strokeWidth={1.75} />
                        <span className="font-bold text-xs text-[#291C0E]">Kargo</span>
                      </div>
                      <span className="text-[10px] bg-[#E1D4C2]/40 text-[#6E473B] px-2.5 py-0.5 rounded-full font-bold border border-[#BEB5A9]/50">
                        Luar Kota
                      </span>
                    </div>
                    <div className="text-base font-extrabold text-[#291C0E]">
                      {formatRupiah(currentHub.kargoRate)}
                    </div>
                    <div className="text-[11px] text-[#A78D78] mt-1 font-medium">
                      {currentHub.kargoEta}
                    </div>
                  </div>

                </div>
              </div>

            </div>

            {/* Right Summary Result Panel */}
            <div className="lg:col-span-5 bg-white p-6 rounded-[26px] border border-[#BEB5A9] shadow-apple space-y-4">
              <div className="flex items-center justify-between border-b border-[#BEB5A9]/40 pb-3">
                <span className="text-xs font-semibold text-[#A78D78]">Asal</span>
                <span className="text-xs font-bold text-[#291C0E] bg-[#E1D4C2] px-3 py-1 rounded-full border border-[#BEB5A9]">
                  Depo Lembang
                </span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#6E473B]/90 font-medium">Jarak</span>
                  <span className="font-bold text-[#291C0E]">{currentHub.distanceKm} km</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6E473B]/90 font-medium">Estimasi</span>
                  <span className="font-bold text-[#291C0E]">
                    {shippingMethod === 'armada' ? currentHub.armadaEta : currentHub.kargoEta}
                  </span>
                </div>
                <div className="flex justify-between items-baseline pt-1">
                  <span className="text-[#6E473B]/90 font-medium">Ongkir</span>
                  <span className="font-extrabold text-lg text-[#6E473B]">
                    {formatRupiah(shippingMethod === 'armada' ? currentHub.armadaRate : currentHub.kargoRate)}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-[#BEB5A9]/40 space-y-2.5">
                <button
                  onClick={onOpenRadar}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#291C0E] text-white hover:bg-[#1a1209] text-xs font-bold shadow-apple-pill transition-all active:scale-98 cursor-pointer"
                >
                  <Navigation className="w-4 h-4 text-[#E1D4C2]" strokeWidth={1.75} />
                  <span>Buka Peta Rute</span>
                </button>

                <a
                  href={COMPANY_INFO.whatsapp1}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#6E473B] text-white hover:bg-[#58372d] text-xs font-bold transition-all shadow-apple-pill active:scale-98"
                >
                  <MessageCircle className="w-4 h-4 text-[#E1D4C2]" strokeWidth={1.75} />
                  <span>Pesan Truk</span>
                </a>
              </div>

            </div>

          </div>
        </Reveal>

      </div>
    </section>
  );
};
