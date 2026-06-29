"use client";

import { User, Mail, Phone, MapPin, FileText, Edit, Download, LogOut, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuthStore } from "@/lib/auth-store";
import { useDataStore } from "@/lib/data-store";
import { formatTanggal, translateStatus, getStatusColor } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function ProfilPetaniPage() {
  const router = useRouter();
  const { currentUser, logout } = useAuthStore();
  const { farmers } = useDataStore();
  const farmer = farmers.find(f => f.user_id === currentUser?.id);

  const handleLogout = () => { logout(); router.push("/"); };

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900">Profil Saya</h1>
      <Card className="border-gray-100 overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-green-500 to-emerald-600" />
        <CardContent className="relative px-6 pb-6">
          <div className="flex items-end gap-4 -mt-10 mb-4">
            <div className="w-20 h-20 rounded-full bg-white border-4 border-white shadow-md flex items-center justify-center text-2xl font-bold text-green-700 bg-green-100">
              {currentUser?.name.charAt(0)}
            </div>
            <div className="pb-1">
              <h2 className="text-xl font-bold text-gray-900">{currentUser?.name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <Badge className="bg-green-100 text-green-700 border-green-200 text-xs">Petani</Badge>
                <Badge className={`${getStatusColor(currentUser?.status || "")} text-xs`}>{translateStatus(currentUser?.status || "")}</Badge>
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-500">Bergabung sejak {formatTanggal(currentUser?.created_at || "")}</p>
        </CardContent>
      </Card>

      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg">Informasi Pribadi</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-3"><Mail className="w-4 h-4 text-gray-400" /><div><p className="text-gray-500">Email</p><p className="font-medium">{currentUser?.email}</p></div></div>
            <div className="flex items-center gap-3"><Phone className="w-4 h-4 text-gray-400" /><div><p className="text-gray-500">Telepon</p><p className="font-medium">{farmer?.phone || currentUser?.phone || "-"}</p></div></div>
            <div className="flex items-center gap-3"><Shield className="w-4 h-4 text-gray-400" /><div><p className="text-gray-500">NIK</p><p className="font-medium">{farmer?.nik || "-"}</p></div></div>
            <div className="flex items-center gap-3"><User className="w-4 h-4 text-gray-400" /><div><p className="text-gray-500">Username</p><p className="font-medium">{currentUser?.username || "-"}</p></div></div>
          </div>
          {farmer?.address && (
            <div className="flex items-start gap-3 text-sm"><MapPin className="w-4 h-4 text-gray-400 mt-0.5" /><div><p className="text-gray-500">Alamat</p><p className="font-medium">{farmer.address}</p></div></div>
          )}
        </CardContent>
      </Card>

      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg">Dokumen</CardTitle></CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"><FileText className="w-5 h-5 text-green-600" /><div><p className="text-sm font-medium">Foto KTP</p><Badge className="bg-green-100 text-green-700 text-xs mt-1">Terunggah</Badge></div></div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl"><FileText className="w-5 h-5 text-green-600" /><div><p className="text-sm font-medium">Dokumen Lahan</p><Badge className="bg-green-100 text-green-700 text-xs mt-1">Terunggah</Badge></div></div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button variant="outline" className="gap-2 flex-1" onClick={() => toast.info("Fitur edit profil akan segera tersedia")}><Edit className="w-4 h-4" />Edit Profil</Button>
        <Button variant="outline" className="gap-2 flex-1" onClick={() => toast.info("Fitur unggah dokumen akan segera tersedia")}><FileText className="w-4 h-4" />Unggah Dokumen</Button>
        <Button variant="outline" className="gap-2 flex-1" onClick={() => toast.success("Laporan berhasil diunduh (simulasi)")}><Download className="w-4 h-4" />Unduh Laporan</Button>
      </div>
      <Separator />
      <Button variant="outline" className="gap-2 text-red-600 border-red-200 hover:bg-red-50" onClick={handleLogout}><LogOut className="w-4 h-4" />Keluar dari Akun</Button>
    </div>
  );
}
