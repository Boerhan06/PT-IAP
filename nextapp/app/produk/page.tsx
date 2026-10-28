'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ProductCategory, CartItem, ShippingMethod, PaymentMethod } from '@/types';
import { CATALOG_PRODUCTS, COMPANY_INFO } from '@/lib/products';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CategoryTabs } from '@/components/CategoryTabs';
import { ProductCard } from '@/components/ProductCard';
import { CartDrawer } from '@/components/CartDrawer';
import { InvoiceModal } from '@/components/InvoiceModal';
import { FleetRadarModal } from '@/components/FleetRadarModal';
import { BoQUploadModal } from '@/components/BoQUploadModal';
import { CompanyProfileModal } from '@/components/CompanyProfileModal';
import { CommandPalette } from '@/components/CommandPalette';
import { AuthModal } from '@/components/AuthModal';
import { 
  Boxes, 
  ArrowLeft, 
  Search, 
  ShieldCheck, 
  Truck, 
  CheckCircle2, 
  MessageCircle 
} from 'lucide-react';

export default function ProdukCatalogPage() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isB2BMode, setIsB2BMode] = useState<boolean>(true);
  const [selectedLocation, setSelectedLocation] = useState<string>('lembang');
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>('armada');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');

  const [cart, setCart] = useState<CartItem[]>([
    { productId: 'besi-full-sni-10', qty: 50 },
    { productId: 'semen-padang-50kg', qty: 40 }
  ]);

  // Modals state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);
  const [isRadarOpen, setIsRadarOpen] = useState(false);
  const [isBoQOpen, setIsBoQOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleAddToCart = (productId: string, qtyToAdd: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId ? { ...item, qty: item.qty + qtyToAdd } : item
        );
      }
      return [...prev, { productId, qty: qtyToAdd }];
    });
    const p = CATALOG_PRODUCTS.find((item) => item.id === productId);
    showToast(`Berhasil menambahkan ${qtyToAdd}x ${p?.name || 'Material'}!`);
  };

  const handleUpdateQty = (pId: string, newQty: number) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((i) => i.productId !== pId));
      return;
    }
    setCart((prev) => prev.map((i) => (i.productId === pId ? { ...i, qty: newQty } : i)));
  };

  const handleRemoveItem = (pId: string) => {
    setCart((prev) => prev.filter((i) => i.productId !== pId));
    showToast('Material dihapus dari keranjang.');
  };

  // Filter products by category and search query
  const filteredProducts = CATALOG_PRODUCTS.filter((p) => {
    const matchCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchSearch =
      searchQuery.trim() === '' ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.subname.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.cert.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const categoryCounts = CATALOG_PRODUCTS.reduce((acc, p) => {
    acc['all'] = (acc['all'] || 0) + 1;
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="min-h-screen flex flex-col bg-[#f7faf8] text-[#032417] antialiased selection:bg-[#25b967] selection:text-[#032417]">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-24 sm:bottom-8 right-6 z-50 animate-in slide-in-from-bottom duration-300">
          <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#032417] text-white font-bold text-xs shadow-2xl border border-emerald-700">
            <CheckCircle2 className="w-4 h-4 text-[#25b967]" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Main Navbar */}
      <Navbar
        isB2BMode={isB2BMode}
        onToggleB2B={() => {
          setIsB2BMode((prev) => !prev);
          showToast(!isB2BMode ? 'Skema Harga Borongan Aktif' : 'Skema Harga Eceran Aktif');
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

      {/* Page Header */}
      <div className="bg-white border-b border-[#e1ebda] py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#536b51] hover:text-[#1b3319] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Halaman Depan</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e3eed9] text-[#244026] text-xs font-bold mb-2">
                <Boxes className="w-3.5 h-3.5" />
                <span>Katalog Material Resmi PT IHSAN ABDUL PATAH</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black text-[#1b3319] tracking-tight">
                Daftar Lengkap Material &amp; Jasa
              </h1>
              <p className="text-xs sm:text-sm text-[#536b51] mt-1 max-w-2xl font-medium">
                Pilih material bangunan Full SNI langsung dari Depo Lembang. Beli eceran terjangkau, beli borongan otomatis potong harga.
              </p>
            </div>

            {/* Search Input Filter */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#637d61]" />
              <input
                type="text"
                placeholder="Cari besi, semen, pasir..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#f8faf6] border border-[#d6e3cd] text-xs font-semibold text-[#1b3319] placeholder:text-[#8fa78d] focus:outline-none focus:border-[#3f6c34] focus:bg-white shadow-xs transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full flex-1 space-y-8">
        {/* Category Filter Tabs */}
        <CategoryTabs
          activeCategory={activeCategory}
          onSelectCategory={(cat) => setActiveCategory(cat)}
          categoryCounts={categoryCounts}
        />

        {/* Results Counter & Scheme Status */}
        <div className="flex items-center justify-between text-xs text-[#536b51]">
          <span>Menampilkan <strong>{filteredProducts.length}</strong> material bangunan</span>
          <span className="font-bold text-[#244026] bg-[#e3eed9] px-3 py-1 rounded-full border border-[#cde0c2]">
            {isB2BMode ? 'Skema Borongan Aktif (Potong Harga)' : 'Skema Eceran Aktif'}
          </span>
        </div>

        {/* Products Grid View */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isB2BMode={isB2BMode}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-white border border-[#e1ebda] p-12 text-center space-y-4">
            <Boxes className="w-10 h-10 text-[#8fa78d] mx-auto" />
            <h3 className="text-base font-bold text-[#1b3319]">Tidak ada material yang cocok</h3>
            <p className="text-xs text-[#536b51] max-w-sm mx-auto">
              Coba kata kunci pencarian lain atau pilih kategori material yang berbeda.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="px-5 py-2.5 rounded-full bg-[#f4f8f0] text-[#244026] font-bold text-xs hover:bg-[#e4ecde] transition-colors"
            >
              Reset Filter Pencarian
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer onOpenProfile={() => setIsProfileOpen(true)} />

      {/* Modals */}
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
        onImportAllToCart={(items) => {
          setCart((prev) => {
            const updated = [...prev];
            items.forEach((newItem) => {
              const idx = updated.findIndex((i) => i.productId === newItem.productId);
              if (idx > -1) {
                updated[idx].qty += newItem.qty;
              } else {
                updated.push({ productId: newItem.productId, qty: newItem.qty });
              }
            });
            return updated;
          });
          setIsCartOpen(true);
        }}
      />

      <CompanyProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />

      <CommandPalette
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={() => {}}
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
          showToast(`Selamat datang, ${user.name}!`);
        }}
      />
    </div>
  );
}
