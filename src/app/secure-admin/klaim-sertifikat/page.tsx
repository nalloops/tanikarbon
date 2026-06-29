'use client';

import { Award, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { useDataStore } from '@/store/useDataStore';
import { useState } from 'react';
import { ErrorBoundary } from '@/components/ui/error-boundary';

export default function AdminKlaimSertifikatPage() {
  const { certificateClaims, users, approveClaim, rejectClaim } = useDataStore();
  const [loadingId, setLoadingId] = useState<string | null>(null);
  
  const pendingClaims = certificateClaims?.filter(c => c?.status === 'menunggu') || [];

  const handleApprove = async (id: string) => {
    setLoadingId(id);
    await new Promise(res => setTimeout(res, 800));
    approveClaim(id);
    setLoadingId(null);
    toast.success('Klaim Disetujui', { description: 'Sertifikat karbon telah diterbitkan ke Dasbor Perusahaan.' });
  };

  const handleReject = async (id: string) => {
    setLoadingId(id);
    await new Promise(res => setTimeout(res, 800));
    rejectClaim(id);
    setLoadingId(null);
    toast.error('Klaim Ditolak', { description: 'Pengajuan sertifikat telah ditolak.' });
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Antrian Klaim Sertifikat (PVCs)</h1>
        <p className="text-gray-500">Tinjau dan terbitkan sertifikat offset karbon (Plan Vivo Certificates) untuk Perusahaan.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-5 h-5 text-purple-600" /> Permohonan Sertifikat Digital
          </CardTitle>
          <CardDescription>Daftar perusahaan yang mengajukan pencetakan sertifikat karbon resmi.</CardDescription>
        </CardHeader>
        <CardContent>
          <ErrorBoundary>
          {pendingClaims.length === 0 ? (
            <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-lg border border-dashed">
              Tidak ada pengajuan klaim sertifikat saat ini.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 bg-gray-50 border-b uppercase">
                  <tr>
                    <th className="px-4 py-3">Nama Perusahaan</th>
                    <th className="px-4 py-3">Volume Karbon</th>
                    <th className="px-4 py-3">Alasan Pengajuan</th>
                    <th className="px-4 py-3">Tanggal Pengajuan</th>
                    <th className="px-4 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingClaims.map(claim => {
                    const companyUser = users?.find(u => u?.id === claim?.company_id);
                    const isLoading = loadingId === claim.id;
                    return (
                      <tr key={claim.id} className="border-b hover:bg-gray-50/50">
                        <td className="px-4 py-4 font-bold text-gray-900">{companyUser?.name ?? ('Perusahaan ID: ' + claim?.company_id?.slice(0, 8))}</td>
                        <td className="px-4 py-4">
                          <Badge className="bg-green-100 text-green-800 border-green-200" variant="secondary">{claim?.carbon_volume ?? 0} tCO2e</Badge>
                        </td>
                        <td className="px-4 py-4 text-gray-600 italic">"{claim?.reason ?? '-'}"</td>
                        <td className="px-4 py-4 text-gray-500">
                          {claim?.created_at ? new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(claim.created_at)) : '-'}
                        </td>
                        <td className="px-4 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <Button size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-50" onClick={() => handleReject(claim.id)} disabled={isLoading}>
                              <XCircle className="w-4 h-4 mr-1" /> Tolak
                            </Button>
                            <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white" onClick={() => handleApprove(claim.id)} disabled={isLoading}>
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
