"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { Leaf, LayoutDashboard, MapPin, Wallet, Award, User, LogOut, Menu, TreePine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useAuthStore } from "@/lib/auth-store";

const MENU = [
  { label: "Ringkasan", href: "/dashboard/petani", icon: LayoutDashboard },
  { label: "Lahan Saya", href: "/dashboard/petani/lahan", icon: MapPin },
  { label: "Penyerapan Karbon", href: "/dashboard/petani/karbon", icon: TreePine },
  { label: "Pendapatan", href: "/dashboard/petani/pendapatan", icon: Wallet },
  { label: "Sertifikat", href: "/dashboard/petani/sertifikat", icon: Award },
  { label: "Profil", href: "/dashboard/petani/profil", icon: User },
];

export default function PetaniDashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { currentUser, isAuthenticated, logout, _hasHydrated } = useAuthStore();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !_hasHydrated) return;
    if (!isAuthenticated || !currentUser) { router.push("/masuk"); return; }
    if (currentUser.role !== "petani") { router.push("/akses-ditolak"); return; }
    if (currentUser.status !== "verified") { router.push("/masuk"); return; }
    if (currentUser.first_login) { router.push("/ganti-password"); return; }
  }, [mounted, _hasHydrated, isAuthenticated, currentUser, router]);

  if (!mounted || !_hasHydrated) return null;
  if (!isAuthenticated || !currentUser || currentUser.role !== "petani") return null;

  const handleLogout = () => { logout(); router.push("/"); };

  const SidebarContent = ({ onNav }: { onNav?: () => void }) => (
    <div className="flex flex-col h-full">
      <div className="p-5 border-b border-gray-100">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
            <Leaf className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold text-gray-900">Tani<span className="text-green-600">Karbon</span></span>
        </Link>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {MENU.map((item) => {
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} onClick={onNav} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${active ? "bg-green-50 text-green-700" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`}>
              <item.icon className={`w-5 h-5 ${active ? "text-green-600" : "text-gray-400"}`} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-gray-100">
        <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 w-full transition-colors">
          <LogOut className="w-5 h-5" />Keluar
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-gray-100 shadow-sm">
        <SidebarContent />
      </aside>

      {/* Main content */}
      <div className="flex-1 lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-gray-100 px-4 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger render={
                <Button variant="ghost" size="icon" className="lg:hidden"><Menu className="w-5 h-5" /></Button>
              } />
              <SheetContent side="left" className="w-64 p-0">
                <SheetTitle className="sr-only">Menu Navigasi</SheetTitle>
                <SidebarContent onNav={() => setOpen(false)} />
              </SheetContent>
            </Sheet>
            <h1 className="text-lg font-semibold text-gray-900">Dashboard Petani</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-sm font-semibold text-green-700">
              {currentUser.name.charAt(0)}
            </div>
            <span className="text-sm font-medium text-gray-700 hidden sm:block">{currentUser.name}</span>
          </div>
        </header>
        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
