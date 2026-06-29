'use client';

import { Building2, ArrowRight, ShieldCheck, Target, TreePine, Sparkles, MapPin, BarChart3, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuthStore } from '@/store/useAuthStore';
import { useDataStore } from '@/store/useDataStore';
import { ErrorBoundary } from '@/components/ui/error-boundary';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function PerusahaanDashboardPage() {
  const { user } = useAuthStore();
  const { companies, transactions, lands } = useDataStore();
  const router = useRouter();

  const companyData = companies?.find(c => c?.user_id === user?.id);
  
  const myTransactions = transactions?.filter(tx => tx?.company_id === user?.id) || [];
  const completedTx = myTransactions?.filter(tx => tx?.status === 'selesai') || [];

  const totalOffset = completedTx?.reduce((acc, curr) => acc + (curr?.carbon_volume || 0), 0) || 0;
  const targetEmission = companyData?.baseline_emission || 1000;
  const currentEmission = 800;
  const defisitEmisi = Math.max(0, currentEmission - totalOffset);
  const offsetPercentage = Math.min(100, Math.round((totalOffset / currentEmission) * 100)) || 0;

  const aiRecommendations = lands
    ?.filter(l => l?.verification_status === 'terverifikasi')
    ?.sort((a, b) => (b?.sustainability_score || 0) - (a?.sustainability_score || 0))
    ?.slice(0, 2) || [];

  const dummyAI = [
    { id: 'ai-1', name: 'Gambut Restorasi Kalteng', location: 'Palangkaraya', area: 50, carbon_estimation: 1500, price_per_tco2e: 200000, sustainability_score: 98, commodity: 'Konservasi' },
    { id: 'ai-2', name: 'Agroforestri Bali', location: 'Gianyar', area: 3.5, carbon_estimation: 180, price_per_tco2e: 175000, sustainability_score: 96, commodity: 'Bambu' }
  ];

  const displayRecs = aiRecommendations.length > 0 ? aiRecommendations : dummyAI;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Ringkasan & AI ESG</h1>
          <p className="text-gray-500">Pantau portofolio kredit karbon dan dapatkan rekomendasi keberlanjutan berbasis AI.</p>
        </div>
        <Link href="/dashboard/perusahaan/kalkulator">
          <Button className="bg-gray-900 hover:bg-gray-800 text-white">
            <Target className="mr-2 h-4 w-4" /> Hitung Ulang Emisi
          </Button>
        </Link>
      </div>

      <ErrorBoundary>
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Total Kredit Dimiliki</CardTitle></CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{totalOffset} tCO2e</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Transaksi Aktif</CardTitle></CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{completedTx?.length ?? 0} Transaksi</div>
              <p className="text-xs text-gray-500 mt-1">Pembelian karbon berhasil diselesaikan.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Skor ESG Perusahaan</CardTitle></CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">A+</div>
            </CardContent>
          </Card>
        </div>
      </ErrorBoundary>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="col-span-3 md:col-span-2">
          <CardHeader>
            <CardTitle>Progres Kompensasi (Offset) Emisi</CardTitle>
            <CardDescription>Perbandingan antara total emisi yang dihasilkan dengan kredit karbon yang telah dibeli.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
               <div className="flex justify-between items-end">
                 <div>
                   <p className="text-sm font-medium text-gray-500 mb-1">Total Emisi Anda</p>
                   <p className="text-2xl font-bold text-gray-900">{currentEmission} tCO2e</p>
                 </div>
                 <div className="text-right">
                   <p className="text-sm font-medium text-green-600 mb-1">Telah Di-offset</p>
                   <p className="text-2xl font-bold text-green-700">{totalOffset} tCO2e</p>
                 </div>
               </div>
               
               {/* Progress Bar CSS */}
               <div className="relative h-6 w-full bg-red-100 rounded-full overflow-hidden flex">
                  <div className="h-full bg-green-500 transition-all duration-1000 ease-out flex items-center justify-center text-xs text-white font-bold" style={{ width: `${offsetPercentage}%` }}>
                    {offsetPercentage > 5 && `${offsetPercentage}%`}
                  </div>
               </div>

               <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border">
                 <div className="flex items-center gap-3">
                   <div className="h-10 w-10 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
                     <Building2 className="h-5 w-5" />
                   </div>
                   <div>
                     <p className="text-sm font-medium text-gray-900">Defisit Emisi Tersisa</p>
                     <p className="text-xs text-gray-500">Anda perlu membeli kredit karbon untuk menutupi ini.</p>
                   </div>
                 </div>
                 <div className="text-xl font-bold text-red-600">{defisitEmisi} tCO2e</div>
               </div>
            </div>
          </CardContent>
          <CardFooter className="bg-gray-50/50 border-t pt-4">
             <Button className="w-full bg-green-600 hover:bg-green-700" onClick={() => router.push('/marketplace')}>
               Beli Offset Karbon Sekarang <ArrowRight className="h-4 w-4 ml-2" />
             </Button>
          </CardFooter>
        </Card>

        {/* AI Recommendations */}
        <div className="col-span-3 md:col-span-1 space-y-4">
           <h3 className="text-lg font-bold text-gray-900 flex items-center">
             <Sparkles className="w-5 h-5 text-yellow-500 mr-2" /> Rekomendasi AI Lahan
           </h3>
           {displayRecs.map((rec: any, idx) => (
             <Card key={rec.id} className="border-green-100 bg-white hover:shadow-md transition-shadow relative overflow-hidden">
               <div className="absolute top-0 right-0 bg-green-100 text-green-800 text-[10px] font-bold px-2 py-1 rounded-bl-lg">
                 95% MATCH
               </div>
               <CardContent className="p-4 pt-6">
                 <h4 className="font-bold text-gray-900 text-sm mb-1">{rec.name}</h4>
                 <div className="flex justify-between items-center mt-3 mb-2">
                   <Badge variant="outline" className="text-xs bg-gray-50 text-gray-600"><MapPin className="w-3 h-3 mr-1"/> {rec.location.split(',')[0]}</Badge>
                   <span className="text-xs font-bold text-green-700">{rec.carbon_estimation} tCO2e</span>
                 </div>
                 <p className="text-xs text-gray-500 mb-3">Lahan ini sangat cocok dengan profil emisi dan nilai ESG perusahaan Anda.</p>
                 <Button size="sm" className="w-full text-xs h-8" variant="outline" onClick={() => router.push('/marketplace')}>
                   Lihat di Marketplace
                 </Button>
               </CardContent>
             </Card>
           ))}
        </div>
      </div>
    </div>
  );
}
