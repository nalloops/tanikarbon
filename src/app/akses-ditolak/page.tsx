"use client";

import Link from "next/link";
import { ShieldX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AccessDeniedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center max-w-md">
        <div className="mx-auto w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mb-6">
          <ShieldX className="w-10 h-10 text-red-500" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Akses Ditolak</h1>
        <p className="text-gray-500 mb-8">Anda tidak memiliki izin untuk mengakses halaman ini. Pastikan Anda login dengan akun yang benar.</p>
        <Link href="/">
          <Button className="bg-green-600 hover:bg-green-700 text-white px-8">Kembali ke Beranda</Button>
        </Link>
      </div>
    </div>
  );
}
