"use client";

import { Card, CardContent } from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function AuditLogPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Audit Log</h1>
      <Card className="border-gray-100">
        <CardContent className="py-12 text-center">
          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Halaman Audit Log (Segera Hadir)</h3>
          <p className="text-gray-500 max-w-md mx-auto">
            Halaman ini akan menampilkan log riwayat aksi yang dilakukan oleh Admin dan Sistem untuk keperluan audit (compliance).
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
