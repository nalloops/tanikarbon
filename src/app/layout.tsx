import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { DataInitializer } from "@/components/data-initializer";

export const metadata: Metadata = {
  title: "TaniKarbon - Platform Carbon Trading Indonesia",
  description: "Platform carbon trading yang menghubungkan perusahaan penghasil emisi karbon dengan petani dan pemilik lahan hijau di Indonesia. Solusi keberlanjutan untuk masa depan yang lebih hijau.",
  keywords: ["carbon trading", "karbon", "petani", "emisi", "keberlanjutan", "net-zero", "Indonesia"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#16a34a" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🌱</text></svg>" />
      </head>
      <body className="min-h-screen antialiased">
        <DataInitializer />
        {children}
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
