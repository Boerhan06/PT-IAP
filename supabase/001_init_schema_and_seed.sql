-- =============================================================================
-- PT IHSAN ABDUL PATAH (PT. IAP) - Database Schema & Initial Seed
-- Jalankan file ini di Supabase SQL Editor untuk setup tabel products & orders
-- =============================================================================

-- 1. Tabel Produk & Material Konstruksi
CREATE TABLE IF NOT EXISTS public.products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  subname VARCHAR(255) DEFAULT '',
  category VARCHAR(50) NOT NULL,
  unit VARCHAR(100) NOT NULL,
  price_retail NUMERIC(15, 2) NOT NULL,
  price_wholesale NUMERIC(15, 2) NOT NULL,
  min_wholesale_qty INTEGER DEFAULT 1,
  wholesale_label VARCHAR(255) DEFAULT '',
  badge VARCHAR(255) DEFAULT '',
  cert VARCHAR(255) DEFAULT '',
  icon VARCHAR(100) DEFAULT 'Package',
  image_url TEXT DEFAULT '/images/cement_depot.jpg',
  fallback_img TEXT DEFAULT '',
  description TEXT DEFAULT '',
  stock_status VARCHAR(50) DEFAULT 'ready',
  is_service BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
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
  shipping_method VARCHAR(50) DEFAULT 'armada',
  payment_method VARCHAR(50) DEFAULT 'cod',
  items JSONB NOT NULL,
  subtotal NUMERIC(15, 2) NOT NULL,
  discount NUMERIC(15, 2) DEFAULT 0,
  shipping_rate NUMERIC(15, 2) DEFAULT 0,
  tax NUMERIC(15, 2) DEFAULT 0,
  grand_total NUMERIC(15, 2) NOT NULL,
  notes TEXT DEFAULT '',
  rab_file_url TEXT DEFAULT '',
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Row Level Security (RLS)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'products' AND policyname = 'Public products read access') THEN
    CREATE POLICY "Public products read access" ON public.products FOR SELECT USING (is_active = true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'products' AND policyname = 'Admin full access products') THEN
    CREATE POLICY "Admin full access products" ON public.products FOR ALL TO authenticated USING (true) WITH CHECK (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'orders' AND policyname = 'Public create order') THEN
    CREATE POLICY "Public create order" ON public.orders FOR INSERT WITH CHECK (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'orders' AND policyname = 'Admin full access orders') THEN
    CREATE POLICY "Admin full access orders" ON public.orders FOR ALL TO authenticated USING (true) WITH CHECK (true);
  END IF;
END $$;

-- 4. Seed Data Awal (23 Produk Katalog Resmi PT. IAP)
INSERT INTO public.products (
  slug, name, subname, category, unit, price_retail, price_wholesale,
  min_wholesale_qty, wholesale_label, badge, cert, icon, image_url,
  fallback_img, description, is_service, sort_order
) VALUES
  ('besi-full-sni-10', 'Besi Beton Full SNI 10mm (10'')', 'BjTS / BjTP Full Toleransi SNI Resmi', 'besi', 'Lenteu (Batang)', 76750, 72000, 50, 'Pesan Banyak Diskon (Min 50 Btg)', 'Katalog Resmi PT IAP • Ready Lembang', 'Full SNI Terakreditasi', 'Layers', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80', 'Toleransi presisi untuk struktur kolom & balok utama. Jaminan lolos uji SNI.', false, 1),
  ('besi-full-sni-12', 'Besi Beton Full SNI 12mm (12'')', 'Toleransi Presisi Standar Konstruksi', 'besi', 'Lenteu (Batang)', 109850, 103000, 30, 'Grosir Borongan (Min 30 Btg)', 'Best Seller Struktur', 'SNI 07-2052-2017', 'Layers', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80', 'Tulangan utama konstruksi gedung bertingkat, ruko, dan cor beton berat.', false, 2),
  ('besi-full-sni-8', 'Besi Beton Full SNI 8mm (8'')', 'Baja Tulangan Praktis & Sengkang Cor', 'besi', 'Lenteu (Batang)', 49800, 46500, 50, 'Pesan Banyak Harga Turun', 'Stok Melimpah', 'SNI Certified', 'Layers', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80', 'Ideal untuk begel/sengkang tiang dan tulangan dinding praktis.', false, 3),
  ('besi-6mm-std', 'Besi Beton 6mm (6 std)', 'Besi Kawat Begel Kolom Praktis', 'besi', 'Lenteu (Batang)', 29500, 27500, 50, 'Harga Khusus Partai Besar', 'Ekonomis & Kuat', 'Standar Industri', 'Layers', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80', 'Solusi hemat dan kuat untuk cincin sengkang balok praktis.', false, 4),
  ('besi-semi-sni-10', 'Besi Semi SNI 10tj', 'Opsi Hemat Proyek Rumah & Ruko', 'besi', 'Lenteu (Batang)', 66250, 62000, 50, 'Diskon Volume Kontraktor', 'Hemat Biaya Proyek', 'Uji Tarik Lolos', 'Layers', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80', 'Opsi hemat biaya untuk struktur rumah tinggal 1 lantai.', false, 5),
  ('semen-padang-50kg', 'Semen Padang 50kg', 'Portland Cement Type 1 SNI', 'semen', 'Zak (50kg)', 69000, 65000, 40, 'Min. 40 Zak (1 DO Murah)', 'Paling Diminati • Stok Siap', 'SNI 2049:2015', 'Package', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80', 'Semen Tipe I standar SNI. Daya rekat kuat untuk cor dan plesteran.', false, 6),
  ('semen-tiga-roda-50kg', 'Semen Tiga Roda 50kg', 'Portland Composite Cement (PCC)', 'semen', 'Zak (50kg)', 73500, 69500, 40, 'Harga Borongan Toko/Proyek', 'Mutu Prima Nasional', 'SNI Certified', 'Package', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80', 'Kuat tekan tinggi, hasil acian lebih halus dan tahan cuaca ekstrem.', false, 7),
  ('semen-holcim-dynamix-50kg', 'Semen Dynamix (Holcim) 50kg', 'Semen Serbaguna Formulasi Mikro', 'semen', 'Zak (50kg)', 73500, 69500, 40, 'Diskon Kirim Se-Bandung', 'Teknologi Cepat Kering', 'SNI Certified', 'Package', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80', 'Formulasi butir mikro, cepat kering dan mencegah retak rambut.', false, 8),
  ('semen-gresik-50kg', 'Semen Gresik 50kg', 'Kualitas Kokoh & Kuat Tekan', 'semen', 'Zak (50kg)', 70000, 66000, 40, 'Pesan Banyak Harga Dikurangi', 'Favorit Tukang & Kontraktor', 'SNI Certified', 'Package', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80', 'Semen serbaguna favorit kontraktor untuk cor dak dan pasangan bata.', false, 9),
  ('semen-rajawali-50kg', 'Semen Rajawali 50kg', 'Pilihan Paling Ekonomis & Efisien', 'semen', 'Zak (50kg)', 58500, 54500, 40, 'Harga Paling Terjangkau', 'Harga Murah Berkualitas', 'SNI Resmi', 'Package', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80', 'Pilihan paling ekonomis dengan daya rekat tetap terjamin.', false, 10),
  ('mortar-thinbed-40kg', 'Karya Mortar Thinbed 40kg', 'Semen Instan Perekat Bata Ringan / Hebel', 'semen', 'Sak (40kg)', 50000, 46000, 30, 'Min. 30 Sak (Termurah)', 'Aplikasi Tipis 3mm', 'Standar Industri', 'Package', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80', 'Perekat instan bata ringan/hebel. Cukup tebal 3mm, hemat & cepat.', false, 11),
  ('pasir-pasang-truk', 'Pasir Pasang Super (1 Truk Bak Kayu)', 'Agregat Pasang Dinding & Plesteran', 'pasir', 'Truk Bak Kayu', 1550000, 1450000, 2, 'Pesan Banyak Harga Spesial', 'Armada Dump Truck Siap', 'Kadar Lumpur < 3%', 'Truck', '/images/sand_delivery.jpg', 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=600&q=80', 'Muatan 1 truk penuh. Butir halus, bersih, lumpur <3%, plesteran kuat.', false, 12),
  ('pasir-beton-truk', 'Pasir Beton Kasar (1 Truk Bak Kayu)', 'Agregat Cor Beton Kuat Tekan', 'pasir', 'Truk Bak Kayu', 1600000, 1500000, 2, 'Diskon Proyek Pondasi', 'Mutu Cor K-300 Siap', 'Gradasi Butir Kasar', 'Truck', '/images/sand_delivery.jpg', 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=600&q=80', 'Butir kasar & tajam. Khusus campuran cor beton mutu tinggi (K-300).', false, 13),
  ('split-cor-truk', 'Batu Split Cor (1 Truk Bak Kayu)', 'Batu Pecah Mesin Ukuran 1x2 / 2x3', 'pasir', 'Truk Bak Kayu', 1600000, 1500000, 2, 'Harga Borongan Volume', 'Batu Hitam Keras', 'Crusher Machine', 'Truck', '/images/sand_delivery.jpg', 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=600&q=80', 'Batu pecah mesin 1x2/2x3 bebas abu. Hasil cor padat anti keropos.', false, 14),
  ('batu-belah-truk', 'Batu Belah Pondasi (1 Truk Bak Kayu)', 'Batu Belah Gunung Kali Pondasi', 'pasir', 'Truk Bak Kayu', 1450000, 1350000, 2, 'Langsung Kirim ke Lokasi', 'Pondasi Rumah Kokoh', 'Batu Keras Alam', 'Truck', '/images/sand_delivery.jpg', 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=600&q=80', 'Batu gunung/kali padat untuk pondasi tapak dan dinding penahan tanah.', false, 15),
  ('baja-ringan-c75-075e', 'Baja Ringan C75 x 0.75 (E)', 'Truss Rangka Atap Baja Ringan SNI', 'atap', 'Batang (6m)', 80000, 75000, 50, 'Pemesanan Banyak Diskon Khusus', 'Anti Karat Zincalume', 'SNI 8399:2017', 'Grid', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80', 'Kanal C galvalum 0.75mm anti karat. Kokoh untuk rangka atap genteng.', false, 16),
  ('wiremesh-m8-lembar', 'Besi Wiremesh M8 SNI', 'Jaring Baja Las Ulir 2.1 x 5.4 Meter', 'atap', 'Lembar', 575500, 540000, 10, 'Min. 10 Lembar (Diskon Proyek)', 'Tegangan Tarik Tinggi', 'SNI 07-0663-1995', 'Grid', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80', 'Jaring baja las otomatis untuk cor pelat lantai, dak, dan jalan beton.', false, 17),
  ('wiremesh-m6-lembar', 'Besi Wiremesh M6 SNI', 'Jaring Baja Las Ulir 2.1 x 5.4 Meter', 'atap', 'Lembar', 299000, 280000, 10, 'Pesan Banyak Harga Dikurangi', 'Praktis & Cepat', 'SNI Resmi', 'Grid', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80', 'Jaring baja las otomatis untuk cor pelat lantai, dak, dan jalan beton.', false, 18),
  ('bondeck-070', 'Bondeck Cor 0.70mm x 1m x 6m', 'Plat Lantai Baja Pengganti Bekisting', 'atap', 'Meter', 110450, 105000, 30, 'Ukuran Lain +1000/m', 'Hemat Waktu & Perancah', 'Baja Galvanis Mutu Tinggi', 'Grid', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80', 'Plat baja pengganti bekisting triplek. Cor lebih hemat dan cepat.', false, 19),
  ('spandeck-zincalume', 'Spandeck Zincalume 0.35 x 1m x 6m', 'Atap Gelombang Tahan Karat & Bocor', 'atap', 'Meter', 50500, 47500, 30, 'Diskon Borongan Kanopi/Pabrik', 'Tahan Cuaca Panas & Hujan', 'Zincalume Coating', 'Grid', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80', 'Atap gelombang anti karat untuk gudang, pabrik, dan kanopi.', false, 20),
  ('bata-merah-leles', 'Bata Merah Bakar Berkualitas', 'Bata Tanah Liat Matang Pembakaran Kayu', 'finishing', 'Pcs', 690, 650, 7000, 'Minimal 7.000 Pcs (1 Truk)', 'Pembakaran Matang Merata', 'Alami Tradisional Kuat', 'Boxes', '/images/sand_delivery.jpg', 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80', 'Pembakaran kayu matang merata. Padat, presisi, dan tidak mudah patah.', false, 21),
  ('hebel-platinum', 'Bata Ringan Hebel Platinum Super', 'AAC Block Presisi Tinggi & Kedap Suara', 'finishing', 'm³ (Kubik)', 540000, 510000, 11, 'Min. 10.8 Kubik (1 DO Truk)', 'Paling Ringan & Cepat', 'Standar SNI AAC', 'Boxes', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80', 'Bata ringan AAC presisi. Pemasangan dinding 3x lebih cepat & kedap suara.', false, 22),
  ('granit-valentino-blanco', 'Granit Tile Valentino Gress 60x60 Blanco', 'Blanco Ivory (Cream Polos Mengkilap)', 'finishing', 'm² (Dus 1.44m²)', 100000, 94000, 20, 'Pesan Banyak Harga Dikurangi', 'Nano Polished Mewah', 'Export Quality ISO', 'Boxes', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80', 'Granit cream polos nano-polished. Mengkilap mewah dan tahan noda.', false, 23),
  ('torn-excel-1300', 'Torn Air Excel 1300 Liter', 'Tangki Air Anti Lumut & Tahan Sinar UV', 'finishing', 'Unit', 1710000, 1620000, 1, 'Harga Distributor Resmi', 'Garansi Resmi Pabrik', 'Food Grade FDA', 'Package', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80', 'Tangki air 3 lapis anti lumut & tahan UV. Bergaransi resmi pabrik.', false, 24),
  ('kusen-pintu-kayu', 'Kusen Pintu Kayu Berkualitas', 'Kayu Kering Oven Presisi', 'finishing', 'Unit', 250000, 235000, 5, 'Harga Borongan Kusen', 'Kayu Kuat Anti Rayap', 'Pengrajin Terampil', 'Boxes', '/images/cement_depot.jpg', 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80', 'Kayu oven kering anti rayap. Siku presisi, rapi, siap pasang.', false, 25),
  ('jasa-pengeboran-sumur', 'Jasa Pengeboran Sumur Air Bersih', 'Pengeboran Sumur Jetpump & Submersible (Artesis)', 'jasa', 'Titik Pekerjaan', 3500000, 3200000, 1, 'Konsultasi & Survei Gratis', 'Layanan Unggulan PT IAP', 'Teknisi Berpengalaman', 'Wrench', '/images/readymix_truck.jpg', 'https://images.unsplash.com/photo-1579273166152-d725a4e2b755?auto=format&fit=crop&w=600&q=80', 'Bor sumur dalam (30-100m) mesin hidrolik. Garansi air jernih & melimpah.', true, 26),
  ('jasa-boga-catering', 'Jasa Boga & Catering Karyawan / Event', 'Penyediaan Nasi Box & Prasmanan Proyek/Kantor', 'jasa', 'Porsi (Box)', 25000, 22000, 50, 'Kontrak Rutin Harian/Bulanan', 'Higienis & Halal Resmi', 'Dinkes & Halal LPPOM', 'Package', '/images/sand_delivery.jpg', 'https://images.unsplash.com/photo-1541888946425-d0fbb1861593?auto=format&fit=crop&w=600&q=80', 'Nasi box & prasmanan harian untuk pekerja proyek/kantor. Halal & higienis.', true, 27),
  ('pupuk-agro-kimia', 'Pupuk & Agro Kimia Pertanian Lembang', 'Pupuk Organik & Kimia Nutrisi Tanaman', 'jasa', 'Karung (50kg)', 180000, 165000, 20, 'Pemasok Kelompok Tani', 'Asli & Terdaftar Kementan', 'Izin Edar Resmi', 'Boxes', '/images/sand_delivery.jpg', 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=600&q=80', 'Pupuk resmi Kementan untuk hasil panen sayur & tani maksimal.', true, 28)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  subname = EXCLUDED.subname,
  category = EXCLUDED.category,
  unit = EXCLUDED.unit,
  price_retail = EXCLUDED.price_retail,
  price_wholesale = EXCLUDED.price_wholesale,
  min_wholesale_qty = EXCLUDED.min_wholesale_qty,
  wholesale_label = EXCLUDED.wholesale_label,
  badge = EXCLUDED.badge,
  cert = EXCLUDED.cert,
  image_url = EXCLUDED.image_url,
  description = EXCLUDED.description,
  updated_at = now();