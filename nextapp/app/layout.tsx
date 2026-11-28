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
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="https://cdn.tailwindcss.com"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              tailwind.config = {
                theme: {
                  extend: {
                    fontFamily: {
                      /* Inter – body, UI labels, micro-copy */
                      sans: ['"Inter"', '"SF Pro Text"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
                      /* Satoshi – heading, display, wordmarks */
                      heading: ['"Satoshi"', '"SF Pro Display"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
                      display: ['"Satoshi"', '"SF Pro Display"', 'sans-serif'],
                    },
                    colors: {
                      /* Palet Standar Resmi Uxintace */
                      espresso: {
                        DEFAULT: '#291C0E',
                        light: '#423120',
                        dark: '#1b1208',
                      },
                      chestnut: {
                        DEFAULT: '#6E473B',
                        hover: '#58372d',
                        dark: '#3f251c',
                        light: '#865b4e',
                        subtle: '#f4ede9',
                      },
                      taupe: {
                        DEFAULT: '#A78D78',
                        light: '#cfbeaf',
                        subtle: '#eee7e0',
                        border: '#BEB5A9',
                      },
                      sand: {
                        DEFAULT: '#BEB5A9',
                        light: '#ded8cf',
                        subtle: '#f3efe9',
                        border: '#BEB5A9',
                      },
                      cream: {
                        DEFAULT: '#E1D4C2',
                        light: '#f5eee3',
                        subtle: '#fbf8f3',
                      },
                      /* Pemetaan Utilitas Klasik agar seluruh komponen beradaptasi */
                      forest: {
                        DEFAULT: '#6E473B',
                        hover: '#58372d',
                        dark: '#291C0E',
                        light: '#865b4e',
                        subtle: '#f4ede9',
                      },
                      sage: {
                        DEFAULT: '#A78D78',
                        light: '#f1ece4',
                        subtle: '#f9f6f1',
                        border: '#BEB5A9',
                      },
                      earth: {
                        DEFAULT: '#6E473B',
                        light: '#A78D78',
                        subtle: '#E1D4C2',
                      },
                      canvas: '#E1D4C2',
                      card: '#ffffff',
                    },
                    boxShadow: {
                      apple: '0 14px 36px -6px rgba(41, 28, 14, 0.14), 0 6px 16px -3px rgba(41, 28, 14, 0.09), 0 1px 3px 0 rgba(41, 28, 14, 0.07)',
                      'apple-hover': '0 24px 52px -8px rgba(41, 28, 14, 0.20), 0 10px 24px -4px rgba(41, 28, 14, 0.12), 0 2px 6px 0 rgba(41, 28, 14, 0.08)',
                      'apple-floating': '0 22px 54px -10px rgba(41, 28, 14, 0.22), 0 10px 22px -4px rgba(41, 28, 14, 0.12), 0 2px 6px 0 rgba(41, 28, 14, 0.08)',
                      'apple-pill': '0 8px 22px -4px rgba(41, 28, 14, 0.14), 0 3px 8px -2px rgba(41, 28, 14, 0.08)',
                    },
                    borderRadius: {
                      '2xl': '1.25rem',
                      '3xl': '1.75rem',
                      '4xl': '2.25rem',
                    },
                    letterSpacing: {
                      tighter: '-0.03em',
                      tight: '-0.02em',
                      snug: '-0.015em',
                      normal: '-0.011em',
                    },
                    fontSize: {
                      'display-xl': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '800' }],
                      'display-lg': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.08', letterSpacing: '-0.028em', fontWeight: '800' }],
                      'display-md': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.1', letterSpacing: '-0.025em', fontWeight: '700' }],
                    },
                  }
                }
              }
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans antialiased text-[#291C0E] text-[15px] leading-relaxed">
        {children}
      </body>
    </html>
  );
}
