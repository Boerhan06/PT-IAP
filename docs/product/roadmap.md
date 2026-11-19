# Peta Rencana Pengembangan
## PT IHSAN ABDUL PATAH (PT. IAP)

Spesifikasi produk ada di [PRD](PRD.md). Dokumen ini hanya memuat urutan fase.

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
