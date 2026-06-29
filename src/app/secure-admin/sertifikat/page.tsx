"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Search } from "lucide-react";

export default function SertifikatAdminPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Sertifikat Karbon</h1>
      <Card className="border-gray-100">
        <CardContent className="py-12 text-center">
          <Award className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Halaman Sertifikat (Segera Hadir)</h3>
          <p className="text-gray-500 max-w-md mx-auto">
            Halaman ini nantinya akan menampilkan semua sertifikat karbon yang diterbitkan, lengkap dengan nomor seri dan blockchain hash.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
