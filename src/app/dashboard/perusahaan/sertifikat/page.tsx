'use client';

import { useState } from 'react';
import { Award, Download, FileCheck, FileSignature, AlertCircle, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { useAuthStore } from '@/store/useAuthStore';
import { useDataStore } from '@/store/useDataStore';
import { Textarea } from '@/components/ui/textarea';

export default function SertifikatKarbonPage() {
  const { user } = useAuthStore();
  const { transactions, lands, certificateClaims, submitClaim } = useDataStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSpeModal, setShowSpeModal] = useState(false);
  
  const [claimData, setClaimData] = useState({
    txId: '',
    reason: ''
  });

  const myTransactions = transactions?.filter(tx => tx?.company_id === user?.id && tx?.status === 'selesai') || [];
  const myClaims = certificateClaims?.filter(c => c?.company_id === user?.id) || [];
  
  // Sertifikat yg ditampilkan di tabel hanya yg berstatus 'disetujui'
  const approvedClaims = myClaims?.filter(c => c?.status === 'disetujui') || [];
  // Klaim yg masih pending
  const pendingClaims = myClaims?.filter(c => c?.status === 'menunggu') || [];

  const handleDownload = (id: string) => {
    toast.success('Mengunduh Sertifikat', {
      description: `Sertifikat Plan Vivo (ID: ${id}) sedang dipersiapkan untuk diunduh.`
    });
  };

  const handleAjukanKlaim = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!claimData.txId || !claimData.reason) {
      toast.error('Lengkapi form pengajuan terlebih dahulu.');
      return;
    }

    setIsSubmitting(true);
    const selectedTx = myTransactions.find(tx => tx.id === claimData.txId);
    
    await new Promise(res => setTimeout(res, 1000));
    
    submitClaim({
      company_id: user?.id || '',
      transaction_id: claimData.txId,
      carbon_volume: selectedTx?.carbon_volume || 0,
      reason: claimData.reason,
    });

    toast.success('Pengajuan Berhasil', {
      description: 'Klaim sertifikat PVC telah dikirim ke antrian verifikasi Admin.'
    });
    
    setIsSubmitting(false);
    setShowSpeModal(false);
    setClaimData({ txId: '', reason: '' });
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Sertifikat Karbon (PVCs & SPE-GRK)</h1>
          <p className="text-gray-500 mt-1 max-w-2xl">
            Pusat manajemen unit karbon dan bukti kepemilikan aset lingkungan perusahaan Anda yang tervalidasi.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Main Table Area */}
        <Card className="md:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Kepemilikan Unit Karbon Digital</CardTitle>
              <CardDescription>Daftar sertifikat offset karbon resmi milik perusahaan.</CardDescription>
            </div>
            <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm hidden sm:inline-flex">
              <ShieldCheck className="w-3 h-3 mr-1" /> Plan Vivo Certificates (PVCs)
            </Badge>
          </CardHeader>
          <CardContent>
            {approvedClaims.length === 0 ? (
              <div className="text-center py-12 flex flex-col items-center justify-center border-2 border-dashed rounded-lg bg-gray-50">
                <div className="h-16 w-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4">
                  <FileSignature className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">Belum ada sertifikat terbit</h3>
                <p className="text-gray-500 text-sm max-w-sm mx-auto mb-4 mt-1">
                  Ajukan klaim PVC di panel sebelah kanan untuk menerbitkan sertifikat dari hasil pembelian Anda.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-gray-500 bg-gray-50 border-b uppercase">
                    <tr>
                      <th className="px-4 py-3">ID Sertifikat</th>
                      <th className="px-4 py-3">Sumber Proyek</th>
                      <th className="px-4 py-3">Volume (tCO2e)</th>
                      <th className="px-4 py-3">Tanggal Terbit</th>
                      <th className="px-4 py-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {approvedClaims.map(claim => {
                      const tx = myTransactions?.find(t => t?.id === claim?.transaction_id);
                      const land = lands?.find(l => l?.id === tx?.land_id);
                      const certId = `PVC-${claim?.id?.split('-')?.[1] || Math.floor(Math.random() * 10000)}`;
                      return (
                        <tr key={claim.id} className="border-b hover:bg-gray-50/50 transition-colors">
                          <td className="px-4 py-4 font-mono font-medium text-gray-900">{certId}</td>
                          <td className="px-4 py-4 text-gray-600">{land?.name ?? 'Proyek Tidak Diketahui'}</td>
                          <td className="px-4 py-4">
                            <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
                              {claim?.carbon_volume ?? 0}
                            </Badge>
                          </td>
                          <td className="px-4 py-4 text-gray-500">
                            {claim?.created_at ? new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(claim.created_at)) : '-'}
                          </td>
                          <td className="px-4 py-4 text-right">
                            <Button variant="ghost" size="icon" onClick={() => handleDownload(certId)} title="Unduh Sertifikat (PDF)">
                              <Download className="w-4 h-4 text-gray-500 hover:text-gray-900" />
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Card SRN-PPI */}
        <div className="md:col-span-1 space-y-6">
          <Card className="bg-gradient-to-br from-gray-900 to-gray-800 text-white shadow-lg border-0 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
               <Award className="w-24 h-24" />
            </div>
            <CardHeader className="relative z-10">
              <div className="h-10 w-10 bg-white/10 rounded-lg flex items-center justify-center mb-4">
                <FileCheck className="h-5 w-5 text-white" />
              </div>
              <CardTitle className="text-white text-lg">Pengajuan Klaim PVCs</CardTitle>
              <CardDescription className="text-gray-300 text-xs">
                Ubah riwayat transaksi menjadi Sertifikat Digital resmi.
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10">
              <p className="text-sm text-gray-300 mb-6 leading-relaxed">
                Pilih transaksi yang telah selesai untuk dicetak menjadi sertifikat Plan Vivo (PVCs) guna keperluan laporan keberlanjutan atau ESG.
              </p>
              
              <Dialog open={showSpeModal} onOpenChange={setShowSpeModal}>
                <DialogTrigger 
                  render={
                    <Button className="w-full bg-white text-gray-900 hover:bg-gray-100 font-semibold shadow-sm" disabled={myTransactions.length === 0}>
                      Mulai Pengajuan
                    </Button>
                  } 
                />
                <DialogContent className="sm:max-w-[425px]">
                  <form onSubmit={handleAjukanKlaim}>
                    <DialogHeader>
                      <DialogTitle>Klaim Penerbitan Sertifikat</DialogTitle>
                      <DialogDescription>
                        Lengkapi formulir pengajuan agar Admin dapat memverifikasi dan menerbitkan sertifikat untuk Anda.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="space-y-2">
                        <Label>Pilih Transaksi/Lahan</Label>
                        <select 
                          className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" 
                          required
                          value={claimData.txId}
                          onChange={(e) => setClaimData({...claimData, txId: e.target.value})}
                        >
                          <option value="">-- Pilih Transaksi Selesai --</option>
                          {myTransactions.map(tx => (
                             <option key={tx.id} value={tx.id}>ID: TX-{tx.id.split('-')[1]} ({tx.carbon_volume} tCO2e)</option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reason">Alasan Pengajuan</Label>
                        <Textarea 
                          id="reason" 
                          placeholder="Misal: Untuk laporan keberlanjutan pemegang saham Q3 / Memenuhi standar GRI..." 
                          required 
                          className="min-h-[100px]"
                          value={claimData.reason}
                          onChange={(e) => setClaimData({...claimData, reason: e.target.value})}
                        />
                      </div>
                      
                      <div className="bg-blue-50 p-3 rounded text-sm text-blue-800 flex items-start gap-2 mt-2">
                        <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        <p className="text-xs">Sertifikat akan terbit dan masuk ke tabel di samping setelah Admin menyetujui pengajuan ini.</p>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setShowSpeModal(false)}>Batal</Button>
                      <Button type="submit" className="bg-gray-900 hover:bg-gray-800 text-white" disabled={isSubmitting}>
                        {isSubmitting ? 'Membangun Data...' : 'Kirim Pengajuan'}
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>

              {/* Status Antrian Klaim */}
              {pendingClaims.length > 0 && (
                <div className="mt-6 pt-6 border-t border-gray-700/50 space-y-3">
                  <h4 className="text-sm font-semibold text-gray-200">Dalam Antrean Verifikasi:</h4>
                  {pendingClaims.map(c => (
                    <div key={c.id} className="bg-gray-800/50 p-3 rounded-lg border border-gray-700 flex justify-between items-center">
                      <div>
                        <p className="text-xs font-medium text-white">Klaim: {c.carbon_volume} tCO2e</p>
                        <p className="text-[10px] text-gray-400 mt-0.5 max-w-[150px] truncate">{c.reason}</p>
                      </div>
                      <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20 text-[10px] px-2 py-0.5">Menunggu</Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
