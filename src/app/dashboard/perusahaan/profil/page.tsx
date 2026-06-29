"use client";

import { Building2, Mail, Phone, Globe, Users, Target, Edit, LogOut, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuthStore } from "@/lib/auth-store";
import { useDataStore } from "@/lib/data-store";
import { formatTanggal, formatCO2, translateStatus, getStatusColor } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function ProfilPerusahaanPage() {
  const router = useRouter();
  const { currentUser, logout } = useAuthStore();
  const { companies } = useDataStore();
  const company = companies.find(c => c.user_id === currentUser?.id);
  const handleLogout = () => { logout(); router.push("/"); };

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900">Profil Perusahaan</h1>
      <Card className="border-gray-100 overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-blue-500 to-indigo-600" />
        <CardContent className="relative px-6 pb-6">
          <div className="flex items-end gap-4 -mt-10 mb-4">
            <div className="w-20 h-20 rounded-full bg-white border-4 border-white shadow-md flex items-center justify-center text-2xl font-bold text-blue-700 bg-blue-100"><Building2 className="w-8 h-8" /></div>
            <div className="pb-1">
              <h2 className="text-xl font-bold text-gray-900">{company?.company_name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <Badge className="bg-blue-100 text-blue-700 border-blue-200 text-xs">{company?.sector}</Badge>
                <Badge className={`${getStatusColor(currentUser?.status || "")} text-xs`}>{translateStatus(currentUser?.status || "")}</Badge>
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-500">Bergabung sejak {formatTanggal(currentUser?.created_at || "")}</p>
        </CardContent>
      </Card>
      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg">Informasi Perusahaan</CardTitle></CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3"><Mail className="w-4 h-4 text-gray-400" /><div><p className="text-gray-500">Email</p><p className="font-medium">{company?.email_company || currentUser?.email}</p></div></div>
            <div className="flex items-center gap-3"><Phone className="w-4 h-4 text-gray-400" /><div><p className="text-gray-500">Telepon</p><p className="font-medium">{company?.contact_number}</p></div></div>
            <div className="flex items-center gap-3"><Globe className="w-4 h-4 text-gray-400" /><div><p className="text-gray-500">NPWP</p><p className="font-medium">{company?.npwp}</p></div></div>
            <div className="flex items-center gap-3"><Users className="w-4 h-4 text-gray-400" /><div><p className="text-gray-500">Jumlah Karyawan</p><p className="font-medium">{company?.employee_count}</p></div></div>
          </div>
          <Separator />
          <div><p className="text-gray-500 mb-1">Emisi Karbon Dasar</p><p className="font-semibold text-red-600 text-lg">{formatCO2(company?.baseline_emission || 0)}/tahun</p></div>
          <div><p className="text-gray-500 mb-1">Aktivitas Bisnis</p><p className="font-medium">{company?.business_activity}</p></div>
          <div><p className="text-gray-500 mb-1">Target Keberlanjutan</p><p className="font-medium">{company?.sustainability_goal}</p></div>
        </CardContent>
      </Card>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button variant="outline" className="gap-2 flex-1" onClick={() => toast.info("Fitur edit profil akan segera tersedia")}><Edit className="w-4 h-4" />Edit Profil</Button>
        <Button variant="outline" className="gap-2 flex-1" onClick={() => toast.success("Laporan berhasil diunduh (simulasi)")}><Download className="w-4 h-4" />Unduh Laporan</Button>
      </div>
      <Separator />
      <Button variant="outline" className="gap-2 text-red-600 border-red-200 hover:bg-red-50" onClick={handleLogout}><LogOut className="w-4 h-4" />Keluar dari Akun</Button>
    </div>
  );
}
