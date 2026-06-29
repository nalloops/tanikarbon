"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Leaf, Menu, X, LogOut, LayoutDashboard, ChevronDown, Sprout, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useAuthStore } from "@/lib/auth-store";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, isAuthenticated, logout } = useAuthStore();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const dashboardLink = currentUser?.role === "petani" ? "/dashboard/petani" : currentUser?.role === "perusahaan" ? "/dashboard/perusahaan" : "/secure-admin";

  const navLinks = [
    { label: "Beranda", href: "/" },
    { label: "Tentang", href: "/#tentang" },
    { label: "Cara Kerja", href: "/#cara-kerja" },
    { label: "Marketplace", href: "/#marketplace" },
  ];

  const isDashboard = pathname.startsWith("/dashboard") || pathname.startsWith("/secure-admin");
  if (isDashboard) return null;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Tani<span className="text-[#216F71]">Karbon</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${pathname === link.href ? "text-green-700 bg-green-50" : "text-gray-600 hover:text-green-700 hover:bg-green-50/50"}`}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated && currentUser ? (
              <>
                <Link href={dashboardLink}>
                  <Button variant="outline" size="sm" className="gap-2 border-green-200 text-green-700 hover:bg-green-50">
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Button>
                </Link>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-50">
                  <div className="w-7 h-7 rounded-full bg-green-100 flex items-center justify-center text-xs font-semibold text-green-700">
                    {currentUser.name.charAt(0)}
                  </div>
                  <span className="text-sm font-medium text-gray-700 max-w-[120px] truncate">{currentUser.name}</span>
                </div>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="text-gray-500 hover:text-red-600">
                  <LogOut className="w-4 h-4" />
                </Button>
              </>
            ) : (
              <>
                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <Button size="sm" className="gap-1.5 bg-[#00A859] hover:bg-[#00A859]/90 text-white shadow-sm">
                      Daftar <ChevronDown className="w-3.5 h-3.5" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem onClick={() => router.push("/daftar/petani")} className="gap-2 cursor-pointer">
                      <Sprout className="w-4 h-4 text-green-600" /> Daftar sebagai Petani
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => router.push("/daftar/perusahaan")} className="gap-2 cursor-pointer">
                      <Building2 className="w-4 h-4 text-blue-600" /> Daftar sebagai Perusahaan
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Link href="/masuk">
                  <Button size="sm" className="bg-[#00A859] hover:bg-[#00A859]/90 text-white shadow-sm">
                    Masuk
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={
              <Button variant="ghost" size="icon" className="lg:hidden text-gray-700">
                <Menu className="w-6 h-6" />
              </Button>
            } />
            <SheetContent side="right" className="w-72 p-0">
              <SheetTitle className="sr-only">Menu Navigasi</SheetTitle>
              <div className="flex flex-col h-full">
                <div className="p-4 border-b flex items-center justify-between">
                  <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                      <Leaf className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-lg font-bold">Tani<span className="text-green-600">Karbon</span></span>
                  </Link>
                </div>
                <div className="flex-1 p-4 space-y-1">
                  {navLinks.map((link) => (
                    <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="block px-4 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-green-50 hover:text-green-700">
                      {link.label}
                    </Link>
                  ))}
                </div>
                <div className="p-4 border-t space-y-2">
                  {isAuthenticated && currentUser ? (
                    <>
                      <Link href={dashboardLink} onClick={() => setOpen(false)}>
                        <Button className="w-full gap-2 bg-green-600 hover:bg-green-700 text-white"><LayoutDashboard className="w-4 h-4" />Dashboard</Button>
                      </Link>
                      <Button variant="outline" className="w-full gap-2 text-red-600 border-red-200" onClick={() => { handleLogout(); setOpen(false); }}>
                        <LogOut className="w-4 h-4" />Keluar
                      </Button>
                    </>
                  ) : (
                    <>
                      <Link href="/daftar/petani" onClick={() => setOpen(false)}>
                        <Button variant="outline" className="w-full gap-2 mb-2 border-green-200 text-green-700"><Sprout className="w-4 h-4" />Daftar Petani</Button>
                      </Link>
                      <Link href="/daftar/perusahaan" onClick={() => setOpen(false)}>
                        <Button className="w-full gap-2 mb-2 bg-[#00A859] hover:bg-[#00A859]/90 text-white"><Building2 className="w-4 h-4" />Daftar Perusahaan</Button>
                      </Link>
                      <Link href="/masuk" onClick={() => setOpen(false)}>
                        <Button className="w-full bg-[#00A859] hover:bg-[#00A859]/90 text-white">Masuk</Button>
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
