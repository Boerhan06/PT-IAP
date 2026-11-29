'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductCategory, Product, CartItem, ShippingMethod, PaymentMethod } from '@/types';
import { CATALOG_PRODUCTS, COMPANY_INFO } from '@/lib/products';
import { supabase } from '@/lib/supabase';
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
import { BottomNav, NavTabId } from '@/components/BottomNav';
import { Reveal, APPLE_EASE } from '@/components/MotionPrimitives';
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
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [bottomActiveTab, setBottomActiveTab] = useState<NavTabId>('katalog');

  // Seeded Cart with genuine PT IAP catalog items
  const [cart, setCart] = useState<CartItem[]>([
    { productId: 'besi-full-sni-10', qty: 50 },
    { productId: 'semen-padang-50kg', qty: 40 },
    { productId: 'pasir-pasang-truk', qty: 1 }
  ]);

  // Dynamic live products synced with Supabase and Admin Control Center
  const [products, setProducts] = useState<Product[]>(CATALOG_PRODUCTS);

  useEffect(() => {
    // 1. Fetch live products from Supabase
    const fetchLiveProducts = async () => {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('is_active', true);

        if (!error && data && data.length > 0) {
          const liveMapped: Product[] = data.map((d: any) => {
            const slugKey = d.slug || d.id;
            const fallback = CATALOG_PRODUCTS.find(cp => cp.id === slugKey);
            const isLegacyImg =
              !d.image_url ||
              d.image_url === '/images/cement_depot.jpg' ||
              d.image_url === '/images/sand_delivery.jpg' ||
              d.image_url === '/images/readymix_truck.jpg';
            const stockBadge =
              d.stock_status === 'out_of_stock'
                ? 'Stok Habis'
                : d.stock_status === 'low'
                ? 'Stok Menipis'
                : fallback?.badge || 'Ready Depo';
            return {
              id: slugKey,
              name: d.name,
              subname: d.subname || fallback?.subname || d.name,
              category: d.category as ProductCategory,
              unit: d.unit,
              priceRetail: Number(d.price_retail),
              priceB2B: Number(d.price_wholesale),
              moqB2B: Number(d.min_wholesale_qty) || 1,
              b2bLabel: d.wholesale_label || fallback?.b2bLabel || 'Harga Grosir Pabrik',
              badge: stockBadge,
              cert: d.cert || fallback?.cert || 'SNI Certified',
              icon: d.icon || fallback?.icon || 'Package',
              image: isLegacyImg ? (fallback?.image || `/images/materials/${slugKey}.jpg?v=2`) : d.image_url,
              description: d.description || fallback?.description || '',
              isService: Boolean(d.is_service || d.category === 'jasa')
            };
          });
          setProducts(liveMapped);
        } else {
          // Check local synced cache from Admin Control
          const localCache = localStorage.getItem('ptiap_products');
          if (localCache) {
            try {
              const parsed = JSON.parse(localCache);
              if (Array.isArray(parsed) && parsed.length > 0) {
                const mappedFromLocal = parsed.map((p: any) => {
                  const fallback = CATALOG_PRODUCTS.find(cp => cp.id === (p.slug || p.id));
                  const isLegacyPlaceholder =
                    !p.image_url ||
                    p.image_url === '/images/cement_depot.jpg' ||
                    p.image_url === '/images/sand_delivery.jpg' ||
                    p.image_url === '/images/readymix_truck.jpg' ||
                    (typeof p.image_url === 'string' && p.image_url.startsWith('/images/materials/') && !p.image_url.includes('?v=2'));
                  return {
                    id: p.slug || p.id,
                    name: p.name,
                    subname: p.subname || fallback?.subname || p.name,
                    category: p.category as ProductCategory,
                    unit: p.unit,
                    priceRetail: p.price_retail,
                    priceB2B: p.price_wholesale,
                    moqB2B: p.min_wholesale_qty || 1,
                    b2bLabel: fallback?.b2bLabel || 'Harga Grosir Pabrik',
                    badge: fallback?.badge || (p.stock_status === 'ready' ? 'Ready Depo' : 'Stok Menipis'),
                    cert: p.cert || fallback?.cert || 'SNI Certified',
                    icon: fallback?.icon || 'Package',
                    image: isLegacyPlaceholder ? (fallback?.image || p.image_url) : p.image_url,
                    description: p.description || fallback?.description || '',
                    isService: p.category === 'jasa'
                  };
                });
                setProducts(mappedFromLocal);
              }
            } catch (e) {}
          }
        }
      } catch (err) {
        // Fallback to CATALOG_PRODUCTS
      }
    };

    fetchLiveProducts();

    // Realtime cross-domain sync with standalone Admin Control Center via Supabase
    const realtimeChannel = supabase
      .channel('public-products-sync')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'products' },
        () => {
          fetchLiveProducts();
        }
      )
      .subscribe();

    // Listen to storage sync events across tabs
    const handleStorageUpdate = (e: StorageEvent) => {
      if (e.key === 'ptiap_products' && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (Array.isArray(parsed)) {
            const mappedFromLocal = parsed.map((p: any) => {
              const fallback = CATALOG_PRODUCTS.find(cp => cp.id === p.id);
              return {
                id: p.id,
                name: p.name,
                subname: p.subname || fallback?.subname || p.name,
                category: p.category as ProductCategory,
                unit: p.unit,
                priceRetail: p.price_retail,
                priceB2B: p.price_wholesale,
                moqB2B: p.min_wholesale_qty || 1,
                b2bLabel: fallback?.b2bLabel || 'Harga Grosir Pabrik',
                badge: fallback?.badge || (p.stock_status === 'ready' ? 'Ready Depo' : 'Stok Menipis'),
                cert: p.cert || fallback?.cert || 'SNI Certified',
                icon: fallback?.icon || 'Package',
                image: p.image_url || fallback?.image || '/images/materials/besi_10.jpg',
                description: p.description || fallback?.description || '',
                isService: p.category === 'jasa'
              };
            });
            setProducts(mappedFromLocal);
          }
        } catch (err) {}
      }
    };

    window.addEventListener('storage', handleStorageUpdate);
    return () => {
      window.removeEventListener('storage', handleStorageUpdate);
      supabase.removeChannel(realtimeChannel);
    };
  }, []);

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

    const product = products.find(p => p.id === productId);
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

  // Filter products by active category and search query
  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'all' ? true : p.category === activeCategory;
    if (!searchQuery.trim()) return matchesCategory;
    const q = searchQuery.trim().toLowerCase();
    return (
      matchesCategory &&
      (p.name.toLowerCase().includes(q) ||
        p.subname.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q))
    );
  });

  const handleHeroSearchSubmit = (q: string) => {
    setSearchQuery(q);
    if (q.trim()) {
      setActiveCategory('all');
      const count = products.filter(
        p =>
          p.name.toLowerCase().includes(q.trim().toLowerCase()) ||
          p.subname.toLowerCase().includes(q.trim().toLowerCase()) ||
          p.category.toLowerCase().includes(q.trim().toLowerCase()) ||
          p.description.toLowerCase().includes(q.trim().toLowerCase())
      ).length;
      showToast(
        count > 0
          ? `Ditemukan ${count} material untuk "${q.trim()}"`
          : `Tidak ada material untuk "${q.trim()}"`
      );
    }
    scrollToCatalog();
  };

  // Category counts
  const categoryCounts = products.reduce((acc, p) => {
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
    <div className="min-h-screen flex flex-col text-[#291C0E] antialiased selection:bg-[#6E473B] selection:text-white">

      {/* Toast Notification Container */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key={toastMessage}
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="fixed bottom-24 sm:bottom-8 right-6 z-50"
          >
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#291C0E] text-[#E1D4C2] font-bold text-xs shadow-2xl border border-[#A78D78]">
              <CheckCircle2 className="w-4 h-4 text-[#A78D78]" />
              <span>{toastMessage}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
        products={products}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleHeroSearchSubmit}
        onOpenBoQ={() => setIsBoQOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        onScrollToCatalog={scrollToCatalog}
      />

      {/* Real Depo & Material Operations Showcase */}
      <section className="pt-2 pb-8 sm:pt-3 sm:pb-10 px-4 sm:px-6 lg:px-8 w-full">
        <Reveal className="max-w-[1840px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          
          {/* Card 1: Featured Operation & Fleet (7 cols) */}
          <div className="lg:col-span-7 rounded-[28px] sm:rounded-[32px] bg-white border border-[#BEB5A9]/75 overflow-hidden shadow-apple flex flex-col justify-between">
            <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-[#E1D4C2]/30">
              <img 
                src="/images/sand_delivery.jpg" 
                alt="Pengiriman Pasir Truk Penuh PT IAP Depo Lembang"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#291C0E]/90 text-[#E1D4C2] backdrop-blur-md shadow-apple-pill">
                  Armada Siaga
                </span>
              </div>
            </div>
            <div className="p-5 sm:p-6 space-y-2.5">
              <h3 className="font-heading text-lg sm:text-xl font-black text-[#291C0E] leading-tight">
                Pasir &amp; Split 1 Truk
              </h3>
              <p className="text-xs sm:text-[13px] text-[#7a6454] leading-relaxed">
                Kubikasi bak kayu 7 m³ penuh dengan opsi bayar COD.
              </p>
              <div className="pt-1 flex flex-wrap gap-1.5 text-[11px] font-semibold text-[#6E473B]">
                <span className="px-2.5 py-0.5 rounded-full bg-[#E1D4C2]/30 border border-[#BEB5A9]/60">
                  Bak 7 m³ Penuh
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#E1D4C2]/30 border border-[#BEB5A9]/60">
                  Armada Sendiri
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#E1D4C2]/30 border border-[#BEB5A9]/60">
                  Bayar COD
                </span>
              </div>
            </div>
          </div>

          {/* Card 2 & 3: Varied Secondary Editorial Cards (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
            
            {/* Warehouse & Stock Assurance Card */}
            <div className="flex-1 rounded-[28px] sm:rounded-[32px] bg-white border border-[#BEB5A9]/50 overflow-hidden shadow-apple p-4 sm:p-5 flex flex-col justify-center">
              <div className="flex items-center gap-3.5">
                <img 
                  src="/images/cement_depot.jpg" 
                  alt="Gudang Semen dan Besi SNI PT IAP"
                  className="w-20 h-20 sm:w-22 sm:h-22 rounded-2xl object-cover shrink-0 border border-[#BEB5A9]/40"
                />
                <div className="space-y-1">
                  <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E1D4C2] text-[#291C0E]">
                    Pabrik Resmi
                  </span>
                  <h4 className="text-sm sm:text-base font-extrabold text-[#291C0E] leading-snug">
                    Semen &amp; Besi SNI
                  </h4>
                  <p className="text-[11px] sm:text-xs text-[#7a6454] leading-relaxed line-clamp-2">
                    Stok pabrik langsung dengan potongan faktur grosir otomatis.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Contractor Trust & Speed Card */}
            <div className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] bg-[#291C0E] border border-[#6E473B]/50 text-white p-5 sm:p-5.5 shadow-apple flex flex-col justify-between space-y-3">
              {/* Subtle Warm Lighting Accent */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#6E473B]/35 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#6E473B]/70 text-[#E1D4C2] border border-[#A78D78]/30 shadow-xs">
                  Khusus Proyek
                </span>
                <span className="text-[10px] font-bold text-[#BEB5A9]">
                  COD
                </span>
              </div>

              <div className="relative z-10 space-y-1">
                <h4 className="text-base sm:text-lg font-black text-white leading-tight">
                  Order Proyek Fleksibel
                </h4>
                <p className="text-xs text-[#E1D4C2]/80 leading-relaxed">
                  Kirim daftar RAB, kunci diskon, bayar COD saat bongkar.
                </p>
              </div>

              {/* 3-Step Express Transaction Flow */}
              <div className="relative z-10 grid grid-cols-3 gap-1.5 pt-0.5">
                <div className="rounded-xl bg-white/5 border border-white/10 p-2 text-center transition-colors hover:bg-white/10">
                  <span className="text-[9px] uppercase tracking-wider text-[#A78D78] font-bold block">1. Kirim</span>
                  <span className="text-[11px] font-bold text-[#E1D4C2] block mt-0.5">RAB / WA</span>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-2 text-center transition-colors hover:bg-white/10">
                  <span className="text-[9px] uppercase tracking-wider text-[#A78D78] font-bold block">2. Diskon</span>
                  <span className="text-[11px] font-bold text-[#E1D4C2] block mt-0.5">Grosir</span>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-2 text-center transition-colors hover:bg-white/10">
                  <span className="text-[9px] uppercase tracking-wider text-[#A78D78] font-bold block">3. Bongkar</span>
                  <span className="text-[11px] font-bold text-[#E1D4C2] block mt-0.5">Bayar COD</span>
                </div>
              </div>

              {/* Action Button & Live Status */}
              <div className="relative z-10 pt-1.5 border-t border-white/10 flex items-center justify-between gap-3">
                <span className="text-[10px] text-[#BEB5A9] flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E1D4C2] animate-pulse" />
                  Armada Siaga
                </span>
                <a
                  href="https://wa.me/6281234567890?text=Halo%20PT%20IAP,%20saya%20ingin%20kirim%20daftar%20RAB%20material%20proyek."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#E1D4C2] text-[#291C0E] hover:bg-white text-[11px] font-bold shadow-apple-pill transition-all transform active:scale-95 group/btn cursor-pointer"
                >
                  <span>Kirim RAB</span>
                  <ArrowRight className="w-3 h-3 text-[#6E473B] transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                </a>
              </div>
            </div>

          </div>

        </Reveal>
      </section>

      {/* Main Material Catalog Grid */}
      <section id="katalog" className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-[1840px] mx-auto space-y-5">

        {/* Catalog Control Header Bento Card */}
        <Reveal className="rounded-[28px] sm:rounded-[32px] bg-white border border-[#BEB5A9]/75 p-5 sm:p-6 shadow-apple space-y-4">
          
          {/* Top Row: Title, Tagline & Pricing Scheme Switch */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3.5 pb-4 border-b border-[#BEB5A9]/30">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-black text-[#291C0E] tracking-tight">
                Katalog Material
              </h2>
              <p className="text-xs text-[#4F3B2F] mt-0.5 font-medium">
                Atur jumlah untuk klaim harga grosir Depo Lembang.
              </p>
            </div>

            {/* Price Scheme Switch (Eceran vs Grosir Proyek) */}
            <div className="flex items-center gap-1.5 bg-[#FAF7F2] p-1.5 rounded-full border border-[#BEB5A9]/50 shrink-0">
              <span className="text-[11px] font-bold text-[#A78D78] pl-2 pr-0.5 hidden sm:inline">Skema:</span>
              <button
                type="button"
                onClick={() => setIsB2BMode(false)}
                className={`px-3.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  !isB2BMode 
                    ? 'bg-white text-[#291C0E] shadow-apple-pill border border-[#BEB5A9]/40' 
                    : 'text-[#7a6454] hover:text-[#291C0E]'
                }`}
              >
                Eceran
              </button>
              <button
                type="button"
                onClick={() => setIsB2BMode(true)}
                className={`px-3.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  isB2BMode 
                    ? 'bg-[#6E473B] text-white shadow-apple-pill' 
                    : 'text-[#7a6454] hover:text-[#291C0E]'
                }`}
              >
                Grosir Proyek
              </button>
            </div>
          </div>

          {/* Middle Row: Filter Tabs */}
          <div>
            <CategoryTabs
              activeCategory={activeCategory}
              onSelectCategory={(cat) => setActiveCategory(cat)}
              categoryCounts={categoryCounts}
            />
          </div>

          {/* Bottom Row: Live Stock Summary & Carousel Controls */}
          <div className="flex items-center justify-between pt-1.5 border-t border-[#BEB5A9]/30 text-xs text-[#7a6454]">
            <div className="flex items-center gap-2 font-medium flex-wrap">
              <span className="w-2 h-2 rounded-full bg-[#6E473B] animate-pulse" />
              <span className="font-bold text-[#291C0E]">
                {filteredProducts.length} Material Ready
              </span>
              {searchQuery.trim() && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E1D4C2]/60 text-[#291C0E] hover:bg-[#E1D4C2] text-[11px] font-bold cursor-pointer"
                >
                  <span>&ldquo;{searchQuery.trim()}&rdquo;</span>
                  <span>&times;</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/produk"
                className="text-xs font-bold text-[#6E473B] hover:text-[#291C0E] hover:underline inline-flex items-center gap-1"
              >
                <span>Semua Produk</span>
                <span className="text-[10px]">↗</span>
              </Link>

              <div className="flex items-center gap-1.5 pl-2 border-l border-[#BEB5A9]/40">
                <button
                  type="button"
                  onClick={() => scrollCatalog('left')}
                  className="w-7 h-7 rounded-full bg-[#FAF7F2] border border-[#BEB5A9]/60 text-[#6E473B] hover:bg-[#E1D4C2]/40 hover:text-[#291C0E] flex items-center justify-center transition-all cursor-pointer shadow-2xs"
                  title="Geser ke kiri"
                  aria-label="Geser ke kiri"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCatalog('right')}
                  className="w-7 h-7 rounded-full bg-[#FAF7F2] border border-[#BEB5A9]/60 text-[#6E473B] hover:bg-[#E1D4C2]/40 hover:text-[#291C0E] flex items-center justify-center transition-all cursor-pointer shadow-2xs"
                  title="Geser ke kanan"
                  aria-label="Geser ke kanan"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </Reveal>

        {/* Horizontal Scroll Product List (Snap-x, hide-scrollbar) */}
        <Reveal delay={0.08}>
        <div 
          ref={catalogScrollRef}
          className="flex overflow-x-auto snap-x gap-5 hide-scrollbar pb-6 pt-2 scroll-smooth px-1"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.24, ease: APPLE_EASE }}
                className="min-w-[270px] sm:min-w-[300px] max-w-[320px] snap-start shrink-0"
              >
                <ProductCard
                  product={product}
                  isB2BMode={isB2BMode}
                  onAddToCart={handleAddToCart}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        </Reveal>

        {/* Catalog Bottom CTA Banner - Apple Pill Card Style */}
        <Reveal delay={0.1} className="p-6 sm:p-7 rounded-[28px] sm:rounded-[32px] bg-[#6E473B] text-white flex flex-col md:flex-row items-center justify-between gap-5 shadow-apple-floating border border-[#58372d]">
          <div className="space-y-1 max-w-xl text-center md:text-left">
            <h3 className="font-heading text-lg sm:text-xl font-black text-white">
              Punya Daftar RAB?
            </h3>
            <p className="text-xs text-[#E1D4C2]/90 leading-relaxed">
              Kirim ke WhatsApp untuk estimasi diskon dalam 5 menit.
            </p>
          </div>

          <a
            href={COMPANY_INFO.whatsapp1}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#291C0E] hover:bg-[#E1D4C2] text-xs font-extrabold shadow-apple-pill transition-all transform active:scale-95"
          >
            <MessageCircle className="w-4 h-4 text-[#6E473B]" />
            <span>Kirim RAB</span>
          </a>
        </Reveal>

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

      {/* Alur Pemesanan & Pengiriman Lapangan */}
      <section className="py-8 sm:py-10 px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-[1840px] mx-auto space-y-5">
        <Reveal>
          <h2 className="font-heading text-xl sm:text-2xl font-black text-[#291C0E] tracking-tight text-canvas-shadow">
            Alur Order Transparan
          </h2>
          <p className="text-xs text-[#4F3B2F] mt-0.5 max-w-2xl font-semibold text-canvas-shadow">
            Proses ringkas dari terbit faktur hingga bongkar muatan.
          </p>
        </Reveal>

        {/* 2-Column Real Workflow: Left UI Calculation & Right Physical Delivery */}
        <Reveal delay={0.08} className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          
          {/* Phase 1: Real Order & PO Specimen (6 cols) */}
          <div className="lg:col-span-6 rounded-[28px] sm:rounded-[32px] bg-white border border-[#BEB5A9]/75 p-5 sm:p-6 shadow-apple flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2.5 border-b border-[#BEB5A9]/30">
                <div>
                  <span className="text-[11px] font-bold text-[#6E473B]">Tahap 1</span>
                  <h3 className="font-heading text-base font-black text-[#291C0E] mt-0.5">
                    Faktur Otomatis
                  </h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#E1D4C2] text-[#291C0E]">
                  Grosir
                </span>
              </div>

              {/* Real UI Invoice Snippet */}
              <div className="rounded-2xl bg-[#E1D4C2]/20 border border-[#BEB5A9]/40 p-3.5 space-y-2 text-xs">
                <div className="flex items-center justify-between font-bold text-[#291C0E] pb-1.5 border-b border-[#BEB5A9]/30">
                  <span>Contoh Faktur</span>
                  <span className="text-[#6E473B]">PT IAP</span>
                </div>
                <div className="space-y-1 text-[#6E473B]/90 font-medium">
                  <div className="flex justify-between">
                    <span>50x Besi Beton Full SNI 10mm</span>
                    <span className="font-semibold text-[#291C0E]">Rp 3.600.000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>40x Semen Padang 50kg PCC</span>
                    <span className="font-semibold text-[#291C0E]">Rp 2.520.000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>1x Pasir Pasang Super (1 Truk)</span>
                    <span className="font-semibold text-[#291C0E]">Rp 1.650.000</span>
                  </div>
                  <div className="pt-1.5 border-t border-[#BEB5A9]/30 flex justify-between font-bold text-[#291C0E]">
                    <span className="text-[#6E473B]">Potongan Borongan:</span>
                    <span className="text-[#6E473B]">-Rp 610.000</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#6E473B]/80 leading-relaxed font-medium">
                Faktur resmi dan Surat Jalan terbit otomatis.
              </p>
            </div>

            <div className="pt-1">
              <button
                onClick={() => setIsCartOpen(true)}
                className="w-full py-2.5 px-4 rounded-full bg-[#E1D4C2]/40 hover:bg-[#E1D4C2] text-[#291C0E] border border-[#BEB5A9] text-xs font-bold transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Buka Keranjang</span>
                <ArrowRight className="w-4 h-4 text-[#6E473B]" />
              </button>
            </div>
          </div>

          {/* Phase 2: Real Fleet Dispatch & COD Verification (6 cols) */}
          <div className="lg:col-span-6 rounded-[28px] sm:rounded-[32px] bg-white border border-[#BEB5A9]/50 p-5 sm:p-6 shadow-apple flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2.5 border-b border-[#BEB5A9]/30">
                <div>
                  <span className="text-[11px] font-bold text-[#A78D78]">Tahap 2</span>
                  <h3 className="font-heading text-base font-black text-[#291C0E] mt-0.5">
                    Kirim &amp; COD
                  </h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#E1D4C2] text-[#6E473B]">
                  Terjamin
                </span>
              </div>

              {/* Real Delivery Photo with Operation Notes */}
              <div className="relative h-40 sm:h-44 w-full rounded-2xl overflow-hidden bg-[#E1D4C2]/30 border border-[#BEB5A9]/40">
                <img 
                  src="/images/readymix_truck.jpg" 
                  alt="Armada Pengiriman PT IAP Lembang"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#291C0E]/90 via-black/30 to-transparent flex items-end p-3.5">
                  <div className="text-white text-xs space-y-0.5">
                    <p className="font-bold text-xs">Depo Lembang</p>
                    <p className="text-white/80 text-[10px]">Disertai Surat Jalan &amp; Sertifikat SNI.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-[#6E473B]/90 font-medium">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#6E473B] shrink-0 mt-0.5" />
                  <span>Cek fisik besi &amp; pasir saat bongkar.</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#6E473B] shrink-0 mt-0.5" />
                  <span>Bayar COD atau transfer setelah barang sesuai.</span>
                </div>
              </div>
            </div>

            <div className="pt-1">
              <a
                href={COMPANY_INFO.whatsapp1}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-full bg-[#6E473B] hover:bg-[#58372d] text-white text-xs font-bold transition-all text-center flex items-center justify-center gap-2 shadow-apple-pill cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#E1D4C2]" />
                <span>Atur Jadwal</span>
              </a>
            </div>
          </div>

        </Reveal>
        </div>
      </section>

      {/* Footer */}
      <Footer onOpenProfile={() => setIsProfileOpen(true)} />

      {/* Mobile Floating Bottom Navigation Dock (Apple Island Style) */}
      <BottomNav
        activeTab={bottomActiveTab}
        onSelectTab={setBottomActiveTab}
        onOpenRadar={() => setIsRadarOpen(true)}
        onOpenBoQ={() => setIsBoQOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      {/* Floating Sticky WhatsApp Call to Action Button - Apple Pill Style */}
      <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-30 flex flex-col items-end gap-2">
        <a
          href={COMPANY_INFO.whatsapp1}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 px-4 sm:px-5 py-3 sm:py-3.5 bg-[#6E473B] text-white rounded-full shadow-apple-floating hover:bg-[#58372d] border border-[#58372d] transition-all transform hover:scale-105 active:scale-95"
          title="Chat WhatsApp dengan Tim Penjualan PT. IAP"
        >
          <div className="relative">
            <MessageCircle className="w-5 h-5 text-[#E1D4C2]" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#E1D4C2] rounded-full animate-ping" />
          </div>
          <div className="hidden sm:flex flex-col text-left pr-1">
            <span className="text-xs font-bold leading-tight">Chat Tim Penjualan</span>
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
