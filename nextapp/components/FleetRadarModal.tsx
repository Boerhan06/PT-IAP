'use client';

import React, { useState } from 'react';
import { 
  X, 
  Radio, 
  Truck, 
  MapPin, 
  Gauge, 
  Thermometer, 
  UserCheck, 
  Clock, 
  RefreshCw,
  CheckCircle2,
  Wrench
} from 'lucide-react';

interface FleetRadarModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FleetRadarModal: React.FC<FleetRadarModalProps> = ({
  isOpen,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'dump' | 'besi' | 'bor'>('dump');
  const [refreshing, setRefreshing] = useState(false);

  if (!isOpen) return null;

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  };

  const fleetDetails = {
    dump: {
      id: 'IAP-DMP-01',
      plate: 'D 8412 UAP',
      driver: 'Pak Asep (Supir Utama)',
      type: 'Dump Truck Isuzu Giga',
      cargo: 'Pasir Pasang Super (1 Truk Penuh)',
      speed: '42 km/jam',
      temp: 'Muatan Basah Terpal Rapi',
      eta: '25 Menit Lagi',
      origin: 'Depo Pusat PT IAP Lembang',
      dest: 'Proyek Perumahan Setiabudi',
      step: 3
    },
    besi: {
      id: 'IAP-TRK-02',
      plate: 'D 9104 IAP',
      driver: 'Pak Mamat & Kru',
      type: 'Truk Engkel Material',
      cargo: 'Besi Full SNI 10mm & Semen Padang',
      speed: '46 km/jam',
      temp: 'Muatan Terikat Rapi',
      eta: '35 Menit Lagi',
      origin: 'Gudang Lulurung II Lembang',
      dest: 'Proyek Ruko Padalarang',
      step: 3
    },
    bor: {
      id: 'IAP-BOR-03',
      plate: 'D 8820 AP',
      driver: 'Tim Teknisi Sumur Bor',
      type: 'Mobil Rig Artesis',
      cargo: 'Mesin Rig Hidrolik & Pipa Casing 4 Inch',
      speed: 'Siap Kerja',
      temp: 'Alat Terkalibrasi',
      eta: 'Tiba di Lokasi',
      origin: 'Workshop Lembang',
      dest: 'Titik Sumur Bor Lembang',
      step: 4
    }
  };

  const current = fleetDetails[activeTab];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        onClick={onClose} 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs" 
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-apple border border-[#BEB5A9] overflow-hidden z-10 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-4 bg-[#291C0E] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-white/10 text-[#E1D4C2]">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-heading text-base font-bold text-white">Radar Posisi Armada</h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-[#E1D4C2] text-[#291C0E]">
                  GPS LIVE
                </span>
              </div>
              <p className="text-xs text-[#BEB5A9] font-medium">
                Pemantauan rute pengiriman Dump Truck dari Depo Lembang, Bandung Barat.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRefresh}
              className={`p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all cursor-pointer ${refreshing ? 'animate-spin' : ''}`}
              title="Perbarui GPS"
            >
              <RefreshCw className="w-4 h-4 text-[#E1D4C2]" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#BEB5A9] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="px-6 py-3 bg-[#E1D4C2]/30 border-b border-[#BEB5A9]/40 flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('dump')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'dump'
                ? 'bg-[#6E473B] text-white shadow-apple-pill'
                : 'bg-white text-[#291C0E] border border-[#BEB5A9] hover:border-[#6E473B]'
            }`}
          >
            <Truck className="w-3.5 h-3.5 text-[#E1D4C2]" />
            <span>Dump Truck Pasir (D 8412 UAP)</span>
          </button>

          <button
            onClick={() => setActiveTab('besi')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'besi'
                ? 'bg-[#6E473B] text-white shadow-apple-pill'
                : 'bg-white text-[#291C0E] border border-[#BEB5A9] hover:border-[#6E473B]'
            }`}
          >
            <Truck className="w-3.5 h-3.5 text-[#E1D4C2]" />
            <span>Truk Besi &amp; Semen (D 9104 IAP)</span>
          </button>

          <button
            onClick={() => setActiveTab('bor')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'bor'
                ? 'bg-[#6E473B] text-white shadow-apple-pill'
                : 'bg-white text-[#291C0E] border border-[#BEB5A9] hover:border-[#6E473B]'
            }`}
          >
            <Wrench className="w-3.5 h-3.5 text-[#E1D4C2]" />
            <span>Rig Sumur Bor (D 8820 AP)</span>
          </button>
        </div>

        {/* Radar Map & Telemetry Visual */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Radar Simulation Canvas */}
          <div className="relative w-full h-56 rounded-3xl bg-gradient-to-br from-[#1a1209] via-[#291C0E] to-[#120c06] overflow-hidden flex items-center justify-center border border-[#6E473B]/50 shadow-inner">
            
            {/* Grid overlay */}
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: 'radial-gradient(#E1D4C2 1px, transparent 1px), linear-gradient(to right, rgba(225, 212, 194, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(225, 212, 194, 0.1) 1px, transparent 1px)',
                backgroundSize: '24px 24px'
              }}
            />

            {/* Radar Circular Sweep Rings */}
            <div className="absolute w-72 h-72 rounded-full border border-[#E1D4C2]/15" />
            <div className="absolute w-48 h-48 rounded-full border border-[#E1D4C2]/25" />
            <div className="absolute w-24 h-24 rounded-full border border-[#E1D4C2]/35" />

            {/* Pulsing Ping */}
            <div className="absolute w-12 h-12 rounded-full bg-[#E1D4C2]/30 animate-ping" />

            {/* Active Truck Location Node */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-[#6E473B] text-white flex items-center justify-center shadow-lg shadow-[#6E473B]/50 animate-bounce border-2 border-[#E1D4C2]">
                <Truck className="w-6 h-6 text-[#E1D4C2]" />
              </div>
              <div className="mt-2 bg-black/85 backdrop-blur-md px-3 py-1 rounded-full text-white text-[11px] font-mono font-bold border border-[#BEB5A9]/50 shadow-md">
                {current.plate} &bull; {current.speed}
              </div>
            </div>

            {/* Project Destination Marker */}
            <div className="absolute top-6 right-8 flex items-center gap-1.5 bg-[#291C0E]/90 px-3 py-1 rounded-full border border-[#BEB5A9]/40 text-[#E1D4C2] text-xs">
              <MapPin className="w-3.5 h-3.5 text-[#BEB5A9]" />
              <span>Titik: {current.dest}</span>
            </div>

            <div className="absolute bottom-4 left-6 text-[#BEB5A9] text-[10px] font-mono">
              DEPO LEMBANG: LAT -6.819382 &bull; LON 107.618392 &bull; GPS AKTIF
            </div>
          </div>

          {/* Telemetry Sensor Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-[#E1D4C2]/20 border border-[#BEB5A9]/50">
              <div className="flex items-center gap-1 text-[11px] text-[#A78D78] mb-1 font-medium">
                <Gauge className="w-3.5 h-3.5 text-[#6E473B]" />
                <span>Kecepatan</span>
              </div>
              <div className="text-sm font-bold text-[#291C0E]">{current.speed}</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#E1D4C2]/20 border border-[#BEB5A9]/50">
              <div className="flex items-center gap-1 text-[11px] text-[#A78D78] mb-1 font-medium">
                <Clock className="w-3.5 h-3.5 text-[#6E473B]" />
                <span>Estimasi Tiba (ETA)</span>
              </div>
              <div className="text-sm font-bold text-[#6E473B]">{current.eta}</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#E1D4C2]/20 border border-[#BEB5A9]/50">
              <div className="flex items-center gap-1 text-[11px] text-[#A78D78] mb-1 font-medium">
                <Thermometer className="w-3.5 h-3.5 text-[#6E473B]" />
                <span>Status Muatan</span>
              </div>
              <div className="text-sm font-bold text-[#291C0E] truncate">{current.temp}</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#E1D4C2]/20 border border-[#BEB5A9]/50">
              <div className="flex items-center gap-1 text-[11px] text-[#A78D78] mb-1 font-medium">
                <UserCheck className="w-3.5 h-3.5 text-[#6E473B]" />
                <span>Pengemudi</span>
              </div>
              <div className="text-sm font-bold text-[#291C0E] truncate">{current.driver}</div>
            </div>
          </div>

          {/* Logistics Progress Timeline */}
          <div className="p-4 rounded-2xl bg-[#E1D4C2]/20 border border-[#BEB5A9]/50 space-y-3">
            <div className="text-xs font-bold text-[#291C0E]">
              Alur Perjalanan Pengiriman
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#6E473B] mt-0.5" />
                <div>
                  <div className="font-bold text-[#291C0E]">1. Pemuatan Depo</div>
                  <div className="text-[10px] text-[#A78D78]">{current.origin}</div>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#6E473B] mt-0.5" />
                <div>
                  <div className="font-bold text-[#291C0E]">2. Cek Muatan &amp; Surat Jalan</div>
                  <div className="text-[10px] text-[#A78D78]">Sesuai pesanan</div>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <div className="w-4 h-4 rounded-full bg-[#6E473B] text-white flex items-center justify-center text-[10px] font-bold mt-0.5 animate-pulse">
                  3
                </div>
                <div>
                  <div className="font-bold text-[#6E473B]">3. Perjalanan Armada</div>
                  <div className="text-[10px] text-[#6E473B]/90 font-medium">Menuju lokasi proyek</div>
                </div>
              </div>

              <div className="flex items-start gap-2 opacity-60">
                <div className="w-4 h-4 rounded-full border border-[#BEB5A9] text-[#A78D78] flex items-center justify-center text-[10px] mt-0.5">
                  4
                </div>
                <div>
                  <div className="font-bold text-[#291C0E]">4. Pembongkaran &amp; BAST</div>
                  <div className="text-[10px] text-[#A78D78]">Verifikasi fisik di tempat</div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#E1D4C2]/20 border-t border-[#BEB5A9]/40 flex items-center justify-between">
          <div className="text-xs text-[#A78D78] font-medium">
            Koordinasi Armada: <strong className="text-[#291C0E]">0852 6545 8819</strong> (Depo Lembang)
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-[#291C0E] text-white hover:bg-[#1a1209] rounded-full text-xs font-bold transition-all shadow-apple-pill cursor-pointer"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
};
