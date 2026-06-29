'use client';

import Link from 'next/link';
import { Clock, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuthStore } from '@/store/useAuthStore';

export default function PendingVerificationPage() {
  const { user, logout } = useAuthStore();

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 bg-gray-50">
      <Card className="w-full max-w-md shadow-lg border-0 text-center">
        <CardHeader className="space-y-4">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-100">
            <Clock className="h-10 w-10 text-orange-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">Menunggu Verifikasi</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 mb-4">
            Halo <strong>{user?.name || 'Pengguna'}</strong>,<br/>
            Akun Anda saat ini sedang dalam proses verifikasi oleh tim admin kami.
          </p>
          <div className="p-4 bg-orange-50 rounded-lg border border-orange-100 text-sm text-orange-800 text-left">
            <ul className="list-disc pl-5 space-y-1">
              <li>Tim kami sedang meninjau dokumen yang Anda unggah.</li>
              <li>Proses ini biasanya memakan waktu 1-3 hari kerja.</li>
              <li>Anda akan menerima pemberitahuan setelah akun disetujui.</li>
            </ul>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-3 pb-8">
          <Button variant="outline" className="w-full" onClick={logout}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Keluar & Kembali ke Beranda
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
