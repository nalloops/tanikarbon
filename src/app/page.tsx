'use client';

import Link from 'next/link';
import { ArrowRight, Leaf, ShieldCheck, TrendingUp, Users, Map, Sprout, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function LandingPage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-green-50/50 pt-24 pb-32">
        <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent to-white"></div>
        <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
          <div className="mx-auto max-w-3xl space-y-8 animate-fade-in">
            <div className="inline-flex items-center rounded-full border border-green-200 bg-green-50 px-3 py-1 text-sm font-medium text-green-800">
              <span className="flex h-2 w-2 rounded-full bg-green-600 mr-2"></span>
              Platform Perdagangan Karbon Terpercaya di Indonesia
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
              Ubah Lahan Hijau Menjadi <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-400">Aset Karbon</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-gray-600 md:text-xl leading-relaxed">
              TaniKarbon menghubungkan perusahaan yang ingin mencapai target Net-Zero dengan petani lokal yang menjaga kelestarian bumi.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/register">
                <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg bg-green-600 hover:bg-green-700 shadow-lg shadow-green-600/20">
                  Mulai Sekarang <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/marketplace">
                <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg border-2">
                  Jelajahi Marketplace
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full py-12 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-100">
            <div className="space-y-2">
              <h3 className="text-3xl font-bold text-gray-900">50K+</h3>
              <p className="text-sm text-gray-500 font-medium">Hektar Lahan Terverifikasi</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-3xl font-bold text-gray-900">120+</h3>
              <p className="text-sm text-gray-500 font-medium">Perusahaan Mitra</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-3xl font-bold text-gray-900">1M+</h3>
              <p className="text-sm text-gray-500 font-medium">Ton CO2e Diperdagangkan</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-3xl font-bold text-gray-900">Rp 150M+</h3>
              <p className="text-sm text-gray-500 font-medium">Pendapatan Petani</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cara Kerja Section */}
      <section id="cara-kerja" className="w-full py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Bagaimana Cara Kerjanya?</h2>
            <p className="mt-4 text-lg text-gray-600">Proses end-to-end yang transparan, mudah, dan terverifikasi secara ilmiah.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-none shadow-md bg-white">
              <CardContent className="pt-8 text-center space-y-4">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <Map className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">1. Pendaftaran & Verifikasi</h3>
                <p className="text-gray-600 leading-relaxed">
                  Petani mendaftarkan lahan, kemudian tim ahli kami (MRV) akan memverifikasi potensi penyerapan karbon secara ilmiah.
                </p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-md bg-white">
              <CardContent className="pt-8 text-center space-y-4">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                  <ShieldCheck className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">2. Tokenisasi Karbon</h3>
                <p className="text-gray-600 leading-relaxed">
                  Lahan yang lolos akan dikonversi menjadi Kredit Karbon (tCO2e) yang siap diperdagangkan di marketplace kami.
                </p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-md bg-white">
              <CardContent className="pt-8 text-center space-y-4">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-100">
                  <TrendingUp className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">3. Transaksi & Sertifikasi</h3>
                <p className="text-gray-600 leading-relaxed">
                  Perusahaan membeli kredit karbon, dana disalurkan ke petani, dan perusahaan mendapatkan sertifikat ESG resmi.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Manfaat Section */}
      <section id="manfaat" className="w-full py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Dua Sisi, Satu Tujuan: Bumi yang Lebih Baik</h2>
                <p className="mt-4 text-lg text-gray-600">Platform kami dirancang untuk memberikan keuntungan maksimal bagi pahlawan lingkungan dan perusahaan berkelanjutan.</p>
              </div>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
                      <Sprout className="h-5 w-5 text-green-600" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900">Untuk Petani & Pemilik Lahan</h4>
                    <p className="mt-2 text-gray-600">Dapatkan sumber pendapatan baru (pasif) dari lahan Anda dengan cara melestarikan tanaman tanpa perlu menebang pohon.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100">
                      <Building className="h-5 w-5 text-indigo-600" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900">Untuk Perusahaan</h4>
                    <p className="mt-2 text-gray-600">Capai target Net-Zero Emission perusahaan Anda dengan membeli offset karbon yang transparan, terverifikasi, dan berdampak sosial langsung.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1200&auto=format&fit=crop" 
                alt="Petani hijau" 
                className="w-full h-full object-cover aspect-square md:aspect-auto md:h-[600px] hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 p-8 z-20 text-white">
                <h3 className="text-2xl font-bold mb-2">Pahlawan Iklim Lokal</h3>
                <p className="text-white/80">Bergabunglah dengan ribuan petani yang telah mengubah cara mereka merawat bumi.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-24 bg-green-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-20">
          <Leaf className="h-96 w-96 text-green-400 rotate-45" />
        </div>
        <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold sm:text-5xl mb-6">Siap Menjadi Bagian dari Solusi Iklim?</h2>
          <p className="mx-auto max-w-2xl text-xl text-green-100 mb-10">
            Daftar sekarang dan mulailah perjalanan Anda dalam ekonomi hijau bersama TaniKarbon.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register/petani">
              <Button size="lg" className="h-14 px-8 text-lg bg-white text-green-900 hover:bg-gray-100">
                Daftar Sebagai Petani
              </Button>
            </Link>
            <Link href="/register/perusahaan">
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white text-white hover:bg-green-800">
                Daftar Sebagai Perusahaan
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
