import { AdminOrder } from './supabase';

export const INITIAL_ADMIN_ORDERS: AdminOrder[] = [
  {
    id: "ord-001",
    order_number: "IAP-202611-001",
    customer_name: "Pak Hendra (PT Cipta Lembang)",
    customer_phone: "6281223456789",
    delivery_location: "Jl. Kolonel Masturi Km 4, Lembang",
    shipping_method: "armada",
    payment_method: "cod",
    items: [
      { product_id: "besi-full-sni-10", product_name: "Besi Beton Full SNI 10mm (10')", qty: 100, unit_price: 72000, line_total: 7200000 },
      { product_id: "semen-padang-50kg", product_name: "Semen Padang 50kg (PCC)", qty: 80, unit_price: 66000, line_total: 5280000 },
      { product_id: "pasir-pasang-truk", product_name: "Pasir Pasang Cor Super (1 Truk)", qty: 2, unit_price: 1850000, line_total: 3700000 }
    ],
    subtotal: 16180000,
    discount: 500000,
    shipping_rate: 0,
    tax: 0,
    grand_total: 15680000,
    notes: "Pembayaran COD di lokasi setelah mandor cek fisik & toleransi SNI.",
    rab_file_url: "https://example.com/rab/rab_proyek_hendra.pdf",
    status: "shipping",
    created_at: "2026-11-27T08:30:00Z"
  },
  {
    id: "ord-002",
    order_number: "IAP-202611-002",
    customer_name: "Mandor Asep Sunandar",
    customer_phone: "6285265458819",
    delivery_location: "Kp. Cikole RT 02/05, Lembang",
    shipping_method: "armada",
    payment_method: "cod",
    items: [
      { product_id: "bata-ringan-hebel", product_name: "Bata Ringan Hebel AAC Standar Proyek (1 m³)", qty: 8, unit_price: 630000, line_total: 5040000 },
      { product_id: "semen-mu-mortar-40kg", product_name: "Semen Mortar Utama Perekat Hebel (40kg)", qty: 15, unit_price: 88000, line_total: 1320000 }
    ],
    subtotal: 6360000,
    discount: 200000,
    shipping_rate: 0,
    tax: 0,
    grand_total: 6160000,
    notes: "Truk masuk gang lebar 3.5 meter. Standby jam 13.00 WIB.",
    status: "confirmed",
    created_at: "2026-11-27T09:15:00Z"
  },
  {
    id: "ord-003",
    order_number: "IAP-202611-003",
    customer_name: "Ibu Maya (Villa Parahyangan)",
    customer_phone: "6281398765432",
    delivery_location: "Komplek Graha Puspa Blok D, Bandung Barat",
    shipping_method: "armada",
    payment_method: "cod",
    items: [
      { product_id: "sumur-bor-paket-lengkap", product_name: "Paket Sumur Bor Dalam Submersible 60m", qty: 1, unit_price: 18500000, line_total: 18500000 }
    ],
    subtotal: 18500000,
    discount: 750000,
    shipping_rate: 0,
    tax: 0,
    grand_total: 17750000,
    notes: "Survei titik geolistrik dilakukan hari Sabtu pagi.",
    status: "pending",
    created_at: "2026-11-27T11:00:00Z"
  }
];
