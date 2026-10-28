# Product Requirements Document (PRD)
## PT IHSAN ABDUL PATAH (PT. IAP) — Digital Commerce & B2B Procurement Portal

---

### Dokumen Kontrol & Metadata
* **Nama Proyek**: Portal Pengadaan Material Bangunan & Jasa Terpadu PT. IAP
* **Versi Dokumen**: 2.0 (Edisi Komprehensif Seluruh Layer & Fitur)
* **Tanggal Rilis**: 2026-10-28
* **Status**: Aktif / Implementasi Penuh (Production-Ready)
* **Target Lingkungan**: Web Responsive (Mobile, Tablet, Desktop)
* **Entitas Perusahaan**: PT IHSAN ABDUL PATAH (PT. IAP)
* **Repositori Resmi**: `https://github.com/Boerhan06/PT-IAP.git`

---

## 1. Ringkasan Eksekutif (Executive Summary)

**PT IHSAN ABDUL PATAH (PT. IAP)** adalah perusahaan perseroan terbatas perdagangan umum dan penyedia jasa teknik terkemuka yang berpusat di Lembang, Kabupaten Bandung Barat, Jawa Barat. Platform web ini dirancang khusus sebagai ekosistem digital terpadu yang menjembatani kebutuhan pengadaan material konstruksi skala retail (B2C) maupun skala proyek komersial/kontraktor (B2B).

Portal ini mengimplementasikan filosofi bisnis utama PT. IAP:
1. **Harga Transparan & Diskon Skala**: Menerapkan mekanisme *"Pemesanan banyak harga langsung dikurangi"* secara otomatis dan real-time.
2. **Kualitas Mutu Terjamin**: Seluruh produk struktural bersertifikasi resmi pabrik dan Full SNI terakreditasi.
3. **Logistik Mandiri**: Armada dump truck dan truk engkel dikelola langsung dari Depo Pusat Jl. Lulurung II, Lembang, menghilangkan biaya perantara.
4. **Kepastian Transaksi Tanpa Resiko**: Menyediakan alur pembayaran Cash On Delivery (COD) di mana mandor/kontraktor dapat memeriksa fisik dan toleransi material di lokasi proyek sebelum melakukan pelunasan.
5. **Konversi WhatsApp Cepat**: Mengintegrasikan seluruh interaksi katalog, keranjang, penawaran harga, dan invoice langsung ke WhatsApp Sales Hotline dalam format pesan terstruktur.

---

## 2. Profil Perusahaan, Visi, Misi & 9 Bidang Usaha

### 2.1 Identitas Resmi
* **Nama Perusahaan**: PT IHSAN ABDUL PATAH
* **Nama Singkat Komersial**: PT. IAP
* **Slogan Resmi**: *"Perusahaan Perdagangan Umum dan Jasa dengan Harga Murah, Mudah, dan Kualitas Terpercaya"*
* **Alamat Kantor Pusat & Depo**:
  Jl. Lulurung II, Kp. Cijengkol RT/RW 001/006, Desa Wangunsari, Kecamatan Lembang, Kabupaten Bandung Barat, Jawa Barat 40391.
* **Kontak Hotline Resmi**:
  - Hotline Penjualan Utama: `0852 6545 8819` (`6285265458819`)
  - Layanan Operasional & CS: `0852 2257 9391` (`6285222579391`)

### 2.2 Visi Perusahaan
> *"Menjadi perusahaan perdagangan dan jasa terdepan di dunia, yang selalu memberikan nilai tambah bagi pelanggan dan memberikan dampak positif bagi masyarakat dan lingkungan."*

### 2.3 Enam (6) Pilar Misi Perusahaan
1. **Kualitas Unggul**: Memberikan produk dan layanan berkualitas tinggi yang memenuhi kebutuhan pelanggan dan memberikan pengalaman belanja yang menyenangkan.
2. **Katalog Lengkap & Inovatif**: Menawarkan pilihan produk yang lengkap dan inovatif, serta menyediakan layanan pelanggan yang ramah dan responsif.
3. **Kemitraan Jangka Panjang**: Mengembangkan kemitraan jangka panjang dengan produsen, pemasok, dan pelanggan untuk membangun jaringan yang kuat dan saling menguntungkan.
4. **Etika Bisnis & Keberlanjutan**: Mempertahankan standar etika bisnis yang tinggi dan menjaga keberlanjutan lingkungan melalui praktik bisnis yang bertanggung jawab.
5. **Teknologi & Efisiensi**: Menggunakan teknologi terkini untuk meningkatkan efisiensi operasional dan memberikan layanan yang lebih baik untuk pelanggan.
6. **Pelopor Inovasi Bisnis**: Menjadi pelopor dalam mengembangkan solusi bisnis baru dan terus berinovasi untuk memenuhi kebutuhan pelanggan dan pasar yang terus berubah.

### 2.4 Sembilan (9) Bidang Usaha Resmi
1. **Material Bangunan**: Besi Beton Full SNI, Semen Padang, Holcim/Dynamix, Pasir Pasang Super Truk, Baja Ringan C75, Bata Merah Garut/Lembang, Bata Hebel, Granit 60x60, Kawat Wiremesh, Bondeck.
2. **Jasa Pengeboran Sumur**: Pengeboran sumur air bersih artesis (Deep Well 30m - 100m), survey geolistrik akuifer, instalasi submersible pump & jetpump.
3. **Alat Tulis & Gambar**: Pengadaan ATK perkantoran, perlengkapan studio gambar teknik, kertas, dan peralatan instansi.
4. **Jasa Boga (Catering)**: Penyediaan konsumsi harian pekerja konstruksi (nasi box prasmanan) dan event perusahaan tersertifikasi higienis & Halal.
5. **Sayuran & Buah-buahan**: Distribusi hasil tani segar langsung dari sentra pertanian Lembang ke hotel, restoran, dan supermarket.
6. **Pupuk & Agro Kimia**: Pupuk organik, pupuk kimia resmi Kementan, dan nutrisi tanaman untuk petani dan perkebunan.
7. **Pakaian & Konveksi**: Pakaian kerja lapangan (wearpack K3), seragam dinas, dan kebutuhan tekstil komersial.
8. **Alat Laboratorium & Farmasi**: Instrumen pengujian kimia/biologi, glassware laboratorium, dan perlengkapan medis.
9. **Obat-obatan**: Distribusi produk farmasi berizin edar resmi BPOM.

---

## 3. Target Pengguna (User Personas) & Kebutuhan Solusi

| Persona | Profil & Karakteristik | Masalah Utama (Pain Points) | Solusi yang Disediakan Portal PT. IAP |
| :--- | :--- | :--- | :--- |
| **Kontraktor Proyek (B2B Bulk Buyer)** | Mengelola proyek komersial, perumahan, jembatan. Membeli dalam volume besar (tonase/truk). | Fluktuasi harga tidak pasti, biaya perantara tinggi, dokumen legal/faktur lambat diterbitkan, pengiriman telat. | Skema harga grosir transparan, potongan borongan otomatis, penerbitan Proforma Invoice instan, jaminan armada Depo Lembang. |
| **Mandor & Tukang (Medium Pro Buyer)** | Praktisi lapangan di wilayah Lembang, Cimahi, Bandung. Fokus pada eksekusi cepat. | Memerlukan komunikasi instan tanpa registrasi panjang, butuh kepastian toleransi SNI dan takaran pasir bak kayu asli. | Tombol WhatsApp langsung per produk, opsi bayar COD setelah cek fisik material, kalkulator ongkir cepat. |
| **Pemilik Rumah / Renovasi Mandiri (B2C)** | Pembeli eceran untuk renovasi rumah tinggal, pengecatan, lantai, atau bor sumur baru. | Takut tertipu ukuran/kualitas material, kesulitan menghitung kebutuhan material dan biaya angkut. | Tampilan harga eceran jelas, slider promo voucher potongan belanja, edukasi spesifikasi produk, jasa bor sumur bergaransi. |
| **Bagian Pengadaan Instansi / Korporat** | Petugas pengadaan kantor, hotel, dan lembaga pemerintahan di Jawa Barat. | Memerlukan penyedia legal berbadan hukum PT resmi dengan faktur PPN 11% dan bukti kualifikasi. | Legalitas PT resmi, NPWP, NIB, rekening korporasi, serta faktur pajak resmi yang terbit otomatis. |

---

## 4. Arsitektur Sistem & Keseluruhan Layer Aplikasi

Portal web PT. IAP dibangun dengan arsitektur modern multi-layer yang memisahkan antara layer presentasi antarmuka, engine kalkulasi logika bisnis, layer persistensi data, dan layer integrasi eksternal.

```mermaid
graph TD
    subgraph Layer_1_Presentation ["Layer 1: Presentasi & UI/UX (Next.js 16 Client Components)"]
        Navbar["Navbar & B2B Switcher"]
        Hero["Hero & Interactive Voucher Slider"]
        DepoShowcase["Real Depot & Fleet Operation Showcase"]
        Catalog["Katalog Material & CategoryTabs"]
        ProductCards["ProductCard (Dual-Price, Stepper, Direct WA)"]
        Cart["CartDrawer (Slide-over, Hub Selector, Nego)"]
        Invoice["InvoiceModal (A4 Layout, QR, Print/PDF)"]
        Radar["FleetRadarModal (GPS Live Tracking Simulation)"]
        BoQ["BoQUploadModal (AI RAB/BoQ Parser)"]
        CmdPalette["CommandPalette (Ctrl+K Fuzzy Search)"]
        Auth["AuthModal (Kontraktor, Mandor, Pemilik)"]
        CompanyModal["CompanyProfileModal (Visi & 6 Misi)"]
        Footer["Footer (Legalitas, 9 Bidang Usaha, Lokasi)"]
    end

    subgraph Layer_2_BusinessLogic ["Layer 2: Engine Logika Bisnis & Perhitungan (TypeScript)"]
        PricingEngine["Pricing & Discount Engine (calculateCartTotals)"]
        LogisticsEngine["Logistics Hub & Tariff Engine (LOGISTICS_HUBS)"]
        WhatsAppEngine["Omnichannel Message Payload Formatter"]
        BoQEngine["RAB Data Parsing & SKU Matching Pipeline"]
    end

    subgraph Layer_3_DataPersistence ["Layer 3: Penyimpanan Data & Katalog"]
        StaticCatalog["lib/products.ts (20+ SKUs Material & Jasa)"]
        SupabaseAuth["Supabase Auth (Users & Sessions)"]
        SupabaseDB["Supabase Postgres (profiles, products, orders)"]
        RLSPolicies["Row Level Security (RLS) & Triggers"]
    end

    subgraph Layer_4_Integration ["Layer 4: Integrasi Eksternal"]
        WhatsAppAPI["WhatsApp Business Direct Gateway (wa.me)"]
        BrowserPrint["Native Browser Print Engine (PDF Export)"]
        GoogleMaps["Google Maps Navigation to Depo Lembang"]
    end

    Navbar --> PricingEngine
    Catalog --> ProductCards
    ProductCards --> Cart
    Cart --> PricingEngine
    Cart --> LogisticsEngine
    Cart --> Invoice
    Cart --> WhatsAppEngine
    Invoice --> BrowserPrint
    Invoice --> Radar
    BoQ --> BoQEngine
    BoQEngine --> Cart
    Auth --> SupabaseAuth
    SupabaseAuth --> SupabaseDB
    WhatsAppEngine --> WhatsAppAPI
```

---

## 5. Rincian Fitur Fungsional Berdasarkan Layer

### 5.1. Layer Navigasi & Identitas (`Navbar.tsx` & `IAPLogo.tsx`)
* **Monogram Logo Resmi (`IAPLogo.tsx`)**:
  - Dibuat menggunakan format vektor murni SVG yang tajam pada resolusi layar berapapun.
  - Memadukan dua kaki hijau daun (representasi pondasi kokoh dan huruf 'A'), puncak emas segitiga (kualitas tertinggi), dan loop kurva merah (huruf 'P' dinamis).
  - Dilengkapi teks wordmark dua baris: `PT. IAP` (heading tebal) dan `PT IHSAN ABDUL PATAH` (legalitas).
* **Fitur Header Navbar (`Navbar.tsx`)**:
  - **Sticky Header**: Menempel di bagian atas layar dengan efek glassmorphism modern (`bg-white/95 backdrop-blur-xl border-b border-[#e2ebd9]`).
  - **B2B Toggle Switcher**: Tombol interaktif untuk berpindah antara *Mode Eceran* dan *Mode Grosir (Pesan Banyak Harga Dikurangi)* secara global. Mengubah skema harga di seluruh katalog seketika.
  - **Navigation Pills**: Akses cepat ke bagian Katalog, Modal Profil Perusahaan, Menu Pesanan Proyek, dan Panduan Armada.
  - **Pencarian Cepat**: Tombol pemicu Command Palette dengan shortcut visual `Ctrl + K`.
  - **Radar Armada Pill**: Tombol dengan ikon radar berkedip untuk memantau status truk pengiriman.
  - **Indikator Keranjang**: Badge jumlah item belanja real-time yang langsung membuka drawer belanja.
  - **Autentikasi Pengguna**: Tombol Masuk dan Daftar untuk kontraktor dan mandor.
  - **Menu Mobile Responsif**: Slide-over drawer khusus smartphone yang merangkum seluruh fitur navbar dengan target sentuh ramah jempol.

### 5.2. Layer Hero & Slider Promo Interaktif (`Hero.tsx` & `HeroDiscountSlider.tsx`)
* **Hero Headline & Copywriting**:
  - Judul tegas: *"Pusat Material SNI & Bor Sumur. Harga Pabrik, Siap Antar."*
  - Badge kredibilitas: *"PT IHSAN ABDUL PATAH • Distributor Resmi SNI"*.
  - Tiga pilar keunggulan instan: *Jaminan Full SNI*, *Armada Truk Sendiri*, *Legalitas PT Resmi & Faktur Pajak*.
  - Tiga tombol aksi utama:
    1. *"Cek Harga & Pesan"* (Smooth scroll ke katalog produk).
    2. *"Nego Harga Proyek (WA)"* (Membuka percakapan WhatsApp dengan tim sales).
    3. *"Profil Resmi PT"* (Membuka modal profil 6 pilar misi).
* **Slider Kartu Diskon Proyek (`HeroDiscountSlider.tsx`)**:
  - Carousel voucher interaktif dengan animasi swipe halus dan kontrol panah navigasi.
  - Berisi 4 penawaran eksklusif:
    1. **Diskon Borongan 15% (Kode: `BORONGAN15`)**: Untuk pembelian minimal 50 batang besi atau 100 sak semen.
    2. **Gratis Ongkir Dump Truck (Kode: `FREEONGKIRTRUK`)**: Pengiriman bebas biaya untuk pasir atau bata 1 truk bak kayu ke wilayah Lembang, Cimahi, dan Bandung Utara.
    3. **Bundling Kusen & Finishing (Kode: `CASHBACK750`)**: Cashback Rp 750.000 untuk paket kusen kayu kamper dan granit 60x60.
    4. **Paket Sumur Bor Artesis (Kode: `AIRBERSIHPRO`)**: Pengeboran 60m-100m dengan potongan Rp 2.000.000 dan gratis pipa casing PVC AW.
  - Fitur interaktif slider:
    - Tombol *Salin Kode* dengan indikator feedback visual tersalin.
    - Status kuota promo yang diperbarui secara dinamis (misal: *"Tersisa 8 Kuota Diskon Hari Ini"*).
    - Tombol *Klaim Diskon via WA* yang otomatis memuat template pesan sesuai voucher yang dipilih.

### 5.3. Layer Operasional & Bukti Lapangan (Depot Showcase)
* Menampilkan dokumentasi operasional nyata PT. IAP untuk menumbuhkan rasa percaya kontraktor:
  1. **Kartu Utama Armada Dump Truck**: Foto armada truk pengangkut pasir dengan kapasitas 1 truk indeks bak kayu 7 m³ penuh tanpa kecurangan takaran.
  2. **Gudang Tangan Pertama**: Foto depo semen dan baja tulangan bersertifikasi pabrik resmi Semen Padang, Tiga Roda, dan produsen baja terakreditasi.
  3. **Banner Alur Transaksi Fleksibel**: Menjelaskan kemudahan order via WhatsApp, konfirmasi surat jalan, hingga opsi pelunasan COD setelah pemeriksaan fisik besi dan semen oleh mandor di proyek.

### 5.4. Layer Katalog Produk & Dual-Tier Pricing (`CategoryTabs.tsx` & `ProductCard.tsx`)
* **Filter Tab Kategori (`CategoryTabs.tsx`)**:
  - Filter interaktif dengan badge counter jumlah SKU per kategori:
    * `Semua Produk`
    * `Besi Beton & Baja`
    * `Semen & Mortar`
    * `Pasir & Batu`
    * `Atap & Dinding`
    * `Finishing & Keramik`
    * `Layanan & Pengeboran`
* **Kartu Produk Komprehensif (`ProductCard.tsx`)**:
  - **Display Dua Tier Harga**:
    * **Harga Eceran**: Ditampilkan jelas untuk pembelian satuan konsumen retail.
    * **Harga Borongan/Grosir**: Ditampilkan dengan highlight warna hijau tua dan label penghematan (misal: *Diskon Rp 6.500/btg untuk Min. 50 btg*).
  - **Indikator Sertifikasi & Kualitas**: Menampilkan label sertifikasi seperti `SNI 2052:2017`, `SNI 15-7064-2004`, `Uji Lab Bebas Lumpur`, dll.
  - **Kontrol Kuantitas (Stepper)**: Tombol `+` dan `-` dengan batas minimal pembelian yang otomatis menyesuaikan tier harga.
  - **Aksi Ganda (Dual CTA)**:
    1. *Tambah ke Keranjang*: Menyimpan ke state belanja lokal dan memperbarui drawer kalkulasi.
    2. *Pesan via WA*: Membuka checkout instan per produk ke WhatsApp Sales dengan format rincian item otomatis.

### 5.5. Layer Keranjang Pintar & Kalkulator Total (`CartDrawer.tsx`)
* **Drawer Slide-Over**: Terbuka mulus dari sisi kanan layar tanpa menghilangkan konteks halaman belanja.
* **Manajemen Item**: Penambahan kuantitas, pengurangan, atau penghapusan item dengan update subtotal instan.
* **Selektor Hub Pengiriman**:
  - Pilihan 5 wilayah logistik: Lembang, Kota Bandung/Cimahi, Padalarang/Batujajar, Soreang/Bandung Selatan, dan Jabar/Nasional.
  - Menampilkan jarak estimasi kilometer dan estimasi waktu sampai (ETA).
* **Pilihan Moda Angkutan**:
  - *Armada Depo PT. IAP*: Menggunakan armada dump truck atau engkel internal dengan tarif termurah.
  - *Kargo Rekanan*: Untuk muatan parsial atau pengiriman ke luar kota.
* **Metode Pembayaran**:
  - *COD (Bayar di Lokasi)*: Pembayaran tunai/transfer saat barang sampai dan BAST ditandatangani.
  - *Virtual Account (VA BCA/Mandiri)*: Auto-settlement untuk transaksi non-tunai.
  - *PO & Proforma B2B*: Fasilitas termin pembayaran 14-30 hari khusus mitra kontraktor terverifikasi.
* **Rincian Kalkulasi Lengkap**:
  - Subtotal kotor.
  - Potongan Kemitraan Borongan (*"Pesan Banyak Harga Dikurangi"*).
  - Pajak Pertambahan Nilai (PPN 11%) sesuai regulasi faktur pajak.
  - Tarif ongkos kirim armada terpilih.
  - Grand Total terperinci.
* **Tombol Aksi**:
  - *"Kirim Pesanan ke WhatsApp"* (Mengirim pesan rincian lengkap ke sales).
  - *"Cetak Proforma Invoice Resmi"* (Membuka modal faktur komersial).

### 5.6. Layer Proforma Invoice Resmi (`InvoiceModal.tsx`)
* **Tata Letak Standar Dokumen Legal**:
  - Dirancang presisi menyerupai dokumen fisik resmi kop surat PT IHSAN ABDUL PATAH.
  - Mencantumkan nomor Surat Izin Usaha, NIB, NPWP, dan alamat kantor Jl. Lulurung II Lembang.
* **Nomor Invoice Otomatis**: Dihasilkan secara unik dengan format `INV/IAP/{TAHUN}/{BULAN}/{RANDOM}`.
* **Tabel Rincian Material**:
  - Menampilkan nama barang, kuantitas, satuan, harga eceran, potongan grosir, dan total per baris.
  - Perhitungan matematis subtotal, PPN 11%, dan biaya logistik.
* **Legalitas & Otorisasi**:
  - Dilengkapi Stempel Digital resmi PT IHSAN ABDUL PATAH dan tanda tangan Divisi Logistik & Keuangan.
  - QR Code verifikasi dokumen untuk memastikan keaslian penawaran di lapangan.
* **Ekspor & Cetak**:
  - Tombol *"Cetak / Simpan PDF"* yang mengoptimalkan layout lembar cetak A4 (menyembunyikan tombol antarmuka saat print preview).
  - Tombol *"Kirim Invoice via WhatsApp"* untuk mengirimkan nomor referensi faktur ke admin sales.
  - Tombol navigasi langsung ke Radar Pelacakan Armada.

### 5.7. Layer Estimator Pengiriman & Logistik (`DeliveryEstimator.tsx`)
* **Kalkulasi Tarif Interaktif**:
  - Menghitung tarif pengiriman berdasarkan bobot dan jarak rute dari Depo Lembang.
  - Mendukung komparasi langsung antara Armada Internal Depo vs Kargo Ekspedisi.
* **Spesifikasi Armada**:
  - Pick Up / Engkel: Kapasitas 1.5 - 2.5 Ton (Ideal untuk semen sak dan bata hebel proyek gang).
  - Colt Diesel Double (CDD) / Dump Truck: Kapasitas 8 - 10 Ton / 7 m³ (Spesialis pasir dan batu split).
  - Tronton / Fuso: Kapasitas 20 - 30 Ton (Spesialis besi beton proyek gedung).

### 5.8. Layer Radar GPS Armada Siaga (`FleetRadarModal.tsx`)
* **Simulasi Pemantauan Pengiriman Real-Time**:
  - Memvisualisasikan armada logistik PT. IAP yang sedang bertugas di wilayah Bandung Barat dan sekitarnya.
* **Monitoring 3 Unit Operasional Utama**:
  1. **Dump Truck Isuzu Giga (No. Pol: D 8412 UAP)**:
     - Driver: Pak Asep.
     - Muatan: Pasir Pasang Super (1 Truk Bak Kayu Penuh).
     - Rute: Depo Lembang menuju Proyek Setiabudi Bandung.
     - Status: Kecepatan 42 km/jam, kondisi muatan basah normal, ETA 25 menit.
  2. **Truk Engkel Pengangkut Baja & Semen (No. Pol: D 9104 IAP)**:
     - Driver: Pak Mamat & Kru Bongkar.
     - Muatan: 100 Batang Besi Full SNI 10mm & 50 Sak Semen Padang.
     - Rute: Gudang Wangunsari menuju Cimahi.
     - Status: Terpal terikat aman, ETA 35 menit.
  3. **Unit Mesin Rig Pengeboran Sumur Dalam (No. Pol: D 7721 BOR)**:
     - Operator Teknis: Pak Bambang & Tim Pengeboran.
     - Operasi: Pengeboran Sumur Artesis 60m mesin hidrolik otomatis di Kawasan Maribaya.
     - Status: Kedalaman aktif tercapai 48 meter, debit air jernih terdeteksi.
* **Fitur Interaksi**:
  - Tab perpindahan antar unit armada.
  - Tombol *Refresh Sinyal GPS* dengan animasi pemindaian satelit.
  - Pipeline 4 tahap pengiriman (Muat di Depo -> Berangkat -> Menuju Titik -> Sampai & Bongkar).

### 5.9. Layer AI BoQ / RAB Project Estimator (`BoQUploadModal.tsx`)
* **Solusi Digital untuk Kontraktor & Estimator Proyek**:
  - Memfasilitasi kontraktor untuk mengimpor daftar Rencana Anggaran Biaya (RAB) atau Bill of Quantities (BoQ) dalam format spreadsheet.
* **Simulasi Alur Parsing Cerdas**:
  1. *Langkah 1*: Memindai struktur sel, satuan, dan kuantiti pada tabel file RAB kontraktor.
  2. *Langkah 2*: Mencocokkan spesifikasi material (misal: *Besi 10 polos/ulir*, *Semen 50kg*) dengan master katalog PT. IAP.
  3. *Langkah 3*: Menerapkan skema diskon partai besar secara otomatis.
  4. *Langkah 4*: Menampilkan tabel hasil analisis yang siap ditinjau.
* **Hasil Pemetaan Otomatis**:
  - Merangkum kebutuhan material utama (Besi, Semen, Pasir, Split) beserta estimasi penghematan borongan.
  - Tombol aksi *"Impor Semua ke Keranjang"*, yang langsung memindahkan seluruh item hasil parsing ke keranjang belanja dengan skema harga grosir terkunci.

### 5.10. Layer Command Palette & Fuzzy Search (`CommandPalette.tsx`)
* **Pencarian Global Instan (Shortcut `Ctrl + K` / `Cmd + K`)**:
  - Dapat diakses kapan saja dari seluruh halaman web.
  - Pencarian fuzzy berdasarkan nama produk, kategori, spesifikasi, atau kata kunci umum (*contoh: "besi", "semen", "truk", "sumur"*).
  - Menampilkan hasil pencarian seketika dengan gambar thumbnail, satuan, dan harga.
* **Akses Cepat Pintasan Sistem**:
  - Navigasi 1-klik untuk membuka:
    * Keranjang Belanja.
    * Live Radar GPS Armada.
    * AI BoQ Estimator.
    * Profil Resmi Perusahaan.
    * Kontak Sales Hotline WhatsApp.

### 5.11. Layer Autentikasi & Akun Kemitraan (`AuthModal.tsx`)
* **Manajemen Akun Kontraktor & Mandor**:
  - Dialog autentikasi modern dengan dukungan mode Masuk (Login) dan Daftar (Register).
  - Pilihan role pengguna:
    1. *Kontraktor*: Akses penawaran borongan volume besar dan termin pembayaran.
    2. *Mandor*: Akses pesanan cepat COD dan jadwal armada harian.
    3. *Pemilik Bangunan*: Pembelian eceran dan konsultasi pembangunan mandiri.
* **Integrasi Supabase Auth**:
  - Terhubung dengan `supabase.auth.signInWithPassword` dan `supabase.auth.signUp`.
  - Normalisasi input: Mendukung login via alamat email maupun nomor telepon WhatsApp (dikonversi otomatis ke identitas akun).
  - Graceful Fallback: Jika koneksi backend offline, antarmuka tetap menyediakan sesi demo lokal sehingga alur belanja tidak pernah terputus.

### 5.12. Layer Profil Perusahaan & 6 Misi (`CompanyProfileModal.tsx`)
* **Modal Edukasi Perusahaan Resmi**:
  - Menampilkan profil lengkap PT IHSAN ABDUL PATAH.
  - Rincian alamat legalitas kantor dan depo di Lembang.
  - Penjabaran Visi Perusahaan dan 6 Pilar Misi strategis secara terstruktur dengan ikon representatif.
  - Tautan langsung ke Google Maps lokasi kantor serta WhatsApp Customer Service.

### 5.13. Layer Komunikasi Omnichannel WhatsApp
* Seluruh titik konversi di dalam website terhubung secara mulus ke WhatsApp Sales Hotline (`0852 6545 8819` / `0852 2257 9391`) dengan payload pesan terstruktur:
  1. **Template Single Product**:
     ```text
     Halo PT. IAP, saya ingin konsultasi / memesan:
     - [Nama Material] sejumlah [Qty] [Satuan]
     Mohon info stok di Depo Lembang dan jadwal pengiriman.
     ```
  2. **Template Keranjang Belanja Lengkap**:
     ```text
     Halo PT. IAP (Ihsan Abdul Patah), saya ingin memesan material berikut:

     1. Besi Beton Full SNI 10mm (50 Lenteu) = Rp 3.600.000
     2. Semen Padang 50kg (40 Sak) = Rp 2.520.000
     3. Pasir Pasang Super (1 Truk) = Rp 1.650.000

     *Lokasi Kirim:* Kecamatan Lembang (Depo Pusat Jl. Lulurung II)
     *Subtotal:* Rp 8.380.000
     *Potongan Borongan:* -Rp 610.000
     *Estimasi Ongkir:* Rp 80.000
     *Total Perkiraan:* Rp 8.789.000

     Catatan: [Catatan Tambahan Pengguna]
     ```
  3. **Template Verifikasi Proforma Invoice**:
     ```text
     Halo PT. IAP, saya telah menerbitkan Proforma Invoice nomor INV/IAP/2026/10/XXXX sebesar Rp [Total].
     Mohon verifikasi pesanan dan konfirmasi jadwal pengiriman ke [Lokasi]. Terima kasih!
     ```
  4. **Template Klaim Voucher Promo**:
     ```text
     Halo PT. IAP, saya ingin klaim Diskon Borongan Besi & Semen (Kode: BORONGAN15) untuk proyek bangunan saya.
     ```

### 5.14. Layer Footer & Legalitas (`Footer.tsx`)
* **Struktur Informasi Komprehensif**:
  - Ringkasan profil dan legalitas badan usaha PT resmi.
  - Alamat lengkap Depo Pusat Jl. Lulurung II Wangunsari Lembang dengan tombol navigasi Google Maps.
  - Tampilan daftar lengkap 9 Bidang Usaha Perusahaan.
  - Jam operasional Depo & Pengiriman (Senin - Minggu: 07:00 - 17:30 WIB).
  - Tanda terima kasih dan copyright resmi 2026 PT IHSAN ABDUL PATAH.

---

## 6. Arsitektur Data & Model Entitas

### 6.1. Definisi Tipe TypeScript (`types/index.ts`)

```typescript
export type ProductCategory = 
  | 'all' 
  | 'besi' 
  | 'semen' 
  | 'pasir' 
  | 'atap' 
  | 'finishing' 
  | 'jasa';

export interface Product {
  id: string;
  name: string;
  subname: string;
  category: ProductCategory;
  unit: string;
  priceRetail: number;        // Harga eceran (Rp)
  priceB2B: number;           // Harga grosir/borongan (Rp)
  moqB2B: number;             // Kuantitas minimal untuk klaim harga grosir
  b2bLabel: string;           // Keterangan diskon (misal: "Min 50 Btg")
  badge: string;              // Label keunggulan (misal: "Full SNI")
  cert: string;               // Standar sertifikasi (misal: "SNI 2052:2017")
  icon: string;               // Nama ikon Lucide
  image: string;              // Gambar aset lokal
  fallbackImg?: string;       // Cadangan gambar Unsplash
  description: string;        // Penjelasan teknis & aplikasi
  isService?: boolean;        // Penanda jika item merupakan jasa/layanan
}

export interface LogisticsHub {
  id: string;
  label: string;
  distanceKm: number;
  hubName: string;
  kargoRate: number;
  kargoEta: string;
  armadaRate: number;
  armadaEta: string;
}

export interface CartItem {
  productId: string;
  qty: number;
}

export interface CartItemCalculated {
  productId: string;
  product: Product;
  qty: number;
  unitPrice: number;
  isB2BPrice: boolean;
  lineTotal: number;
}

export interface CartTotals {
  uniqueProductsCount: number;
  totalUnitsCount: number;
  subtotal: number;
  b2bPartnershipDiscount: number;
  taxableBase: number;
  ppn11: number;
  shippingRate: number;
  shippingEta: string;
  grandTotal: number;
  itemsCalculated: CartItemCalculated[];
}

export type ShippingMethod = 'armada' | 'kargo';
export type PaymentMethod = 'va' | 'manual' | 'cod';
```

### 6.2. Skema Database Supabase PostgreSQL (`supabase_schema.sql`)

```sql
-- 1. Ekstensi UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Tabel Profiles (Pengguna, Kontraktor, Mandor)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  phone TEXT,
  full_name TEXT NOT NULL,
  company_name TEXT,
  role TEXT NOT NULL DEFAULT 'kontraktor' CHECK (role IN ('kontraktor', 'mandor', 'pemilik', 'umum')),
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Profiles can be viewed by anyone authenticated" 
  ON public.profiles FOR SELECT TO authenticated USING (true);

CREATE POLICY "Users can insert their own profile" 
  ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile" 
  ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id);

-- 3. Trigger Pembuatan Profil Otomatis saat Registrasi
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, phone, full_name, company_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'phone', ''),
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'company_name', ''),
    COALESCE(NEW.raw_user_meta_data->>'role', 'kontraktor')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- 4. Tabel Products (Katalog Resmi)
CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  subname TEXT,
  category TEXT NOT NULL CHECK (category IN ('besi', 'semen', 'pasir', 'atap', 'finishing', 'jasa')),
  unit TEXT NOT NULL,
  price_retail NUMERIC NOT NULL,
  price_b2b NUMERIC NOT NULL,
  moq_b2b INT DEFAULT 10,
  b2b_label TEXT,
  badge TEXT,
  cert TEXT DEFAULT 'SNI Resmi',
  icon TEXT,
  image TEXT,
  description TEXT,
  is_service BOOLEAN DEFAULT FALSE,
  in_stock BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view products" 
  ON public.products FOR SELECT TO anon, authenticated USING (true);

-- 5. Tabel Orders (Pesanan Proyek & Invoice)
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  delivery_location TEXT NOT NULL,
  shipping_method TEXT NOT NULL DEFAULT 'armada' CHECK (shipping_method IN ('armada', 'kargo')),
  payment_method TEXT NOT NULL DEFAULT 'cod' CHECK (payment_method IN ('cod', 'va', 'manual')),
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  subtotal NUMERIC NOT NULL DEFAULT 0,
  discount NUMERIC NOT NULL DEFAULT 0,
  shipping_rate NUMERIC NOT NULL DEFAULT 0,
  tax NUMERIC NOT NULL DEFAULT 0,
  grand_total NUMERIC NOT NULL DEFAULT 0,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'shipping', 'delivered', 'cancelled')),
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Customers can insert orders" 
  ON public.orders FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE POLICY "Users can view their own orders" 
  ON public.orders FOR SELECT TO authenticated USING (auth.uid() = user_id);
```

---

## 7. Logika & Formula Perhitungan Harga (Pricing & Logistics Engine)

Mekanisme perhitungan pada `calculateCartTotals` diatur dengan prinsip matematis transparan:

### 7.1. Logika Penentuan Harga Satuan per Item ($P_i$)
Untuk setiap item produk ke-$i$ dengan kuantiti $Q_i$:
$$P_i = \begin{cases} 
\text{Product.priceB2B}, & \text{jika } \text{isB2BMode} = \text{true} \text{ ATAU } Q_i \ge \text{Product.moqB2B} \\
\text{Product.priceRetail}, & \text{jika sebaliknya}
\end{cases}$$

### 7.2. Total Baris Item ($L_i$)
$$L_i = P_i \times Q_i$$

### 7.3. Subtotal Transaksi ($S$)
$$S = \sum_{i=1}^{n} L_i$$

### 7.4. Nilai Diskon Kemitraan Borongan ($D_{\text{b2b}}$)
Dihitung dari selisih antara nilai belanja jika dihitung dengan tarif eceran murni terhadap harga riil yang dibebankan:
$$S_{\text{retail}} = \sum_{i=1}^{n} (\text{Product}_i\text{.priceRetail} \times Q_i)$$
$$D_{\text{b2b}} = \max(0, S_{\text{retail}} - S)$$

### 7.5. Pajak Pertambahan Nilai ($PPN_{11\%}$)
Dihitung dari dasar pengenaan pajak (subtotal yang telah dipotong diskon volume):
$$PPN_{11\%} = \text{round}(S \times 0.11)$$

### 7.6. Tarif Logistik Pengiriman ($R_{\text{shipping}}$)
Ditentukan berdasarkan seleksi hub lokasi $H$ dan metode armada $M$:
$$R_{\text{shipping}} = \begin{cases}
H\text{.armadaRate}, & \text{jika } M = \text{'armada'} \\
H\text{.kargoRate}, & \text{jika } M = \text{'kargo'}
\end{cases}$$

### 7.7. Total Tagihan Akhir (Grand Total)
$$\text{GrandTotal} = S + PPN_{11\%} + R_{\text{shipping}}$$

---

## 8. Master Katalog Produk & Jasa Inti PT. IAP

Berikut adalah daftar acuan material dan jasa resmi yang termuat di dalam portal:

| ID Produk | Nama Produk & Spesifikasi | Kategori | Satuan | Harga Eceran (Rp) | Harga Grosir (Rp) | Min. Grosir (MOQ) | Sertifikasi & Mutu |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `besi-full-sni-10` | Besi Beton Full SNI 10mm (10') | Besi | Lenteu (12m) | 76.750 | 72.000 | 50 Btg | SNI 2052:2017 Presisi |
| `besi-full-sni-12` | Besi Beton Full SNI 12mm (12') | Besi | Lenteu (12m) | 109.850 | 103.000 | 30 Btg | SNI 07-2052-2017 Gedung |
| `besi-full-sni-8` | Besi Beton Full SNI 8mm (8') | Besi | Lenteu (12m) | 49.800 | 46.500 | 50 Btg | SNI Terakreditasi |
| `besi-6mm-std` | Besi Beton 6mm Standar Begel | Besi | Lenteu (12m) | 29.500 | 27.500 | 50 Btg | Standar Industri Begel |
| `besi-semi-sni-10` | Besi Semi SNI 10tj Hemat | Besi | Lenteu (12m) | 66.250 | 62.000 | 50 Btg | Uji Beban Rumah Ruko |
| `besi-semi-sni-8` | Besi Semi SNI 8tj | Besi | Lenteu (12m) | 43.500 | 40.500 | 50 Btg | Struktur Ringan |
| `wiremesh-m8` | Kawat Wiremesh Cor M8 Ulir | Besi | Lembar | 495.000 | 465.000 | 10 Lbr | SNI Cor Dak Jalan |
| `semen-padang-50kg` | Semen Padang Type 1 PCC 50kg | Semen | Sak (50kg) | 68.500 | 63.000 | 100 Sak | Pabrik Resmi Padang |
| `semen-tiga-roda-50` | Semen Tiga Roda PCC 50kg | Semen | Sak (50kg) | 73.500 | 68.000 | 100 Sak | SNI Pabrik Tiga Roda |
| `semen-holcim-50` | Semen Dynamix (Holcim) 50kg | Semen | Sak (50kg) | 71.500 | 66.500 | 100 Sak | Microfiller Technology |
| `mortar-plester-40` | Mortar Utama Plester & Pasang Bata | Semen | Sak (40kg) | 58.000 | 52.000 | 50 Sak | Standar Praktis Acian |
| `pasir-pasang-truk` | Pasir Pasang Lembang Super (Truk) | Pasir | Truk (7 m³) | 1.850.000 | 1.650.000 | 2 Rit | Uji Lab Bebas Lumpur |
| `split-cor-1-2` | Batu Split Cor Beton 1x2 (Truk) | Pasir | Truk (7 m³) | 2.150.000 | 1.950.000 | 2 Rit | Bebas Tanah & Debu |
| `abu-batu-truk` | Abu Batu Ayak Halus (Truk) | Pasir | Truk (7 m³) | 1.650.000 | 1.480.000 | 2 Rit | Bahan Paving & Aspal |
| `bata-merah-bakar` | Bata Merah Lembang Super | Atap | Pcs | 750 | 690 | 7.000 Pcs | Matang Pembakaran Kayu |
| `hebel-platinum-10` | Bata Ringan Hebel AAC 10cm | Atap | m³ (Kubik) | 585.000 | 545.000 | 10 m³ | Presisi Standar SNI |
| `baja-ringan-c75` | Baja Ringan Kanal C75 0.75mm | Atap | Batang (6m) | 88.500 | 82.000 | 50 Btg | Zincalume Anti Karat |
| `spandeck-030` | Atap Spandeck Gelombang 0.30mm | Atap | Meter Lari | 48.000 | 44.000 | 50 Meter | Lapisan Galvalum Kuat |
| `granit-valentino` | Granit Valentino Gress 60x60 | Finishing | Dus (1.44m²) | 165.000 | 152.000 | 30 Dus | Glazed Polished Nano |
| `torn-excel-1300` | Tangki Air Toren Excel 1.300 Liter | Finishing | Unit | 1.750.000 | 1.580.000 | 2 Unit | Triple Layer Anti Lumut |
| `jasa-pengeboran-sumur`| Jasa Bor Sumur Artesis Dalam | Jasa | Titik Proyek | 3.500.000 | 3.200.000 | 1 Titik | Garansi Air Bersih Melimpah |
| `jasa-boga-catering` | Jasa Boga & Catering Pekerja | Jasa | Porsi Box | 25.000 | 22.000 | 50 Box | Dinkes & Halal LPPOM |
| `pupuk-agro-kimia` | Pupuk Pertanian & Agro Kimia | Jasa | Karung (50kg) | 180.000 | 165.000 | 20 Krg | Terdaftar Kementan Resmi |

---

## 9. Kebutuhan Non-Fungsional (Non-Functional Requirements - NFR)

### 9.1. Kinerja & Kecepatan (Performance)
* **First Contentful Paint (FCP)**: Target $\le 1.2$ detik pada koneksi 4G mobile.
* **Time to Interactive (TTI)**: Target $\le 1.8$ detik.
* **Layout Stability**: Zero Cumulative Layout Shift (CLS $\le 0.05$) menggunakan dimensi gambar tetap dan font cadangan sistem.

### 9.2. Keterbacaan & Aksesibilitas di Lapangan (Outdoor Sunlight Accessibility)
* Mengacu pada panduan desain `design.md`:
  - Kontras rasio teks minimal `4.5:1` (WCAG AA compliant) dengan warna dasar `#1b3319` dan background kontras `#ffffff` atau `#f3f6ee`.
  - Target sentuh tombol minimal `48 x 48 px` agar mudah ditekan oleh mandor dengan jari besar atau sarung tangan kerja.
  - Dukungan navigasi keyboard penuh: Modal tertutup dengan `Escape`, pencarian terbuka dengan `Ctrl + K`.

### 9.3. Keamanan & Kerahasiaan Data (Security)
* Variabel kredensial sensitif (Supabase Service Key) disimpan di file `.env.local` yang tidak di-commit ke Git.
* Row Level Security (RLS) diaktifkan pada PostgreSQL Supabase untuk mencegah pembacaan data pesanan antar kontraktor lain.
* Seluruh input pencarian dan form invoice disanitasi dari potensi Cross-Site Scripting (XSS).

### 9.4. Keandalan Cetak (Print Compatibility)
* Mode cetak Proforma Invoice menggunakan media query `@media print`:
  - Seluruh tombol interaktif, navbar, overlay, dan tombol tutup otomatis disembunyikan.
  - Border dokumen dicetak dengan warna hitam pekat dan tata letak pas dalam satu halaman A4 tanpa terpotong.

---

## 10. Konfigurasi Lingkungan & Batasan Teknis (Technical Gotchas)

Mengacu pada instruksi operasional di `Agen.md`:

1. **Next.js & Webpack di Windows**:
   - Menjalankan server pengembangan wajib menggunakan flag Webpack untuk menghindari issue Turbopack native binary di Windows:
     ```powershell
     cd nextapp
     node .\node_modules\next\dist\bin\next dev --webpack -p 3000
     ```
     atau via script package.json: `npm run dev`.
2. **CDN Font & Tailwind Runtime**:
   - Font `Plus Jakarta Sans` dimuat via Google Fonts CDN di `layout.tsx` untuk mencegah crash modul biner font bundler.
   - Tailwind CSS disematkan melalui runtime CDN dengan konfigurasi tema warna extended (`forest`, `sage`, `earth`, `apple-shadow`).
3. **Automasi Git & Remote Repository**:
   - Menggunakan skrip 1-klik `upload-to-github.bat` atau `upload-to-github.ps1` untuk mendorong kode ke remote repository GitHub:
     `https://github.com/Boerhan06/PT-IAP.git`.

---

## 11. Peta Rencana Pengembangan Masa Depan (Roadmap)

```mermaid
gantt
    title Roadmap Pengembangan Portal PT. IAP (2026 - 2027)
    dateFormat  YYYY-MM-DD
    section Fase 1: Rilis Fondasi (Selesai)
    Katalog Dual-Pricing & Keranjang          :done, f1_1, 2026-08-01, 2026-09-15
    WhatsApp Checkout & Invoice Generator     :done, f1_2, 2026-09-15, 2026-10-15
    Radar Armada & BoQ Estimator             :done, f1_3, 2026-10-15, 2026-10-28
    section Fase 2: Integrasi Pembayaran & GPS IoT
    Integrasi Midtrans / Xendit Payment PG    :active, f2_1, 2026-11-01, 2026-12-15
    Hardware GPS Tracker IoT di Armada Depo   :f2_2, 2026-12-01, 2027-01-30
    Portal Khusus Mitra Mandor & Credit Limit :f2_3, 2027-01-15, 2027-03-01
    section Fase 3: Multi-Depo & ERP
    Ekspansi Depo Padalarang & Soreang        :f3_1, 2027-03-01, 2027-06-30
    Integrasi Sistem Faktur Pajak e-Faktur DJP:f3_2, 2027-05-01, 2027-08-31
```

1. **Fase 1 (Status: Selesai & Berjalan)**:
   - Peluncuran portal interaktif Next.js 16.
   - Dual-tier pricing eceran vs grosir.
   - Generator Proforma Invoice resmi A4.
   - Simulasi live radar armada dan parser RAB BoQ.
   - Integrasi WhatsApp omnichannel.
2. **Fase 2 (Q4 2026 - Q1 2027)**:
   - Integrasi Payment Gateway otomatis (VA Bank BCA, Mandiri, BRI, QRIS).
   - Pemasangan hardware GPS Tracker IoT pada seluruh dump truck untuk radar real-time nyata.
   - Portal dashboard login kontraktor dengan history faktur pajak dan plafon termin B2B.
3. **Fase 3 (Q2 2027+)**:
   - Integrasi multi-depo pergudangan untuk cabang Padalarang dan Soreang.
   - Sinkronisasi API otomatis dengan software akuntansi dan server e-Faktur Direktorat Jenderal Pajak (DJP).

---

*Dokumen ini merupakan spesifikasi kebutuhan produk resmi yang menjadi acuan utama perancangan, arsitektur kode, dan operasional portal **PT IHSAN ABDUL PATAH (PT. IAP)**.*
