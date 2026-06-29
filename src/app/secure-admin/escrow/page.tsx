'use client';

import { Banknote, Unlock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { useDataStore } from '@/store/useDataStore';
import { useState } from 'react';
import { ErrorBoundary } from '@/components/ui/error-boundary';

export default function AdminEscrowPage() {
  const { transactions, lands, farmers, users, releaseEscrow } = useDataStore();
  const [loadingId, setLoadingId] = useState<string | null>(null);
  
  const pendingEscrow = transactions?.filter(tx => tx?.status === 'selesai' && !tx?.escrow_released) || [];

  const handleRelease = async (id: string) => {
    setLoadingId(id);
    await new Promise(res => setTimeout(res, 800));
    releaseEscrow(id);
    setLoadingId(null);
    toast.success('Dana Dilepaskan', { description: 'Dana Escrow berhasil ditransfer ke saldo tersedia Petani.' });
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Manajemen Sistem Escrow</h1>
        <p className="text-gray-500">Otorisasi pencairan dana tertahan (20%) kepada Petani setelah monitoring MRV selesai.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Banknote className="w-5 h-5 text-yellow-600" /> Dana Tertahan (Escrow)
          </CardTitle>
          <CardDescription>Daftar transaksi yang masih memiliki saldo escrow yang belum dilepas.</CardDescription>
        </CardHeader>
        <CardContent>
          <ErrorBoundary>
          {pendingEscrow.length === 0 ? (
            <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-lg border border-dashed">
              Tidak ada dana escrow yang tertahan saat ini.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 bg-gray-50 border-b uppercase">
                  <tr>
                    <th className="px-4 py-3">ID Transaksi</th>
                    <th className="px-4 py-3">Nama Petani</th>
                    <th className="px-4 py-3">Lahan Terkait</th>
                    <th className="px-4 py-3">Nilai Gross</th>
                    <th className="px-4 py-3 bg-yellow-50 text-yellow-900">Dana Tertahan (20%)</th>
                    <th className="px-4 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {pendingEscrow.map(tx => {
                    const land = lands?.find(l => l?.id === tx?.land_id);
                    const farmerUser = users?.find(u => u?.id === land?.farmer_id);
                    const escrowAmount = (tx?.amount || 0) * 0.2;
                    const isLoading = loadingId === tx.id;
                    return (
                      <tr key={tx.id} className="border-b hover:bg-gray-50/50">
                        <td className="px-4 py-4 font-mono font-medium text-gray-900">{tx?.id?.split('-')[1] ?? 'XXX'}</td>
                        <td className="px-4 py-4">{farmerUser?.name ?? 'Petani Tidak Diketahui'}</td>
                        <td className="px-4 py-4 text-gray-600">{land?.name ?? '-'}</td>
                        <td className="px-4 py-4 text-gray-500">Rp {(tx?.amount || 0).toLocaleString('id-ID')}</td>
                        <td className="px-4 py-4 font-bold text-yellow-700 bg-yellow-50/30">Rp {escrowAmount.toLocaleString('id-ID')}</td>
                        <td className="px-4 py-4 text-right">
                          <Button size="sm" className="bg-yellow-500 hover:bg-yellow-600 text-white" onClick={() => handleRelease(tx.id)} disabled={isLoading}>
                            {isLoading ? 'Memproses...' : <><Unlock className="w-4 h-4 mr-2" /> Lepas Dana</>}
                          </Button>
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
