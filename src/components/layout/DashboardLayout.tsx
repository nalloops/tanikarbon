'use client';

import { ReactNode, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Leaf, LayoutDashboard, User, LogOut, Settings, BarChart3, ShieldCheck, Calculator, Activity, Wallet, FileText, Award, CheckSquare, Banknote, Menu } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Role } from '@/types';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();
  const [isMounted, setIsMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const getLinks = (role?: Role) => {
    switch (role) {
      case 'petani':
        return [
          { href: '/dashboard/petani', label: 'Keuangan & Escrow', icon: Wallet },
          { href: '/dashboard/petani/lahan', label: 'Data Lahan', icon: Leaf },
          { href: '/dashboard/petani/mrv', label: 'Monitoring MRV', icon: Activity },
        ];
      case 'perusahaan':
        return [
          { href: '/dashboard/perusahaan', label: 'Ringkasan & AI', icon: LayoutDashboard },
          { href: '/marketplace', label: 'Beli Karbon', icon: Leaf },
          { href: '/dashboard/perusahaan/sertifikat', label: 'Sertifikat Karbon', icon: Award },
          { href: '/dashboard/perusahaan/esg-report', label: 'Laporan ESG', icon: FileText },
          { href: '/dashboard/perusahaan/kalkulator', label: 'Kalkulator Emisi', icon: Calculator },
          { href: '/dashboard/perusahaan/transaksi', label: 'Riwayat Transaksi', icon: BarChart3 },
        ];
      case 'admin':
        return [
          { href: '/secure-admin', label: 'Dashboard Admin', icon: LayoutDashboard },
          { href: '/secure-admin/verifikasi', label: 'Verifikasi User', icon: ShieldCheck },
          { href: '/secure-admin/lahan', label: 'Antrian Lahan', icon: CheckSquare },
          { href: '/secure-admin/klaim-sertifikat', label: 'Klaim Sertifikat', icon: Award },
          { href: '/secure-admin/escrow', label: 'Manajemen Escrow', icon: Banknote },
          { href: '/secure-admin/pengaturan', label: 'Pengaturan', icon: Settings },
        ];
      default:
        return [];
    }
  };

  const links = getLinks(user?.role);

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          <p className="text-gray-500 font-medium animate-pulse">Memuat Sesi...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-gray-200 flex-shrink-0 flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <Link href="/" className="flex items-center gap-2">
            <Leaf className="h-6 w-6 text-green-600" />
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              Tani<span className="text-green-600">Karbon</span>
            </span>
          </Link>
        </div>
        <nav className="flex-1 py-6 px-4 space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                  isActive 
                    ? 'bg-green-50 text-green-700 font-medium' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <Icon className="h-5 w-5" />
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold">
              {user?.name.charAt(0).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
              <p className="text-xs text-gray-500 capitalize truncate">{user?.role}</p>
            </div>
          </div>
          <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50" onClick={logout}>
            <LogOut className="mr-2 h-4 w-4" />
            Keluar
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="-ml-2">
                  <Menu className="h-6 w-6 text-gray-700" />
                  <span className="sr-only">Buka Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 p-0 flex flex-col">
                <SheetTitle className="sr-only">Menu Navigasi</SheetTitle>
                <SheetDescription className="sr-only">Menu navigasi Dasbor</SheetDescription>
                
                <div className="h-16 flex items-center px-6 border-b border-gray-200">
                  <Link href="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                    <Leaf className="h-6 w-6 text-green-600" />
                    <span className="text-xl font-bold text-gray-900 tracking-tight">
                      Tani<span className="text-green-600">Karbon</span>
                    </span>
                  </Link>
                </div>
                
                <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
                  {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center gap-3 px-3 py-3 rounded-md transition-colors ${
                          isActive 
                            ? 'bg-green-50 text-green-700 font-medium' 
                            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>
                
                <div className="p-4 border-t border-gray-200 bg-gray-50">
                  <div className="flex items-center gap-3 mb-4 px-2">
                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold">
                      {user?.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
                      <p className="text-xs text-gray-500 capitalize truncate">{user?.role}</p>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50" onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Keluar
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
            
            <Link href="/" className="flex items-center gap-2">
              <Leaf className="h-6 w-6 text-green-600" />
              <span className="text-xl font-bold text-gray-900 tracking-tight">
                Tani<span className="text-green-600">Karbon</span>
              </span>
            </Link>
          </div>
          
          <Button variant="ghost" size="icon" onClick={logout}>
            <LogOut className="h-5 w-5 text-gray-600" />
          </Button>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
