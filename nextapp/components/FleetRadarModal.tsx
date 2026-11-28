'use client';

import React, { useState, useMemo, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { formatRupiah } from '@/lib/utils';
import { APPLE_EASE } from '@/components/MotionPrimitives';
import { CustomSelect } from '@/components/CustomSelect';
import type { LatLngPoint } from '@/components/InteractiveRouteMap';
import {
  X,
  ExternalLink,
  MessageCircle,
  Plus,
  Minus,
  Search,
  LocateFixed
} from 'lucide-react';

const InteractiveRouteMap = dynamic(
  () => import('@/components/InteractiveRouteMap').then((m) => m.InteractiveRouteMap),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full min-h-[400px] bg-[#FAF7F2] flex items-center justify-center text-xs font-semibold text-[#6E473B]">
        Memuat peta interaktif...
      </div>
    ),
  }
);

interface FleetRadarModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PICKUP_POINTS = [
  {
    id: 'depo-lembang',
    label: 'Depo Pusat Wangunsari, Lembang',
    short: 'Depo Lembang',
    lat: -6.819382,
    lng: 107.618392,
  },
  {
    id: 'gudang-lulurung',
    label: 'Gudang Besi & Semen Lulurung II',
    short: 'Gudang Besi',
    lat: -6.8165,
    lng: 107.6152,
  },
  {
    id: 'quarry-cimalaka',
    label: 'Quarry Pasir Cimalaka (Tambang)',
    short: 'Quarry Cimalaka',
    lat: -6.809,
    lng: 107.943,
  },
] as const;

const DESTINATION_ZONES = [
  { id: 'lembang', label: 'Lembang & Sekitarnya', lat: -6.8118, lng: 107.6177 },
  { id: 'setiabudi', label: 'Setiabudi / Bandung Utara', lat: -6.8548, lng: 107.5956 },
  { id: 'cimahi', label: 'Kota Cimahi', lat: -6.8722, lng: 107.5425 },
  { id: 'bandung', label: 'Kota Bandung (Pusat)', lat: -6.9025, lng: 107.6188 },
  { id: 'padalarang', label: 'Padalarang & KBB', lat: -6.8442, lng: 107.4968 },
  { id: 'soreang', label: 'Soreang / Bandung Selatan', lat: -7.0252, lng: 107.5204 },
  { id: 'subang', label: 'Subang & Ciater', lat: -6.7372, lng: 107.6562 },
  { id: 'purwakarta', label: 'Purwakarta', lat: -6.5569, lng: 107.4433 },
  { id: 'sumedang', label: 'Sumedang / Jatinangor', lat: -6.9325, lng: 107.7725 },
] as const;

const VEHICLES = [
  {
    id: 'pickup',
    label: 'Pick-up / Engkel',
    capacity: 'Maks 1,5 Ton',
    baseRate: 75000,
    perKm: 5500,
    cod: true,
  },
  {
    id: 'dumptruck',
    label: 'Dump Truck 7m³',
    capacity: 'Pasir / Split / Batu',
    baseRate: 140000,
    perKm: 8500,
    cod: true,
  },
  {
    id: 'tronton',
    label: 'Fuso / Tronton',
    capacity: 'Partai Besar / Luar Kota',
    baseRate: 320000,
    perKm: 13000,
    cod: false,
  },
] as const;

type PickupId = (typeof PICKUP_POINTS)[number]['id'];
type DestId = (typeof DESTINATION_ZONES)[number]['id'];
type VehicleId = (typeof VEHICLES)[number]['id'];

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}–${minutes + 10} Menit`;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hrs} Jam ${mins} Mnt` : `${hrs} Jam`;
}

export const FleetRadarModal: React.FC<FleetRadarModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [pickupId, setPickupId] = useState<PickupId>('depo-lembang');
  const [destId, setDestId] = useState<DestId>('setiabudi');

  const [pickupCoords, setPickupCoords] = useState<LatLngPoint>({
    lat: PICKUP_POINTS[0].lat,
    lng: PICKUP_POINTS[0].lng,
  });
  const [destCoords, setDestCoords] = useState<LatLngPoint>({
    lat: DESTINATION_ZONES[1].lat,
    lng: DESTINATION_ZONES[1].lng,
  });

  const [pickupLabel, setPickupLabel] = useState<string>(PICKUP_POINTS[0].short);
  const [destLabel, setDestLabel] = useState<string>(DESTINATION_ZONES[1].label);

  const [searchInput, setSearchInput] = useState<string>('');
  const [isSearching, setIsSearching] = useState<boolean>(false);

  const [vehicleId, setVehicleId] = useState<VehicleId>('dumptruck');
  const [trips, setTrips] = useState<number>(1);

  const [routeMetrics, setRouteMetrics] = useState<{
    distanceKm: number;
    durationMin: number;
    isRealRoute: boolean;
  }>({ distanceKm: 11, durationMin: 28, isRealRoute: false });

  const vehicle = VEHICLES.find((v) => v.id === vehicleId) || VEHICLES[1];

  const reverseGeocodeDest = useCallback(async (pt: LatLngPoint) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${pt.lat}&lon=${pt.lng}&zoom=16&addressdetails=1`
      );
      if (!res.ok) return;
      const data = await res.json();
      const addr = data?.address;
      const parts = [
        addr?.road || addr?.suburb || addr?.village,
        addr?.city || addr?.county || addr?.town,
      ].filter(Boolean);
      const readable =
        parts.length > 0
          ? parts.join(', ')
          : `${pt.lat.toFixed(4)}, ${pt.lng.toFixed(4)}`;
      setDestLabel(readable);
    } catch {
      setDestLabel(`${pt.lat.toFixed(4)}, ${pt.lng.toFixed(4)}`);
    }
  }, []);

  const handleDestPinMove = useCallback(
    (pt: LatLngPoint) => {
      setDestCoords(pt);
      setDestLabel(`${pt.lat.toFixed(4)}, ${pt.lng.toFixed(4)}`);
      reverseGeocodeDest(pt);
    },
    [reverseGeocodeDest]
  );

  const handleSearchAddress = async () => {
    const q = searchInput.trim();
    if (!q) return;
    setIsSearching(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=id&q=${encodeURIComponent(
          `${q}, Jawa Barat`
        )}`
      );
      let data = await res.json();
      if (!Array.isArray(data) || data.length === 0) {
        const res2 = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=id&q=${encodeURIComponent(q)}`
        );
        data = await res2.json();
      }
      if (Array.isArray(data) && data.length > 0) {
        const found = data[0];
        const pt = { lat: parseFloat(found.lat), lng: parseFloat(found.lon) };
        const shortName = found.display_name.split(',').slice(0, 2).join(', ');
        setDestCoords(pt);
        setDestLabel(shortName);
      }
    } catch {
      // Ignore network error
    } finally {
      setIsSearching(false);
    }
  };

  const handleUseMyLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        handleDestPinMove({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      () => { }
    );
  };

  const calculation = useMemo(() => {
    const distanceKm = routeMetrics.distanceKm;
    const isFreeLocal = distanceKm <= 5 && vehicle.id !== 'tronton';

    const rawPerTrip = isFreeLocal
      ? 0
      : Math.round((vehicle.baseRate + distanceKm * vehicle.perKm) / 5000) * 5000;

    const subtotal = rawPerTrip * trips;
    const hasBulkDiscount = trips >= 3 && subtotal > 0;
    const discountAmount = hasBulkDiscount
      ? Math.round((subtotal * 0.1) / 5000) * 5000
      : 0;
    const totalCost = Math.max(0, subtotal - discountAmount);

    return {
      distanceKm,
      rawPerTrip,
      hasBulkDiscount,
      discountAmount,
      totalCost,
      etaLabel: formatDuration(routeMetrics.durationMin),
      isFreeLocal,
    };
  }, [routeMetrics, vehicle, trips]);

  const mapDirectUrl = `https://www.google.com/maps/dir/?api=1&origin=${pickupCoords.lat},${pickupCoords.lng}&destination=${destCoords.lat},${destCoords.lng}&travelmode=driving`;

  const waMessage = encodeURIComponent(
    `Halo PT IHSAN ABDUL PATAH (PT. IAP),\n` +
    `Saya ingin pesan armada pengiriman dengan rincian:\n` +
    `• Titik Penjemputan: ${pickupLabel} (${pickupCoords.lat.toFixed(5)}, ${pickupCoords.lng.toFixed(5)})\n` +
    `• Titik Penerimaan: ${destLabel} (${destCoords.lat.toFixed(5)}, ${destCoords.lng.toFixed(5)})\n` +
    `• Armada: ${vehicle.label} (${trips} rit)\n` +
    `• Jarak Rute: ${calculation.distanceKm} km (${calculation.etaLabel})\n` +
    `• Prediksi Ongkir: ${calculation.isFreeLocal ? 'GRATIS (Radius Depo Lembang)' : formatRupiah(calculation.totalCost)}\n\n` +
    `Mohon konfirmasi jadwal keberangkatan armada. Terima kasih.`
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Wide Interactive Shipping Predictor Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: APPLE_EASE }}
            className="relative w-full max-w-6xl bg-white rounded-[28px] sm:rounded-[32px] shadow-apple-floating border border-[#BEB5A9] overflow-hidden z-10 flex flex-col max-h-[94vh]"
          >
            {/* Header */}
            <div className="px-6 sm:px-8 py-4 bg-[#291C0E] text-white flex items-center justify-between gap-4 shrink-0">
              <div>
                <h3 className="font-heading text-base sm:text-lg font-black text-white">
                  Prediksi Ongkir &amp; Rute
                </h3>
                <p className="text-xs text-[#E1D4C2]/85 font-medium">
                  Geser pin di peta atau cari alamat untuk hitung jarak &amp; ongkir langsung.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#E1D4C2] hover:text-white transition-colors cursor-pointer"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>

            {/* 2-Column Stretched Interactive Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">

                {/* LEFT (7 cols): Pickup, Drop-off & Full-Height Draggable Pin Map */}
                <div className="lg:col-span-7 flex flex-col gap-3">

                  {/* Quick Preset Dropdowns */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-[#6E473B] uppercase tracking-wider block">
                        Titik Penjemputan
                      </label>
                      <CustomSelect
                        value={pickupId}
                        onChange={(val) => {
                          const id = val as PickupId;
                          setPickupId(id);
                          const found = PICKUP_POINTS.find((p) => p.id === id);
                          if (found) {
                            setPickupCoords({ lat: found.lat, lng: found.lng });
                            setPickupLabel(found.short);
                          }
                        }}
                        variant="rounded"
                        size="sm"
                        options={PICKUP_POINTS.map((p) => ({
                          value: p.id,
                          label: p.label,
                        }))}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-[#6E473B] uppercase tracking-wider block">
                        Zona Penerimaan
                      </label>
                      <CustomSelect
                        value={destId}
                        onChange={(val) => {
                          const id = val as DestId;
                          setDestId(id);
                          const found = DESTINATION_ZONES.find((z) => z.id === id);
                          if (found) {
                            setDestCoords({ lat: found.lat, lng: found.lng });
                            setDestLabel(found.label);
                          }
                        }}
                        variant="rounded"
                        size="sm"
                        options={DESTINATION_ZONES.map((z) => ({
                          value: z.id,
                          label: z.label,
                        }))}
                      />
                    </div>
                  </div>

                  {/* Address Search Bar */}
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-[#FAF7F2] focus-within:bg-white focus-within:border-[#6E473B] border border-[#BEB5A9] rounded-full px-3.5 py-2 flex items-center gap-2 transition-colors">
                      <Search className="w-4 h-4 text-[#6E473B] shrink-0" strokeWidth={1.75} />
                      <input
                        type="text"
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleSearchAddress();
                        }}
                        placeholder="Cari alamat tujuan proyek (misal: Purwakarta, Jl. Dago)..."
                        className="w-full bg-transparent text-xs font-medium text-[#291C0E] placeholder:text-[#7a6454] focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleSearchAddress}
                      disabled={isSearching}
                      className="px-4 py-2 rounded-full bg-[#291C0E] hover:bg-[#1a1209] disabled:opacity-60 text-white text-xs font-bold transition-all cursor-pointer shrink-0"
                    >
                      {isSearching ? 'Mencari...' : 'Cek Rute'}
                    </button>
                  </div>

                  {/* Full-Height Draggable Pin Map (stretches to match right column!) */}
                  <div className="relative flex-1 min-h-[380px] lg:min-h-[430px] w-full rounded-3xl overflow-hidden border border-[#BEB5A9]/80 bg-[#FAF7F2]">
                    <InteractiveRouteMap
                      pickup={pickupCoords}
                      destination={destCoords}
                      onChangeDestination={handleDestPinMove}
                      onRouteCalculated={setRouteMetrics}
                    />

                    {/* Top-Right GPS & Open Maps Actions */}
                    <div className="absolute top-3 right-3 z-[400] flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handleUseMyLocation}
                        title="Gunakan lokasi GPS saya sebagai tujuan"
                        className="inline-flex items-center gap-1 bg-white/95 hover:bg-white text-[#291C0E] px-3 py-1.5 rounded-full text-[11px] font-bold border border-[#BEB5A9]/80 shadow-md transition-all cursor-pointer"
                      >
                        <LocateFixed className="w-3.5 h-3.5 text-[#6E473B]" strokeWidth={1.75} />
                        <span className="hidden sm:inline">GPS Saya</span>
                      </button>
                      <a
                        href={mapDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 bg-white/95 hover:bg-white text-[#291C0E] px-3 py-1.5 rounded-full text-[11px] font-bold border border-[#BEB5A9]/80 shadow-md transition-all"
                      >
                        <span>Maps</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#6E473B]" strokeWidth={1.75} />
                      </a>
                    </div>

                    {/* Bottom Floating Route & Drag Hint Pill */}
                    <div className="absolute bottom-3 left-3 right-3 z-[400] flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                      <div className="bg-[#291C0E] text-white px-3.5 py-1.5 rounded-full text-[11px] font-bold border border-[#E1D4C2]/30 shadow-lg max-w-full truncate">
                        {pickupLabel} &rarr; {destLabel}
                      </div>
                      <div className="hidden sm:block bg-white text-[#291C0E] px-3 py-1 rounded-full text-[10px] font-bold border border-[#BEB5A9] shadow-md">
                        Tarik pin tujuan atau klik peta untuk geser titik
                      </div>
                    </div>
                  </div>

                </div>

                {/* RIGHT (5 cols): Vehicle Selector, Trips & Live Cost Breakdown */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-4">

                  {/* Vehicle Selection */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold text-[#6E473B] uppercase tracking-wider block">
                      Pilih Armada
                    </span>
                    <div className="space-y-2">
                      {VEHICLES.map((v) => {
                        const isSelected = vehicleId === v.id;
                        return (
                          <button
                            type="button"
                            key={v.id}
                            onClick={() => setVehicleId(v.id)}
                            className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${isSelected
                              ? 'bg-[#E1D4C2]/40 border-[#6E473B] ring-1 ring-[#6E473B]/30'
                              : 'bg-[#FAF7F2] border-[#BEB5A9]/60 hover:border-[#6E473B]/50'
                              }`}
                          >
                            <div>
                              <div className="text-xs font-extrabold text-[#291C0E]">
                                {v.label}
                              </div>
                              <div className="text-[11px] text-[#5C4438] font-medium">
                                {v.capacity}
                              </div>
                            </div>
                            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white border border-[#BEB5A9]/60 text-[#291C0E]">
                              {v.cod ? 'Bisa COD' : 'Transfer'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Number of Trips Stepper */}
                  <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#BEB5A9]/60 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-extrabold text-[#291C0E] block">Jumlah Rit</span>
                      <span className="text-[11px] text-[#5C4438] font-medium">
                        &ge; 3 rit dapat diskon ongkir 10%
                      </span>
                    </div>
                    <div className="flex items-center gap-2 bg-white border border-[#BEB5A9] rounded-full px-1.5 py-1">
                      <button
                        type="button"
                        onClick={() => setTrips((t) => Math.max(1, t - 1))}
                        className="w-7 h-7 rounded-full hover:bg-[#E1D4C2]/40 flex items-center justify-center text-[#291C0E] cursor-pointer"
                        aria-label="Kurangi rit"
                      >
                        <Minus className="w-3.5 h-3.5" strokeWidth={2} />
                      </button>
                      <span className="w-7 text-center text-xs font-black text-[#291C0E]">
                        {trips}
                      </span>
                      <button
                        type="button"
                        onClick={() => setTrips((t) => Math.min(20, t + 1))}
                        className="w-7 h-7 rounded-full hover:bg-[#E1D4C2]/40 flex items-center justify-center text-[#291C0E] cursor-pointer"
                        aria-label="Tambah rit"
                      >
                        <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                      </button>
                    </div>
                  </div>

                  {/* Cost & Time Summary Card */}
                  <div className="p-5 rounded-3xl bg-[#291C0E] text-white space-y-3 shadow-apple">
                    <div className="grid grid-cols-2 gap-3 pb-3 border-b border-white/15">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#E1D4C2]/75 font-bold block">
                          Jarak Rute
                        </span>
                        <span className="text-base font-black text-white">
                          {calculation.distanceKm} km
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#E1D4C2]/75 font-bold block">
                          Estimasi Waktu
                        </span>
                        <span className="text-base font-black text-[#E1D4C2]">
                          {calculation.etaLabel}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between text-[#E1D4C2]/85">
                        <span>Tarif per rit</span>
                        <span className="font-bold text-white">
                          {calculation.isFreeLocal ? 'Gratis' : formatRupiah(calculation.rawPerTrip)}
                        </span>
                      </div>
                      {calculation.hasBulkDiscount && (
                        <div className="flex justify-between text-[#E1D4C2]">
                          <span>Diskon ritase (10%)</span>
                          <span className="font-bold">-{formatRupiah(calculation.discountAmount)}</span>
                        </div>
                      )}
                      <div className="flex items-baseline justify-between pt-2 border-t border-white/15">
                        <span className="text-xs font-bold text-[#E1D4C2]">Prediksi Total</span>
                        <span className="font-heading text-2xl font-black text-white">
                          {calculation.isFreeLocal ? 'GRATIS' : formatRupiah(calculation.totalCost)}
                        </span>
                      </div>
                    </div>

                    <a
                      href={`https://wa.me/6285265458819?text=${waMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full mt-2 py-3 px-5 rounded-full bg-[#E1D4C2] hover:bg-white text-[#291C0E] font-extrabold text-xs shadow-apple-pill transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4 text-[#6E473B]" strokeWidth={1.75} />
                      <span>Pesan Armada</span>
                    </a>
                  </div>

                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 sm:px-8 py-3.5 bg-[#FAF7F2] border-t border-[#BEB5A9]/60 flex items-center justify-between gap-3 shrink-0">
              <span className="text-xs text-[#4F3B2F] font-medium">
                Gratis ongkir radius &le; 5 km dari Depo Lembang
              </span>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 bg-[#291C0E] text-white hover:bg-[#1a1209] rounded-full text-xs font-bold transition-all cursor-pointer shadow-apple-pill"
              >
                Tutup
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
