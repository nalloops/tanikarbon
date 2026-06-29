"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ShieldAlert } from "lucide-react";

export default function RiskMonitorPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Risk Monitor</h1>
      <Card className="border-gray-100">
        <CardContent className="py-12 text-center">
          <ShieldAlert className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Halaman Risk Monitor (Segera Hadir)</h3>
          <p className="text-gray-500 max-w-md mx-auto">
            Halaman ini nantinya akan menampilkan peringatan dini jika ada anomali verifikasi lahan atau potensi penipuan (fraud detection).
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
