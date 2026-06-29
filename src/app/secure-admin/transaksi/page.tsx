"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useDataStore } from "@/lib/data-store";
import { formatRupiah, formatCO2, formatTanggalPendek, getStatusColor, translateStatus } from "@/lib/utils";

export default function AdminTransaksiPage() {
  const { transactions } = useDataStore();
  const completed = transactions.filter(t => t.status === "completed");
  const totalVol = completed.reduce((s, t) => s + t.carbon_volume, 0);
  const totalVal = completed.reduce((s, t) => s + t.amount, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Monitoring Transaksi</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Total Transaksi", value: transactions.length.toString() },
          { title: "Total Volume", value: formatCO2(totalVol) },
          { title: "Total Nilai", value: formatRupiah(totalVal) },
          { title: "Rata-rata", value: completed.length > 0 ? formatRupiah(totalVal / completed.length) : "Rp 0" },
        ].map(s => (
          <Card key={s.title} className="border-gray-100"><CardContent className="p-5"><p className="text-sm text-gray-500">{s.title}</p><p className="text-xl font-bold text-gray-900 mt-1">{s.value}</p></CardContent></Card>
        ))}
      </div>
      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg">Semua Transaksi</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto"><table className="w-full text-sm">
            <thead><tr className="border-b text-left text-gray-500"><th className="pb-3 font-medium">ID</th><th className="pb-3 font-medium">Tanggal</th><th className="pb-3 font-medium">Perusahaan</th><th className="pb-3 font-medium">Lahan</th><th className="pb-3 font-medium">Petani</th><th className="pb-3 font-medium text-right">Volume</th><th className="pb-3 font-medium text-right">Jumlah</th><th className="pb-3 font-medium text-center">Status</th></tr></thead>
            <tbody>{transactions.map((t, i) => (
              <tr key={t.id} className="border-b last:border-0">
                <td className="py-3 text-gray-500 font-mono text-xs">{t.id.slice(0, 8)}</td><td className="py-3">{formatTanggalPendek(t.created_at)}</td>
                <td className="py-3 font-medium">{t.company_name}</td><td className="py-3">{t.land_name}</td><td className="py-3 text-gray-600">{t.farmer_name}</td>
                <td className="py-3 text-right">{formatCO2(t.carbon_volume)}</td><td className="py-3 text-right font-medium">{formatRupiah(t.amount)}</td>
                <td className="py-3 text-center"><Badge className={`${getStatusColor(t.status)} text-xs`}>{translateStatus(t.status)}</Badge></td>
              </tr>
            ))}</tbody>
          </table></div>
        </CardContent>
      </Card>
    </div>
  );
}
