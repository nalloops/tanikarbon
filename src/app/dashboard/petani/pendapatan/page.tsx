"use client";

import { Wallet, TrendingUp, Lock, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuthStore } from "@/lib/auth-store";
import { useDataStore } from "@/lib/data-store";
import { formatRupiah, formatCO2, formatTanggalPendek, getStatusColor, translateStatus } from "@/lib/utils";
import { MONTHLY_INCOME_DATA } from "@/lib/mock-data";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function PendapatanPage() {
  const { currentUser } = useAuthStore();
  const { farmers, lands, transactions } = useDataStore();
  const farmer = farmers.find(f => f.user_id === currentUser?.id);
  const myLands = farmer ? lands.filter(l => l.farmer_id === farmer.id) : [];
  const myTx = transactions.filter(t => myLands.some(l => l.id === t.land_id));
  const completed = myTx.filter(t => t.status === "completed");
  const totalIncome = completed.reduce((s, t) => s + t.amount, 0);
  const held = myTx.filter(t => t.escrow_status === "held").reduce((s, t) => s + t.amount, 0);
  const released = myTx.filter(t => t.escrow_status === "released").reduce((s, t) => s + t.amount, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Pendapatan</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Total Pendapatan", value: formatRupiah(totalIncome), icon: Wallet, color: "text-green-600 bg-green-100" },
          { title: "Bulan Ini", value: formatRupiah(MONTHLY_INCOME_DATA[MONTHLY_INCOME_DATA.length - 1]?.value || 0), icon: TrendingUp, color: "text-blue-600 bg-blue-100" },
          { title: "Escrow Ditahan", value: formatRupiah(held), icon: Lock, color: "text-amber-600 bg-amber-100" },
          { title: "Dana Dicairkan", value: formatRupiah(released), icon: CheckCircle2, color: "text-emerald-600 bg-emerald-100" },
        ].map(s => (
          <Card key={s.title} className="border-gray-100"><CardContent className="p-5">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}><s.icon className="w-5 h-5" /></div>
            <p className="text-sm text-gray-500">{s.title}</p><p className="text-xl font-bold text-gray-900 mt-1">{s.value}</p>
          </CardContent></Card>
        ))}
      </div>
      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg">Pendapatan per Bulan</CardTitle></CardHeader>
        <CardContent><div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MONTHLY_INCOME_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}jt`} />
              <Tooltip formatter={(v: number) => [formatRupiah(v), "Pendapatan"]} />
              <Bar dataKey="value" fill="#16A34A" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div></CardContent>
      </Card>
      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg">Riwayat Transaksi</CardTitle></CardHeader>
        <CardContent>{myTx.length === 0 ? (
          <div className="py-12 text-center text-gray-500"><Wallet className="w-10 h-10 mx-auto mb-3 text-gray-300" /><p className="text-sm">Belum ada transaksi pendapatan</p></div>
        ) : (
          <div className="overflow-x-auto"><table className="w-full text-sm">
            <thead><tr className="border-b text-left text-gray-500"><th className="pb-3 font-medium">Tanggal</th><th className="pb-3 font-medium">Perusahaan</th><th className="pb-3 font-medium">Lahan</th><th className="pb-3 font-medium text-right">Volume</th><th className="pb-3 font-medium text-right">Jumlah</th><th className="pb-3 font-medium text-center">Escrow</th></tr></thead>
            <tbody>{myTx.map(t => (
              <tr key={t.id} className="border-b last:border-0">
                <td className="py-3 text-gray-600">{formatTanggalPendek(t.created_at)}</td>
                <td className="py-3 font-medium">{t.company_name}</td>
                <td className="py-3 text-gray-600">{t.land_name}</td>
                <td className="py-3 text-right">{formatCO2(t.carbon_volume)}</td>
                <td className="py-3 text-right font-medium">{formatRupiah(t.amount)}</td>
                <td className="py-3 text-center"><Badge className={`${getStatusColor(t.escrow_status)} text-xs`}>{translateStatus(t.escrow_status)}</Badge></td>
              </tr>
            ))}</tbody>
          </table></div>
        )}</CardContent>
      </Card>
    </div>
  );
}
