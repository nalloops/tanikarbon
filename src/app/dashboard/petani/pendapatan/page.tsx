"use client";

import { Wallet, TrendingUp, Lock, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuthStore } from "@/lib/auth-store";
import { useDataStore } from "@/lib/data-store";
import { formatRupiah, formatCO2, formatTanggalPendek, getStatusColor, translateStatus } from "@/lib/utils";

export default function PendapatanPage() {
  const { currentUser } = useAuthStore();
  const { farmers, lands, transactions } = useDataStore();
  const farmer = farmers.find(f => f.user_id === currentUser?.id);
  const myLands = farmer ? lands.filter(l => l.farmer_id === farmer.id) : [];
  const myTx = transactions.filter(t => myLands.some(l => l.id === t.land_id));
  const completed = myTx.filter(t => t.status === "completed" || t.status === "processing");
  const totalGrossIncome = completed.reduce((s, t) => s + t.amount, 0);
  
  // Perhitungan Hak Petani (60% dari Gross)
  const hakPetaniAwal = totalGrossIncome * 0.40; // 40% Cair di Muka
  const hakPetaniEscrow = totalGrossIncome * 0.20; // 20% Escrow (6 Bulan)

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Pendapatan Lahan</h1>
      
      {/* Ringkasan Skema Pencairan */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="border-green-100 bg-green-50/50">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-green-100 text-green-700">
                <Wallet className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-green-800">Dana Dicairkan di Muka (40%)</p>
                <p className="text-3xl font-bold text-green-900 mt-2">{formatRupiah(hakPetaniAwal)}</p>
                <p className="text-xs text-green-700 mt-2">Tersedia dan dapat ditarik ke rekening Anda saat ini.</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-amber-100 bg-amber-50/50">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-amber-100 text-amber-700">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-amber-800">Dana Escrow / Ditahan (20%)</p>
                <p className="text-3xl font-bold text-amber-900 mt-2">{formatRupiah(hakPetaniEscrow)}</p>
                <p className="text-xs text-amber-700 mt-2">Dicairkan estimasi 6 bulan setelah tahap verifikasi tanaman selesai.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg">Riwayat Transaksi</CardTitle></CardHeader>
        <CardContent>{myTx.length === 0 ? (
          <div className="py-12 text-center text-gray-500"><Wallet className="w-10 h-10 mx-auto mb-3 text-gray-300" /><p className="text-sm">Belum ada transaksi pendapatan</p></div>
        ) : (
          <div className="overflow-x-auto"><table className="w-full text-sm min-w-[700px]">
            <thead><tr className="border-b text-left text-gray-500"><th className="pb-3 font-medium whitespace-nowrap">Tanggal</th><th className="pb-3 font-medium whitespace-nowrap">Perusahaan</th><th className="pb-3 font-medium whitespace-nowrap">Lahan</th><th className="pb-3 font-medium text-right whitespace-nowrap">Volume</th><th className="pb-3 font-medium text-right whitespace-nowrap">Jumlah</th><th className="pb-3 font-medium text-center whitespace-nowrap">Escrow</th></tr></thead>
            <tbody>{myTx.map(t => (
              <tr key={t.id} className="border-b last:border-0">
                <td className="py-3 text-gray-600 whitespace-nowrap">{formatTanggalPendek(t.created_at)}</td>
                <td className="py-3 font-medium whitespace-nowrap">{t.company_name}</td>
                <td className="py-3 text-gray-600 whitespace-nowrap">{t.land_name}</td>
                <td className="py-3 text-right whitespace-nowrap">{formatCO2(t.carbon_volume)}</td>
                <td className="py-3 text-right font-medium whitespace-nowrap">{formatRupiah(t.amount)}</td>
                <td className="py-3 text-center whitespace-nowrap"><Badge className={`${getStatusColor(t.escrow_status)} text-xs`}>{translateStatus(t.escrow_status)}</Badge></td>
              </tr>
            ))}</tbody>
          </table></div>
        )}</CardContent>
      </Card>
    </div>
  );
}
