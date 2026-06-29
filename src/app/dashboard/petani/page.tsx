"use client";

import { MapPin, Leaf, Wallet, TrendingUp, FileEdit, Upload, Play } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/lib/auth-store";
import { useDataStore } from "@/lib/data-store";
import { formatRupiah, formatCO2, formatArea, formatTanggalPendek, getStatusColor, translateStatus } from "@/lib/utils";
import { MONTHLY_CARBON_DATA } from "@/lib/mock-data";
import { toast } from "sonner";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function PetaniDashboardPage() {
  const { currentUser } = useAuthStore();
  const { farmers, lands, transactions, certificates } = useDataStore();
  
  const farmer = farmers.find(f => f.user_id === currentUser?.id);
  const myLands = farmer ? lands.filter(l => l.farmer_id === farmer.id) : [];
  const myTransactions = transactions.filter(t => myLands.some(l => l.id === t.land_id));
  const myCerts = farmer ? certificates.filter(c => c.farmer_id === farmer.id) : [];

  const totalCarbon = myLands.reduce((sum, l) => sum + l.carbon_estimation, 0);
  const totalIncome = myTransactions.filter(t => t.status === "completed").reduce((sum, t) => sum + t.amount, 0);
  const avgScore = myLands.length > 0 ? myLands.reduce((sum, l) => sum + l.sustainability_score, 0) / myLands.length : 0;

  const stats = [
    { title: "Total Lahan", value: `${myLands.length} Lahan`, icon: MapPin, color: "text-blue-600 bg-blue-100" },
    { title: "Estimasi Karbon", value: formatCO2(totalCarbon), icon: Leaf, color: "text-green-600 bg-green-100" },
    { title: "Total Pendapatan", value: formatRupiah(totalIncome), icon: Wallet, color: "text-amber-600 bg-amber-100" },
    { title: "Skor Keberlanjutan", value: `${avgScore.toFixed(1)}/10`, icon: TrendingUp, color: "text-purple-600 bg-purple-100" },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <Card className="bg-gradient-to-r from-green-600 to-emerald-700 border-0 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Selamat datang, {currentUser?.name}! 👋</h2>
              <p className="text-green-100 mt-1">Kelola lahan dan pantau pendapatan karbon Anda</p>
            </div>
            <Badge className="bg-white/20 text-white border-white/30">Terverifikasi ✓</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.title} className="border-gray-100 hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.color}`}>
                  <s.icon className="w-5 h-5" />
                </div>
              </div>
              <p className="text-sm text-gray-500">{s.title}</p>
              <p className="text-xl font-bold text-gray-900 mt-1">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart */}
      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg">Penyerapan Karbon Bulanan</CardTitle></CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_CARBON_DATA}>
                <defs>
                  <linearGradient id="colorCarbon" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16A34A" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#16A34A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(value: number) => [`${value} tCO₂e`, "Penyerapan"]} />
                <Area type="monotone" dataKey="value" stroke="#16A34A" strokeWidth={2} fill="url(#colorCarbon)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Recent Transactions */}
      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg">Transaksi Terbaru</CardTitle></CardHeader>
        <CardContent>
          {myTransactions.length === 0 ? (
            <div className="text-center py-8 text-gray-500"><p className="text-sm">Belum ada transaksi. Kredit karbon Anda akan muncul di sini setelah ada pembelian.</p></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b text-left text-gray-500">
                  <th className="pb-3 font-medium">Tanggal</th><th className="pb-3 font-medium">Perusahaan</th><th className="pb-3 font-medium">Lahan</th><th className="pb-3 font-medium text-right">Volume</th><th className="pb-3 font-medium text-right">Jumlah</th><th className="pb-3 font-medium text-center">Status</th>
                </tr></thead>
                <tbody>
                  {myTransactions.slice(0, 5).map(t => (
                    <tr key={t.id} className="border-b last:border-0">
                      <td className="py-3 text-gray-600">{formatTanggalPendek(t.created_at)}</td>
                      <td className="py-3 font-medium text-gray-900">{t.company_name}</td>
                      <td className="py-3 text-gray-600">{t.land_name}</td>
                      <td className="py-3 text-right text-gray-900">{formatCO2(t.carbon_volume)}</td>
                      <td className="py-3 text-right font-medium text-gray-900">{formatRupiah(t.amount)}</td>
                      <td className="py-3 text-center"><Badge className={`${getStatusColor(t.status)} text-xs`}>{translateStatus(t.status)}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Button variant="outline" className="h-auto py-4 gap-2 border-gray-200 hover:border-green-200 hover:bg-green-50" onClick={() => toast.info("Fitur edit profil akan segera tersedia")}>
          <FileEdit className="w-5 h-5 text-green-600" /><span>Edit Profil</span>
        </Button>
        <Button variant="outline" className="h-auto py-4 gap-2 border-gray-200 hover:border-green-200 hover:bg-green-50" onClick={() => toast.info("Fitur unggah dokumen akan segera tersedia")}>
          <Upload className="w-5 h-5 text-blue-600" /><span>Unggah Dokumen</span>
        </Button>
        <Button variant="outline" className="h-auto py-4 gap-2 border-gray-200 hover:border-green-200 hover:bg-green-50" onClick={() => toast.info("Monitoring MRV akan segera dimulai")}>
          <Play className="w-5 h-5 text-purple-600" /><span>Mulai Monitoring</span>
        </Button>
      </div>
    </div>
  );
}
