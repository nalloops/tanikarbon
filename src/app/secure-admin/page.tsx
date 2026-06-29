"use client";

import { Users, Clock, Sprout, Building2, Receipt, Leaf, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useDataStore } from "@/lib/data-store";
import { formatCO2, formatTanggalPendek } from "@/lib/utils";
import { REGISTRATION_TREND_DATA } from "@/lib/mock-data";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import Link from "next/link";

export default function AdminDashboardPage() {
  const { users, transactions, lands, auditLogs } = useDataStore();
  const pending = users.filter(u => u.status === "pending");
  const petaniAktif = users.filter(u => u.role === "petani" && u.status === "verified");
  const perusahaanAktif = users.filter(u => u.role === "perusahaan" && u.status === "verified");
  const totalVolume = transactions.filter(t => t.status === "completed").reduce((s, t) => s + t.carbon_volume, 0);

  const stats = [
    { title: "Total Pengguna", value: users.length, icon: Users, color: "text-blue-600 bg-blue-100" },
    { title: "Menunggu Verifikasi", value: pending.length, icon: Clock, color: pending.length > 0 ? "text-amber-600 bg-amber-100" : "text-green-600 bg-green-100" },
    { title: "Petani Aktif", value: petaniAktif.length, icon: Sprout, color: "text-green-600 bg-green-100" },
    { title: "Perusahaan Aktif", value: perusahaanAktif.length, icon: Building2, color: "text-indigo-600 bg-indigo-100" },
    { title: "Total Transaksi", value: transactions.length, icon: Receipt, color: "text-purple-600 bg-purple-100" },
    { title: "Total Volume CO₂", value: formatCO2(totalVolume), icon: Leaf, color: "text-emerald-600 bg-emerald-100" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Ringkasan Admin</h1>

      {pending.length > 0 && (
        <Link href="/secure-admin/verifikasi">
          <Card className="border-amber-200 bg-amber-50 hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4 flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600" />
              <p className="text-sm font-medium text-amber-800">{pending.length} pendaftaran menunggu verifikasi</p>
              <Badge className="bg-amber-200 text-amber-800 text-xs ml-auto">Perlu Tindakan</Badge>
            </CardContent>
          </Card>
        </Link>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map(s => (
          <Card key={s.title} className="border-gray-100 hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}><s.icon className="w-5 h-5" /></div>
              <p className="text-sm text-gray-500">{s.title}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg">Tren Pendaftaran</CardTitle></CardHeader>
        <CardContent><div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={REGISTRATION_TREND_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" name="Petani" fill="#16A34A" radius={[4, 4, 0, 0]} />
              <Bar dataKey="value2" name="Perusahaan" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div></CardContent>
      </Card>

      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg">Aktivitas Terbaru</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {auditLogs.slice(-5).reverse().map(log => (
              <div key={log.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-green-400 mt-2 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{log.action}</p>
                  <p className="text-xs text-gray-500">{log.target} • {log.details}</p>
                </div>
                <span className="text-xs text-gray-400 flex-shrink-0">{formatTanggalPendek(log.created_at)}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
