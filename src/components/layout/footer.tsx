'use client';

import { Leaf } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();

  // Jangan tampilkan footer di halaman dashboard atau admin
  if (pathname.startsWith('/dashboard') || pathname.startsWith('/secure-admin')) {
    return null;
  }

  return (
    <footer className="w-full border-t bg-gray-50 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <Leaf className="h-6 w-6 text-green-600" />
              <span className="text-xl font-bold text-gray-900 tracking-tight">
                Tani<span className="text-green-600">Karbon</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 max-w-sm">
              Platform carbon trading terdepan yang menghubungkan perusahaan dengan petani lokal untuk mewujudkan masa depan yang lebih hijau dan berkelanjutan.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-gray-900">Perusahaan</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>Tentang Kami</li>
              <li>Karir</li>
              <li>Hubungi Kami</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-gray-900">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>Syarat & Ketentuan</li>
              <li>Kebijakan Privasi</li>
              <li>Keamanan</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} TaniKarbon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
