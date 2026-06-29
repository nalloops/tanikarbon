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
      <body className="min-h-screen antialiased">
        <DataInitializer />
        {children}
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
