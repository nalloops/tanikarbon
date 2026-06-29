"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { Leaf, LayoutDashboard, UserCheck, Users, Receipt, ClipboardCheck, Award, ShieldAlert, FileText, LogOut, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useAuthStore } from "@/lib/auth-store";

const MENU = [
  { label: "Ringkasan", href: "/secure-admin", icon: LayoutDashboard },
  { label: "Verifikasi", href: "/secure-admin/verifikasi", icon: UserCheck },
  { label: "Manajemen User", href: "/secure-admin/users", icon: Users },
  { label: "Transaksi", href: "/secure-admin/transaksi", icon: Receipt },
  { label: "MRV", href: "/secure-admin/mrv", icon: ClipboardCheck },
  { label: "Sertifikat", href: "/secure-admin/sertifikat", icon: Award },
  { label: "Risk Monitor", href: "/secure-admin/risk", icon: ShieldAlert },
  { label: "Audit Log", href: "/secure-admin/audit", icon: FileText },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { currentUser, isAuthenticated, logout, _hasHydrated } = useAuthStore();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (!mounted || !_hasHydrated) return;
    if (!isAuthenticated || !currentUser) { router.push("/masuk"); return; }
    if (currentUser.role !== "admin") { router.push("/akses-ditolak"); return; }
  }, [mounted, _hasHydrated, isAuthenticated, currentUser, router]);

  if (!mounted || !_hasHydrated) return null;
  if (!isAuthenticated || !currentUser || currentUser.role !== "admin") return null;

  const handleLogout = () => { logout(); router.push("/"); };

  const SidebarContent = ({ onNav }: { onNav?: () => void }) => (
    <div className="flex flex-col h-full bg-slate-900 text-white">
      <div className="p-5 border-b border-slate-700">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center"><Leaf className="w-4 h-4 text-white" /></div>
          <span className="text-lg font-bold">Tani<span className="text-green-400">Karbon</span></span>
        </Link>
        <Badge className="mt-2 bg-red-500/20 text-red-300 border-red-500/30 text-xs">Admin Panel</Badge>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {MENU.map((item) => {
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} onClick={onNav} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${active ? "bg-slate-700 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"}`}>
              <item.icon className={`w-5 h-5 ${active ? "text-green-400" : ""}`} />{item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-slate-700"><button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-slate-800 w-full"><LogOut className="w-5 h-5" />Keluar</button></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0"><SidebarContent /></aside>
      <div className="flex-1 lg:pl-64">
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-gray-100 px-4 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger render={
                <Button variant="ghost" size="icon" className="lg:hidden"><Menu className="w-5 h-5" /></Button>
              } />
              <SheetContent side="left" className="w-64 p-0"><SheetTitle className="sr-only">Menu Admin</SheetTitle><SidebarContent onNav={() => setOpen(false)} /></SheetContent>
            </Sheet>
            <h1 className="text-lg font-semibold text-gray-900">Admin Panel</h1>
            <Badge className="bg-red-100 text-red-700 border-red-200 text-xs">Restricted</Badge>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-sm font-semibold text-white">A</div>
            <span className="text-sm font-medium text-gray-700 hidden sm:block">{currentUser.name}</span>
          </div>
        </header>
        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
