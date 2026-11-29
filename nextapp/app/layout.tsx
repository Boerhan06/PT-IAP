import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PT IHSAN ABDUL PATAH (PT. IAP) : Perdagangan Umum & Material Bangunan Lembang Bandung",
  description: "Perusahaan Perdagangan Umum dan Jasa dengan Harga Murah, Mudah, dan Kualitas Terpercaya. Pengadaan Besi Beton Full SNI, Semen Padang, Holcim, Pasir Truk Bak Kayu, Baja Ringan, Bata Hebel, Granit 60x60, dan Jasa Pengeboran Sumur Lembang, Bandung Barat.",
  keywords: [
    "pt ihsan abdul patah",
    "pt iap",
    "jual besi beton bandung",
    "toko material lembang bandung barat",
    "harga semen padang lembang",
    "semen tiga roda bandung",
    "pasir pasang truk bandung",
    "baja ringan c75 murah",
    "bata merah bakar lembang",
    "jasa pengeboran sumur air lembang",
    "distributor bahan bangunan bandung barat"
  ],
  openGraph: {
    title: "PT IHSAN ABDUL PATAH (PT. IAP) : Harga Murah, Mudah, dan Kualitas Terpercaya",
    description: "Pusat Pengadaan Material Bangunan & Jasa Profesional Terlengkap di Lembang Bandung Barat.",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <meta name="theme-color" content="#291C0E" />
        {/* Satoshi dari Fontshare – geometric sans terbaik untuk Apple-style UI */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,600,700,800,900&display=swap"
          rel="stylesheet"
        />
        {/* Inter dari Google Fonts – body text tertajam */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,300..800;1,14..32,300..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans antialiased text-[#291C0E] text-[15px] leading-relaxed">
        {children}
      </body>
    </html>
  );
}
