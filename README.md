<div align="center">

  <img src="./nextapp/public/images/iap-logo-hd.png" alt="Logo Resmi PT IHSAN ABDUL PATAH (PT. IAP)" width="340" />

  <h1>PT IHSAN ABDUL PATAH (PT. IAP)</h1>
  <p><strong>Portal Pengadaan Material Konstruksi SNI, Logistik Armada &amp; Jasa Pengeboran Sumur</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=next.js" alt="Next.js 15" />
    <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Framer_Motion-12-291C0E?style=for-the-badge&logo=framer" alt="Framer Motion" />
    <img src="https://img.shields.io/badge/Supabase-Realtime-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
  </p>

</div>

---

## Profil Singkat
**PT IHSAN ABDUL PATAH (PT. IAP)** melayani pengadaan material bangunan bersertifikasi SNI, armada pengiriman mandiri (*Pick-up*, *Dump Truck*, *Tronton*), serta jasa pengeboran sumur artesis untuk kontraktor, proyek komersial, dan hunian yang berpusat di Lembang, Kabupaten Bandung Barat.

Repositori ini menggunakan arsitektur **Dual-App (2 Aplikasi Mandiri dalam 1 Monorepo)** agar panel admin sepenuhnya terisolasi dari web publik dan dapat di-deploy ke domain yang berbeda:

| Aplikasi | Folder | Port Lokal | Fungsi Utama |
| :--- | :--- | :--- | :--- |
| **Web Utama (Storefront)** | `nextapp/` | `3000` | Katalog publik, harga eceran & grosir otomatis, peta interaktif prediksi ongkir & rute, kalkulator RAB, keranjang & cetak Proforma Invoice |
| **Admin Control Center** | `adminapp/` | `3001` | Panel internal terpisah untuk ubah harga eceran/grosir, atur status stok (`Ready` / `Menipis` / `Kosong`), unggah/ganti foto produk, tambah produk baru, & pantau order |

---

## Struktur Direktori

```text
PT-IAP/
├── nextapp/                         # Web Utama Pelanggan (Storefront Publik)
│   ├── app/                         # Halaman utama, detail produk (/produk/[id]), katalog penuh
│   ├── components/                  # Navbar, Hero, CartDrawer, InteractiveRouteMap, Modals
│   ├── lib/                         # Katalog produk, kalkulasi grosir & klien Supabase
│   └── public/images/               # Logo HD & 28 foto material terverifikasi
├── adminapp/                        # Panel Admin Mandiri (Deploy di Domain Terpisah)
│   ├── app/                         # Dashboard kontrol stok, harga, foto produk & order
│   ├── lib/                         # Skema data & klien Supabase
│   └── public/images/               # Aset foto & logo HD
└── supabase/
    └── 001_init_schema_and_seed.sql # Skema tabel, RLS, Realtime & seed 28 produk
```

---

## Menjalankan di Lokal

```bash
# 1. Jalankan Web Utama (http://localhost:3000)
npm --prefix nextapp install
npm --prefix nextapp run dev

# 2. Jalankan Admin Control Center (http://localhost:3001)
npm --prefix adminapp install
npm --prefix adminapp run dev
```

---

## Panduan Deploy Terpisah di Vercel (Web Utama + Admin Beda Domain)

Agar perubahan **stok, harga, dan foto produk** di Admin (`admin-ptiap.vercel.app`) otomatis tampil *real-time* di Web Utama (`pt-iap.vercel.app`), keduanya dihubungkan ke **1 database Supabase yang sama**.

### Tahap 1 — Siapkan Database Supabase (5 Menit)
1. Buat project baru (gratis) di [supabase.com](https://supabase.com).
2. Buka menu **SQL Editor** → salin seluruh isi file [`supabase/001_init_schema_and_seed.sql`](./supabase/001_init_schema_and_seed.sql) → klik **Run**.
   *(Otomatis membuat tabel `products` & `orders`, mengaktifkan Realtime Sync, menyiapkan bucket foto `product-images`, dan mengisi 28 produk awal).*
3. Buka **Project Settings → API**, lalu salin:
   - `Project URL` (`NEXT_PUBLIC_SUPABASE_URL`)
   - `anon public` key (`NEXT_PUBLIC_SUPABASE_ANON_KEY`)

### Tahap 2 — Deploy Project 1: Web Utama (`nextapp`)
1. Buka [vercel.com/new](https://vercel.com/new) → **Import** repositori GitHub `Boerhan06/PT-IAP`.
2. Beri nama project misalnya `pt-iap`.
3. Pada **Root Directory**, klik **Edit** → pilih **`nextapp`**.
4. Tambahkan **Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL` = *(Project URL dari Supabase)*
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = *(anon public key dari Supabase)*
5. Klik **Deploy**. Catat domain utamanya (misalnya `https://pt-iap.vercel.app`).

### Tahap 3 — Deploy Project 2: Admin Control (`adminapp`) di Domain Berbeda
1. Buka kembali [vercel.com/new](https://vercel.com/new) → **Import** lagi repositori `Boerhan06/PT-IAP` yang sama.
2. Beri nama project berbeda/privat (misalnya `pt-iap-admin` atau hubungkan ke subdomain `admin.pt-iap.com`).
3. Pada **Root Directory**, klik **Edit** → pilih **`adminapp`**.
4. Tambahkan **Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL` = *(sama persis dengan Web Utama)*
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = *(sama persis dengan Web Utama)*
   - `NEXT_PUBLIC_STOREFRONT_URL` = `https://pt-iap.vercel.app` *(URL Web Utama)*
5. Klik **Deploy**.

Begitu keduanya aktif, setiap kali Admin mengubah **status stok, harga eceran/grosir, menambah produk, atau mengganti foto** di domain Admin, data di Web Utama pelanggan akan langsung ter-update otomatis via Supabase Realtime.

---

## Kontak & Depo Pusat
- **PT IHSAN ABDUL PATAH (PT. IAP)**
- **Alamat**: Jl. Lulurung II, Kp. Cijengkol RT/RW 001/006, Desa Wangunsari, Kec. Lembang, Kab. Bandung Barat, Jawa Barat 40391
- **WhatsApp Penjualan**: `0852 6545 8819` / `0852 2257 9391`
