"use client";

import { Leaf, TrendingUp, Shield, Play } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuthStore } from "@/lib/auth-store";
import { useDataStore } from "@/lib/data-store";
import { formatCO2, formatArea, getStatusColor, translateStatus } from "@/lib/utils";
import { toast } from "sonner";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function KarbonPage() {
  const { currentUser } = useAuthStore();
  const { farmers, lands } = useDataStore();
  const farmer = farmers.find(f => f.user_id === currentUser?.id);
  const myLands = farmer ? lands.filter(l => l.farmer_id === farmer.id) : [];

  const totalCarbon = myLands.reduce((s, l) => s + l.carbon_estimation, 0);
  const totalArea = myLands.reduce((s, l) => s + l.area, 0);
  const avgScore = myLands.length > 0 ? myLands.reduce((s, l) => s + l.sustainability_score, 0) / myLands.length : 0;
  const avgTrust = myLands.length > 0 ? myLands.reduce((s, l) => s + l.trust_score, 0) / myLands.length : 0;

  const chartData = myLands.map(l => ({ name: l.name.length > 15 ? l.name.substring(0, 15) + "..." : l.name, karbon: l.carbon_estimation }));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Penyerapan Karbon</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Total Karbon Diserap", value: formatCO2(totalCarbon), icon: Leaf, color: "text-green-600 bg-green-100" },
          { title: "Rata-rata per Hektar", value: totalArea > 0 ? formatCO2(totalCarbon / totalArea) : "0 tCO₂e", icon: TrendingUp, color: "text-blue-600 bg-blue-100" },
          { title: "Skor Keberlanjutan", value: `${avgScore.toFixed(1)}/10`, icon: Shield, color: "text-purple-600 bg-purple-100" },
          { title: "Skor Kepercayaan", value: `${avgTrust.toFixed(1)}/10`, icon: Shield, color: "text-amber-600 bg-amber-100" },
        ].map(s => (
          <Card key={s.title} className="border-gray-100">
            <CardContent className="p-5">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}><s.icon className="w-5 h-5" /></div>
              <p className="text-sm text-gray-500">{s.title}</p>
              <p className="text-xl font-bold text-gray-900 mt-1">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {myLands.length > 0 && (
        <Card className="border-gray-100">
          <CardHeader><CardTitle className="text-lg">Estimasi Karbon per Lahan</CardTitle></CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(v: number) => [`${v} tCO₂e`, "Karbon"]} />
                  <Bar dataKey="karbon" fill="#16A34A" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg">Detail per Lahan</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b text-left text-gray-500"><th className="pb-3 font-medium">Lahan</th><th className="pb-3 font-medium">Lokasi</th><th className="pb-3 font-medium text-right">Luas</th><th className="pb-3 font-medium text-right">Karbon</th><th className="pb-3 font-medium text-center">Skor</th><th className="pb-3 font-medium text-center">MRV</th></tr></thead>
              <tbody>
                {myLands.map(l => (
                  <tr key={l.id} className="border-b last:border-0">
                    <td className="py-3 font-medium text-gray-900">{l.name}</td>
                    <td className="py-3 text-gray-600">{l.location}</td>
                    <td className="py-3 text-right">{formatArea(l.area)}</td>
                    <td className="py-3 text-right font-medium text-green-700">{formatCO2(l.carbon_estimation)}</td>
                    <td className="py-3 text-center">{l.sustainability_score}/10</td>
                    <td className="py-3 text-center"><Badge className={`${getStatusColor(l.mrv_status)} text-xs`}>{translateStatus(l.mrv_status)}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg">Status Monitoring MRV</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            {myLands.map(l => (
              <div key={l.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-medium text-gray-900">{l.name}</p>
                  <Badge className={`${getStatusColor(l.mrv_status)} text-xs mt-1`}>{translateStatus(l.mrv_status)}</Badge>
                </div>
                <Button size="sm" variant="outline" className="gap-1" onClick={() => toast.info(`Monitoring MRV untuk ${l.name} akan segera dimulai`)}><Play className="w-3 h-3" />Mulai</Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
