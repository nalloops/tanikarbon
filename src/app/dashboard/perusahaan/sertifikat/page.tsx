"use client";

import { Award, Download, Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";
import { useAuthStore } from "@/lib/auth-store";
import { useDataStore } from "@/lib/data-store";
import { formatCO2, formatTanggal, getStatusColor, translateStatus } from "@/lib/utils";
import { Certificate } from "@/lib/types";
import { toast } from "sonner";

export default function SertifikatPerusahaanPage() {
  const { currentUser } = useAuthStore();
  const { companies, certificates } = useDataStore();
  const company = companies.find(c => c.user_id === currentUser?.id);
  const myCerts = company ? certificates.filter(c => c.company_id === company.id) : [];
  const [selected, setSelected] = useState<Certificate | null>(null);
  const [unlockReason, setUnlockReason] = useState("");
  const { requestCertificateUnlock } = useDataStore();

  const handleAjukan = (certId: string) => {
    if (!unlockReason.trim()) {
      toast.error("Alasan pengajuan tidak boleh kosong.");
      return;
    }
    requestCertificateUnlock(certId, unlockReason);
    toast.success("Pengajuan penerbitan sertifikat berhasil dikirim ke Admin.");
    setSelected(null);
    setUnlockReason("");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Sertifikat Karbon</h1>
      {myCerts.length === 0 ? (
        <Card className="border-gray-100"><CardContent className="py-16 text-center">
          <Award className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="font-semibold text-gray-900 mb-2">Belum Ada Sertifikat</h3>
          <p className="text-sm text-gray-500">Sertifikat akan tersedia setelah pembelian kredit karbon selesai diverifikasi.</p>
        </CardContent></Card>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {myCerts.map(cert => (
            <Card key={cert.id} className="border-gray-100 hover:shadow-md transition-shadow overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-blue-400 to-indigo-500" />
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center"><Award className="w-5 h-5 text-blue-600" /></div>
                  <Badge className={`${getStatusColor(cert.status)} text-xs`}>{translateStatus(cert.status)}</Badge>
                </div>
                <p className="font-mono text-sm text-gray-900 mb-3">{cert.serial_number}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-gray-500">Volume</span><span className="font-semibold text-green-700">{formatCO2(cert.volume)}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Lahan</span><span className="font-medium">{cert.land_name}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Petani</span><span className="font-medium">{cert.farmer_name}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Diterbitkan</span><span>{formatTanggal(cert.issued_at)}</span></div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button size="sm" variant="outline" className="flex-1 gap-1 text-xs" onClick={() => setSelected(cert)}><Eye className="w-3 h-3" />Detail</Button>
                  
                  {cert.status === 'locked' && (
                    <Button size="sm" variant="default" className="flex-1 gap-1 text-xs bg-amber-600 hover:bg-amber-700" onClick={() => setSelected(cert)}>Ajukan Penerbitan</Button>
                  )}
                  {cert.status === 'pending_unlock' && (
                    <Button size="sm" variant="secondary" className="flex-1 gap-1 text-xs" disabled>Menunggu ACC</Button>
                  )}
                  {cert.status === 'unlocked' && (
                    <Button size="sm" variant="default" className="flex-1 gap-1 text-xs bg-green-600 hover:bg-green-700" onClick={() => toast.success("Sertifikat berhasil diunduh!")}><Download className="w-3 h-3" />Unduh</Button>
                  )}
                  {/* Default fallback for active/other states if needed */}
                  {cert.status !== 'locked' && cert.status !== 'pending_unlock' && cert.status !== 'unlocked' && (
                     <Button size="sm" variant="outline" className="flex-1 gap-1 text-xs" onClick={() => setSelected(cert)}>Ajukan Penerbitan</Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      
      {/* Dialog Detail & Ajukan Penerbitan */}
      <Dialog open={!!selected} onOpenChange={(val) => { if(!val) setSelected(null); setUnlockReason(""); }}>
        <DialogContent>
          <DialogHeader><DialogTitle>{selected?.status === 'locked' || selected?.status === 'active' ? "Ajukan Penerbitan Sertifikat" : "Detail Sertifikat"}</DialogTitle></DialogHeader>
          {selected && <div className="space-y-4 text-sm">
            <div className="p-4 bg-blue-50 rounded-xl text-center"><p className="font-mono text-lg font-bold text-blue-800">{selected.serial_number}</p></div>
            <div className="grid grid-cols-2 gap-3">
              <div><span className="text-gray-500">Volume</span><p className="font-semibold text-green-700">{formatCO2(selected.volume)}</p></div>
              <div><span className="text-gray-500">Status</span><p><Badge className={`${getStatusColor(selected.status)} text-xs`}>{translateStatus(selected.status)}</Badge></p></div>
              <div><span className="text-gray-500">Lahan</span><p className="font-medium">{selected.land_name}</p></div>
              <div><span className="text-gray-500">Petani</span><p className="font-medium">{selected.farmer_name}</p></div>
              <div><span className="text-gray-500">Diterbitkan</span><p>{formatTanggal(selected.issued_at)}</p></div>
            </div>
            
            {(selected.status === 'locked' || selected.status === 'active') && (
              <div className="space-y-2 mt-4 border-t pt-4">
                <label className="text-sm font-medium text-gray-700">Alasan Pengajuan Penerbitan</label>
                <textarea 
                  className="w-full text-sm rounded-md border border-gray-300 px-3 py-2" 
                  rows={3} 
                  placeholder="Contoh: Untuk laporan ESG tahunan perusahaan..."
                  value={unlockReason}
                  onChange={(e) => setUnlockReason(e.target.value)}
                />
                <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white" onClick={() => handleAjukan(selected.id)}>
                  Kirim Pengajuan ke Admin
                </Button>
              </div>
            )}
          </div>}
        </DialogContent>
      </Dialog>
    </div>
  );
}
