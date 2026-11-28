'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ProductCategory, CartItem, ShippingMethod, PaymentMethod } from '@/types';
import { CATALOG_PRODUCTS, COMPANY_INFO, LOGISTICS_HUBS, calculateCartTotals } from '@/lib/products';
import { formatRupiah } from '@/lib/utils';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { CartDrawer } from '@/components/CartDrawer';
import { InvoiceModal } from '@/components/InvoiceModal';
import { FleetRadarModal } from '@/components/FleetRadarModal';
import { BoQUploadModal } from '@/components/BoQUploadModal';
import { CompanyProfileModal } from '@/components/CompanyProfileModal';
import { CommandPalette } from '@/components/CommandPalette';
import { AuthModal } from '@/components/AuthModal';
import {
  ShieldCheck,
  Truck,
  CheckCircle2,
  Boxes,
  MessageCircle,
  Percent,
  Clock,
  ArrowRight,
  ArrowLeft,
  Building2,
  PhoneCall,
  Plus,
  Minus,
  ShoppingCart,
  Check,
  FileText,
  MapPin,
  HelpCircle,
  Share2,
  ChevronRight
} from 'lucide-react';

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage(props: ProductDetailPageProps) {
  // Resolve params safely for Next.js 15
  const resolvedParams = use(props.params);
  const routeParams = useParams();
  const productId = resolvedParams?.id || (typeof routeParams?.id === 'string' ? routeParams.id : '');

  // Look up product in official catalog
  const product = CATALOG_PRODUCTS.find((p) => p.id === productId);

  // Global & Local Purchasing State
  const [isB2BMode, setIsB2BMode] = useState<boolean>(true);
  const [qty, setQty] = useState<number>(() => (product ? Math.max(1, product.moqB2B) : 10));
  const [selectedLocation, setSelectedLocation] = useState<string>('lembang');
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>('armada');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [cart, setCart] = useState<CartItem[]>([
    { productId: 'besi-full-sni-10', qty: 50 },
    { productId: 'semen-padang-50kg', qty: 40 }
  ]);
  const [isAdded, setIsAdded] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modals state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);
  const [isRadarOpen, setIsRadarOpen] = useState(false);
  const [isBoQOpen, setIsBoQOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-[#f7faf8] text-[#032417]">
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="p-4 rounded-full bg-[#e3eed9] text-[#244026] mb-4">
            <Boxes className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black text-[#1b3319] mb-2">
            Material Tidak Ditemukan
          </h1>
          <p className="text-sm text-[#536b51] max-w-md mb-6">
            Produk dengan kode <code className="bg-[#e4ecde] px-2 py-0.5 rounded font-mono">{productId}</code> tidak terdaftar di katalog resmi PT IHSAN ABDUL PATAH.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3f6c34] text-white font-bold text-xs hover:bg-[#33592a] transition-all shadow-xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Katalog Utama</span>
          </Link>
        </div>
      </div>
    );
  }

  // Pricing & B2B Calculations
  const qualifiesForB2B = isB2BMode || qty >= product.moqB2B;
  const currentUnitPrice = qualifiesForB2B ? product.priceB2B : product.priceRetail;
  const lineSubtotal = currentUnitPrice * qty;
  const retailEquivalent = product.priceRetail * qty;
  const volumeDiscount = Math.max(0, retailEquivalent - lineSubtotal);
  const currentHub = LOGISTICS_HUBS[selectedLocation] || LOGISTICS_HUBS.lembang;
  const estShippingRate = shippingMethod === 'armada' ? currentHub.armadaRate : currentHub.kargoRate;
  const estGrandTotal = lineSubtotal + Math.round(lineSubtotal * 0.11) + estShippingRate;

  // Cart operations
  const handleAddToCart = (productIdToAdd: string, qtyToAdd: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productIdToAdd);
      if (existing) {
        return prev.map((item) =>
          item.productId === productIdToAdd ? { ...item, qty: item.qty + qtyToAdd } : item
        );
      }
      return [...prev, { productId: productIdToAdd, qty: qtyToAdd }];
    });
    setIsAdded(true);
    showToast(`Berhasil menambahkan ${qtyToAdd}x ${product.name} ke keranjang!`);
    setTimeout(() => setIsAdded(false), 2000);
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

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      showToast('Tautan produk berhasil disalin!');
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  // WhatsApp Order Template for this specific product
  const waOrderText = encodeURIComponent(
    `Halo PT IHSAN ABDUL PATAH (PT. IAP),\n` +
    `Saya ingin memesan / konsultasi material berikut:\n\n` +
    `• *Nama Produk:* ${product.name}\n` +
    `• *Spesifikasi:* ${product.subname} (${product.cert})\n` +
    `• *Kuantitas:* ${qty} ${product.unit}\n` +
    `• *Skema Harga:* ${qualifiesForB2B ? 'Borongan B2B (Pesan Banyak)' : 'Eceran'}\n` +
    `• *Harga Satuan:* ${formatRupiah(currentUnitPrice)} / ${product.unit}\n` +
    `• *Subtotal:* ${formatRupiah(lineSubtotal)}\n` +
    `• *Lokasi Pengiriman:* ${currentHub.label}\n\n` +
    `Mohon info kepastian stok Depo Lembang, surat jalan, dan jadwal armada pengiriman. Terima kasih!`
  );

  // Related products
  const relatedProducts = CATALOG_PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.category === 'besi')
  ).slice(0, 6);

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

      {/* Breadcrumb Navigation Bar */}
      <div className="border-b border-[#e1ebda] bg-white">
        <div className="max-w-[1840px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between text-xs text-[#536b51]">
          <nav className="flex items-center gap-1.5 flex-wrap">
            <Link href="/" className="hover:text-[#1b3319] transition-colors">
              Beranda
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#8fa78d]" />
            <Link href="/#katalog" className="hover:text-[#1b3319] transition-colors">
              Katalog Material
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#8fa78d]" />
            <span className="capitalize text-[#8fa78d]">{product.category}</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#8fa78d]" />
            <span className="font-bold text-[#1b3319] truncate max-w-[200px] sm:max-w-xs">
              {product.name}
            </span>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#f4f8f0] text-[#244026] hover:bg-[#e4ecde] border border-[#d6e3cd] transition-all cursor-pointer text-[11px] font-semibold"
              title="Salin tautan material ini"
            >
              <Share2 className="w-3 h-3 text-[#2f542c]" />
              <span>{copiedLink ? 'Tersalin!' : 'Bagikan'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Product Detail Grid */}
      <main className="max-w-[1840px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* ============================================================== */}
          {/* LEFT COLUMN: Visual Media & Industrial Technical Specifications */}
          {/* ============================================================== */}
          <div className="lg:col-span-7 space-y-8">

            {/* Main Product Image Container */}
            <div className="rounded-[32px] bg-white border border-[#e1ebda] overflow-hidden p-3 sm:p-4 shadow-xs">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#eff4eb]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />

                {/* Badges on Top */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#1b3319]/90 text-white backdrop-blur-md shadow-apple-pill">
                    {product.badge}
                  </span>
                  <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-white/95 text-[#244026] border border-[#d6e3cd] shadow-xs flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#2f542c]" />
                    <span>{product.cert}</span>
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs bg-black/60 backdrop-blur-md text-white px-4 py-2 rounded-xl">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#25b967] animate-ping" />
                    <span>Stok Siap di Depo Lembang</span>
                  </span>
                  <span className="font-mono text-[11px] text-white/80">SKU: IAP-{product.id.toUpperCase()}</span>
                </div>
              </div>
            </div>

            {/* Technical Specifications Sheet (Table) */}
            <div className="rounded-[28px] bg-white border border-[#e1ebda] p-6 sm:p-8 space-y-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-[#eef4ea] pb-4">
                <div>
                  <h2 className="text-lg font-black text-[#1b3319]">
                    Spesifikasi Teknis Material
                  </h2>
                  <p className="text-xs text-[#536b51] mt-0.5">
                    Standar industri konstruksi dan pengujian fisik resmi PT IHSAN ABDUL PATAH
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#e3eed9] text-[#244026] text-xs font-bold border border-[#cde0c2]">
                  Terverifikasi Pabrik
                </span>
              </div>

              {/* Data Table */}
              <div className="overflow-hidden rounded-2xl border border-[#e1ebda]">
                <table className="w-full text-left text-xs">
                  <tbody className="divide-y divide-[#eef4ea]">
                    <tr className="bg-[#f9faf7]">
                      <td className="py-3 px-4 font-bold text-[#1b3319] w-1/3">Nama Resmi</td>
                      <td className="py-3 px-4 text-[#334d31] font-semibold">{product.name}</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-bold text-[#1b3319]">Kategori Pengadaan</td>
                      <td className="py-3 px-4 text-[#536b51] capitalize">{product.category} Bangunan</td>
                    </tr>
                    <tr className="bg-[#f9faf7]">
                      <td className="py-3 px-4 font-bold text-[#1b3319]">Satuan Distribusi</td>
                      <td className="py-3 px-4 text-[#334d31] font-semibold">{product.unit}</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-bold text-[#1b3319]">Standar Sertifikasi</td>
                      <td className="py-3 px-4 text-[#536b51]">{product.cert}</td>
                    </tr>
                    <tr className="bg-[#f9faf7]">
                      <td className="py-3 px-4 font-bold text-[#1b3319]">Minimal Pembelian Borongan</td>
                      <td className="py-3 px-4 text-[#2f542c] font-bold">
                        {product.moqB2B} {product.unit} ({product.b2bLabel})
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-bold text-[#1b3319]">Deskripsi &amp; Penggunaan</td>
                      <td className="py-3 px-4 text-[#536b51] leading-relaxed">{product.description}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Quality & Legal Assurances */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-[#f4f8f0] border border-[#dce8d5] space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#244026]">
                    <CheckCircle2 className="w-4 h-4 text-[#2f542c]" />
                    <span>Jaminan Full Toleransi Pabrik</span>
                  </div>
                  <p className="text-[11px] text-[#536b51] leading-relaxed">
                    Besi dan semen diambil langsung dari produsen resmi tangan pertama tanpa perantara.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#f4f8f0] border border-[#dce8d5] space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#244026]">
                    <Truck className="w-4 h-4 text-[#2f542c]" />
                    <span>Pengiriman Armada Mandiri</span>
                  </div>
                  <p className="text-[11px] text-[#536b51] leading-relaxed">
                    Dikirim menggunakan Dump Truck atau Truk Engkel internal PT. IAP langsung dari Depo Lembang.
                  </p>
                </div>
              </div>
            </div>

            {/* Field Operation & Payment Workflow */}
            <div className="rounded-[28px] bg-white border border-[#e1ebda] p-6 sm:p-8 space-y-4 shadow-xs">
              <h3 className="text-base font-black text-[#1b3319]">
                Mekanisme Serah Terima &amp; Pembayaran Lapangan (COD)
              </h3>
              <p className="text-xs text-[#536b51] leading-relaxed">
                PT IHSAN ABDUL PATAH memberikan kepastian transaksi tanpa resiko bagi mandor dan kontraktor proyek:
              </p>
              <div className="space-y-3 text-xs text-[#334d31]">
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#e3eed9] text-[#244026] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    <strong>Pemesanan:</strong> Tentukan jumlah barang di web ini atau kirimkan file RAB via WhatsApp Hotline.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#e3eed9] text-[#244026] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    <strong>Pengiriman &amp; Surat Jalan:</strong> Armada meluncur dari Depo Lembang membawa barang beserta Surat Jalan dan Faktur resmi.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#e3eed9] text-[#244026] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    <strong>Pemeriksaan Fisik:</strong> Mandor memeriksa diameter besi, jumlah sak semen, atau kubikasi pasir saat armada tiba di proyek.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#e3eed9] text-[#244026] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    4
                  </span>
                  <span>
                    <strong>Pelunasan:</strong> Setelah fisik barang diverifikasi sesuai pesanan, pembayaran dilakukan secara tunai COD atau transfer bank korporasi.
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* ============================================================== */}
          {/* RIGHT COLUMN: Professional B2B Pricing & Purchasing Panel     */}
          {/* ============================================================== */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">

            <div className="rounded-[32px] bg-white border border-[#e1ebda] p-6 sm:p-7 shadow-xs space-y-6">

              {/* Header Info */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#2f542c] bg-[#e3eed9] px-3 py-1 rounded-full border border-[#cde0c2]">
                    Katalog Resmi PT. IAP
                  </span>
                  <span className="text-[#637d61] font-mono text-[11px]">
                    Kategori: {product.category.toUpperCase()}
                  </span>
                </div>

                <h1 className="text-xl sm:text-2xl font-black text-[#1b3319] leading-tight">
                  {product.name}
                </h1>

                <p className="text-xs text-[#536b51] font-medium">
                  {product.subname}
                </p>
              </div>

              {/* Dual-Tier Pricing Box */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#f8faf6] border border-[#e1ebda] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#637d61]">Harga Eceran:</span>
                  <span className={`text-xs ${qualifiesForB2B ? 'line-through text-[#8fa78d]' : 'font-bold text-[#1b3319]'}`}>
                    {formatRupiah(product.priceRetail)} /{product.unit}
                  </span>
                </div>

                <div className="flex items-end justify-between border-t border-[#e8efe4] pt-3">
                  <div>
                    <span className="text-xs font-black text-[#1b3319] block">
                      Harga Borongan B2B:
                    </span>
                    <span className="text-[11px] text-[#2f542c] font-semibold block">
                      {product.b2bLabel}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black text-[#244026] tracking-tight">
                      {formatRupiah(product.priceB2B)}
                    </span>
                    <span className="text-xs text-[#637d61] block">/{product.unit}</span>
                  </div>
                </div>

                {/* Savings Pill */}
                <div className="pt-2 border-t border-[#e8efe4] flex items-center justify-between text-xs">
                  <span className="text-[#637d61]">Potongan Borongan:</span>
                  <span className="font-bold text-[#244026] bg-[#e3eed9] px-2.5 py-0.5 rounded-full text-[11px]">
                    Hemat {formatRupiah(product.priceRetail - product.priceB2B)} per {product.unit}
                  </span>
                </div>
              </div>

              {/* Quantity Stepper & Quick Set MOQ */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-[#1b3319]">
                  <span>Jumlah Pemesanan ({product.unit}):</span>
                  {qualifiesForB2B ? (
                    <span className="text-[#2f542c] text-[11px] font-bold">
                      ✓ Memenuhi Syarat Grosir
                    </span>
                  ) : (
                    <span className="text-[#8c5c36] text-[11px]">
                      Tambah {product.moqB2B - qty} lagi untuk harga borongan
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-[#d6e3cd] rounded-full overflow-hidden bg-white shadow-xs p-1">
                    <button
                      type="button"
                      onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                      className="p-2.5 text-[#244026] hover:bg-[#f4f7f0] rounded-full transition-colors cursor-pointer"
                      title="Kurangi jumlah"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="number"
                      min={1}
                      value={qty}
                      onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-16 text-center text-sm font-extrabold text-[#1b3319] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setQty((prev) => prev + 1)}
                      className="p-2.5 text-[#244026] hover:bg-[#f4f7f0] rounded-full transition-colors cursor-pointer"
                      title="Tambah jumlah"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setQty(product.moqB2B)}
                    className="flex-1 py-2.5 px-3 rounded-full bg-[#f4f8f0] hover:bg-[#e6efe1] border border-[#d6e3cd] text-[#244026] text-xs font-bold transition-all text-center cursor-pointer"
                  >
                    Kunci Min. Borongan ({product.moqB2B})
                  </button>
                </div>
              </div>

              {/* Delivery Hub Quick Selector */}
              <div className="space-y-2 pt-1 border-t border-[#eef4ea]">
                <label className="text-xs font-bold text-[#1b3319] flex items-center justify-between">
                  <span>Pilih Wilayah Pengiriman:</span>
                  <span className="text-[11px] font-normal text-[#536b51]">
                    {currentHub.armadaEta}
                  </span>
                </label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full text-xs font-semibold bg-[#f8faf6] border border-[#d6e3cd] rounded-2xl p-3 text-[#1b3319] focus:outline-none focus:border-[#3f6c34]"
                >
                  {Object.entries(LOGISTICS_HUBS).map(([key, hub]) => (
                    <option key={key} value={key}>
                      {hub.label} — Ongkir {formatRupiah(hub.armadaRate)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Live Cost Summary Calculation */}
              <div className="rounded-2xl bg-[#f4f8f0] border border-[#dce8d5] p-4 space-y-2 text-xs">
                <div className="flex justify-between text-[#536b51]">
                  <span>Subtotal Material ({qty} {product.unit}):</span>
                  <span className="font-semibold text-[#1b3319]">{formatRupiah(lineSubtotal)}</span>
                </div>
                {volumeDiscount > 0 && (
                  <div className="flex justify-between text-[#2f542c] font-bold">
                    <span>Potongan Harga Borongan:</span>
                    <span>-{formatRupiah(volumeDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#536b51]">
                  <span>Estimasi Ongkos Kirim Armada:</span>
                  <span className="font-semibold text-[#1b3319]">{formatRupiah(estShippingRate)}</span>
                </div>
                <div className="flex justify-between text-[#536b51]">
                  <span>Faktur Pajak (PPN 11%):</span>
                  <span className="font-semibold text-[#1b3319]">{formatRupiah(Math.round(lineSubtotal * 0.11))}</span>
                </div>
                <div className="border-t border-[#d1e2c6] pt-2.5 flex items-baseline justify-between text-sm">
                  <span className="font-bold text-[#1b3319]">Perkiraan Total:</span>
                  <span className="font-black text-lg text-[#244026]">{formatRupiah(estGrandTotal)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-1">
                {/* Add to Cart Button */}
                <button
                  type="button"
                  onClick={() => handleAddToCart(product.id, qty)}
                  className={`w-full py-4 px-6 rounded-full font-bold text-xs sm:text-sm shadow-apple-pill transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer ${
                    isAdded
                      ? 'bg-[#244026] text-white'
                      : 'bg-[#3f6c34] text-white hover:bg-[#33592a]'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4 text-[#a8dc98]" />
                      <span>Berhasil Ditambahkan ke Keranjang!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4 text-[#a8dc98]" />
                      <span>Tambah {qty}x ke Keranjang Pesanan</span>
                    </>
                  )}
                </button>

                {/* Direct WhatsApp Order */}
                <a
                  href={`https://wa.me/6285265458819?text=${waOrderText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-full bg-white hover:bg-[#f4f7f0] border border-[#d6e3cd] text-[#244026] font-bold text-xs sm:text-sm transition-all text-center flex items-center justify-center gap-2 shadow-xs"
                >
                  <MessageCircle className="w-4 h-4 text-[#3f6c34]" />
                  <span>Beli Cepat / Nego via WhatsApp</span>
                </a>

                {/* Proforma Invoice Trigger */}
                <button
                  type="button"
                  onClick={() => setIsInvoiceOpen(true)}
                  className="w-full py-2.5 px-4 text-center text-xs font-semibold text-[#536b51] hover:text-[#1b3319] hover:underline transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-[#3f6c34]" />
                  <span>Terbitkan Spesimen Proforma Invoice Resmi</span>
                </button>
              </div>

              {/* Bottom Security Guarantee */}
              <div className="pt-2 border-t border-[#eef4ea] flex items-center justify-between text-[11px] text-[#637d61]">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2f542c]" />
                  <span>Legalitas PT Resmi</span>
                </span>
                <span>•</span>
                <span>Bayar COD di Lokasi Proyek</span>
                <span>•</span>
                <span>Faktur Pajak PPN</span>
              </div>

            </div>

          </div>

        </div>

        {/* ============================================================== */}
        {/* RELATED PRODUCTS SECTION (Horizontal Scroll)                   */}
        {/* ============================================================== */}
        <section className="mt-16 pt-12 border-t border-[#e1ebda] space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#1b3319] tracking-tight">
                Material Terkait &amp; Pelengkap Struktur
              </h2>
              <p className="text-xs text-[#536b51] mt-0.5">
                Pilihan besi SNI, semen padang, dan pasir truk dari Depo Lembang
              </p>
            </div>
            <Link
              href="/#katalog"
              className="text-sm font-medium text-emerald-700 hover:underline flex items-center gap-1"
            >
              <span>Lihat semua katalog ↗</span>
            </Link>
          </div>

          <div className="flex overflow-x-auto snap-x gap-6 hide-scrollbar pb-6 pt-2 scroll-smooth">
            {relatedProducts.map((p) => (
              <div
                key={p.id}
                className="min-w-[280px] sm:min-w-[320px] max-w-[340px] snap-start shrink-0"
              >
                <ProductCard
                  product={p}
                  isB2BMode={isB2BMode}
                  onAddToCart={handleAddToCart}
                />
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer onOpenProfile={() => setIsProfileOpen(true)} />

      {/* Floating Sticky WhatsApp Button */}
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
            <span className="text-xs font-bold leading-tight">Order / Nego Cepat • Chat Sales</span>
          </div>
        </a>
      </div>

      {/* Slide-over Cart & Modals */}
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
