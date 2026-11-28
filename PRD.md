# Product Requirements Document (PRD)
## PT. IAP Central Control & Admin Dashboard (`adminapp`)

**Versi:** 1.0.0  
**Status:** In Progress / Discovery Phase (`/grill-me`)  
**Terakhir Diperbarui:** 27 November 2026  
**Target Domain:** `admin.pt-iap.com` (Dashboard) & `pt-iap.com` (Storefront Publik)

---

## 1. Executive Summary & Objective

PT IHSAN ABDUL PATAH (PT. IAP) memerlukan sistem manajemen terpusat berupa **Web Admin Dashboard** yang berjalan di subdomain terpisah (`admin.pt-iap.com`) untuk mengontrol seluruh data operasional yang tampil pada web storefront publik (`pt-iap.com`).

### Tujuan Utama:
1. **Manajemen Produk & Harga Dinamis:** Mengubah harga eceran, harga grosir borongan, serta ketersediaan stok material konstruksi secara instan tanpa perlu menyentuh kode program.
2. **Pengelolaan Order & RAB Mandor:** Memantau pesanan masuk, verifikasi berkas RAB/surat jalan proyek, dan pembaruan status pengiriman armada dump truck (COD).
3. **Pemisahan Akses (Security & Separation):** Memisahkan akses publik pelanggan dengan akses manajemen internal perusahaan secara terisolasi dan aman.
4. **Sinkronisasi Realtime:** Memanfaatkan database Supabase PostgreSQL bersama agar setiap perubahan di admin langsung terefleksi di etalase web publik.

---

## 2. Arsitektur Sistem (Monorepo Multi-App)

```
PT-IAP (Root Repository)
├── nextapp/                 # Web Storefront Publik (pt-iap.com)
│   ├── app/                 # Halaman Katalog, Keranjang, Tracking Armada
│   └── lib/supabase.ts      # Client Supabase (Read Products, Create Orders)
│
├── adminapp/                # Web Dashboard Internal (admin.pt-iap.com)
│   ├── app/                 # Login, Dashboard, Katalog Editor, Order Manager
│   └── lib/supabase.ts      # Supabase Admin Client (CRUD Products, Orders, Fleet)
│
└── package.json             # Root monorepo manager
```

- **Database Engine:** Supabase PostgreSQL (Managed Cloud).
- **Frontend Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Lucide Icons.
- **Autentikasi:** Supabase Auth (Role-based access: Admin & Superadmin).

---

## 3. Modul & Fitur Kunci

### Modul A: Katalog & Kontrol Harga
- **Daftar Material Bangunan:** Tabel interaktif dengan filter kategori (Besi SNI, Semen, Pasir/Batu, Baja/Atap, Bata/Granit, Jasa Sumur).
- **Quick Price Switcher:** Kemampuan mengubah harga satuan eceran vs grosir partai besar (min. order) secara inline/modal.
- **Toggle Stok:** Status *Ready Depo*, *Stok Menipis*, atau *Pre-Order Pabrik*.
- **Upload Gambar Produk:** Terintegrasi ke Supabase Storage bucket `product-images`.

### Modul B: Manajemen Pesanan & RAB
- **Tabel Order Masuk:** Notifikasi order baru dari storefront publik.
- **Review Berkas RAB:** Melihat file daftar kebutuhan yang dikirim mandor.
- **Status Armada & Surat Jalan:** Update status pesanan (*Pending → Diproses → Armada Berangkat → Selesai/COD Diterima*).

### Modul C: Pengaturan Promo & Voucher
- **Voucher Slider Control:** Mengatur kupon diskon (seperti `BORONGAN15`, `FREEONGKIRTRUK`) yang muncul di homepage storefront.

---

## 4. Skema Database Inti (Supabase PostgreSQL)

### Tabel `products`
- `id`: UUID (Primary Key)
- `slug`: VARCHAR UNIQUE
- `name`: VARCHAR NOT NULL
- `category`: VARCHAR NOT NULL
- `unit`: VARCHAR NOT NULL (sak, batang, m³, truk)
- `price_retail`: NUMERIC NOT NULL
- `price_wholesale`: NUMERIC NOT NULL
- `min_wholesale_qty`: INTEGER DEFAULT 1
- `stock_status`: VARCHAR DEFAULT 'ready'
- `image_url`: TEXT
- `is_active`: BOOLEAN DEFAULT true
- `created_at`: TIMESTAMPTZ DEFAULT now()
- `updated_at`: TIMESTAMPTZ DEFAULT now()

### Tabel `orders`
- `id`: UUID (Primary Key)
- `order_number`: VARCHAR UNIQUE (e.g. `IAP-202611-001`)
- `customer_name`: VARCHAR NOT NULL
- `customer_phone`: VARCHAR NOT NULL
- `delivery_location`: TEXT NOT NULL
- `items`: JSONB NOT NULL
- `subtotal`: NUMERIC NOT NULL
- `discount`: NUMERIC DEFAULT 0
- `shipping_rate`: NUMERIC DEFAULT 0
- `grand_total`: NUMERIC NOT NULL
- `payment_method`: VARCHAR ('cod', 'transfer')
- `shipping_method`: VARCHAR ('armada_iap', 'ambil_sendiri')
- `status`: VARCHAR ('pending', 'confirmed', 'shipping', 'delivered', 'cancelled')
- `notes`: TEXT
- `created_at`: TIMESTAMPTZ DEFAULT now()

---

## 5. Keputusan Desain & Wawancara Pengguna (`/grill-me` Log)

### Keputusan 1: Sistem Autentikasi & Hak Akses
- **Pilihan:** Single Admin / Owner Access.
- **Implementasi:** Menggunakan Supabase Auth dengan email internal yang telah ditentukan (*whitelisted*). Tidak membuka registrasi umum di halaman admin. Akses diberikan penuh untuk mengubah harga, mengelola produk, dan melihat seluruh order/RAB proyek.

### Keputusan 2: Strategi Data & Inisialisasi Produk Awal
- **Pilihan:** Otomatis Import (Seed) seluruh 28 produk yang sudah ada di `products.ts` ke tabel Supabase.
- **Implementasi:** Membuat script migrasi sekali jalan (`seed-products.ts`) yang mengisi tabel Supabase dengan foto, spesifikasi, harga eceran, harga grosir, dan toleransi SNI yang saat ini aktif, sehingga dashboard admin langsung terisi dan siap digunakan tanpa input manual satu per satu.

### Keputusan 3: Penanganan Pesanan & Notifikasi Masuk
- **Pilihan:** Notifikasi Ganda (Dashboard Realtime + Quick WhatsApp Outreach).
- **Implementasi:** Menggunakan Supabase Realtime Subscription pada tabel `orders`. Setiap kali ada pesanan baru, dashboard akan menampilkan badge counter, popup notifikasi/suara alert ringan, dan tombol 'Kirim WA ke Pemesan' yang langsung membuka template chat konfirmasi jadwal dump truck dan surat jalan COD.

### Keputusan 4: Gaya Visual & Tema Dashboard
- **Pilihan:** Konsisten dengan Brand PT IAP (Clean Luxury Bento).
- **Implementasi:** Background kanvas putih/krem bersih dengan sentuhan Deep Espresso (`#291C0E`), aksen Warm Chestnut (`#6E473B`), tipografi Satoshi + Inter, kartu bento rounded lembut (`rounded-2xl` s/d `rounded-3xl`), serta badge status pill yang jelas dan mudah dipindai mata admin operasional.

### Keputusan 5: Roadmap & Alur Eksekusi
- **Pilihan:** Setup Database & Seed Produk duluan → Inisialisasi `adminapp` (Login & Form Edit Harga/Barang) → Sambungkan Web Publik `nextapp` agar otomatis membaca harga terbaru dari Supabase.
- **Milestone 1:** Skema database SQL di Supabase + script migrasi 28 produk awal dari `products.ts`.
- **Milestone 2:** Inisialisasi proyek Next.js `adminapp` dengan halaman Auth Login, Proteksi Sesi, dan Dashboard Utama.
- **Milestone 3:** Modul Manajemen Produk & Harga (Tabel interaktif, inline edit harga eceran & grosir, toggle stok).
- **Milestone 4:** Integrasi dinamis pada `nextapp` (Web Publik) membaca langsung dari Supabase dengan ISR/cache invalidation.
- **Milestone 5:** Modul Monitoring Order Masuk & tombol respons WhatsApp cepat.

---

## 6. Skrip Database SQL (Supabase DDL)

Berikut adalah skema tabel yang siap dieksekusi di Supabase SQL Editor:

```sql
-- 1. Tabel Kategori & Produk Material
CREATE TABLE IF NOT EXISTS public.products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(50) NOT NULL,
  unit VARCHAR(50) NOT NULL,
  price_retail NUMERIC(15, 2) NOT NULL,
  price_wholesale NUMERIC(15, 2) NOT NULL,
  min_wholesale_qty INTEGER DEFAULT 1,
  stock_status VARCHAR(50) DEFAULT 'ready',
  image_url TEXT,
  description TEXT,
  specification JSONB DEFAULT '{}'::jsonb,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Tabel Pesanan & RAB Masuk
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_number VARCHAR(50) UNIQUE NOT NULL,
  customer_name VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(50) NOT NULL,
  delivery_location TEXT NOT NULL,
  items JSONB NOT NULL,
  subtotal NUMERIC(15, 2) NOT NULL,
  discount NUMERIC(15, 2) DEFAULT 0,
  shipping_rate NUMERIC(15, 2) DEFAULT 0,
  grand_total NUMERIC(15, 2) NOT NULL,
  payment_method VARCHAR(50) DEFAULT 'cod',
  shipping_method VARCHAR(50) DEFAULT 'armada_iap',
  status VARCHAR(50) DEFAULT 'pending',
  notes TEXT,
  rab_file_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Row Level Security (RLS)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Publik hanya bisa membaca produk yang aktif
CREATE POLICY "Public products read access" 
  ON public.products FOR SELECT 
  USING (is_active = true);

-- Publik bisa membuat order baru
CREATE POLICY "Public create order" 
  ON public.orders FOR INSERT 
  WITH CHECK (true);

-- Admin terautentikasi memiliki akses penuh (CRUD) ke products dan orders
CREATE POLICY "Admin full access products" 
  ON public.products FOR ALL 
  TO authenticated 
  USING (true) 
  WITH CHECK (true);

CREATE POLICY "Admin full access orders" 
  ON public.orders FOR ALL 
  TO authenticated 
  USING (true) 
  WITH CHECK (true);
```





