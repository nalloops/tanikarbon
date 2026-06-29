'use client';

import { useState } from 'react';
import { MapPin, Sprout, PlusCircle, Leaf, ShieldCheck, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useAuthStore } from '@/store/useAuthStore';
import { useDataStore } from '@/store/useDataStore';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

export default function PetaniLahanPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { lands } = useDataStore();
  const [selectedLand, setSelectedLand] = useState<any>(null);

  const myLands = lands.filter(l => l.farmer_id === user?.id);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Data Lahan</h1>
          <p className="text-gray-500">Kelola portofolio aset hijau yang Anda miliki.</p>
        </div>
        <Button className="bg-green-600 hover:bg-green-700" onClick={() => router.push('/dashboard/petani/lahan/tambah')}>
          <PlusCircle className="mr-2 h-4 w-4" /> Daftarkan Lahan Baru
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daftar Lahan Terdaftar</CardTitle>
          <CardDescription>Status terkini dan estimasi potensi karbon dari lahan Anda.</CardDescription>
        </CardHeader>
        <CardContent>
          {myLands.length === 0 ? (
            <div className="text-center py-16 flex flex-col items-center justify-center border-2 border-dashed rounded-lg bg-gray-50">
              <div className="h-16 w-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4">
                <Sprout className="h-8 w-8 text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Belum ada lahan</h3>
              <p className="text-gray-500 max-w-md mx-auto mb-6 mt-2">Daftarkan lahan Anda sekarang agar sistem dapat mulai menghitung potensi kredit karbon dan menghasilkan uang untuk Anda.</p>
              <Button onClick={() => router.push('/dashboard/petani/lahan/tambah')} className="bg-green-600 hover:bg-green-700">
                <PlusCircle className="mr-2 h-4 w-4" /> Mulai Daftarkan Lahan
              </Button>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {myLands.map((land) => (
                <Card key={land.id} className="overflow-hidden border-gray-200 shadow-sm hover:shadow-md transition-all">
                  <div className="h-32 bg-green-100 relative">
                     {/* Placeholder map/image */}
                     <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-multiply"></div>
                     <div className="absolute inset-0 flex flex-col items-center justify-center text-green-800">
                        <MapPin className="h-8 w-8 mb-1" />
                        <span className="font-semibold">{land.area} Hektar</span>
                     </div>
                  </div>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start mb-1">
                       <Badge variant={land.verification_status === 'terverifikasi' ? 'default' : 'secondary'} className={land.verification_status === 'terverifikasi' ? 'bg-green-600 hover:bg-green-700' : 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'}>
                         {land.verification_status === 'terverifikasi' ? 'Terverifikasi MRV' : 'Menunggu Verifikasi'}
                       </Badge>
                    </div>
                    <CardTitle className="text-lg">{land.name}</CardTitle>
                    <div className="flex items-center text-gray-500 text-sm mt-1">
                      <MapPin className="w-3.5 h-3.5 mr-1" /> {land.location}
                    </div>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <div className="bg-gray-50 rounded-lg p-3 mt-2 flex justify-between items-center border border-gray-100">
                       <div className="flex items-center text-sm font-medium text-gray-700">
                         <Leaf className="w-4 h-4 mr-2 text-green-600" />
                         Potensi Karbon
                       </div>
                       <div className="font-bold text-gray-900">{land.carbon_estimation || 0} tCO2e</div>
                    </div>
                  </CardContent>
                  <div className="px-6 pb-6">
                    <Dialog open={selectedLand?.id === land.id} onOpenChange={(open) => !open && setSelectedLand(null)}>
                      <DialogTrigger 
                        render={
                          <Button variant="outline" className="w-full border-gray-300 text-gray-700" onClick={() => setSelectedLand(land)}>
                            <FileText className="w-4 h-4 mr-2" /> Lihat Detail
                          </Button>
                        }
                      />
                      <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2">
                            <Leaf className="w-5 h-5 text-green-600" /> Detail Lahan
                          </DialogTitle>
                        </DialogHeader>
                        <div className="py-4 space-y-4">
                           <div className="grid grid-cols-2 gap-4">
                              <div className="bg-gray-50 p-3 rounded-lg border">
                                <p className="text-xs text-gray-500 mb-1">Nama Lahan</p>
                                <p className="font-semibold text-gray-900">{land.name}</p>
                              </div>
                              <div className="bg-gray-50 p-3 rounded-lg border">
                                <p className="text-xs text-gray-500 mb-1">Luas (Hektar)</p>
                                <p className="font-semibold text-gray-900">{land.area}</p>
                              </div>
                              <div className="bg-gray-50 p-3 rounded-lg border col-span-2">
                                <p className="text-xs text-gray-500 mb-1">Lokasi</p>
                                <p className="font-semibold text-gray-900 flex items-center"><MapPin className="w-4 h-4 mr-1 text-gray-400" /> {land.location}</p>
                              </div>
                           </div>
                           
                           <div className="mt-4 pt-4 border-t">
                              <h4 className="text-sm font-bold text-gray-900 mb-3">Metrik Keberlanjutan & MRV</h4>
                              <div className="space-y-3">
                                 <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-600">Estimasi Penyerapan (tCO2e)</span>
                                    <span className="font-bold text-green-700 bg-green-50 px-2 py-1 rounded">{land.carbon_estimation || 0}</span>
                                 </div>
                                 <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-600">Harga per tCO2e</span>
                                    <span className="font-bold text-gray-900">Rp {(land.price_per_tco2e || 150000).toLocaleString('id-ID')}</span>
                                 </div>
                                 <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-600">Skor ESG / Sustainability</span>
                                    <div className="flex items-center">
                                      <ShieldCheck className="w-4 h-4 text-blue-500 mr-1" />
                                      <span className="font-bold text-gray-900">{land.sustainability_score || 0}/100</span>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
