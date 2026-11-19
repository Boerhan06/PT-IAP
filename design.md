# Standar Desain Resmi PT IHSAN ABDUL PATAH (PT. IAP)

Dokumen ini adalah pedoman visual dan sistem warna resmi proyek web **PT IHSAN ABDUL PATAH**. Seluruh komponen UI, warna, dan tipografi harus mengacu pada aturan ini.

---

## 1. Palet Warna Resmi (Uxintace Earth Palette)

Palet warna ini menggantikan skema hijau sebelumnya dengan nuansa **Warm Earth & Architectural Clay** yang mewah, berkelas, profesional, dan mencerminkan material alam berkualitas tinggi (batu, tanah, pasir, kayu, dan baja konstruksi).

| Warna | Kode Hex | Peran dalam Desain |
|---|---|---|
| **Deep Espresso** | `#291C0E` | **Warna Utama Gelap / Teks Utama**: Digunakan untuk teks judul, heading kontras tinggi, background gelap hero/footer, dan elemen penegas. |
| **Warm Chestnut** | `#6E473B` | **Warna Brand Primer / Action**: Tombol CTA utama, badge aktif, border sorotan, ikon terpilih, link hover. |
| **Warm Taupe** | `#A78D78` | **Aksen Sekunder**: Badge kategori, label sekunder, border tombol sekunder, teks subjudul berbobot. |
| **Sand Muted** | `#BEB5A9` | **Border & Separator**: Garis batas card, pembatas horizontal, divider, background input tidak aktif. |
| **Cream Linen** | `#E1D4C2` | **Canvas / Background Dasar**: Latar belakang web, kartu bernuansa hangat, badge latar, highlight lembut. |

---

## 2. Hirarki Tipografi

- **Display & Headings (h1 – h6)**: **Satoshi** (Fontshare)
  - Bobot: *Black (900), Bold (700), SemiBold (600)*
  - Letter Spacing: `-0.025em` (tight, bergaya Apple Display)
- **Body & Microcopy**: **Inter** (Google Fonts)
  - Bobot: *Regular (400), Medium (500), SemiBold (600)*
  - Letter Spacing: `-0.011em` (clean, tajam pada seluruh resolusi)

---

## 3. Komponen UI & Apple-Style Craft

- **Sudut Lengkung (Border Radius)**:
  - Container/Hero Banner: `rounded-[32px]` s/d `rounded-[40px]`
  - Kartu & Modals: `rounded-[24px]` s/d `rounded-[28px]`
  - Tombol & Badges: `rounded-full` (Apple Pill Style)
- **Bayangan (Apple Smooth Shadows)**:
  - Menggunakan bayangan lembut bergradasi alami dengan saturasi warna `#291C0E` (opacity 6% – 12%), menghindari bayangan hitam kaku.
- **Glassmorphism & Parallax**:
  - Backdrop blur pada navbar dan modal: `backdrop-blur-2xl bg-white/95` atau `bg-[#E1D4C2]/90`.
  - Background geometris bertekstur tetap (*fixed*) saat konten bergerak di atasnya.
