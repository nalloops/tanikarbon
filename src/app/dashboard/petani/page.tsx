'use client';

import { useState } from 'react';
import { Wallet, ArrowDownCircle, Clock, ShieldCheck, History, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/useAuthStore';
import { useDataStore } from '@/store/useDataStore';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { ErrorBoundary } from '@/components/ui/error-boundary';

export default function PetaniKeuanganPage() {
  const { user } = useAuthStore();
  const { transactions, lands } = useDataStore();
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Ambil transaksi yang terkait dengan lahan milik petani ini
  const myLands = lands?.filter(l => l?.farmer_id === user?.id) || [];
  const myLandIds = myLands?.map(l => l?.id) || [];
  const myTransactions = transactions?.filter(tx => myLandIds.includes(tx?.land_id)) || [];

  const totalGross = myTransactions?.reduce((acc, curr) => acc + (curr?.amount || 0), 0) || 0;
  
  let totalPendapatan = 0;
  let saldoTersedia = 0;
  let danaEscrow = 0;

  myTransactions.forEach(tx => {
    const gross = tx?.amount || 0;
    const hakPetani = gross * 0.6;
    totalPendapatan += hakPetani;
    
    if (tx?.escrow_released) {
      saldoTersedia += hakPetani; // 60% langsung cair semua jika dilepas
    } else {
      saldoTersedia += (gross * 0.4); // 40% langsung cair awal
      danaEscrow += (gross * 0.2); // 20% ditahan di escrow
    }
  });

  const handleWithdraw = async () => {
    setIsWithdrawing(true);
    await new Promise(res => setTimeout(res, 2000));
    toast.success('Pencairan Dana Berhasil Diproses', {
      description: `Dana sebesar Rp ${saldoTersedia.toLocaleString('id-ID')} sedang ditransfer ke rekening Anda.`
    });
    setIsWithdrawing(false);
    setShowModal(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Keuangan & Escrow</h1>
        <p className="text-gray-500">Kelola pendapatan dari penjualan kredit karbon dan pantau dana escrow.</p>
      </div>

      <ErrorBoundary>
        <div className="grid gap-6 md:grid-cols-3">
          {/* Total Pendapatan (60%) */}
          <Card className="bg-white border-gray-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Hak Pendapatan (60%)</CardTitle>
              <Wallet className="w-5 h-5 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">Rp {totalPendapatan.toLocaleString('id-ID')}</div>
              <p className="text-xs text-gray-500 mt-1">Total keseluruhan dari bagi hasil TaniKarbon</p>
            </CardContent>
          </Card>
          
          {/* Saldo Tersedia (40%) */}
          <Card className="bg-gradient-to-br from-green-50 to-emerald-100 border-green-200 shadow-sm relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-green-800">Saldo Tersedia (40%)</CardTitle>
              <ArrowDownCircle className="w-5 h-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-900">Rp {saldoTersedia.toLocaleString('id-ID')}</div>
              <Dialog open={showModal} onOpenChange={setShowModal}>
                <DialogTrigger 
                  render={
                    <Button className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white font-medium shadow-sm" disabled={saldoTersedia === 0}>
                      Cairkan Dana
                    </Button>
                  }
                />
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Tarik Saldo Tersedia</DialogTitle>
                    <DialogDescription>
                      Dana akan ditransfer ke rekening bank yang terdaftar pada profil Anda.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4">
                    <div className="p-4 bg-green-50 rounded-lg border border-green-100 flex items-center justify-between">
                      <span className="text-green-800 font-medium">Nominal Penarikan</span>
                      <span className="text-xl font-bold text-green-900">Rp {saldoTersedia.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="mt-4 text-sm text-gray-500 flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-gray-400 mt-0.5" />
                      <p>Transaksi ini dijamin aman oleh sistem pembayaran TaniKarbon. Proses pencairan biasanya memakan waktu 1x24 jam kerja.</p>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setShowModal(false)}>Batal</Button>
                    <Button onClick={handleWithdraw} disabled={isWithdrawing} className="bg-green-600 hover:bg-green-700">
                      {isWithdrawing ? 'Memproses...' : 'Konfirmasi Pencairan'}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
          
          {/* Dana Escrow (20%) */}
          <Card className="bg-white border-gray-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Dana di Escrow (20%)</CardTitle>
              <Clock className="w-5 h-5 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">Rp {danaEscrow.toLocaleString('id-ID')}</div>
              <div className="mt-3 bg-yellow-50 text-yellow-800 text-xs px-2 py-1.5 rounded flex items-center border border-yellow-100">
                <ShieldCheck className="w-3.5 h-3.5 mr-1 flex-shrink-0" />
                Menunggu jadwal pencairan MRV berikutnya.
              </div>
            </CardContent>
          </Card>
        </div>
      </ErrorBoundary>

      {/* Tabel Riwayat */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="w-5 h-5" /> Riwayat Penjualan Karbon
          </CardTitle>
          <CardDescription>Daftar transaksi masuk dari perusahaan pembeli aset karbon Anda.</CardDescription>
        </CardHeader>
        <CardContent>
          {myTransactions.length === 0 ? (
             <div className="text-center py-10">
               <p className="text-gray-500">Belum ada riwayat transaksi.</p>
             </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 bg-gray-50 border-b uppercase">
                  <tr>
                    <th className="px-4 py-3">ID Transaksi</th>
                    <th className="px-4 py-3">Tanggal</th>
                    <th className="px-4 py-3">Lahan</th>
                    <th className="px-4 py-3">Nilai Transaksi (Gross)</th>
                    <th className="px-4 py-3 bg-green-50/50 text-green-900">Hak Anda (60%)</th>
                  </tr>
                </thead>
                <tbody>
                  {myTransactions.map(tx => {
                    const land = myLands?.find(l => l?.id === tx?.land_id);
                    return (
                      <tr key={tx.id} className="border-b hover:bg-gray-50/50 transition-colors">
                        <td className="px-4 py-4 font-mono font-medium text-gray-900">{tx?.id?.split('-')[1] ?? '-'}</td>
                        <td className="px-4 py-4 text-gray-500">
                          {tx?.created_at ? new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(tx.created_at)) : '-'}
                        </td>
                        <td className="px-4 py-4 text-gray-600">{land?.name ?? '-'}</td>
                        <td className="px-4 py-4 text-gray-500">Rp {(tx?.amount || 0).toLocaleString('id-ID')}</td>
                        <td className="px-4 py-4 font-bold text-green-700 bg-green-50/30">Rp {((tx?.amount || 0) * 0.6).toLocaleString('id-ID')}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
