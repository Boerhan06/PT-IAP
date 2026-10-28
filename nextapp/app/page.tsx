'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { ProductCategory, CartItem, ShippingMethod, PaymentMethod } from '@/types';
import { CATALOG_PRODUCTS, COMPANY_INFO } from '@/lib/products';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { CategoryTabs } from '@/components/CategoryTabs';
import { ProductCard } from '@/components/ProductCard';
import { DeliveryEstimator } from '@/components/DeliveryEstimator';
import { CartDrawer } from '@/components/CartDrawer';
import { InvoiceModal } from '@/components/InvoiceModal';
import { FleetRadarModal } from '@/components/FleetRadarModal';
import { BoQUploadModal } from '@/components/BoQUploadModal';
import { CompanyProfileModal } from '@/components/CompanyProfileModal';
import { CommandPalette } from '@/components/CommandPalette';
import { AuthModal } from '@/components/AuthModal';
import { Footer } from '@/components/Footer';
import {
  ShieldCheck,
  Truck,
  CheckCircle2,
  Boxes,
  MessageCircle,
  Percent,
  Clock,
  ArrowRight,
  Building2,
  PhoneCall,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function Home() {
  // Global Application State
  const [isB2BMode, setIsB2BMode] = useState<boolean>(true);
  const [selectedLocation, setSelectedLocation] = useState<string>('lembang');
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>('armada');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');

  // Seeded Cart with genuine PT IAP catalog items
  const [cart, setCart] = useState<CartItem[]>([
    { productId: 'besi-full-sni-10', qty: 50 },
    { productId: 'semen-padang-50kg', qty: 40 },
    { productId: 'pasir-pasang-truk', qty: 1 }
  ]);

  // Modal Visibility States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);
  const [isRadarOpen, setIsRadarOpen] = useState(false);
  const [isBoQOpen, setIsBoQOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [currentUser, setCurrentUser] = useState<{ name: string; role: string } | null>(null);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  // Cart Operations
  const handleAddToCart = (productId: string, qtyToAdd: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === productId);
      if (existing) {
        return prev.map(item =>
          item.productId === productId ? { ...item, qty: item.qty + qtyToAdd } : item
        );
      }
      return [...prev, { productId, qty: qtyToAdd }];
    });

    const product = CATALOG_PRODUCTS.find(p => p.id === productId);
    showToast(`Berhasil menambahkan ${qtyToAdd}x ${product?.name || 'Material'}!`);
  };

  const handleUpdateQty = (productId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCart(prev =>
      prev.map(item => (item.productId === productId ? { ...item, qty: newQty } : item))
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
    showToast('Material berhasil dihapus dari keranjang.');
  };

  const handleImportBoQItems = (items: { productId: string; qty: number }[]) => {
    setCart(prev => {
      const updated = [...prev];
      items.forEach(newItem => {
        const foundIndex = updated.findIndex(i => i.productId === newItem.productId);
        if (foundIndex > -1) {
          updated[foundIndex] = {
            ...updated[foundIndex],
            qty: updated[foundIndex].qty + newItem.qty
          };
        } else {
          updated.push({ productId: newItem.productId, qty: newItem.qty });
        }
      });
      return updated;
    });
    showToast(`${items.length} Material hasil RAB berhasil diimpor dengan potongan borongan!`);
    setIsCartOpen(true);
  };

  // Filter products by active category
  const filteredProducts = CATALOG_PRODUCTS.filter(p =>
    activeCategory === 'all' ? true : p.category === activeCategory
  );

  // Category counts
  const categoryCounts = CATALOG_PRODUCTS.reduce((acc, p) => {
    acc['all'] = (acc['all'] || 0) + 1;
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const catalogScrollRef = useRef<HTMLDivElement>(null);

  const scrollCatalog = (direction: 'left' | 'right') => {
    if (catalogScrollRef.current) {
      const scrollAmount = 340;
      catalogScrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('katalog');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7faf8] text-[#032417] antialiased selection:bg-[#25b967] selection:text-[#032417]">

      {/* Toast Notification Container */}
      {toastMessage && (
        <div className="fixed bottom-24 sm:bottom-8 right-6 z-50 animate-in slide-in-from-bottom duration-300">
          <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#032417] text-white font-bold text-xs shadow-2xl border border-emerald-700">
            <CheckCircle2 className="w-4 h-4 text-[#25b967]" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Main Navbar Header */}
      <Navbar
        isB2BMode={isB2BMode}
        onToggleB2B={() => {
          setIsB2BMode(prev => !prev);
          showToast(!isB2BMode ? 'Skema Harga Grosir Aktif (Pesan Banyak Harga Dikurangi)' : 'Skema Harga Eceran Aktif');
        }}
        cartCount={cart.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenRadar={() => setIsRadarOpen(true)}
        onOpenBoQ={() => setIsBoQOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenLogin={() => {
          setAuthMode('login');
          setIsAuthOpen(true);
        }}
        onOpenRegister={() => {
          setAuthMode('register');
          setIsAuthOpen(true);
        }}
      />

      {/* Hero Section */}
      <Hero
        onOpenBoQ={() => setIsBoQOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        onScrollToCatalog={scrollToCatalog}
      />

      {/* Real Depo & Material Operations Showcase */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Card 1: Featured Operation & Fleet (7 cols) */}
          <div className="lg:col-span-7 rounded-[32px] bg-white border border-[#e1ebda] overflow-hidden shadow-apple flex flex-col justify-between">
            <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-[#eff4eb]">
              <img 
                src="/images/sand_delivery.jpg" 
                alt="Pengiriman Pasir Truk Penuh PT IAP Depo Lembang"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#1b3319]/90 text-white backdrop-blur-md shadow-apple-pill flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#a2d897]" />
                  <span>Armada Dump Truck Siaga Depo Lembang</span>
                </span>
              </div>
            </div>
            <div className="p-7 space-y-3">
              <h3 className="text-xl sm:text-2xl font-black text-[#1b3319] leading-tight">
                Muatan Pasir &amp; Split 1 Truk Penuh, Dikirim Langsung ke Titik Proyek
              </h3>
              <p className="text-xs sm:text-sm text-[#536b51] leading-relaxed">
                Jaminan kubikasi indeks bak kayu penuh tanpa pengurangan takaran. Armada siap kirim ke seluruh wilayah Lembang, Cimahi, dan Bandung Barat dengan opsi bayar di tempat (COD) setelah material dicek mandor.
              </p>
              <div className="pt-2 flex flex-wrap gap-2 text-xs font-semibold text-[#2f542c]">
                <span className="px-3 py-1 rounded-full bg-[#f4f8f0] border border-[#dce8d5]">
                  Indeks Bak Kayu 7 m³ Penuh
                </span>
                <span className="px-3 py-1 rounded-full bg-[#f4f8f0] border border-[#dce8d5]">
                  Armada Mandiri Tanpa Perantara
                </span>
                <span className="px-3 py-1 rounded-full bg-[#f4f8f0] border border-[#dce8d5]">
                  Cek Fisik Sebelum Bayar
                </span>
              </div>
            </div>
          </div>

          {/* Card 2 & 3: Varied Secondary Editorial Cards (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            
            {/* Warehouse & Stock Assurance Card */}
            <div className="flex-1 rounded-[32px] bg-white border border-[#e1ebda] overflow-hidden shadow-apple p-6 sm:p-7 flex flex-col justify-between">
              <div className="flex items-start gap-4">
                <img 
                  src="/images/cement_depot.jpg" 
                  alt="Gudang Semen dan Besi SNI PT IAP"
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover shrink-0 border border-[#e4ecde]"
                />
                <div className="space-y-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#e3eed9] text-[#244026]">
                    Pasokan Pabrik Resmi
                  </span>
                  <h4 className="text-base font-extrabold text-[#1b3319] leading-snug">
                    Semen &amp; Besi Full SNI Tangan Pertama
                  </h4>
                  <p className="text-xs text-[#536b51] leading-relaxed">
                    Stok langsung pabrik Semen Padang, Tiga Roda, dan baja tulangan SNI presisi. Pembelian partai besar otomatis dipotong faktur resmi.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Contractor Trust & Speed Card */}
            <div className="rounded-[32px] bg-[#3f6c34] text-white p-6 sm:p-7 shadow-apple space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#f5d565]">
                  Sistem Transaksi Mandor &amp; Kontraktor
                </span>
                <CheckCircle2 className="w-5 h-5 text-[#a8dc98]" />
              </div>
              <h4 className="text-lg font-black leading-tight">
                Order Fleksibel: Kirim RAB ke WA, Kunci Diskon, Bayar COD di Lokasi
              </h4>
              <p className="text-xs text-[#e5f2e0] leading-relaxed">
                Tanpa prosedur berbelit. Cukup bagikan daftar belanja atau koordinat proyek, armada langsung meluncur dengan surat jalan resmi.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Main Material Catalog Grid */}
      <section id="katalog" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8">

        {/* Catalog Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#e3eed9] text-[#244026] text-xs font-bold mb-2.5 border border-[#cde0c2] shadow-xs">
              <Boxes className="w-3.5 h-3.5 text-[#2f542c]" />
              <span>Daftar Harga Resmi PT IHSAN ABDUL PATAH</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1b3319] tracking-tight">
              Katalog Material &amp; Layanan
            </h2>
            <p className="text-xs sm:text-sm text-[#536b51] mt-1 font-medium">
              Pilih barang dan atur jumlah untuk klaim potongan harga borongan.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#637d61] font-medium">Skema Harga:</span>
            <span className={`px-4 py-1.5 rounded-full text-xs font-black shadow-xs ${isB2BMode ? 'bg-[#244026] text-white' : 'bg-white text-[#1b3319] border border-[#e1ebda]'
              }`}>
              {isB2BMode ? 'MODE GROSIR' : 'MODE ECERAN'}
            </span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <CategoryTabs
          activeCategory={activeCategory}
          onSelectCategory={(cat) => setActiveCategory(cat)}
          categoryCounts={categoryCounts}
        />

        {/* Section Header: Typography on the Left and Small Link on the Right */}
        <div className="flex items-center justify-between border-b border-[#e1ebda] pb-3 pt-2">
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-[#1b3319] tracking-tight">
              Katalog Material
            </h3>
            <p className="text-xs text-[#536b51] mt-0.5">
              Geser ke samping untuk melihat varian material SNI dan borongan Depo Lembang
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/produk"
              className="text-sm font-medium text-emerald-700 hover:underline inline-flex items-center gap-1 shrink-0"
            >
              <span>Lihat semua detail ↗</span>
            </Link>

            {/* Subtle Desktop Horizontal Scroll Navigation */}
            <div className="hidden sm:flex items-center gap-1.5 pl-2 border-l border-[#dce7d6]">
              <button
                type="button"
                onClick={() => scrollCatalog('left')}
                className="p-1.5 rounded-full bg-white border border-[#d6e3cd] text-[#244026] hover:bg-[#eaf2e6] transition-all cursor-pointer shadow-xs"
                title="Geser ke kiri"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCatalog('right')}
                className="p-1.5 rounded-full bg-white border border-[#d6e3cd] text-[#244026] hover:bg-[#eaf2e6] transition-all cursor-pointer shadow-xs"
                title="Geser ke kanan"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Scroll Product List (Snap-x, hide-scrollbar) */}
        <div 
          ref={catalogScrollRef}
          className="flex overflow-x-auto snap-x gap-6 hide-scrollbar pb-6 pt-2 scroll-smooth"
        >
          {filteredProducts.map((product) => (
            <div 
              key={product.id}
              className="min-w-[280px] sm:min-w-[320px] max-w-[340px] snap-start shrink-0"
            >
              <ProductCard
                product={product}
                isB2BMode={isB2BMode}
                onAddToCart={handleAddToCart}
              />
            </div>
          ))}
        </div>

        {/* Catalog Bottom CTA Banner - Apple Pill Card Style */}
        <div className="p-8 sm:p-10 rounded-[36px] bg-[#3f6c34] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-apple-floating border border-[#528946]">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[#f5d565] text-[#1b3319] inline-block shadow-xs">
              Pemesanan Khusus &amp; Proyek
            </span>
            <h3 className="text-xl sm:text-2xl font-black">
              Punya RAB Proyek Sendiri?
            </h3>
            <p className="text-xs sm:text-sm text-[#e5f2e0] leading-relaxed">
              Kirim daftar belanja Anda ke WhatsApp. Dapatkan hitungan diskon borongan dalam 5 menit!
            </p>
          </div>

          <a
            href={COMPANY_INFO.whatsapp1}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center gap-2.5 px-7 py-4 rounded-full bg-white text-[#284621] hover:bg-[#f4f8f2] text-xs sm:text-sm font-extrabold shadow-apple-pill transition-all transform active:scale-95"
          >
            <MessageCircle className="w-4 h-4 text-[#3f6c34]" />
            <span>Kirim RAB via WA</span>
          </a>
        </div>

      </section>

      {/* Interactive Delivery Estimator */}
      <DeliveryEstimator
        selectedLocation={selectedLocation}
        onSelectLocation={(loc) => setSelectedLocation(loc)}
        shippingMethod={shippingMethod}
        onSelectShippingMethod={(method) => setShippingMethod(method)}
        onOpenRadar={() => setIsRadarOpen(true)}
      />

      {/* Alur Transaksi & Pengiriman Nyata */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#e3eed9] text-[#244026] text-xs font-bold mb-2.5 border border-[#cde0c2]">
            <Truck className="w-3.5 h-3.5 text-[#2f542c]" />
            <span>Alur Transaksi &amp; Pengiriman Lapangan</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1b3319] tracking-tight">
            Transparan dari Penawaran hingga Pelunasan di Lokasi
          </h2>
          <p className="text-xs sm:text-sm text-[#536b51] mt-1 max-w-2xl font-medium">
            Mekanisme resmi pengadaan material PT IHSAN ABDUL PATAH untuk mandor, kontraktor, dan pemilik bangunan.
          </p>
        </div>

        {/* 2-Column Real Workflow: Left UI Calculation & Right Physical Delivery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Phase 1: Real Order & PO Specimen (6 cols) */}
          <div className="lg:col-span-6 rounded-[32px] bg-white border border-[#e1ebda] p-6 sm:p-8 shadow-apple flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#eef4ea]">
                <div>
                  <span className="text-xs font-bold text-[#2f542c]">Tahap 1: Pemesanan &amp; Faktur</span>
                  <h3 className="text-lg font-black text-[#1b3319] mt-0.5">
                    Kunci Item &amp; Dapatkan Diskon Borongan
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#e3eed9] text-[#244026]">
                  Faktur Otomatis
                </span>
              </div>

              {/* Real UI Invoice Snippet */}
              <div className="rounded-2xl bg-[#f8faf6] border border-[#e4ecde] p-4 space-y-2.5 text-xs">
                <div className="flex items-center justify-between font-bold text-[#1b3319] pb-2 border-b border-[#e1ebda]">
                  <span>Spesimen PO / Faktur Proyek</span>
                  <span className="text-[#3f6c34]">PT. IAP - Lembang</span>
                </div>
                <div className="space-y-1.5 text-[#536b51]">
                  <div className="flex justify-between">
                    <span>50x Besi Beton Full SNI 10mm</span>
                    <span className="font-semibold text-[#1b3319]">Rp 3.600.000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>40x Semen Padang 50kg PCC</span>
                    <span className="font-semibold text-[#1b3319]">Rp 2.520.000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>1x Pasir Pasang Super (1 Truk Penuh)</span>
                    <span className="font-semibold text-[#1b3319]">Rp 1.650.000</span>
                  </div>
                  <div className="pt-2 border-t border-[#e1ebda] flex justify-between font-bold text-[#1b3319]">
                    <span className="text-[#2f542c]">Potongan Partai Besar:</span>
                    <span className="text-[#2f542c]">-Rp 610.000</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#536b51] leading-relaxed">
                Pilih barang dari katalog web atau cukup kirimkan daftar RAB Anda via WhatsApp. Tim penjualan kami langsung menerbitkan rincian harga grosir resmi beserta Surat Jalan.
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setIsCartOpen(true)}
                className="w-full py-3 px-5 rounded-full bg-[#f4f8f0] hover:bg-[#e8f1e3] text-[#284621] border border-[#d6e5cd] text-xs font-bold transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Buka Keranjang &amp; Cek Estimasi Faktur</span>
                <ArrowRight className="w-4 h-4 text-[#3f6c34]" />
              </button>
            </div>
          </div>

          {/* Phase 2: Real Fleet Dispatch & COD Verification (6 cols) */}
          <div className="lg:col-span-6 rounded-[32px] bg-white border border-[#e1ebda] p-6 sm:p-8 shadow-apple flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#eef4ea]">
                <div>
                  <span className="text-xs font-bold text-[#8c5c36]">Tahap 2: Pengiriman &amp; Pelunasan</span>
                  <h3 className="text-lg font-black text-[#1b3319] mt-0.5">
                    Armada Truk Berangkat &bull; Bayar COD di Proyek
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#f5ede2] text-[#8c5c36]">
                  Tanpa Resiko
                </span>
              </div>

              {/* Real Delivery Photo with Operation Notes */}
              <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#eff4eb] border border-[#e4ecde]">
                <img 
                  src="/images/readymix_truck.jpg" 
                  alt="Armada Pengiriman PT IAP Lembang"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-4">
                  <div className="text-white text-xs space-y-0.5">
                    <p className="font-bold text-sm">Depo Asal: Jl. Lulurung II, Wangunsari, Lembang</p>
                    <p className="text-white/80 text-[11px]">Surat Jalan, SPB, &amp; Uji SNI disertakan saat armada tiba.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-xs text-[#536b51]">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2f542c] shrink-0 mt-0.5" />
                  <span>Mandor lapangan memeriksa toleransi besi &amp; takaran muatan pasir di titik bongkar.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2f542c] shrink-0 mt-0.5" />
                  <span>Setelah seluruh fisik material terverifikasi sesuai pesanan, pelunasan dilakukan via transfer atau tunai COD.</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={COMPANY_INFO.whatsapp1}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 rounded-full bg-[#3f6c34] hover:bg-[#33592a] text-white text-xs font-bold transition-all text-center flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#a8dc98]" />
                <span>Konsultasikan Pengiriman dengan Sales</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <Footer onOpenProfile={() => setIsProfileOpen(true)} />

      {/* Floating Sticky WhatsApp Call to Action Button - Apple Pill Style */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
        <a
          href={COMPANY_INFO.whatsapp1}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 px-5 py-3.5 bg-[#3f6c34] text-white rounded-full shadow-apple-floating hover:bg-[#33592a] border border-[#528946] transition-all transform hover:scale-105 active:scale-95"
          title="Chat WhatsApp dengan Tim Penjualan PT. IAP"
        >
          <div className="relative">
            <MessageCircle className="w-5 h-5 text-[#a8dc98]" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#a8dc98] rounded-full animate-ping" />
          </div>
          <div className="hidden sm:flex flex-col text-left pr-1">
            <span className="text-xs font-bold leading-tight">Order / Nego Cepat &bull; Chat Sales Sekarang</span>
          </div>
        </a>
      </div>

      {/* Modals & Slide-overs */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        isB2BMode={isB2BMode}
        selectedLocation={selectedLocation}
        onSelectLocation={setSelectedLocation}
        shippingMethod={shippingMethod}
        onSelectShippingMethod={setShippingMethod}
        paymentMethod={paymentMethod}
        onSelectPaymentMethod={setPaymentMethod}
        onProceedToInvoice={() => {
          setIsCartOpen(false);
          setIsInvoiceOpen(true);
        }}
      />

      <InvoiceModal
        isOpen={isInvoiceOpen}
        onClose={() => setIsInvoiceOpen(false)}
        cart={cart}
        isB2BMode={isB2BMode}
        selectedLocation={selectedLocation}
        shippingMethod={shippingMethod}
        paymentMethod={paymentMethod}
        onOpenRadar={() => setIsRadarOpen(true)}
      />

      <FleetRadarModal
        isOpen={isRadarOpen}
        onClose={() => setIsRadarOpen(false)}
      />

      <BoQUploadModal
        isOpen={isBoQOpen}
        onClose={() => setIsBoQOpen(false)}
        onImportAllToCart={handleImportBoQItems}
      />

      <CompanyProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />

      <CommandPalette
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(id) => {
          const el = document.getElementById('katalog');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenRadar={() => setIsRadarOpen(true)}
        onOpenBoQ={() => setIsBoQOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialMode={authMode}
        onSuccess={(user) => {
          setCurrentUser(user);
          showToast(`Selamat datang, ${user.name} (${user.role})!`);
        }}
      />

    </div>
  );
}
