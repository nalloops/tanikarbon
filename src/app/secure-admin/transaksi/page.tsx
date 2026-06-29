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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
          <div className="overflow-x-auto"><table className="w-full text-sm min-w-[800px]">
            <thead><tr className="border-b text-left text-gray-500"><th className="pb-3 font-medium whitespace-nowrap">ID</th><th className="pb-3 font-medium whitespace-nowrap">Tanggal</th><th className="pb-3 font-medium whitespace-nowrap">Perusahaan</th><th className="pb-3 font-medium whitespace-nowrap">Lahan</th><th className="pb-3 font-medium whitespace-nowrap">Petani</th><th className="pb-3 font-medium text-right whitespace-nowrap">Volume</th><th className="pb-3 font-medium text-right whitespace-nowrap">Jumlah</th><th className="pb-3 font-medium text-center whitespace-nowrap">Status</th></tr></thead>
            <tbody>{transactions.map((t, i) => (
              <tr key={t.id} className="border-b last:border-0">
                <td className="py-3 text-gray-500 font-mono text-xs whitespace-nowrap">{t.id.slice(0, 8)}</td><td className="py-3 whitespace-nowrap">{formatTanggalPendek(t.created_at)}</td>
                <td className="py-3 font-medium whitespace-nowrap">{t.company_name}</td><td className="py-3 whitespace-nowrap">{t.land_name}</td><td className="py-3 text-gray-600 whitespace-nowrap">{t.farmer_name}</td>
                <td className="py-3 text-right whitespace-nowrap">{formatCO2(t.carbon_volume)}</td><td className="py-3 text-right font-medium whitespace-nowrap">{formatRupiah(t.amount)}</td>
                <td className="py-3 text-center whitespace-nowrap"><Badge className={`${getStatusColor(t.status)} text-xs`}>{translateStatus(t.status)}</Badge></td>
              </tr>
            ))}</tbody>
          </table></div>
        </CardContent>
      </Card>
    </div>
  );
}
