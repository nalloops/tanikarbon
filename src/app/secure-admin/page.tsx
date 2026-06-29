'use client';

import { Users, Building, Sprout, AlertCircle, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useDataStore } from '@/store/useDataStore';

export default function AdminDashboardPage() {
  const { users, farmers, companies, lands } = useDataStore();

  const pendingUsers = users.filter((u) => u.status === 'menunggu_verifikasi').length;
  const activeFarmers = farmers.length;
  const activeCompanies = companies.length;
  const totalLands = lands.length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Dashboard Admin</h1>
        <p className="text-gray-500">Ringkasan aktivitas platform TaniKarbon.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-gray-600">Menunggu Verifikasi</CardTitle>
            <AlertCircle className="w-4 h-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{pendingUsers}</div>
            <p className="text-xs text-gray-500 mt-1">Pengguna butuh persetujuan</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-gray-600">Total Petani</CardTitle>
            <Sprout className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{activeFarmers}</div>
            <p className="text-xs text-gray-500 mt-1">Petani terdaftar</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-gray-600">Total Perusahaan</CardTitle>
            <Building className="w-4 h-4 text-indigo-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{activeCompanies}</div>
            <p className="text-xs text-gray-500 mt-1">Perusahaan terdaftar</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-gray-600">Total Lahan</CardTitle>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{totalLands}</div>
            <p className="text-xs text-gray-500 mt-1">Lahan yang didaftarkan</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Placeholder for charts/logs */}
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Aktivitas Terbaru</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-gray-500 text-sm">
              Belum ada aktivitas yang tercatat.
            </div>
          </CardContent>
        </Card>
        
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Log Sistem Audit</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-gray-500 text-sm">
              Sistem berjalan normal.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
