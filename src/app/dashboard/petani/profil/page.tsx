"use client";

import { useState } from "react";
import { User, Mail, Phone, MapPin, FileText, Edit, LogOut, Shield, Save, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useAuthStore } from "@/lib/auth-store";
import { useDataStore } from "@/lib/data-store";
import { formatTanggal, translateStatus, getStatusColor } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function ProfilPetaniPage() {
  const router = useRouter();
  const { currentUser, logout, updateCurrentUser } = useAuthStore();
  const { farmers, updateUserProfile, updateFarmerProfile } = useDataStore();
  const farmer = farmers.find(f => f.user_id === currentUser?.id);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(currentUser?.name || "");
  const [editPhone, setEditPhone] = useState(farmer?.phone || currentUser?.phone || "");
  const [editAddress, setEditAddress] = useState(farmer?.address || "");

  const handleLogout = () => { logout(); router.push("/"); };
  
  const handleSave = () => {
    if (currentUser && farmer) {
      updateUserProfile(currentUser.id, editName, editPhone);
      updateFarmerProfile(farmer.id, editAddress);
      
      // Update local auth store so UI refreshes immediately
      updateCurrentUser({ ...currentUser, name: editName, phone: editPhone });
      
      toast.success("Profil berhasil diperbarui!");
      setIsEditing(false);
    }
  };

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
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-lg">Informasi Pribadi</CardTitle>
          {!isEditing ? (
            <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)} className="text-green-600 hover:text-green-700 hover:bg-green-50 gap-1.5"><Edit className="w-4 h-4"/> Edit</Button>
          ) : (
             <div className="flex gap-2">
               <Button variant="ghost" size="sm" onClick={() => setIsEditing(false)} className="text-gray-500 hover:text-gray-700 gap-1.5"><X className="w-4 h-4"/> Batal</Button>
               <Button variant="default" size="sm" onClick={handleSave} className="bg-green-600 hover:bg-green-700 text-white gap-1.5"><Save className="w-4 h-4"/> Simpan</Button>
             </div>
          )}
        </CardHeader>
        <CardContent className="space-y-4 pt-4">
          {!isEditing ? (
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-3"><Mail className="w-4 h-4 text-gray-400 mt-1" /><div><p className="text-gray-500">Email</p><p className="font-medium break-all">{currentUser?.email}</p></div></div>
              <div className="flex items-start gap-3"><Phone className="w-4 h-4 text-gray-400 mt-1" /><div><p className="text-gray-500">Telepon</p><p className="font-medium">{farmer?.phone || currentUser?.phone || "-"}</p></div></div>
              <div className="flex items-start gap-3"><Shield className="w-4 h-4 text-gray-400 mt-1" /><div><p className="text-gray-500">NIK</p><p className="font-medium">{farmer?.nik || "-"}</p></div></div>
              <div className="flex items-start gap-3"><User className="w-4 h-4 text-gray-400 mt-1" /><div><p className="text-gray-500">Username</p><p className="font-medium">{currentUser?.username || "-"}</p></div></div>
              {farmer?.address && (
                <div className="flex items-start gap-3 text-sm col-span-1 sm:col-span-2"><MapPin className="w-4 h-4 text-gray-400 mt-0.5" /><div><p className="text-gray-500">Alamat</p><p className="font-medium">{farmer.address}</p></div></div>
              )}
            </div>
          ) : (
            <div className="space-y-4 text-sm">
               <div className="grid sm:grid-cols-2 gap-4">
                 <div className="space-y-1.5">
                   <label className="text-gray-500">Nama Lengkap</label>
                   <Input value={editName} onChange={(e) => setEditName(e.target.value)} />
                 </div>
                 <div className="space-y-1.5">
                   <label className="text-gray-500">Nomor Telepon</label>
                   <Input value={editPhone} onChange={(e) => setEditPhone(e.target.value)} />
                 </div>
               </div>
               <div className="space-y-1.5">
                 <label className="text-gray-500">Alamat</label>
                 <Input value={editAddress} onChange={(e) => setEditAddress(e.target.value)} />
               </div>
               <p className="text-xs text-amber-600 mt-2 bg-amber-50 p-2 rounded-md">Catatan: Data sensitif seperti NIK, Username, dan Email tidak dapat diubah setelah terverifikasi.</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Separator />
      <Button variant="outline" className="gap-2 text-red-600 border-red-200 hover:bg-red-50 w-full sm:w-auto" onClick={handleLogout}><LogOut className="w-4 h-4" />Keluar dari Akun</Button>
    </div>
  );
}
