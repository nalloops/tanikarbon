'use client';

import { CheckSquare, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { useDataStore } from '@/store/useDataStore';
import { useState } from 'react';
import { ErrorBoundary } from '@/components/ui/error-boundary';

export default function AdminAntrianLahanPage() {
  const { lands, farmers, approveLand } = useDataStore();
  const [loadingId, setLoadingId] = useState<string | null>(null);
  
  const pendingLands = lands?.filter(l => l?.verification_status === 'menunggu') || [];

  const handleApprove = async (id: string) => {
    setLoadingId(id);
    await new Promise(res => setTimeout(res, 800));
    approveLand(id);
    setLoadingId(null);
    toast.success('Lahan Disetujui', { description: 'Lahan kini berstatus terverifikasi dan masuk ke Marketplace.' });
  };

  const handleReject = (id: string) => {
    toast.error('Lahan Ditolak', { description: 'Pendaftaran lahan dikembalikan ke Petani untuk direvisi.' });
    // Dalam implementasi nyata, akan memanggil rejectLand(id)
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Antrian Verifikasi Lahan</h1>
        <p className="text-gray-500">Tinjau dan setujui pendaftaran lahan baru dari Petani untuk proses MRV.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckSquare className="w-5 h-5" /> Daftar Lahan Menunggu Validasi
          </CardTitle>
          <CardDescription>Pastikan data lahan valid sebelum dirilis ke Marketplace Publik.</CardDescription>
        </CardHeader>
        <CardContent>
          <ErrorBoundary>
          {pendingLands.length === 0 ? (
            <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-lg border border-dashed">
              Tidak ada antrian pendaftaran lahan baru saat ini.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 bg-gray-50 border-b uppercase">
                  <tr>
                    <th className="px-4 py-3">Nama Petani</th>
                    <th className="px-4 py-3">Nama Lahan</th>
                    <th className="px-4 py-3">Lokasi</th>
                    <th className="px-4 py-3">Luas (Ha)</th>
                    <th className="px-4 py-3">Estimasi (tCO2e)</th>
                    <th className="px-4 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingLands.map(land => {
                    const farmer = farmers?.find(f => f?.user_id === land?.farmer_id);
                    const isLoading = loadingId === land.id;
                    return (
                      <tr key={land.id} className="border-b hover:bg-gray-50/50">
                        <td className="px-4 py-4 font-medium text-gray-900">{farmer?.address ?? ('Petani ID: ' + land?.farmer_id?.slice(0, 8))}</td>
                        <td className="px-4 py-4 font-bold text-gray-900">{land?.name ?? 'Tanpa Nama'}</td>
                        <td className="px-4 py-4 text-gray-600">{land?.location ?? '-'}</td>
                        <td className="px-4 py-4"><Badge variant="outline">{land?.area ?? 0} Ha</Badge></td>
                        <td className="px-4 py-4 font-semibold text-green-700">{land?.carbon_estimation ?? 0}</td>
                        <td className="px-4 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <Button size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-50" onClick={() => handleReject(land.id)} disabled={isLoading}>
                              <XCircle className="w-4 h-4 mr-1" /> Tolak
                            </Button>
                            <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white" onClick={() => handleApprove(land.id)} disabled={isLoading}>
                              {isLoading ? 'Memproses...' : <><CheckCircle className="w-4 h-4 mr-1" /> Setujui</>}
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
          </ErrorBoundary>
        </CardContent>
      </Card>
    </div>
  );
}
