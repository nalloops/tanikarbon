"use client";

import { useState } from "react";
import { Receipt, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAuthStore } from "@/lib/auth-store";
import { useDataStore } from "@/lib/data-store";
import { formatRupiah, formatCO2, formatTanggalPendek, getStatusColor, translateStatus } from "@/lib/utils";
import { Transaction } from "@/lib/types";

export default function TransaksiPage() {
  const { currentUser } = useAuthStore();
  const { companies, transactions } = useDataStore();
  const company = companies.find(c => c.user_id === currentUser?.id);
  const myTx = company ? transactions.filter(t => t.company_id === company.id) : [];
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<Transaction | null>(null);

  const filtered = filter === "all" ? myTx : myTx.filter(t => t.status === filter);
  const totalSpent = myTx.filter(t => t.status === "completed").reduce((s, t) => s + t.amount, 0);
  const totalVol = myTx.filter(t => t.status === "completed").reduce((s, t) => s + t.carbon_volume, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Riwayat Transaksi</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Total Transaksi", value: myTx.length.toString() },
          { title: "Total Pembelian", value: formatRupiah(totalSpent) },
          { title: "Total Volume", value: formatCO2(totalVol) },
          { title: "Transaksi Sukses", value: myTx.filter(t => t.status === "completed").length.toString() },
        ].map(s => (
          <Card key={s.title} className="border-gray-100"><CardContent className="p-5"><p className="text-sm text-gray-500">{s.title}</p><p className="text-xl font-bold text-gray-900 mt-1">{s.value}</p></CardContent></Card>
        ))}
      </div>
      <Card className="border-gray-100">
        <CardHeader><div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"><CardTitle className="text-lg">Daftar Transaksi</CardTitle>
          <Select value={filter} onValueChange={(v) => setFilter(v || "")}><SelectTrigger className="w-full sm:w-40"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">Semua</SelectItem><SelectItem value="pending">Menunggu</SelectItem><SelectItem value="processing">Diproses</SelectItem><SelectItem value="completed">Selesai</SelectItem><SelectItem value="cancelled">Dibatalkan</SelectItem></SelectContent></Select>
        </div></CardHeader>
        <CardContent>{filtered.length === 0 ? <div className="py-12 text-center text-gray-500"><Receipt className="w-10 h-10 mx-auto mb-3 text-gray-300" /><p className="text-sm">Tidak ada transaksi</p></div> : (
          <div className="overflow-x-auto"><table className="w-full text-sm min-w-[800px]">
            <thead><tr className="border-b text-left text-gray-500"><th className="pb-3 font-medium whitespace-nowrap">No</th><th className="pb-3 font-medium whitespace-nowrap">Tanggal</th><th className="pb-3 font-medium whitespace-nowrap">Lahan</th><th className="pb-3 font-medium whitespace-nowrap">Petani</th><th className="pb-3 font-medium text-right whitespace-nowrap">Volume</th><th className="pb-3 font-medium text-right whitespace-nowrap">Jumlah</th><th className="pb-3 font-medium text-center whitespace-nowrap">Status</th><th className="pb-3 font-medium text-center whitespace-nowrap">Aksi</th></tr></thead>
            <tbody>{filtered.map((t, i) => (
              <tr key={t.id} className="border-b last:border-0">
                <td className="py-3 text-gray-500 whitespace-nowrap">{i + 1}</td><td className="py-3 whitespace-nowrap">{formatTanggalPendek(t.created_at)}</td><td className="py-3 font-medium whitespace-nowrap">{t.land_name}</td><td className="py-3 text-gray-600 whitespace-nowrap">{t.farmer_name}</td>
                <td className="py-3 text-right whitespace-nowrap">{formatCO2(t.carbon_volume)}</td><td className="py-3 text-right font-medium whitespace-nowrap">{formatRupiah(t.amount)}</td>
                <td className="py-3 text-center whitespace-nowrap"><Badge className={`${getStatusColor(t.status)} text-xs`}>{translateStatus(t.status)}</Badge></td>
                <td className="py-3 text-center whitespace-nowrap"><Button size="sm" variant="ghost" onClick={() => setSelected(t)}><Eye className="w-4 h-4" /></Button></td>
              </tr>
            ))}</tbody>
          </table></div>
        )}</CardContent>
      </Card>
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent><DialogHeader><DialogTitle>Detail Transaksi</DialogTitle></DialogHeader>
          {selected && <div className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <div><span className="text-gray-500">Lahan</span><p className="font-medium">{selected.land_name}</p></div>
              <div><span className="text-gray-500">Petani</span><p className="font-medium">{selected.farmer_name}</p></div>
              <div><span className="text-gray-500">Volume</span><p className="font-medium text-green-700">{formatCO2(selected.carbon_volume)}</p></div>
              <div><span className="text-gray-500">Jumlah</span><p className="font-medium">{formatRupiah(selected.amount)}</p></div>
              <div><span className="text-gray-500">Status</span><p><Badge className={`${getStatusColor(selected.status)} text-xs`}>{translateStatus(selected.status)}</Badge></p></div>
              <div><span className="text-gray-500">Escrow</span><p><Badge className={`${getStatusColor(selected.escrow_status)} text-xs`}>{translateStatus(selected.escrow_status)}</Badge></p></div>
              <div><span className="text-gray-500">Tanggal</span><p className="font-medium">{formatTanggalPendek(selected.created_at)}</p></div>
            </div>
          </div>}
        </DialogContent>
      </Dialog>
    </div>
  );
}
