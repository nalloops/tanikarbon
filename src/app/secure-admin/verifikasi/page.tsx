"use client";

import { useState } from "react";
import { UserCheck, UserX, CheckCircle2, XCircle, FileText, Mail } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useAuthStore } from "@/lib/auth-store";
import { useDataStore } from "@/lib/data-store";
import { formatTanggal } from "@/lib/utils";
import { toast } from "sonner";

export default function VerifikasiPage() {
  const { currentUser } = useAuthStore();
  const { users, farmers, companies, lands, verificationLogs, approveUser, rejectUser } = useDataStore();

  const pendingPetani = users.filter(u => u.role === "petani" && u.status === "pending");
  const pendingPerusahaan = users.filter(u => u.role === "perusahaan" && u.status === "pending");

  const [approveDialog, setApproveDialog] = useState<string | null>(null);
  const [rejectDialog, setRejectDialog] = useState<string | null>(null);
  const [credentialsDialog, setCredentialsDialog] = useState<{ username: string; password: string } | null>(null);
  const [note, setNote] = useState("");
  const [rejectReason, setRejectReason] = useState("");

  const handleApprove = (userId: string) => {
    if (!currentUser) return;
    const { username, tempPassword } = approveUser(userId, currentUser.id, note || "Dokumen terverifikasi");
    setApproveDialog(null);
    setNote("");
    toast.success("Akun berhasil diverifikasi! Kredensial berhasil dikirim ke email pengguna.");
    setCredentialsDialog({ username, password: tempPassword });
  };

  const handleReject = (userId: string) => {
    if (!currentUser || !rejectReason.trim()) { toast.error("Alasan penolakan wajib diisi"); return; }
    rejectUser(userId, currentUser.id, rejectReason);
    setRejectDialog(null);
    setRejectReason("");
    toast.info("Pendaftaran ditolak.");
  };

  const PendingCard = ({ userId, role }: { userId: string; role: string }) => {
    const user = users.find(u => u.id === userId);
    if (!user) return null;

    const farmer = role === "petani" ? farmers.find(f => f.user_id === userId) : null;
    const company = role === "perusahaan" ? companies.find(c => c.user_id === userId) : null;
    const farmerLands = farmer ? lands.filter(l => l.farmer_id === farmer.id) : [];

    return (
      <Card className="border-gray-100 hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
              <p className="text-sm text-gray-500">{user.email} • {user.phone}</p>
              <p className="text-xs text-gray-400 mt-1">Terdaftar: {formatTanggal(user.created_at)}</p>
            </div>
            <Badge className="bg-amber-100 text-amber-800 border-amber-200">Menunggu</Badge>
          </div>

          {/* Farmer details */}
          {farmer && (
            <div className="space-y-3 text-sm border-t pt-4">
              <div className="grid grid-cols-2 gap-3">
                <div><span className="text-gray-500">NIK</span><p className="font-medium font-mono">{farmer.nik}</p></div>
                <div><span className="text-gray-500">Telepon</span><p className="font-medium">{farmer.phone}</p></div>
              </div>
              <div><span className="text-gray-500">Alamat</span><p className="font-medium">{farmer.address}</p></div>
              <div className="flex gap-3">
                {farmer.ktp_url && <div className="flex items-center gap-1.5 text-xs"><FileText className="w-3.5 h-3.5 text-green-600" /><Badge className="bg-green-50 text-green-700 text-xs">KTP Terunggah</Badge></div>}
                {farmer.land_document_url && <div className="flex items-center gap-1.5 text-xs"><FileText className="w-3.5 h-3.5 text-green-600" /><Badge className="bg-green-50 text-green-700 text-xs">Dokumen Lahan Terunggah</Badge></div>}
              </div>
              {farmerLands.length > 0 && (
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Data Lahan</p>
                  {farmerLands.map(l => (
                    <div key={l.id} className="space-y-1">
                      <p className="font-medium">{l.name}</p>
                      <p className="text-gray-500">{l.location} • {l.area} Ha • {l.commodity}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Company details */}
          {company && (
            <div className="space-y-3 text-sm border-t pt-4">
              <div className="grid grid-cols-2 gap-3">
                <div><span className="text-gray-500">Perusahaan</span><p className="font-medium">{company.company_name}</p></div>
                <div><span className="text-gray-500">Sektor</span><p className="font-medium">{company.sector}</p></div>
                <div><span className="text-gray-500">NPWP</span><p className="font-medium font-mono">{company.npwp}</p></div>
                <div><span className="text-gray-500">Karyawan</span><p className="font-medium">{company.employee_count}</p></div>
              </div>
              <div><span className="text-gray-500">Emisi Dasar</span><p className="font-medium text-red-600">{company.baseline_emission} tCO₂e/tahun</p></div>
              <div><span className="text-gray-500">Target</span><p className="font-medium">{company.sustainability_goal}</p></div>
              {company.legal_document_url && <div className="flex items-center gap-1.5"><FileText className="w-3.5 h-3.5 text-green-600" /><Badge className="bg-green-50 text-green-700 text-xs">Dokumen Legalitas Terunggah</Badge></div>}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 mt-6 pt-4 border-t">
            <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white gap-2" onClick={() => { setApproveDialog(userId); setNote(""); }}>
              <CheckCircle2 className="w-4 h-4" />Setujui
            </Button>
            <Button variant="outline" className="flex-1 text-red-600 border-red-200 hover:bg-red-50 gap-2" onClick={() => { setRejectDialog(userId); setRejectReason(""); }}>
              <XCircle className="w-4 h-4" />Tolak
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Verifikasi Pendaftaran</h1>

      <Tabs defaultValue="petani">
        <TabsList><TabsTrigger value="petani" className="gap-2">Petani Pending <Badge className="bg-amber-100 text-amber-800 text-xs">{pendingPetani.length}</Badge></TabsTrigger>
          <TabsTrigger value="perusahaan" className="gap-2">Perusahaan Pending <Badge className="bg-amber-100 text-amber-800 text-xs">{pendingPerusahaan.length}</Badge></TabsTrigger></TabsList>
        <TabsContent value="petani" className="mt-4">
          {pendingPetani.length === 0 ? (
            <Card className="border-gray-100"><CardContent className="py-12 text-center"><UserCheck className="w-10 h-10 text-gray-300 mx-auto mb-3" /><p className="text-sm text-gray-500">Tidak ada pendaftaran petani yang menunggu verifikasi</p></CardContent></Card>
          ) : (
            <div className="space-y-4">{pendingPetani.map(u => <PendingCard key={u.id} userId={u.id} role="petani" />)}</div>
          )}
        </TabsContent>
        <TabsContent value="perusahaan" className="mt-4">
          {pendingPerusahaan.length === 0 ? (
            <Card className="border-gray-100"><CardContent className="py-12 text-center"><UserCheck className="w-10 h-10 text-gray-300 mx-auto mb-3" /><p className="text-sm text-gray-500">Tidak ada pendaftaran perusahaan yang menunggu verifikasi</p></CardContent></Card>
          ) : (
            <div className="space-y-4">{pendingPerusahaan.map(u => <PendingCard key={u.id} userId={u.id} role="perusahaan" />)}</div>
          )}
        </TabsContent>
      </Tabs>

      {/* Verification history */}
      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg">Riwayat Verifikasi</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto"><table className="w-full text-sm min-w-[700px]">
            <thead><tr className="border-b text-left text-gray-500"><th className="pb-3 font-medium whitespace-nowrap">Tanggal</th><th className="pb-3 font-medium whitespace-nowrap">User</th><th className="pb-3 font-medium whitespace-nowrap">Aksi</th><th className="pb-3 font-medium whitespace-nowrap">Admin</th><th className="pb-3 font-medium whitespace-nowrap">Catatan</th></tr></thead>
            <tbody>{verificationLogs.slice(-10).reverse().map(log => (
              <tr key={log.id} className="border-b last:border-0">
                <td className="py-3 text-gray-600 whitespace-nowrap">{formatTanggal(log.created_at)}</td>
                <td className="py-3 font-medium whitespace-nowrap">{log.user_name}</td>
                <td className="py-3 whitespace-nowrap"><Badge className={log.action === "approve" ? "bg-green-100 text-green-700 text-xs" : "bg-red-100 text-red-700 text-xs"}>{log.action === "approve" ? "Disetujui" : "Ditolak"}</Badge></td>
                <td className="py-3 text-gray-600 whitespace-nowrap">{log.admin_name}</td>
                <td className="py-3 text-gray-500 max-w-xs truncate">{log.note}</td>
              </tr>
            ))}</tbody>
          </table></div>
        </CardContent>
      </Card>

      {/* Approve dialog */}
      <Dialog open={!!approveDialog} onOpenChange={() => setApproveDialog(null)}>
        <DialogContent><DialogHeader><DialogTitle>Konfirmasi Persetujuan</DialogTitle><DialogDescription>Sistem akan menggenerate username dan password sementara untuk pengguna ini.</DialogDescription></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><label className="text-sm font-medium">Catatan Admin (opsional)</label><Textarea placeholder="Tambahkan catatan verifikasi..." value={note} onChange={(e) => setNote(e.target.value)} /></div>
            <Button className="w-full bg-green-600 hover:bg-green-700 text-white gap-2" onClick={() => approveDialog && handleApprove(approveDialog)}><CheckCircle2 className="w-4 h-4" />Konfirmasi Persetujuan</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Reject dialog */}
      <Dialog open={!!rejectDialog} onOpenChange={() => setRejectDialog(null)}>
        <DialogContent><DialogHeader><DialogTitle>Konfirmasi Penolakan</DialogTitle><DialogDescription>Berikan alasan penolakan untuk pengguna ini.</DialogDescription></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2"><label className="text-sm font-medium">Alasan Penolakan *</label><Textarea placeholder="Jelaskan alasan penolakan..." value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} /></div>
            <Button className="w-full bg-red-600 hover:bg-red-700 text-white gap-2" onClick={() => rejectDialog && handleReject(rejectDialog)}><XCircle className="w-4 h-4" />Konfirmasi Penolakan</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Credentials dialog */}
      <Dialog open={!!credentialsDialog} onOpenChange={() => setCredentialsDialog(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <div className="mx-auto w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mb-2"><Mail className="w-7 h-7 text-green-600" /></div>
            <DialogTitle className="text-center">Kredensial Berhasil Dibuat</DialogTitle>
            <DialogDescription className="text-center">Kredensial berikut telah dikirim ke email pengguna (simulasi).</DialogDescription>
          </DialogHeader>
          {credentialsDialog && (
            <div className="p-4 bg-gray-50 rounded-xl space-y-3 font-mono text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Username:</span><span className="font-semibold text-gray-900">{credentialsDialog.username}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Password:</span><span className="font-semibold text-gray-900">{credentialsDialog.password}</span></div>
            </div>
          )}
          <p className="text-xs text-gray-400 text-center">Pengguna harus mengganti password saat login pertama</p>
          <Button className="w-full bg-green-600 hover:bg-green-700 text-white" onClick={() => setCredentialsDialog(null)}>Tutup</Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
