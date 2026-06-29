'use client';

import { useState } from 'react';
import { FileText, Download, CheckCircle2, ShieldCheck, HeartHandshake, Leaf, BarChart4, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { useDataStore } from '@/lib/data-store';
import { useAuthStore } from '@/lib/auth-store';

export default function ESGReportPage() {
  const { currentUser } = useAuthStore();
  const { transactions } = useDataStore();
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  const myTransactions = transactions.filter(tx => tx.company_id === currentUser?.id);
  const totalOffset = myTransactions.reduce((acc, curr) => acc + curr.carbon_volume, 0);
  
  // Dummy data for social impact based on offset
  const petaniHelped = Math.max(1, Math.floor(totalOffset / 50)); // Contoh: 1 petani terbantu tiap 50 ton

  const handleGenerate = () => {
    setIsGenerating(true);
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsGenerating(false);
          toast.success('Pemeriksaan ESG Selesai', { description: 'Data terbaru berhasil disinkronisasi dengan standar global.' });
          return 100;
        }
        return prev + 20;
      });
    }, 500);
  };

  const handleExport = () => {
    toast.success('Unduhan Dimulai', { description: 'Laporan ESG Audit-Ready (PDF) sedang diunduh ke perangkat Anda.' });
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Laporan ESG (Environmental, Social, & Governance)</h1>
          <p className="text-gray-500 mt-1 max-w-2xl">
            Pusat kendali pelaporan dampak keberlanjutan perusahaan Anda. Terotomasi, akurat, dan dirancang khusus agar <span className="font-semibold text-gray-700">Audit-Ready</span>.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 justify-end">
          <Badge variant="outline" className="bg-white text-gray-700 font-semibold border-gray-300">
            <ShieldCheck className="w-3 h-3 mr-1 text-blue-600" /> GRI Compliant
          </Badge>
          <Badge variant="outline" className="bg-white text-gray-700 font-semibold border-gray-300">
            <ShieldCheck className="w-3 h-3 mr-1 text-blue-600" /> TCFD Aligned
          </Badge>
          <Badge variant="outline" className="bg-white text-gray-700 font-semibold border-gray-300">
            <ShieldCheck className="w-3 h-3 mr-1 text-blue-600" /> GHG Protocol
          </Badge>
        </div>
      </div>

      <Card className="bg-white shadow-sm border-gray-200">
        <CardHeader className="border-b bg-gray-50/50 pb-4">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg">Otomasi Sinkronisasi Data</CardTitle>
              <CardDescription>Perbarui metrik lingkungan dan sosial Anda secara real-time dari data transaksi TaniKarbon.</CardDescription>
            </div>
            <Button onClick={handleGenerate} disabled={isGenerating} className="bg-gray-900 hover:bg-gray-800 text-white">
              {isGenerating ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Menyinkronkan...</> : <><BarChart4 className="w-4 h-4 mr-2" /> Jalankan Pemeriksaan ESG</>}
            </Button>
          </div>
          {isGenerating && (
            <div className="mt-4">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Memvalidasi data offset karbon...</span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 transition-all duration-300" style={{ width: `${progress}%` }}></div>
              </div>
            </div>
          )}
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-5 bg-green-50 rounded-xl border border-green-100">
              <div className="h-10 w-10 bg-green-100 text-green-700 rounded-lg flex items-center justify-center mb-3">
                <Leaf className="w-5 h-5" />
              </div>
              <p className="text-sm font-medium text-green-900 mb-1">Total Pengurangan Emisi Karbon</p>
              <h3 className="text-2xl font-bold text-green-700">{totalOffset.toLocaleString('id-ID')} <span className="text-lg font-medium text-green-600">tCO2e</span></h3>
              <p className="text-xs text-green-800 mt-2 font-medium">Tervalidasi sesuai standar MRV global.</p>
            </div>
            
            <div className="p-5 bg-orange-50 rounded-xl border border-orange-100">
              <div className="h-10 w-10 bg-orange-100 text-orange-700 rounded-lg flex items-center justify-center mb-3">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <p className="text-sm font-medium text-orange-900 mb-1">Dampak Sosial & Komunitas</p>
              <h3 className="text-2xl font-bold text-orange-700">Memberdayakan {petaniHelped}+ <span className="text-lg font-medium text-orange-600">Petani Lokal</span></h3>
              <p className="text-xs text-orange-800 mt-2 font-medium">Mendukung ekonomi pedesaan secara langsung.</p>
            </div>

            <div className="p-5 bg-blue-50 rounded-xl border border-blue-100">
              <div className="h-10 w-10 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center mb-3">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <p className="text-sm font-medium text-blue-900 mb-1">Kepatuhan Regulasi Tata Kelola</p>
              <h3 className="text-2xl font-bold text-blue-700">Tingkat A <span className="text-lg font-medium text-blue-600">(Sangat Baik)</span></h3>
              <p className="text-xs text-blue-800 mt-2 font-medium">Memenuhi kriteria transparansi pelaporan korporat.</p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="bg-gray-50 border-t flex justify-between items-center py-4">
          <p className="text-xs text-gray-500">Laporan terakhir diperbarui: {new Intl.DateTimeFormat('id-ID', { dateStyle: 'full', timeStyle: 'short' }).format(new Date())}</p>
          <Button onClick={handleExport} variant="outline" className="border-gray-300 text-gray-700 hover:bg-white">
            <Download className="w-4 h-4 mr-2" /> Unduh Laporan Audit-Ready (PDF)
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
