import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PT. IAP Admin Control Center | Manajemen Material & Order",
  description: "Dashboard Internal PT IHSAN ABDUL PATAH untuk kontrol harga material bangunan, stok depo, dan manajemen order proyek.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <meta name="theme-color" content="#291C0E" />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,800,900&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body className="min-h-screen antialiased bg-white text-[#291C0E]">
        {children}
      </body>
    </html>
  );
}
