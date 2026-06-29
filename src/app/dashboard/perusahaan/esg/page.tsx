"use client";

import { FileBarChart, Download, TreePine, Car, Leaf } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/lib/auth-store";
import { useDataStore } from "@/lib/data-store";
import { formatCO2 } from "@/lib/utils";
import { toast } from "sonner";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function ESGPage() {
  const { currentUser } = useAuthStore();
  const { companies, transactions } = useDataStore();
  const company = companies.find(c => c.user_id === currentUser?.id);
  const totalOffset = company ? transactions.filter(t => t.company_id === company.id && t.status === "completed").reduce((s, t) => s + t.carbon_volume, 0) : 0;

  const esgScores = [
    { category: "Environmental", score: 78, color: "text-green-600", bg: "bg-green-100", progressColor: "bg-green-500", recommendations: ["Meningkatkan penggunaan energi terbarukan", "Implementasi program daur ulang internal", "Mengurangi emisi Scope 3 melalui rantai pasok hijau"] },
    { category: "Social", score: 85, color: "text-blue-600", bg: "bg-blue-100", progressColor: "bg-blue-500", recommendations: ["Memperluas program pemberdayaan petani lokal", "Meningkatkan keberagaman tenaga kerja", "Program kesehatan komunitas sekitar operasional"] },
    { category: "Governance", score: 72, color: "text-purple-600", bg: "bg-purple-100", progressColor: "bg-purple-500", recommendations: ["Membentuk komite keberlanjutan di tingkat direksi", "Meningkatkan transparansi pelaporan emisi", "Audit eksternal reguler untuk carbon credit"] },
  ];

  const chartData = esgScores.map(s => ({ name: s.category, skor: s.score }));
  const trees = Math.round(totalOffset * 16.5);
  const carKm = Math.round(totalOffset * 4020);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Laporan ESG</h1>
        <Button variant="outline" className="gap-2" onClick={() => toast.success("Laporan ESG berhasil diunduh (simulasi)")}><Download className="w-4 h-4" />Unduh Laporan</Button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {esgScores.map(s => (
          <Card key={s.category} className="border-gray-100 hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4"><h3 className={`font-semibold ${s.color}`}>{s.category}</h3><span className={`text-2xl font-bold ${s.color}`}>{s.score}</span></div>
              <Progress value={s.score} className="h-2.5 mb-4" />
              <p className="text-xs text-gray-500 mb-2">Rekomendasi:</p>
              <ul className="space-y-1.5">{s.recommendations.map((r, i) => <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5"><span className="mt-0.5 w-1 h-1 rounded-full bg-gray-400 flex-shrink-0" />{r}</li>)}</ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg">Skor ESG</CardTitle></CardHeader>
        <CardContent><div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} width={100} />
              <Tooltip formatter={(v: number) => [`${v}/100`, "Skor"]} />
              <Bar dataKey="skor" fill="#16A34A" radius={[0, 6, 6, 0]} barSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </div></CardContent>
      </Card>

      <Card className="border-gray-100 bg-gradient-to-r from-green-50 to-emerald-50">
        <CardHeader><CardTitle className="text-lg">Dampak Carbon Offset</CardTitle></CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-xl text-center"><Leaf className="w-8 h-8 text-green-600 mx-auto mb-2" /><p className="text-2xl font-bold text-gray-900">{formatCO2(totalOffset)}</p><p className="text-xs text-gray-500">Total Offset</p></div>
            <div className="p-4 bg-white rounded-xl text-center"><TreePine className="w-8 h-8 text-green-600 mx-auto mb-2" /><p className="text-2xl font-bold text-gray-900">{trees.toLocaleString("id-ID")}</p><p className="text-xs text-gray-500">Setara Pohon Ditanam</p></div>
            <div className="p-4 bg-white rounded-xl text-center"><Car className="w-8 h-8 text-blue-600 mx-auto mb-2" /><p className="text-2xl font-bold text-gray-900">{carKm.toLocaleString("id-ID")} km</p><p className="text-xs text-gray-500">Setara Emisi Kendaraan</p></div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
