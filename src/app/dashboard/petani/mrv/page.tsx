'use client';

import { useState } from 'react';
import { Activity, Play, UploadCloud, FileText, CheckCircle2, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuthStore } from '@/lib/auth-store';
import { useDataStore } from '@/lib/data-store';
import { ErrorBoundary } from '@/components/ui/error-boundary';
import { toast } from 'sonner';

export default function PetaniMRVPage() {
  const { currentUser } = useAuthStore();
  const { lands } = useDataStore();
  
  const myLands = lands?.filter(l => l?.farmer_id === currentUser?.id) || [];
  
  // States for interactive MRV
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedLandId, setSelectedLandId] = useState<string>('');
  const [category, setCategory] = useState<string>('');
  const [activityData, setActivityData] = useState<string>('');
  const [photo, setPhoto] = useState<File | null>(null);
  
  // States for Tahap 2 & 3
  const [isUploading, setIsUploading] = useState(false);
  const [carbonScore, setCarbonScore] = useState(0);
  const [reportProgress, setReportProgress] = useState(0);

  const selectedLand = myLands.find(l => l.id === selectedLandId);

  const handleStartVerification = () => {
    if (!selectedLandId || !category || !activityData) {
      toast.error('Mohon lengkapi semua data lahan, kategori, dan detail aktivitas.');
      return;
    }
    if (!photo) {
      toast.error('Mohon unggah foto bukti agar data tervalidasi.');
      return;
    }
    
    // Tahap 2: Verifikasi & Upload Simulasi
    setStep(2);
    setIsUploading(true);
    
    setTimeout(() => {
      setIsUploading(false);
      setCarbonScore(selectedLand ? selectedLand.sustainability_score + 1 : 8);
      toast.success('Foto berhasil diverifikasi. Skor kesehatan karbon meningkat!');
    }, 2000);
  };

  const handleGenerateReport = () => {
    setStep(3);
    setReportProgress(0);
    
    const interval = setInterval(() => {
      setReportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          toast.success('Laporan Anda siap untuk diverifikasi oleh auditor');
          return 100;
        }
        return prev + 20;
      });
    }, 500);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">Monitoring & MRV Interaktif</h2>
        <p className="text-gray-500">Laporkan aktivitas lahan Anda (Penanaman, Pemupukan, Perawatan) untuk diverifikasi oleh sistem.</p>
      </div>

      <ErrorBoundary>
        {myLands.length === 0 ? (
          <Card className="border-dashed bg-gray-50">
            <CardContent className="py-10 text-center text-gray-500">
              Anda belum mendaftarkan lahan. Silakan tambah lahan terlebih dahulu.
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            
            {/* TAHAP 1: Inisiasi */}
            <Card className={`border-2 ${step === 1 ? 'border-purple-500 shadow-md' : 'border-gray-100 opacity-60'}`}>
              <CardHeader className="bg-gray-50/50 pb-4">
                <Badge variant="outline" className="w-fit mb-2 bg-purple-100 text-purple-700 border-purple-200">Tahap 1</Badge>
                <CardTitle className="text-lg flex items-center gap-2"><Play className="w-5 h-5 text-purple-600"/> Inisiasi Aktivitas</CardTitle>
                <CardDescription>Pilih lahan dan laporkan aktivitas</CardDescription>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Pilih Lahan</label>
                  <Select value={selectedLandId} onValueChange={(val) => setSelectedLandId(val || "")} disabled={step !== 1}>
                    <SelectTrigger><SelectValue placeholder="Pilih Lahan..." /></SelectTrigger>
                    <SelectContent>
                      {myLands.map(l => (
                        <SelectItem key={l.id} value={l.id}>{l.name} - {l.location}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Kategori Aktivitas</label>
                  <Select value={category} onValueChange={(val) => setCategory(val || "")} disabled={step !== 1}>
                    <SelectTrigger><SelectValue placeholder="Pilih Kategori..." /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="penanaman">Penanaman Bibit Baru</SelectItem>
                      <SelectItem value="pemupukan">Pemupukan Organik</SelectItem>
                      <SelectItem value="perawatan">Perawatan & Pembersihan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Detail (Luas / Jumlah)</label>
                  <Input 
                    placeholder="Contoh: 100 pohon, 2 hektar" 
                    value={activityData}
                    onChange={(e) => setActivityData(e.target.value)}
                    disabled={step !== 1}
                  />
                </div>

                <div className="space-y-2 pt-2">
                  <label className="text-sm font-medium text-gray-700 block">Unggah Foto Bukti (Geotag)</label>
                  <label className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer ${photo ? 'border-green-400 bg-green-50' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'} transition-colors`}>
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      {photo ? <CheckCircle2 className="w-8 h-8 text-green-500 mb-2" /> : <ImageIcon className="w-8 h-8 text-gray-400 mb-2" />}
                      <p className="text-sm text-gray-500">
                        {photo ? <span className="font-semibold text-green-700">{photo.name}</span> : <span className="font-semibold">Klik untuk unggah</span>}
                      </p>
                    </div>
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => setPhoto(e.target.files?.[0] || null)} disabled={step !== 1} />
                  </label>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-purple-600 hover:bg-purple-700" onClick={handleStartVerification} disabled={step !== 1}>
                  Mulai Verifikasi <ChevronRight className="w-4 h-4 ml-2"/>
                </Button>
              </CardFooter>
            </Card>

            {/* TAHAP 2: Verifikasi */}
            <Card className={`border-2 ${step === 2 ? 'border-blue-500 shadow-md' : 'border-gray-100 opacity-60'}`}>
              <CardHeader className="bg-gray-50/50 pb-4">
                <Badge variant="outline" className="w-fit mb-2 bg-blue-100 text-blue-700 border-blue-200">Tahap 2</Badge>
                <CardTitle className="text-lg flex items-center gap-2"><Activity className="w-5 h-5 text-blue-600"/> Verifikasi Sistem</CardTitle>
                <CardDescription>Analisis Geotag dan Validasi</CardDescription>
              </CardHeader>
              <CardContent className="pt-4 flex flex-col items-center justify-center h-48 space-y-4">
                {step < 2 ? (
                  <p className="text-gray-400 text-sm text-center">Selesaikan tahap 1 terlebih dahulu</p>
                ) : isUploading ? (
                  <>
                    <UploadCloud className="w-12 h-12 text-blue-500 animate-bounce" />
                    <p className="text-sm font-medium text-blue-700 animate-pulse">Menganalisis foto dan koordinat...</p>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-12 h-12 text-green-500" />
                    <p className="text-sm font-bold text-green-700">Verifikasi Berhasil!</p>
                    <div className="text-center bg-green-50 p-3 rounded-lg w-full">
                      <p className="text-xs text-gray-500 mb-1">Skor Kesehatan Karbon Lahan</p>
                      <p className="text-2xl font-black text-green-600">+{carbonScore} <span className="text-sm font-normal">Poin</span></p>
                    </div>
                  </>
                )}
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={handleGenerateReport} disabled={step !== 2 || isUploading}>
                  Lanjut ke Pelaporan <ChevronRight className="w-4 h-4 ml-2"/>
                </Button>
              </CardFooter>
            </Card>

            {/* TAHAP 3: Pelaporan */}
            <Card className={`border-2 ${step === 3 ? 'border-green-500 shadow-md' : 'border-gray-100 opacity-60'}`}>
              <CardHeader className="bg-gray-50/50 pb-4">
                <Badge variant="outline" className="w-fit mb-2 bg-green-100 text-green-700 border-green-200">Tahap 3</Badge>
                <CardTitle className="text-lg flex items-center gap-2"><FileText className="w-5 h-5 text-green-600"/> Pelaporan MRV</CardTitle>
                <CardDescription>Generate Laporan Bulanan</CardDescription>
              </CardHeader>
              <CardContent className="pt-4 flex flex-col items-center justify-center h-48 space-y-6">
                {step < 3 ? (
                  <p className="text-gray-400 text-sm text-center">Selesaikan tahap 2 terlebih dahulu</p>
                ) : (
                  <div className="w-full space-y-4">
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-gray-700">Proses Generate Laporan</span>
                      <span className="text-green-700">{reportProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div className="bg-green-500 h-3 rounded-full transition-all duration-300" style={{ width: `${reportProgress}%` }}></div>
                    </div>
                    {reportProgress === 100 && (
                      <div className="bg-green-50 border border-green-200 p-3 rounded-lg text-sm text-green-800 flex gap-2 items-start">
                        <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0"/>
                        <p>Laporan Anda siap untuk diverifikasi oleh auditor TaniKarbon.</p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-green-600 hover:bg-green-700" disabled={step !== 3 || reportProgress < 100} onClick={() => { setStep(1); setPhoto(null); setActivityData(''); toast.success("Laporan berhasil dikirim ke Admin!"); }}>
                  Kirim ke Admin <Activity className="w-4 h-4 ml-2"/>
                </Button>
              </CardFooter>
            </Card>

          </div>
        )}
      </ErrorBoundary>
    </div>
  );
}
