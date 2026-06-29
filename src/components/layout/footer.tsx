import { Leaf, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";
import { useAuthStore } from "@/lib/auth-store";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function Footer() {
  const { isAuthenticated, currentUser } = useAuthStore();

  const router = useRouter();

  const handleGuardedLink = (e: React.MouseEvent, href: string) => {
    if (!isAuthenticated || currentUser?.role !== "perusahaan") {
      e.preventDefault();
      toast.error("Akses Ditolak", { description: "Fitur ini hanya dapat diakses oleh pihak Perusahaan. Silakan login atau buat akun perusahaan terlebih dahulu" });
      router.push("/masuk");
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="h-1 bg-gradient-to-r from-green-500 via-emerald-400 to-teal-500" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* About */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                <Leaf className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">Tani<span className="text-[#216F71]">Karbon</span></span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Platform carbon trading yang menghubungkan perusahaan penghasil emisi karbon dengan petani dan pemilik lahan hijau di Indonesia.
            </p>
          </div>

          {/* Layanan */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Layanan</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/dashboard/perusahaan/marketplace" onClick={(e) => handleGuardedLink(e, "/dashboard/perusahaan/marketplace")} className="hover:text-green-400 transition-colors">Marketplace Karbon</Link></li>
              <li><Link href="/secure-admin/mrv" onClick={(e) => handleGuardedLink(e, "/secure-admin/mrv")} className="hover:text-green-400 transition-colors">Verifikasi MRV</Link></li>
              <li><Link href="/dashboard/perusahaan/sertifikat" onClick={(e) => handleGuardedLink(e, "/dashboard/perusahaan/sertifikat")} className="hover:text-green-400 transition-colors">Sertifikat Karbon</Link></li>
              <li><Link href="/dashboard/perusahaan/emisi" onClick={(e) => handleGuardedLink(e, "/dashboard/perusahaan/emisi")} className="hover:text-green-400 transition-colors">Kalkulator Emisi</Link></li>
            </ul>
          </div>

          {/* Bantuan */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Bantuan</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/#cara-kerja" className="hover:text-green-400 transition-colors">Cara Kerja</Link></li>
              <li><Link href="/faq" className="hover:text-green-400 transition-colors">FAQ</Link></li>
              <li><Link href="/syarat-ketentuan" className="hover:text-green-400 transition-colors">Syarat & Ketentuan</Link></li>
              <li><Link href="/kebijakan-privasi" className="hover:text-green-400 transition-colors">Kebijakan Privasi</Link></li>
            </ul>
          </div>

          {/* Kontak */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Kontak</h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-green-400" /> info@tanikarbon.id</li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-green-400" /> +62 858 0109 2007</li>
              <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-green-400 mt-0.5" /> Bogor, Indonesia</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-500">&copy; 2026 TaniKarbon. Semua hak dilindungi.</p>
            <p className="text-xs text-gray-500">Dibuat untuk masa depan yang lebih hijau 🌱</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
