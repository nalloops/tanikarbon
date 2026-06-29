"use client";

import { useState } from "react";
import { Building2, Mail, Phone, Globe, Users, Target, Edit, LogOut, Download, Save, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/lib/auth-store";
import { useDataStore } from "@/lib/data-store";
import { formatTanggal, formatCO2, translateStatus, getStatusColor } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function ProfilPerusahaanPage() {
  const router = useRouter();
  const { currentUser, logout, updateCurrentUser } = useAuthStore();
  const { companies, updateUserProfile, updateCompanyProfile } = useDataStore();
  const company = companies.find(c => c.user_id === currentUser?.id);
  const handleLogout = () => { logout(); router.push("/"); };

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: currentUser?.name || "",
    phone: currentUser?.phone || "",
    contactNumber: company?.contact_number || "",
    emailCompany: company?.email_company || currentUser?.email || "",
    businessActivity: company?.business_activity || "",
    sustainabilityGoal: company?.sustainability_goal || ""
  });

  const handleSave = () => {
    if (!currentUser || !company) return;
    
    // Update data-store
    updateUserProfile(currentUser.id, formData.name, formData.phone);
    updateCompanyProfile(company.id, formData.contactNumber, formData.emailCompany, formData.businessActivity, formData.sustainabilityGoal);
    
    // Sync UI local auth state
    updateCurrentUser({ name: formData.name, phone: formData.phone });

    toast.success("Profil berhasil diperbarui!");
    setIsEditing(false);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900">Profil Perusahaan</h1>
      <Card className="border-gray-100 overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-blue-500 to-indigo-600" />
        <CardContent className="relative px-6 pb-6">
          <div className="flex items-end gap-4 -mt-10 mb-4">
            <div className="w-20 h-20 flex-shrink-0 rounded-full bg-white border-4 border-white shadow-md flex items-center justify-center text-2xl font-bold text-blue-700 bg-blue-100"><Building2 className="w-8 h-8" /></div>
            <div className="pb-1 min-w-0">
              {isEditing ? (
                <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="mb-2 max-w-sm" />
              ) : (
                <h2 className="text-xl font-bold text-gray-900 truncate">{company?.company_name}</h2>
              )}
              <div className="flex items-center gap-2 mt-1">
                <Badge className="bg-blue-100 text-blue-700 border-blue-200 text-xs whitespace-nowrap">{company?.sector}</Badge>
                <Badge className={`${getStatusColor(currentUser?.status || "")} text-xs whitespace-nowrap`}>{translateStatus(currentUser?.status || "")}</Badge>
              </div>
            </div>
          </div>
          <p className="text-sm text-gray-500">Bergabung sejak {formatTanggal(currentUser?.created_at || "")}</p>
        </CardContent>
      </Card>
      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg flex justify-between items-center">
          <span>Informasi Perusahaan</span>
          {isEditing ? (
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => setIsEditing(false)}><X className="w-4 h-4 mr-1" /> Batal</Button>
              <Button size="sm" className="bg-blue-600 text-white hover:bg-blue-700" onClick={handleSave}><Save className="w-4 h-4 mr-1" /> Simpan</Button>
            </div>
          ) : (
            <Button size="sm" variant="ghost" onClick={() => setIsEditing(true)}><Edit className="w-4 h-4 mr-1" /> Edit</Button>
          )}
        </CardTitle></CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3"><Mail className="w-4 h-4 text-gray-400 mt-1" /><div className="flex-1"><p className="text-gray-500 mb-1">Email Perusahaan</p>
              {isEditing ? <Input value={formData.emailCompany} onChange={e => setFormData({...formData, emailCompany: e.target.value})} /> : <p className="font-medium break-all">{company?.email_company || currentUser?.email}</p>}
            </div></div>
            <div className="flex items-start gap-3"><Phone className="w-4 h-4 text-gray-400 mt-1" /><div className="flex-1"><p className="text-gray-500 mb-1">Telepon Perusahaan</p>
              {isEditing ? <Input value={formData.contactNumber} onChange={e => setFormData({...formData, contactNumber: e.target.value})} /> : <p className="font-medium">{company?.contact_number}</p>}
            </div></div>
            <div className="flex items-start gap-3"><Globe className="w-4 h-4 text-gray-400 mt-1" /><div className="flex-1"><p className="text-gray-500 mb-1">NPWP</p><p className="font-medium">{company?.npwp}</p></div></div>
            <div className="flex items-start gap-3"><Users className="w-4 h-4 text-gray-400 mt-1" /><div className="flex-1"><p className="text-gray-500 mb-1">Jumlah Karyawan</p><p className="font-medium">{company?.employee_count}</p></div></div>
          </div>
          <Separator />
          <div><p className="text-gray-500 mb-1">Emisi Karbon Dasar</p><p className="font-semibold text-red-600 text-lg">{formatCO2(company?.baseline_emission || 0)}/tahun</p></div>
          <div><p className="text-gray-500 mb-1">Aktivitas Bisnis</p>
            {isEditing ? <Input value={formData.businessActivity} onChange={e => setFormData({...formData, businessActivity: e.target.value})} /> : <p className="font-medium">{company?.business_activity}</p>}
          </div>
          <div><p className="text-gray-500 mb-1">Target Keberlanjutan</p>
            {isEditing ? <Input value={formData.sustainabilityGoal} onChange={e => setFormData({...formData, sustainabilityGoal: e.target.value})} /> : <p className="font-medium">{company?.sustainability_goal}</p>}
          </div>
        </CardContent>
      </Card>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button variant="outline" className="gap-2 flex-1" onClick={() => toast.success("Laporan berhasil diunduh (simulasi)")}><Download className="w-4 h-4" />Unduh Laporan CSR</Button>
      </div>
      <Separator />
      <Button variant="outline" className="gap-2 text-red-600 border-red-200 hover:bg-red-50 w-full sm:w-auto" onClick={handleLogout}><LogOut className="w-4 h-4" />Keluar dari Akun</Button>
    </div>
  );
}
