"use client";

import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Leaf, Shield, BarChart3, Users, Factory, TreePine, Award, ArrowRight, CheckCircle2, Sprout, Globe, HandCoins, TrendingUp, MapPin, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useDataStore } from "@/lib/data-store";
import { formatRupiah, formatCO2, formatArea } from "@/lib/utils";

export default function LandingPage() {
  const { lands } = useDataStore();
  const verifiedLands = lands.filter((l) => l.verification_status === "verified").slice(0, 3);

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* ===== HERO ===== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/5 animate-float" />
          <div className="absolute top-1/3 -left-20 w-72 h-72 rounded-full bg-white/5 animate-float" style={{ animationDelay: "2s" }} />
          <div className="absolute bottom-20 right-1/4 w-48 h-48 rounded-full bg-white/5 animate-float" style={{ animationDelay: "4s" }} />
          <div className="absolute top-20 right-1/3 w-24 h-24 rounded-full bg-green-400/20 animate-float" style={{ animationDelay: "1s" }} />
          <div className="absolute bottom-40 left-1/4 w-32 h-32 rounded-full bg-emerald-300/10 animate-float" style={{ animationDelay: "3s" }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
          <div className="max-w-3xl">
            <Badge className="mb-6 bg-white/15 text-white border-white/20 text-sm px-4 py-1.5 backdrop-blur-sm">
              🌱 Platform Carbon Trading #1 Indonesia
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Hubungkan Emisi dengan{" "}
              <span className="text-green-200">Solusi Hijau</span>
            </h1>
            <p className="text-lg sm:text-xl text-green-100/90 mb-10 leading-relaxed max-w-2xl">
              TaniKarbon menghubungkan perusahaan penghasil emisi karbon dengan petani dan pemilik lahan hijau. Wujudkan target net-zero sambil memberdayakan petani Indonesia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/daftar/petani">
                <Button size="lg" className="bg-white text-green-700 hover:bg-green-50 shadow-xl text-base px-8 h-12 w-full sm:w-auto font-semibold">
                  Daftar Sekarang <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/masuk">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 text-base px-8 h-12 w-full sm:w-auto font-semibold">
                  Masuk
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl">
            {[
              { value: "500+", label: "Petani Terdaftar" },
              { value: "120+", label: "Perusahaan Mitra" },
              { value: "50.000+", label: "tCO₂e Terserap" },
            ].map((s) => (
              <div key={s.label} className="text-center sm:text-left">
                <div className="text-2xl sm:text-3xl font-bold text-white">{s.value}</div>
                <div className="text-xs sm:text-sm text-green-200/80">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TENTANG ===== */}
      <section id="tentang" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge className="mb-4 bg-green-50 text-green-700 border-green-200">Tentang Platform</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Solusi Karbon Terintegrasi</h2>
            <p className="text-gray-500 text-lg">Ekosistem lengkap untuk perdagangan kredit karbon yang transparan, terverifikasi, dan berdampak nyata.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {[
              { icon: ShoppingCart, title: "Marketplace Karbon", desc: "Platform jual-beli kredit karbon yang menghubungkan petani dengan perusahaan secara langsung dan transparan.", color: "green" },
              { icon: Shield, title: "Verifikasi MRV", desc: "Sistem Monitoring, Reporting, dan Verification untuk memastikan setiap kredit karbon terukur dan valid.", color: "blue" },
              { icon: BarChart3, title: "Transparansi Data", desc: "Dashboard real-time dengan data emisi, penyerapan karbon, dan riwayat transaksi yang dapat diaudit.", color: "purple" },
            ].map((item) => (
              <Card key={item.title} className="group hover:shadow-xl transition-all duration-300 border-gray-100 hover:border-green-200 overflow-hidden">
                <CardContent className="p-8">
                  <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center ${item.color === "green" ? "bg-green-100 text-green-600" : item.color === "blue" ? "bg-blue-100 text-blue-600" : "bg-purple-100 text-purple-600"} group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CARA KERJA ===== */}
      <section id="cara-kerja" className="py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge className="mb-4 bg-green-50 text-green-700 border-green-200">Cara Kerja</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Lima Langkah Mudah</h2>
            <p className="text-gray-500 text-lg">Proses yang sederhana, transparan, dan terverifikasi dari pendaftaran hingga sertifikasi.</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-0">
            {[
              { step: 1, icon: Users, title: "Daftar Akun", desc: "Petani atau perusahaan mendaftarkan akun dengan data dan dokumen yang diperlukan." },
              { step: 2, icon: Shield, title: "Verifikasi Admin", desc: "Tim admin memverifikasi data dan dokumen. Setelah disetujui, kredensial login dikirim via email." },
              { step: 3, icon: Leaf, title: "Hitung Karbon", desc: "Estimasi penyerapan karbon lahan petani dihitung berdasarkan luas, komoditas, dan metode pertanian." },
              { step: 4, icon: HandCoins, title: "Transaksi Karbon", desc: "Perusahaan membeli kredit karbon dari marketplace. Dana masuk ke escrow hingga verifikasi selesai." },
              { step: 5, icon: Award, title: "Monitoring & Sertifikat", desc: "Proses MRV berjalan kontinu. Sertifikat karbon diterbitkan setelah verifikasi berhasil." },
            ].map((item, idx) => (
              <div key={item.step} className="relative flex gap-6 pb-12 last:pb-0">
                {/* Timeline line */}
                {idx < 4 && <div className="absolute top-14 left-[27px] w-0.5 h-[calc(100%-3rem)] bg-gradient-to-b from-green-300 to-green-100" />}
                {/* Step circle */}
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-200 z-10">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                {/* Content */}
                <div className="flex-1 pt-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-bold text-green-600 bg-green-50 px-2.5 py-0.5 rounded-full">Langkah {item.step}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MANFAAT ===== */}
      <section id="manfaat" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Petani */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center"><Sprout className="w-5 h-5 text-green-600" /></div>
                <h2 className="text-2xl font-bold text-gray-900">Manfaat untuk Petani</h2>
              </div>
              <div className="space-y-4">
                {[
                  { title: "Penghasilan Tambahan", desc: "Dapatkan pendapatan dari penjualan kredit karbon tanpa mengubah praktik pertanian Anda." },
                  { title: "Akses Pasar Global", desc: "Terhubung langsung dengan perusahaan nasional dan internasional yang membutuhkan offset karbon." },
                  { title: "Pendampingan Teknis", desc: "Bantuan teknis untuk mengoptimalkan penyerapan karbon di lahan Anda." },
                  { title: "Sertifikasi Lahan", desc: "Lahan Anda tersertifikasi secara resmi sebagai penyerap karbon yang terverifikasi." },
                ].map((b) => (
                  <div key={b.title} className="flex gap-3 p-4 rounded-xl hover:bg-green-50/50 transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm">{b.title}</h4>
                      <p className="text-sm text-gray-500 mt-0.5">{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Perusahaan */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center"><Factory className="w-5 h-5 text-blue-600" /></div>
                <h2 className="text-2xl font-bold text-gray-900">Manfaat untuk Perusahaan</h2>
              </div>
              <div className="space-y-4">
                {[
                  { title: "Offset Emisi Karbon", desc: "Kompensasi jejak karbon perusahaan dengan kredit karbon terverifikasi dari petani lokal." },
                  { title: "ESG Compliance", desc: "Penuhi standar ESG dan regulasi karbon dengan laporan yang transparan dan teraudit." },
                  { title: "Transparansi Penuh", desc: "Lacak setiap kredit karbon dari sumber hingga sertifikat dengan data yang terverifikasi." },
                  { title: "Dampak Sosial Nyata", desc: "Kontribusi langsung untuk kesejahteraan petani dan pelestarian lingkungan Indonesia." },
                ].map((b) => (
                  <div key={b.title} className="flex gap-3 p-4 rounded-xl hover:bg-blue-50/50 transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm">{b.title}</h4>
                      <p className="text-sm text-gray-500 mt-0.5">{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PREVIEW MARKETPLACE ===== */}
      <section id="marketplace" className="py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge className="mb-4 bg-green-50 text-green-700 border-green-200">Marketplace</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Kredit Karbon Tersedia</h2>
            <p className="text-gray-500 text-lg">Temukan lahan terverifikasi dan beli kredit karbon untuk mengoffset emisi perusahaan Anda.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {verifiedLands.map((land) => (
              <Card key={land.id} className="group hover:shadow-xl transition-all duration-300 border-gray-100 hover:border-green-200 overflow-hidden">
                {/* Green top accent */}
                <div className="h-2 bg-gradient-to-r from-green-400 to-emerald-500" />
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg">{land.name}</h3>
                      <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                        <MapPin className="w-3.5 h-3.5" />{land.location}
                      </div>
                    </div>
                    <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 text-xs">Terverifikasi</Badge>
                  </div>
                  <div className="space-y-3 mb-5">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Komoditas</span>
                      <span className="font-medium text-gray-900">{land.commodity}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Luas</span>
                      <span className="font-medium text-gray-900">{formatArea(land.area)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Karbon Tersedia</span>
                      <span className="font-medium text-green-700">{formatCO2(land.carbon_estimation)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Harga</span>
                      <span className="font-medium text-gray-900">{formatRupiah(land.price_per_tco2e)}/tCO₂e</span>
                    </div>
                  </div>
                  {/* Score bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-500">Skor Keberlanjutan</span>
                      <span className="font-semibold text-green-700">{land.sustainability_score}/10</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full transition-all" style={{ width: `${land.sustainability_score * 10}%` }} />
                    </div>
                  </div>
                  <Link href="/masuk">
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white text-sm">
                      Lihat Detail
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/masuk">
              <Button variant="outline" size="lg" className="border-green-200 text-green-700 hover:bg-green-50">
                Lihat Semua Marketplace <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5" />
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-white/5" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Mulai Perjalanan Karbon Anda</h2>
          <p className="text-lg text-green-100 mb-10 max-w-xl mx-auto">
            Bergabunglah dengan ratusan petani dan perusahaan yang telah berkontribusi untuk masa depan yang lebih hijau.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/daftar/petani">
              <Button size="lg" className="bg-white text-green-700 hover:bg-green-50 shadow-xl px-8 h-12 w-full sm:w-auto font-semibold">
                <Sprout className="w-5 h-5 mr-2" />Daftar sebagai Petani
              </Button>
            </Link>
            <Link href="/daftar/perusahaan">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8 h-12 w-full sm:w-auto font-semibold">
                <Factory className="w-5 h-5 mr-2" />Daftar sebagai Perusahaan
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
