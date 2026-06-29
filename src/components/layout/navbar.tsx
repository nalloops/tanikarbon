'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/useAuthStore';

export default function Navbar() {
  const pathname = usePathname();
  const { isAuthenticated, user, logout } = useAuthStore();

  // Jangan tampilkan navbar di halaman dashboard atau admin
  if (pathname.startsWith('/dashboard') || pathname.startsWith('/secure-admin')) {
    return null;
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Leaf className="h-6 w-6 text-green-600" />
          <span className="text-xl font-bold text-gray-900 tracking-tight">
            Tani<span className="text-green-600">Karbon</span>
          </span>
        </Link>
        
        <div className="hidden md:flex gap-6">
          <Link href="/#cara-kerja" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">Cara Kerja</Link>
          <Link href="/#manfaat" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">Manfaat</Link>
          <Link href="/marketplace" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">Marketplace</Link>
        </div>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700 hidden sm:inline-block">Halo, {user?.name}</span>
              {user?.role === 'admin' ? (
                <Link href="/secure-admin">
                  <Button variant="outline" size="sm">Dashboard Admin</Button>
                </Link>
              ) : (
                <Link href={`/dashboard/${user?.role === 'petani' ? 'petani' : 'perusahaan'}`}>
                  <Button variant="outline" size="sm">Dashboard</Button>
                </Link>
              )}
              <Button onClick={logout} variant="ghost" size="sm">Keluar</Button>
            </div>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm">Masuk</Button>
              </Link>
              <Link href="/register">
                <Button size="sm" className="bg-green-600 hover:bg-green-700">Daftar Sekarang</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
