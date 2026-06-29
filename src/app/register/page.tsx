import Link from 'next/link';
import { Sprout, Building, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function RegisterPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 bg-gray-50 py-12">
      <div className="max-w-4xl w-full space-y-8 animate-fade-in">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Bergabung Bersama Kami</h1>
          <p className="mt-4 text-lg text-gray-600">Pilih jenis akun yang sesuai dengan kebutuhan Anda</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {/* Card Petani */}
          <Link href="/register/petani" className="group">
            <Card className="h-full border-2 border-transparent hover:border-green-500 transition-all cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-1">
              <CardHeader>
                <div className="h-14 w-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Sprout className="h-7 w-7" />
                </div>
                <CardTitle className="text-2xl group-hover:text-green-600 transition-colors">Petani / Pemilik Lahan</CardTitle>
                <CardDescription className="text-base">
                  Daftarkan lahan Anda, hasilkan kredit karbon, dan dapatkan penghasilan tambahan dengan menjaga kelestarian lingkungan.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-green-600 font-medium">
                  Daftar sebagai Petani <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          </Link>

          {/* Card Perusahaan */}
          <Link href="/register/perusahaan" className="group">
            <Card className="h-full border-2 border-transparent hover:border-indigo-500 transition-all cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-1">
              <CardHeader>
                <div className="h-14 w-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Building className="h-7 w-7" />
                </div>
                <CardTitle className="text-2xl group-hover:text-indigo-600 transition-colors">Perusahaan</CardTitle>
                <CardDescription className="text-base">
                  Beli kredit karbon terverifikasi, capai target Net-Zero Emission, dan tingkatkan skor ESG perusahaan Anda secara transparan.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-indigo-600 font-medium">
                  Daftar sebagai Perusahaan <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        <div className="text-center mt-8 text-gray-600">
          Sudah punya akun?{' '}
          <Link href="/login" className="font-medium text-green-600 hover:underline">
            Masuk di sini
          </Link>
        </div>
      </div>
    </div>
  );
}
