"use client";

import { Factory, Target, Leaf, AlertTriangle, Calculator, Search, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuthStore } from "@/lib/auth-store";
import { useDataStore } from "@/lib/data-store";
import { formatRupiah, formatCO2, formatTanggalPendek, getStatusColor, translateStatus, formatPercentage } from "@/lib/utils";
import { EMISSION_VS_OFFSET_DATA } from "@/lib/mock-data";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Link from "next/link";

export default function PerusahaanDashboardPage() {
  const router = useRouter();
  const { currentUser } = useAuthStore();
  const { companies, transactions, certificates } = useDataStore();
  const company = companies.find(c => c.user_id === currentUser?.id);
  const myTx = company ? transactions.filter(t => t.company_id === company.id) : [];
  const completedTx = myTx.filter(t => t.status === "completed");
  const totalOffset = completedTx.reduce((s, t) => s + t.carbon_volume, 0);
  const baseline = company?.baseline_emission || 0;
  const deficit = Math.max(0, baseline - totalOffset);
  const progress = baseline > 0 ? Math.min(100, (totalOffset / baseline) * 100) : 0;

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-blue-600 to-indigo-700 border-0 text-white">
        <CardContent className="p-6">
          <h2 className="text-2xl font-bold">Selamat datang! 👋</h2>
          <p className="text-blue-100 mt-1">{company?.company_name || currentUser?.name} • {company?.sector}</p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Total Emisi", value: formatCO2(baseline), icon: Factory, color: "text-red-600 bg-red-100" },
          { title: "Progress Net-Zero", value: formatPercentage(progress), icon: Target, color: "text-blue-600 bg-blue-100" },
          { title: "Total Offset", value: formatCO2(totalOffset), icon: Leaf, color: "text-green-600 bg-green-100" },
          { title: "Defisit Tersisa", value: formatCO2(deficit), icon: AlertTriangle, color: "text-amber-600 bg-amber-100" },
        ].map(s => (
          <Card key={s.title} className="border-gray-100"><CardContent className="p-5">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}><s.icon className="w-5 h-5" /></div>
            <p className="text-sm text-gray-500">{s.title}</p><p className="text-xl font-bold text-gray-900 mt-1">{s.value}</p>
          </CardContent></Card>
        ))}
      </div>

      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg">Progress Target Net-Zero</CardTitle></CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm mb-2"><span className="text-gray-500">Offset / Emisi Dasar</span><span className="font-semibold">{formatCO2(totalOffset)} / {formatCO2(baseline)}</span></div>
          <Progress value={progress} className="h-3" />
          <p className="text-xs text-gray-500 mt-2">{formatPercentage(progress)} tercapai menuju target net-zero</p>
        </CardContent>
      </Card>

      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg">Emisi vs Offset</CardTitle></CardHeader>
        <CardContent><div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={EMISSION_VS_OFFSET_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="value" name="Emisi (tCO₂e)" stroke="#EF4444" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="value2" name="Offset (tCO₂e)" stroke="#16A34A" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div></CardContent>
      </Card>

      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg">Pembelian Terbaru</CardTitle></CardHeader>
        <CardContent>{myTx.length === 0 ? (
          <div className="py-8 text-center text-gray-500"><p className="text-sm">Belum ada pembelian kredit karbon</p></div>
        ) : (
          <div className="overflow-x-auto"><table className="w-full text-sm min-w-[600px]">
            <thead><tr className="border-b text-left text-gray-500"><th className="pb-3 font-medium whitespace-nowrap">Tanggal</th><th className="pb-3 font-medium whitespace-nowrap">Lahan</th><th className="pb-3 font-medium whitespace-nowrap">Petani</th><th className="pb-3 font-medium text-right whitespace-nowrap">Volume</th><th className="pb-3 font-medium text-right whitespace-nowrap">Jumlah</th><th className="pb-3 font-medium text-center whitespace-nowrap">Status</th></tr></thead>
            <tbody>{myTx.slice(0, 5).map(t => (
              <tr key={t.id} className="border-b last:border-0">
                <td className="py-3 text-gray-600 whitespace-nowrap">{formatTanggalPendek(t.created_at)}</td><td className="py-3 font-medium whitespace-nowrap">{t.land_name}</td><td className="py-3 text-gray-600 whitespace-nowrap">{t.farmer_name}</td>
                <td className="py-3 text-right whitespace-nowrap">{formatCO2(t.carbon_volume)}</td><td className="py-3 text-right font-medium whitespace-nowrap">{formatRupiah(t.amount)}</td>
                <td className="py-3 text-center whitespace-nowrap"><Badge className={`${getStatusColor(t.status)} text-xs`}>{translateStatus(t.status)}</Badge></td>
              </tr>
            ))}</tbody>
          </table></div>
        )}</CardContent>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link href="/dashboard/perusahaan/emisi"><Button variant="outline" className="w-full h-auto py-4 gap-2"><Calculator className="w-5 h-5 text-blue-600" />Hitung Emisi</Button></Link>
        <Link href="/dashboard/perusahaan/marketplace"><Button variant="outline" className="w-full h-auto py-4 gap-2"><Search className="w-5 h-5 text-green-600" />Cari Kredit Karbon</Button></Link>
        <Button variant="outline" className="h-auto py-4 gap-2" onClick={() => toast.success("Laporan berhasil diunduh (simulasi)")}><Download className="w-5 h-5 text-purple-600" />Unduh Laporan</Button>
      </div>
    </div>
  );
}
