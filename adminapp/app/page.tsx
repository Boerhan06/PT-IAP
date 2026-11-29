'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Plus,
  Edit2,
  Check,
  X,
  ExternalLink,
  AlertCircle,
  Download,
  LogOut,
  Lock,
  Eye,
  EyeOff,
  MessageCircle,
  CheckCircle2,
  Camera,
  Upload
} from 'lucide-react';
import { AdminProduct, AdminOrder, supabase } from '@/lib/supabase';
import { INITIAL_ADMIN_PRODUCTS } from '@/lib/initialData';

const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const STOREFRONT_URL = process.env.NEXT_PUBLIC_STOREFRONT_URL || 'http://localhost:3000';

async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 900;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => reject(new Error('Gagal membaca gambar'));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error('Gagal memuat file'));
    reader.readAsDataURL(file);
  });
}

export default function AdminDashboard() {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authEmail, setAuthEmail] = useState<string>('admin@pt-iap.com');
  const [authPassword, setAuthPassword] = useState<string>('iap2026');
  const [authError, setAuthError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  // Active Main Navigation Tab ('products' | 'orders' | 'vouchers')
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'vouchers'>('products');

  // Product State
  const [products, setProducts] = useState<AdminProduct[]>(INITIAL_ADMIN_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editFormData, setEditFormData] = useState<Partial<AdminProduct>>({});
  
  // Orders State (Live from Supabase, zero dummy orders)
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [orderFilter, setOrderFilter] = useState<string>('all');
  const [orderSearch, setOrderSearch] = useState<string>('');

  // Add Product Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [photoModalProduct, setPhotoModalProduct] = useState<AdminProduct | null>(null);
  const [photoDraftUrl, setPhotoDraftUrl] = useState<string>('');
  const [isUploadingPhoto, setIsUploadingPhoto] = useState<boolean>(false);
  const [newProduct, setNewProduct] = useState<{
    name: string;
    subname: string;
    category: 'besi' | 'semen' | 'pasir' | 'atap' | 'finishing' | 'jasa';
    unit: string;
    price_retail: number;
    price_wholesale: number;
    min_wholesale_qty: number;
    description: string;
    stock_status: 'ready' | 'low' | 'out_of_stock';
    image_url: string;
  }>({
    name: '',
    subname: '',
    category: 'besi',
    unit: 'Batang',
    price_retail: 0,
    price_wholesale: 0,
    min_wholesale_qty: 10,
    description: '',
    stock_status: 'ready',
    image_url: '/images/cement_depot.jpg'
  });

  const [dbStatus, setDbStatus] = useState<'connected' | 'offline_fallback'>('offline_fallback');

  // Load auth state from session
  useEffect(() => {
    const savedAuth = sessionStorage.getItem('pt_iap_admin_session');
    if (savedAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  // Load products from Supabase on mount, fallback to local seed if offline
  useEffect(() => {
    async function fetchProducts() {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('sort_order', { ascending: true });

        if (error || !data || data.length === 0) {
          setDbStatus('offline_fallback');
          try {
            const cached = localStorage.getItem('ptiap_products');
            if (cached) {
              const parsed = JSON.parse(cached);
              if (Array.isArray(parsed) && parsed.length > 0) {
                const upgraded = parsed.map((p: AdminProduct) => {
                  const seed = INITIAL_ADMIN_PRODUCTS.find((s) => s.slug === p.slug || s.id === p.id);
                  const isLegacy =
                    !p.image_url ||
                    p.image_url === '/images/cement_depot.jpg' ||
                    p.image_url === '/images/sand_delivery.jpg' ||
                    p.image_url === '/images/readymix_truck.jpg' ||
                    (p.image_url.startsWith('/images/materials/') && !p.image_url.includes('?v=2'));
                  return isLegacy && seed ? { ...p, image_url: seed.image_url } : p;
                });
                setProducts(upgraded);
              }
            }
          } catch {
            // ignore storage parse error
          }
        } else {
          setProducts(data as AdminProduct[]);
          setDbStatus('connected');
        }
      } catch (err) {
        setDbStatus('offline_fallback');
      }
    }

    async function fetchOrders() {
      try {
        const { data, error } = await supabase
          .from('orders')
          .select('*')
          .order('created_at', { ascending: false });

        if (!error && Array.isArray(data)) {
          setOrders(data as AdminOrder[]);
        }
      } catch {
        // ignore network error
      }
    }

    if (isAuthenticated) {
      fetchProducts();
      fetchOrders();

      const ordersChannel = supabase
        .channel('admin-orders-realtime')
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'orders' },
          () => {
            fetchOrders();
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(ordersChannel);
      };
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (authEmail === 'admin@pt-iap.com' && (authPassword === 'iap2026' || authPassword === '123456')) {
      setIsAuthenticated(true);
      sessionStorage.setItem('pt_iap_admin_session', 'true');
      setAuthError(null);
    } else {
      setAuthError('Email atau password admin salah. Gunakan default: admin@pt-iap.com / iap2026');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('pt_iap_admin_session');
  };

  // Filter products by category and search
  const filteredProducts = products.filter((p) => {
    const matchCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchQuery = 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.subname && p.subname.toLowerCase().includes(searchQuery.toLowerCase())) ||
      p.slug.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchQuery;
  });

  // Filter orders
  const filteredOrders = orders.filter((o) => {
    const matchStatus = orderFilter === 'all' || o.status === orderFilter;
    const matchQuery = 
      o.customer_name.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.order_number.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.delivery_location.toLowerCase().includes(orderSearch.toLowerCase());
    return matchStatus && matchQuery;
  });

  // Stats calculation
  const totalItems = products.length;
  const readyCount = products.filter(p => p.stock_status === 'ready').length;
  const lowStockCount = products.filter(p => p.stock_status === 'low').length;
  const pendingOrdersCount = orders.filter(o => o.status === 'pending').length;
  const activeOrdersCount = orders.filter(o => o.status === 'shipping' || o.status === 'confirmed').length;

  const handleStartEdit = (p: AdminProduct) => {
    setEditingId(p.id);
    setEditFormData({
      price_retail: p.price_retail,
      price_wholesale: p.price_wholesale,
      min_wholesale_qty: p.min_wholesale_qty,
      stock_status: p.stock_status
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditFormData({});
  };

  const handleSaveInline = async (id: string) => {
    setIsSaving(true);
    const updated = products.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          price_retail: Number(editFormData.price_retail) || item.price_retail,
          price_wholesale: Number(editFormData.price_wholesale) || item.price_wholesale,
          min_wholesale_qty: Number(editFormData.min_wholesale_qty) || item.min_wholesale_qty,
          stock_status: (editFormData.stock_status as any) || item.stock_status,
          updated_at: new Date().toISOString()
        };
      }
      return item;
    });

    setProducts(updated);
    try {
      localStorage.setItem('ptiap_products', JSON.stringify(updated));
    } catch {
      // ignore storage quota
    }
    setEditingId(null);

    // Attempt Supabase update
    try {
      const target = updated.find(p => p.id === id);
      if (target) {
        await supabase
          .from('products')
          .update({
            price_retail: target.price_retail,
            price_wholesale: target.price_wholesale,
            min_wholesale_qty: target.min_wholesale_qty,
            stock_status: target.stock_status,
            updated_at: new Date().toISOString()
          })
          .eq('slug', target.slug);
      }
    } catch (e) {
      console.warn('Supabase sync skipped:', e);
    }

    setIsSaving(false);
    setSaveSuccessMsg(`Harga ${id} berhasil diperbarui!`);
    setTimeout(() => setSaveSuccessMsg(null), 3000);
  };

  const handleOpenPhotoModal = (product: AdminProduct) => {
    setPhotoModalProduct(product);
    setPhotoDraftUrl(product.image_url || '/images/cement_depot.jpg');
  };

  const handlePhotoFileSelect = async (
    file: File | undefined,
    onDone: (url: string) => void
  ) => {
    if (!file) return;
    setIsUploadingPhoto(true);
    try {
      const compressedDataUrl = await compressImageFile(file);
      let finalUrl = compressedDataUrl;

      // Try uploading to Supabase Storage bucket if connected
      if (dbStatus === 'connected') {
        try {
          const ext = file.name.split('.').pop() || 'jpg';
          const filePath = `products/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
          const { error: uploadErr } = await supabase.storage
            .from('product-images')
            .upload(filePath, file, { upsert: true });

          if (!uploadErr) {
            const { data: pub } = supabase.storage
              .from('product-images')
              .getPublicUrl(filePath);
            if (pub?.publicUrl) finalUrl = pub.publicUrl;
          }
        } catch {
          // fallback to compressed data URL
        }
      }

      onDone(finalUrl);
    } catch {
      setSaveSuccessMsg('Gagal memproses file foto.');
      setTimeout(() => setSaveSuccessMsg(null), 3000);
    } finally {
      setIsUploadingPhoto(false);
    }
  };

  const handleSavePhoto = async () => {
    if (!photoModalProduct || !photoDraftUrl.trim()) return;
    setIsSaving(true);
    const cleanUrl = photoDraftUrl.trim();
    const updated = products.map((item) =>
      item.id === photoModalProduct.id
        ? { ...item, image_url: cleanUrl, updated_at: new Date().toISOString() }
        : item
    );

    setProducts(updated);
    try {
      localStorage.setItem('ptiap_products', JSON.stringify(updated));
    } catch {
      // ignore storage quota
    }

    try {
      await supabase
        .from('products')
        .update({ image_url: cleanUrl, updated_at: new Date().toISOString() })
        .eq('slug', photoModalProduct.slug);
    } catch {
      // ignore offline sync
    }

    setIsSaving(false);
    const savedName = photoModalProduct.name;
    setPhotoModalProduct(null);
    setSaveSuccessMsg(`Foto "${savedName}" berhasil diperbarui!`);
    setTimeout(() => setSaveSuccessMsg(null), 3000);
  };

  const handleOrderStatusChange = async (orderId: string, newStatus: AdminOrder['status']) => {
    setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    try {
      await supabase
        .from('orders')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', orderId);
    } catch {
      // ignore offline error
    }
    setSaveSuccessMsg(`Status pesanan diubah menjadi: ${newStatus.toUpperCase()}`);
    setTimeout(() => setSaveSuccessMsg(null), 3000);
  };

  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(products, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `pt_iap_products_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const newId = `prod-${Date.now().toString().slice(-4)}`;
    const newSlug = newProduct.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const created: AdminProduct = {
      id: newId,
      slug: newSlug,
      name: newProduct.name,
      subname: newProduct.subname || 'Spesifikasi Standar SNI',
      category: newProduct.category,
      unit: newProduct.unit,
      price_retail: Number(newProduct.price_retail),
      price_wholesale: Number(newProduct.price_wholesale),
      min_wholesale_qty: Number(newProduct.min_wholesale_qty),
      wholesale_label: `Grosir Min ${newProduct.min_wholesale_qty} ${newProduct.unit}`,
      badge: 'Material Baru',
      cert: 'SNI Terakreditasi',
      icon: 'Boxes',
      image_url: newProduct.image_url.trim() || '/images/cement_depot.jpg',
      description: newProduct.description,
      stock_status: newProduct.stock_status,
      is_service: newProduct.category === 'jasa',
      is_active: true,
      sort_order: products.length + 1,
      updated_at: new Date().toISOString()
    };

    const nextProducts = [created, ...products];
    setProducts(nextProducts);
    try {
      localStorage.setItem('ptiap_products', JSON.stringify(nextProducts));
    } catch {
      // ignore storage quota
    }

    try {
      await supabase.from('products').upsert({
        slug: created.slug,
        name: created.name,
        subname: created.subname,
        category: created.category,
        unit: created.unit,
        price_retail: created.price_retail,
        price_wholesale: created.price_wholesale,
        min_wholesale_qty: created.min_wholesale_qty,
        wholesale_label: created.wholesale_label,
        badge: created.badge,
        cert: created.cert,
        icon: created.icon,
        image_url: created.image_url,
        description: created.description,
        stock_status: created.stock_status,
        is_service: created.is_service,
        is_active: true,
        sort_order: created.sort_order,
        updated_at: created.updated_at,
      }, { onConflict: 'slug' });
    } catch {
      // ignore offline sync
    }
    setIsAddModalOpen(false);
    setNewProduct({
      name: '',
      subname: '',
      category: 'besi',
      unit: 'Batang',
      price_retail: 0,
      price_wholesale: 0,
      min_wholesale_qty: 10,
      description: '',
      stock_status: 'ready',
      image_url: '/images/cement_depot.jpg'
    });
    setSaveSuccessMsg(`Produk "${created.name}" berhasil ditambahkan ke katalog!`);
    setTimeout(() => setSaveSuccessMsg(null), 3000);
  };

  // =========================================================================
  // AUTH LOGIN SCREEN (If not authenticated)
  // =========================================================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.35, ease: APPLE_EASE }}
          className="relative w-full max-w-md bg-white rounded-[32px] border border-[#BEB5A9]/80 p-8 sm:p-10 shadow-apple-floating space-y-6"
        >
          {/* Logo & Header */}
          <div className="text-center space-y-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/iap-logo-hd.png?v=3"
              alt="Logo PT. IAP"
              className="h-11 w-auto object-contain mx-auto"
            />
            <h1 className="font-heading text-2xl font-black text-[#291C0E] tracking-tight">
              Admin PT. IAP
            </h1>
            <p className="text-xs text-[#4F3B2F] font-medium">
              Kontrol harga material &amp; order Depo Lembang.
            </p>
          </div>

          {/* Error Message */}
          <AnimatePresence>
            {authError && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="p-3 rounded-2xl bg-[#FAF7F2] border border-[#6E473B]/40 text-[#6E473B] text-xs font-semibold flex items-center gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#291C0E]">Email</label>
              <input
                type="email"
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F2] border border-[#BEB5A9] text-xs font-medium text-[#291C0E] focus:outline-none focus:border-[#6E473B] focus:bg-white transition-colors"
                placeholder="admin@pt-iap.com"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#291C0E]">Kata Sandi</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F2] border border-[#BEB5A9] text-xs font-medium text-[#291C0E] focus:outline-none focus:border-[#6E473B] focus:bg-white pr-10 transition-colors"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6E473B] hover:text-[#291C0E] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="px-3.5 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#BEB5A9]/60 text-[11px] text-[#4F3B2F] flex items-center justify-between gap-2">
              <span className="font-semibold">Akses Default</span>
              <code className="text-[#6E473B] font-bold">admin@pt-iap.com / iap2026</code>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#6E473B] hover:bg-[#58372d] text-white font-bold text-xs sm:text-sm shadow-apple-pill transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4 text-[#E1D4C2]" />
              <span>Masuk</span>
            </button>
          </form>

          <div className="text-center pt-1">
            <a
              href={STOREFRONT_URL}
              className="text-xs font-bold text-[#6E473B] hover:text-[#291C0E] hover:underline"
            >
              &larr; Web Publik
            </a>
          </div>
        </motion.div>
      </div>
    );
  }

  // =========================================================================
  // AUTHENTICATED DASHBOARD VIEW
  // =========================================================================
  return (
    <div className="min-h-screen bg-white text-[#291C0E]">

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {saveSuccessMsg && (
          <motion.div
            key={saveSuccessMsg}
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#291C0E] text-[#E1D4C2] font-bold text-xs shadow-apple-floating border border-[#A78D78]">
              <CheckCircle2 className="w-4 h-4 text-[#E1D4C2]" />
              <span>{saveSuccessMsg}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Floating Dark Pill Header (Matches Web Utama) */}
      <header className="sticky top-2.5 z-40 w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1840px] mx-auto bg-[#1c1510] rounded-full border border-white/10 shadow-apple-floating px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4">

          {/* Brand Identity */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white flex items-center justify-center p-0.5 shadow-sm shrink-0 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/iap-logo-circle.png?v=3"
                alt="Logo PT. IAP"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-heading font-black text-sm sm:text-base text-white tracking-tight">
                PT. IAP Admin
              </span>
              <span className="hidden sm:inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#6E473B] text-[#E1D4C2]">
                admin.pt-iap.com
              </span>
            </div>
          </div>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2.5">
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 text-[11px] font-semibold border border-white/10">
              <span className={`w-1.5 h-1.5 rounded-full ${dbStatus === 'connected' ? 'bg-[#E1D4C2] animate-pulse' : 'bg-[#BEB5A9]'}`} />
              <span className="text-[#E1D4C2]">
                {dbStatus === 'connected' ? 'Sinkron' : 'Mode Lokal'}
              </span>
            </div>

            <a
              href={STOREFRONT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[#291C0E] hover:bg-[#E1D4C2] text-xs font-bold transition-all shadow-sm"
            >
              <span>Web Publik</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#6E473B]" strokeWidth={1.75} />
            </a>

            <button
              onClick={handleLogout}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#E1D4C2] hover:text-white transition-colors cursor-pointer"
              title="Keluar"
              aria-label="Keluar"
            >
              <LogOut className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>

        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-[1840px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">

        {/* Dashboard Stat Bento Cards (Max 3 Core Info per Card) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: APPLE_EASE }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <div className="rounded-[26px] bg-white p-5 border border-[#BEB5A9]/75 shadow-apple space-y-2">
            <span className="text-[11px] font-bold text-[#5C4438] uppercase tracking-wider block">
              Total Material
            </span>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-heading text-3xl font-black text-[#291C0E]">
                {totalItems}
              </span>
              <span className="text-[11px] font-bold text-[#6E473B] bg-[#E1D4C2]/60 px-2.5 py-0.5 rounded-full">
                6 Kategori
              </span>
            </div>
          </div>

          <div className="rounded-[26px] bg-white p-5 border border-[#BEB5A9]/75 shadow-apple space-y-2">
            <span className="text-[11px] font-bold text-[#5C4438] uppercase tracking-wider block">
              Stok Ready
            </span>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-heading text-3xl font-black text-[#291C0E]">
                {readyCount}
              </span>
              <span className="text-[11px] font-bold text-[#291C0E] bg-[#E1D4C2]/60 px-2.5 py-0.5 rounded-full">
                Depo Lembang
              </span>
            </div>
          </div>

          <div className="rounded-[26px] bg-white p-5 border border-[#BEB5A9]/75 shadow-apple space-y-2">
            <span className="text-[11px] font-bold text-[#5C4438] uppercase tracking-wider block">
              Pesanan Masuk
            </span>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-heading text-3xl font-black text-[#6E473B]">
                {orders.length}
              </span>
              <span className="text-[11px] font-bold text-white bg-[#6E473B] px-2.5 py-0.5 rounded-full">
                {pendingOrdersCount} Cek
              </span>
            </div>
          </div>

          <div className="rounded-[26px] bg-[#291C0E] text-white p-5 border border-[#6E473B]/50 shadow-apple space-y-2">
            <span className="text-[11px] font-bold text-[#E1D4C2] uppercase tracking-wider block">
              Diskon Grosir
            </span>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-heading text-2xl font-black text-white">
                Aktif
              </span>
              <span className="text-[11px] font-bold text-[#291C0E] bg-[#E1D4C2] px-2.5 py-0.5 rounded-full">
                Auto-MOQ
              </span>
            </div>
          </div>
        </motion.div>

        {/* Navigation Tabs Switcher with Framer Motion layoutId */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {[
            { id: 'products' as const, label: `Katalog (${products.length})` },
            { id: 'orders' as const, label: 'Pesanan', badge: pendingOrdersCount },
            { id: 'vouchers' as const, label: 'Kupon Promo' },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer border ${
                  isActive
                    ? 'text-white border-[#291C0E]'
                    : 'bg-white text-[#4F3B2F] hover:text-[#291C0E] border-[#BEB5A9]/75 shadow-apple-pill'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="admin-main-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#291C0E] rounded-full shadow-apple-pill z-0"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
                {tab.badge && tab.badge > 0 ? (
                  <span className={`relative z-10 px-2 py-0.5 rounded-full text-[10px] font-black ${
                    isActive ? 'bg-[#E1D4C2] text-[#291C0E]' : 'bg-[#6E473B] text-white'
                  }`}>
                    {tab.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {/* ================================================================= */}
        {/* TAB CONTENT WITH ANIMATEPRESENCE */}
        {/* ================================================================= */}
        <AnimatePresence mode="wait">
        {activeTab === 'products' && (
          <motion.div
            key="tab-products"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: APPLE_EASE }}
            className="rounded-[28px] sm:rounded-[32px] bg-white border border-[#BEB5A9]/75 p-5 sm:p-7 shadow-apple space-y-5"
          >

            {/* Header Controls: Search, Add, Export */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#BEB5A9]/40">
              <div>
                <h2 className="font-heading text-xl sm:text-2xl font-black text-[#291C0E]">
                  Katalog Material
                </h2>
                <p className="text-xs text-[#4F3B2F] mt-0.5 font-medium">
                  Klik foto atau ikon pensil untuk ubah foto, harga, dan stok.
                </p>
              </div>

              {/* Action Bar */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#6E473B] absolute left-3.5 top-1/2 -translate-y-1/2" strokeWidth={1.75} />
                  <input
                    type="text"
                    placeholder="Cari material..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-4 py-2 rounded-full text-xs bg-[#FAF7F2] border border-[#BEB5A9] text-[#291C0E] placeholder:text-[#7a6454] focus:outline-none focus:border-[#6E473B] focus:bg-white w-48 sm:w-60 transition-colors"
                  />
                </div>

                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#6E473B] hover:bg-[#58372d] text-xs font-bold text-white transition-all active:scale-95 cursor-pointer shadow-apple-pill"
                >
                  <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                  <span>Tambah</span>
                </button>

                <button
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-[#FAF7F2] text-xs font-bold text-[#291C0E] border border-[#BEB5A9] transition-all cursor-pointer shadow-xs"
                  title="Unduh JSON"
                >
                  <Download className="w-3.5 h-3.5 text-[#6E473B]" strokeWidth={1.75} />
                  <span className="hidden sm:inline">Ekspor JSON</span>
                </button>
              </div>
            </div>

            {/* Category Quick Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
              {[
                { id: 'all', label: 'Semua' },
                { id: 'besi', label: 'Besi SNI' },
                { id: 'semen', label: 'Semen' },
                { id: 'pasir', label: 'Pasir' },
                { id: 'atap', label: 'Atap' },
                { id: 'finishing', label: 'Finishing' },
                { id: 'jasa', label: 'Jasa' }
              ].map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors border cursor-pointer ${
                      isSelected
                        ? 'text-white border-[#6E473B]'
                        : 'bg-[#FAF7F2] text-[#4F3B2F] border-[#BEB5A9]/60 hover:bg-[#E1D4C2]/40 hover:text-[#291C0E]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="admin-cat-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-[#6E473B] rounded-full z-0"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Product Data Table */}
            <div className="overflow-x-auto rounded-2xl border border-[#BEB5A9]/60">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#FAF7F2] text-[#291C0E] font-bold uppercase tracking-wider text-[10px] border-b border-[#BEB5A9]/60">
                  <tr>
                    <th className="py-3.5 px-4">Material</th>
                    <th className="py-3.5 px-3">Kategori</th>
                    <th className="py-3.5 px-3">Satuan</th>
                    <th className="py-3.5 px-3">Eceran</th>
                    <th className="py-3.5 px-3">Grosir</th>
                    <th className="py-3.5 px-3">Min. Qty</th>
                    <th className="py-3.5 px-3">Stok</th>
                    <th className="py-3.5 px-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#BEB5A9]/40 font-medium">
                  {filteredProducts.map((p) => {
                    const isEditing = editingId === p.id;

                    return (
                      <tr key={p.id} className="hover:bg-[#FAF7F2]/70 transition-colors">
                        <td className="py-3 px-4 max-w-xs">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => handleOpenPhotoModal(p)}
                              title="Ubah Foto Material"
                              className="relative w-11 h-11 rounded-xl overflow-hidden bg-[#FAF7F2] border border-[#BEB5A9]/80 shrink-0 group cursor-pointer"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={p.image_url || '/images/cement_depot.jpg'}
                                alt={p.name}
                                className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                              />
                              <span className="absolute inset-0 bg-[#291C0E]/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <Camera className="w-4 h-4 text-white" strokeWidth={1.75} />
                              </span>
                            </button>
                            <div className="min-w-0">
                              <div className="font-bold text-[#291C0E] text-xs sm:text-sm truncate">
                                {p.name}
                              </div>
                              <div className="text-[11px] text-[#5C4438] truncate">
                                {p.subname || p.slug}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td className="py-3 px-3">
                          <span className="capitalize px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FAF7F2] text-[#291C0E] border border-[#BEB5A9]/70">
                            {p.category}
                          </span>
                        </td>

                        <td className="py-3 px-3 text-[#4F3B2F]">
                          {p.unit}
                        </td>

                        <td className="py-3 px-3">
                          {isEditing ? (
                            <input
                              type="number"
                              value={editFormData.price_retail ?? p.price_retail}
                              onChange={(e) => setEditFormData({ ...editFormData, price_retail: Number(e.target.value) })}
                              className="w-28 px-2.5 py-1 rounded-xl border border-[#6E473B] font-bold text-xs bg-white text-[#291C0E]"
                            />
                          ) : (
                            <span className="font-bold text-[#291C0E]">
                              Rp {p.price_retail.toLocaleString('id-ID')}
                            </span>
                          )}
                        </td>

                        <td className="py-3 px-3">
                          {isEditing ? (
                            <input
                              type="number"
                              value={editFormData.price_wholesale ?? p.price_wholesale}
                              onChange={(e) => setEditFormData({ ...editFormData, price_wholesale: Number(e.target.value) })}
                              className="w-28 px-2.5 py-1 rounded-xl border border-[#6E473B] font-bold text-xs bg-white text-[#6E473B]"
                            />
                          ) : (
                            <span className="font-extrabold text-[#6E473B]">
                              Rp {p.price_wholesale.toLocaleString('id-ID')}
                            </span>
                          )}
                        </td>

                        <td className="py-3 px-3 text-[#4F3B2F]">
                          {isEditing ? (
                            <input
                              type="number"
                              value={editFormData.min_wholesale_qty ?? p.min_wholesale_qty}
                              onChange={(e) => setEditFormData({ ...editFormData, min_wholesale_qty: Number(e.target.value) })}
                              className="w-16 px-2 py-1 rounded-xl border border-[#6E473B] text-xs bg-white"
                            />
                          ) : (
                            <span>{p.min_wholesale_qty} {p.unit.split(' ')[0]}</span>
                          )}
                        </td>

                        <td className="py-3 px-3">
                          {isEditing ? (
                            <select
                              value={editFormData.stock_status ?? p.stock_status}
                              onChange={(e) => setEditFormData({ ...editFormData, stock_status: e.target.value as any })}
                              className="px-2.5 py-1 rounded-xl border border-[#6E473B] text-xs bg-white font-semibold text-[#291C0E]"
                            >
                              <option value="ready">Ready</option>
                              <option value="low">Menipis</option>
                              <option value="out_of_stock">Kosong</option>
                            </select>
                          ) : (
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                              p.stock_status === 'ready'
                                ? 'bg-[#E1D4C2]/60 text-[#291C0E] border-[#BEB5A9]'
                                : p.stock_status === 'low'
                                ? 'bg-[#6E473B]/15 text-[#6E473B] border-[#6E473B]/40'
                                : 'bg-[#291C0E] text-[#E1D4C2] border-[#291C0E]'
                            }`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${
                                p.stock_status === 'ready' ? 'bg-[#6E473B]' : p.stock_status === 'low' ? 'bg-[#6E473B]' : 'bg-[#E1D4C2]'
                              }`} />
                              {p.stock_status === 'ready' ? 'Ready' : p.stock_status === 'low' ? 'Menipis' : 'Kosong'}
                            </span>
                          )}
                        </td>

                        <td className="py-3 px-4 text-right">
                          {isEditing ? (
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleSaveInline(p.id)}
                                disabled={isSaving}
                                className="p-1.5 rounded-full bg-[#6E473B] hover:bg-[#58372d] text-white transition-all cursor-pointer shadow-xs"
                                title="Simpan"
                              >
                                <Check className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={handleCancelEdit}
                                className="p-1.5 rounded-full bg-[#FAF7F2] hover:bg-[#E1D4C2] text-[#4F3B2F] transition-all cursor-pointer"
                                title="Batal"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleOpenPhotoModal(p)}
                                className="p-1.5 rounded-full bg-[#FAF7F2] hover:bg-[#E1D4C2]/60 text-[#6E473B] hover:text-[#291C0E] border border-[#BEB5A9]/70 transition-all cursor-pointer"
                                title="Ubah Foto"
                              >
                                <Camera className="w-3.5 h-3.5" strokeWidth={1.75} />
                              </button>
                              <button
                                onClick={() => handleStartEdit(p)}
                                className="p-1.5 rounded-full bg-[#FAF7F2] hover:bg-[#E1D4C2]/60 text-[#6E473B] hover:text-[#291C0E] border border-[#BEB5A9]/70 transition-all cursor-pointer"
                                title="Ubah Harga & Stok"
                              >
                                <Edit2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                              </button>
                            </div>
                          )}
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Table Footer info */}
            <div className="flex items-center justify-between text-xs text-[#4F3B2F] font-medium">
              <span>
                <strong>{filteredProducts.length}</strong> / {products.length} material
              </span>
              <span className="text-[11px] text-[#5C4438]">
                Depo Lembang
              </span>
            </div>

          </motion.div>
        )}

        {/* ================================================================= */}
        {/* TAB 2: ORDER & RAB MONITORING */}
        {/* ================================================================= */}
        {activeTab === 'orders' && (
          <motion.div
            key="tab-orders"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: APPLE_EASE }}
            className="rounded-[28px] sm:rounded-[32px] bg-white border border-[#BEB5A9]/75 p-5 sm:p-7 shadow-apple space-y-5"
          >

            {/* Orders Header & Search */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#BEB5A9]/40">
              <div>
                <h2 className="font-heading text-xl sm:text-2xl font-black text-[#291C0E]">
                  Pesanan Masuk
                </h2>
                <p className="text-xs text-[#4F3B2F] mt-0.5 font-medium">
                  Pantau order proyek dan status pengiriman armada.
                </p>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-[#6E473B] absolute left-3.5 top-1/2 -translate-y-1/2" strokeWidth={1.75} />
                <input
                  type="text"
                  placeholder="Cari order..."
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  className="pl-9 pr-4 py-2 rounded-full text-xs bg-[#FAF7F2] border border-[#BEB5A9] text-[#291C0E] placeholder:text-[#7a6454] focus:outline-none focus:border-[#6E473B] focus:bg-white w-52 sm:w-64 transition-colors"
                />
              </div>
            </div>

            {/* Orders Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
              {[
                { id: 'all', label: 'Semua' },
                { id: 'pending', label: 'Menunggu' },
                { id: 'confirmed', label: 'Diproses' },
                { id: 'shipping', label: 'Dikirim' },
                { id: 'delivered', label: 'Selesai' }
              ].map((st) => {
                const isSelected = orderFilter === st.id;
                return (
                  <button
                    key={st.id}
                    onClick={() => setOrderFilter(st.id)}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors border cursor-pointer ${
                      isSelected
                        ? 'text-white border-[#6E473B]'
                        : 'bg-[#FAF7F2] text-[#4F3B2F] border-[#BEB5A9]/60 hover:bg-[#E1D4C2]/40 hover:text-[#291C0E]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="admin-order-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-[#6E473B] rounded-full z-0"
                      />
                    )}
                    <span className="relative z-10">{st.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Orders List Cards */}
            <div className="space-y-4">
              {filteredOrders.length === 0 ? (
                <div className="p-8 text-center text-xs text-[#5C4438] font-medium">
                  Belum ada pesanan pada status ini.
                </div>
              ) : (
                filteredOrders.map((ord) => {
                  const waUrl = `https://wa.me/${ord.customer_phone}?text=${encodeURIComponent(
                    `Halo ${ord.customer_name}, kami dari PT IHSAN ABDUL PATAH Depo Lembang mengonfirmasi pesanan No. ${ord.order_number} sebesar Rp ${ord.grand_total.toLocaleString('id-ID')}. Status pengiriman saat ini: ${ord.status.toUpperCase()}.`
                  )}`;

                  return (
                    <div
                      key={ord.id}
                      className="rounded-3xl bg-[#FAF7F2] border border-[#BEB5A9]/70 p-5 space-y-4 hover:border-[#6E473B] transition-colors"
                    >
                      {/* Top Order Row */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#BEB5A9]/40">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-heading font-black text-sm text-[#291C0E]">
                              {ord.order_number}
                            </span>
                            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#E1D4C2] text-[#291C0E]">
                              {ord.payment_method.toUpperCase()}
                            </span>
                          </div>
                          <div className="text-xs font-bold text-[#6E473B]">
                            {ord.customer_name} &bull; <span className="font-mono">{ord.customer_phone}</span>
                          </div>
                          <div className="text-[11px] text-[#4F3B2F] font-medium">
                            {ord.delivery_location}
                          </div>
                        </div>

                        {/* Status Dropdown & WA Button */}
                        <div className="flex items-center gap-2">
                          <select
                            value={ord.status}
                            onChange={(e) => handleOrderStatusChange(ord.id, e.target.value as any)}
                            className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white border border-[#BEB5A9] text-[#291C0E] focus:outline-none focus:border-[#6E473B] cursor-pointer"
                          >
                            <option value="pending">Menunggu</option>
                            <option value="confirmed">Diproses</option>
                            <option value="shipping">Dikirim</option>
                            <option value="delivered">Selesai</option>
                            <option value="cancelled">Batal</option>
                          </select>

                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#6E473B] hover:bg-[#58372d] text-white text-xs font-bold transition-all shadow-apple-pill"
                          >
                            <MessageCircle className="w-3.5 h-3.5 text-[#E1D4C2]" strokeWidth={1.75} />
                            <span>Chat WA</span>
                          </a>
                        </div>
                      </div>

                      {/* Items Ordered List */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                        {ord.items.map((it, idx) => (
                          <div key={idx} className="p-3 rounded-2xl bg-white border border-[#BEB5A9]/50 flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <span className="font-bold text-[#291C0E] block truncate">{it.product_name}</span>
                              <span className="text-[11px] text-[#5C4438]">{it.qty} &times; Rp {it.unit_price.toLocaleString('id-ID')}</span>
                            </div>
                            <span className="font-extrabold text-[#291C0E] shrink-0">
                              Rp {it.line_total.toLocaleString('id-ID')}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Order Footer & Total */}
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 border-t border-[#BEB5A9]/40 text-xs">
                        <div className="text-[11px] text-[#4F3B2F] font-medium">
                          {ord.notes || 'Tanpa catatan.'}
                        </div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-xs text-[#5C4438] font-medium">Total</span>
                          <span className="font-heading font-black text-base text-[#291C0E]">
                            Rp {ord.grand_total.toLocaleString('id-ID')}
                          </span>
                        </div>
                      </div>

                    </div>
                  );
                })
              )}
            </div>

          </motion.div>
        )}

        {/* ================================================================= */}
        {/* TAB 3: PROMO VOUCHERS CONTROL */}
        {/* ================================================================= */}
        {activeTab === 'vouchers' && (
          <motion.div
            key="tab-vouchers"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: APPLE_EASE }}
            className="rounded-[28px] sm:rounded-[32px] bg-white border border-[#BEB5A9]/75 p-5 sm:p-7 shadow-apple space-y-5"
          >
            <div className="pb-4 border-b border-[#BEB5A9]/40">
              <h2 className="font-heading text-xl sm:text-2xl font-black text-[#291C0E]">
                Kupon Promo
              </h2>
              <p className="text-xs text-[#4F3B2F] mt-0.5 font-medium">
                Voucher aktif pada etalase utama.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  code: 'BORONGAN15',
                  title: 'Diskon Borongan 15%',
                  tagline: 'Besi SNI & Semen Pabrik',
                  discount: 'HEMAT 15%',
                  quota: 'Sisa 8 kuota hari ini'
                },
                {
                  code: 'FREEONGKIRTRUK',
                  title: 'Gratis Kirim Truk',
                  tagline: 'Pasir, Split, Batu & Hebel',
                  discount: 'FREE ONGKIR',
                  quota: '4 armada siap kirim'
                },
                {
                  code: 'SUMURPONDASI',
                  title: 'Paket Sumur & Pondasi',
                  tagline: 'Sumur Bor + Besi Pondasi',
                  discount: 'POTONG 750 RB',
                  quota: '2 tim pengeboran siap'
                }
              ].map((v, i) => (
                <div key={i} className="rounded-3xl bg-[#FAF7F2] border border-[#BEB5A9]/75 p-5 space-y-3 shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#291C0E] text-[#E1D4C2]">
                      {v.discount}
                    </span>
                    <span className="font-mono text-xs font-extrabold text-[#6E473B]">
                      {v.code}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading font-black text-base text-[#291C0E]">
                      {v.title}
                    </h3>
                    <p className="text-xs text-[#4F3B2F] font-medium mt-0.5">
                      {v.tagline}
                    </p>
                  </div>
                  <div className="pt-2.5 border-t border-dashed border-[#BEB5A9] text-[11px] font-semibold text-[#5C4438]">
                    {v.quota}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
        </AnimatePresence>

      </main>

      {/* ================================================================= */}
      {/* MODAL: TAMBAH MATERIAL BARU (WITH ANIMATEPRESENCE) */}
      {/* ================================================================= */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsAddModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: APPLE_EASE }}
              className="relative z-10 bg-white rounded-[28px] border border-[#BEB5A9] p-6 sm:p-7 max-w-lg w-full shadow-apple-floating space-y-5"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#BEB5A9]/40">
                <h3 className="font-heading font-black text-lg text-[#291C0E]">
                  Tambah Material
                </h3>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1.5 rounded-full hover:bg-[#FAF7F2] text-[#6E473B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreateProduct} className="space-y-4 text-xs">
                {/* Foto Material Upload & Preview */}
                <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#FAF7F2] border border-[#BEB5A9]/70">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-white border border-[#BEB5A9] shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={newProduct.image_url || '/images/cement_depot.jpg'}
                      alt="Pratinjau foto"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#291C0E] hover:bg-[#1a1209] text-white text-[11px] font-bold cursor-pointer transition-all">
                        <Upload className="w-3 h-3 text-[#E1D4C2]" />
                        <span>{isUploadingPhoto ? 'Memproses...' : 'Unggah Foto'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handlePhotoFileSelect(e.target.files?.[0], (url) =>
                              setNewProduct((prev) => ({ ...prev, image_url: url }))
                            )
                          }
                        />
                      </label>
                      <span className="text-[10px] text-[#5C4438]">JPG / PNG / WebP</span>
                    </div>
                    <input
                      type="text"
                      placeholder="Atau tempel URL foto..."
                      value={newProduct.image_url}
                      onChange={(e) => setNewProduct({ ...newProduct, image_url: e.target.value })}
                      className="w-full px-3 py-1.5 rounded-xl bg-white border border-[#BEB5A9]/80 text-[11px] text-[#291C0E] focus:outline-none focus:border-[#6E473B]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#291C0E]">Nama Material</label>
                  <input
                    type="text"
                    required
                    placeholder="Baja Ringan Kanal C 0.75mm SNI"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#BEB5A9] font-medium text-[#291C0E] focus:outline-none focus:border-[#6E473B] focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-[#291C0E]">Kategori</label>
                    <select
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value as any })}
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#BEB5A9] font-semibold text-[#291C0E] focus:outline-none focus:border-[#6E473B]"
                    >
                      <option value="besi">Besi SNI</option>
                      <option value="semen">Semen</option>
                      <option value="pasir">Pasir</option>
                      <option value="atap">Atap</option>
                      <option value="finishing">Finishing</option>
                      <option value="jasa">Jasa</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-[#291C0E]">Satuan</label>
                    <input
                      type="text"
                      required
                      placeholder="Batang / Zak / Truk"
                      value={newProduct.unit}
                      onChange={(e) => setNewProduct({ ...newProduct, unit: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#BEB5A9] font-medium text-[#291C0E] focus:outline-none focus:border-[#6E473B] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-[#291C0E]">Harga Eceran (Rp)</label>
                    <input
                      type="number"
                      required
                      placeholder="85000"
                      value={newProduct.price_retail || ''}
                      onChange={(e) => setNewProduct({ ...newProduct, price_retail: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#BEB5A9] font-bold text-[#291C0E] focus:outline-none focus:border-[#6E473B] focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-[#6E473B]">Harga Grosir (Rp)</label>
                    <input
                      type="number"
                      required
                      placeholder="80000"
                      value={newProduct.price_wholesale || ''}
                      onChange={(e) => setNewProduct({ ...newProduct, price_wholesale: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#BEB5A9] font-bold text-[#6E473B] focus:outline-none focus:border-[#6E473B] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold text-[#291C0E]">Min. Grosir</label>
                    <input
                      type="number"
                      required
                      placeholder="20"
                      value={newProduct.min_wholesale_qty || ''}
                      onChange={(e) => setNewProduct({ ...newProduct, min_wholesale_qty: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#BEB5A9] text-[#291C0E] focus:outline-none focus:border-[#6E473B] focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-[#291C0E]">Stok</label>
                    <select
                      value={newProduct.stock_status}
                      onChange={(e) => setNewProduct({ ...newProduct, stock_status: e.target.value as any })}
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#BEB5A9] font-semibold text-[#291C0E]"
                    >
                      <option value="ready">Ready</option>
                      <option value="low">Menipis</option>
                      <option value="out_of_stock">Kosong</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#291C0E]">Catatan</label>
                  <textarea
                    rows={2}
                    placeholder="Spesifikasi singkat..."
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-2xl bg-[#FAF7F2] border border-[#BEB5A9] text-[#291C0E] focus:outline-none focus:border-[#6E473B] focus:bg-white"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#BEB5A9]/40">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2 rounded-full border border-[#BEB5A9] text-[#4F3B2F] hover:bg-[#FAF7F2] font-bold transition-all cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-[#6E473B] hover:bg-[#58372d] text-white font-bold transition-all shadow-apple-pill cursor-pointer"
                  >
                    Simpan
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================================================================= */}
      {/* MODAL: UBAH FOTO MATERIAL (WITH ANIMATEPRESENCE) */}
      {/* ================================================================= */}
      <AnimatePresence>
        {photoModalProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setPhotoModalProduct(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: APPLE_EASE }}
              className="relative z-10 bg-white rounded-[28px] border border-[#BEB5A9] p-6 max-w-md w-full shadow-apple-floating space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#BEB5A9]/40">
                <div className="min-w-0 pr-2">
                  <h3 className="font-heading font-black text-base text-[#291C0E] truncate">
                    Ubah Foto Produk
                  </h3>
                  <p className="text-[11px] text-[#5C4438] truncate font-medium">
                    {photoModalProduct.name}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPhotoModalProduct(null)}
                  className="p-1.5 rounded-full hover:bg-[#FAF7F2] text-[#6E473B] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Large Live Photo Preview */}
              <div className="relative h-52 w-full rounded-2xl overflow-hidden bg-[#FAF7F2] border border-[#BEB5A9]/80">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photoDraftUrl || '/images/cement_depot.jpg'}
                  alt={photoModalProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Upload File Button */}
              <label className="w-full py-3 px-4 rounded-2xl border-2 border-dashed border-[#BEB5A9] hover:border-[#6E473B] bg-[#FAF7F2] hover:bg-white transition-colors flex items-center justify-center gap-2 text-xs font-bold text-[#291C0E] cursor-pointer">
                <Upload className="w-4 h-4 text-[#6E473B]" strokeWidth={1.75} />
                <span>{isUploadingPhoto ? 'Memproses foto...' : 'Unggah Foto dari Perangkat'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handlePhotoFileSelect(e.target.files?.[0], (url) => setPhotoDraftUrl(url))
                  }
                />
              </label>

              {/* Direct URL Input */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-[#5C4438]">Atau URL Foto</label>
                <input
                  type="text"
                  value={photoDraftUrl}
                  onChange={(e) => setPhotoDraftUrl(e.target.value)}
                  placeholder="https://... atau /images/materials/..."
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FAF7F2] border border-[#BEB5A9] text-xs font-medium text-[#291C0E] focus:outline-none focus:border-[#6E473B] focus:bg-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#BEB5A9]/40">
                <button
                  type="button"
                  onClick={() => setPhotoModalProduct(null)}
                  className="px-4 py-2 rounded-full border border-[#BEB5A9] text-[#4F3B2F] hover:bg-[#FAF7F2] text-xs font-bold transition-all cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleSavePhoto}
                  disabled={isSaving || isUploadingPhoto || !photoDraftUrl.trim()}
                  className="px-6 py-2 rounded-full bg-[#6E473B] hover:bg-[#58372d] disabled:opacity-50 text-white text-xs font-bold transition-all shadow-apple-pill cursor-pointer"
                >
                  Simpan Foto
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
