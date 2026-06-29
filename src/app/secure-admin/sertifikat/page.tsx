"use client";

import { Award, Check, X, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useDataStore } from "@/lib/data-store";
import { formatCO2, formatTanggal, getStatusColor, translateStatus } from "@/lib/utils";
import { toast } from "sonner";

export default function SertifikatAdminPage() {
  const { certificates, unlockCertificate } = useDataStore();
  
  const pendingCertificates = certificates.filter(c => c.status === 'pending_unlock');
  const otherCertificates = certificates.filter(c => c.status !== 'pending_unlock');

  const handleApprove = (id: string) => {
    unlockCertificate(id, 'unlocked');
    toast.success("Sertifikat berhasil di-ACC (Unlocked). Perusahaan kini dapat mengunduhnya.");
  };

  const handleReject = (id: string) => {
    unlockCertificate(id, 'locked');
    toast.error("Pengajuan penerbitan sertifikat ditolak.");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Persetujuan Sertifikat Karbon</h1>
      
      <Card className="border-amber-200">
        <CardHeader className="bg-amber-50 border-b border-amber-100 pb-4">
          <CardTitle className="text-lg flex items-center gap-2 text-amber-900">
            <Award className="w-5 h-5" /> Pengajuan Penerbitan (Menunggu ACC)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {pendingCertificates.length === 0 ? (
            <div className="p-8 text-center text-gray-500">Tidak ada pengajuan penerbitan saat ini.</div>
          ) : (
            <div className="divide-y">
              {pendingCertificates.map(cert => (
                <div key={cert.id} className="p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white hover:bg-amber-50/30 transition-colors">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-gray-900">{cert.serial_number}</p>
                      <Badge className="bg-amber-100 text-amber-800">Menunggu ACC</Badge>
                    </div>
                    <p className="text-sm text-gray-600">Perusahaan: <span className="font-medium text-gray-900">{cert.company_name}</span></p>
                    <p className="text-sm text-gray-600">Volume: <span className="font-semibold text-green-700">{formatCO2(cert.volume)}</span></p>
                    <div className="mt-2 text-sm bg-gray-50 p-2 rounded-md border text-gray-700">
                       <span className="font-semibold">Alasan Pengajuan:</span> Membutuhkan sertifikat resmi untuk pelaporan tahunan ESG perusahaan.
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-50" onClick={() => handleReject(cert.id)}>
                      <X className="w-4 h-4 mr-1"/> Tolak
                    </Button>
                    <Button className="bg-green-600 hover:bg-green-700 text-white" onClick={() => handleApprove(cert.id)}>
                      <Check className="w-4 h-4 mr-1"/> ACC (Terbitkan)
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-gray-100">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <FileText className="w-5 h-5 text-gray-500" /> Semua Sertifikat
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherCertificates.map(cert => (
              <div key={cert.id} className="border rounded-xl p-4 space-y-3 bg-white">
                <div className="flex justify-between items-start">
                  <p className="font-mono text-sm font-bold text-blue-800">{cert.serial_number}</p>
                  <Badge className={`${getStatusColor(cert.status)} text-xs`}>{translateStatus(cert.status)}</Badge>
                </div>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between"><span className="text-gray-500">Perusahaan</span><span className="font-medium text-right">{cert.company_name}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Volume</span><span className="font-semibold text-green-700">{formatCO2(cert.volume)}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Diterbitkan</span><span>{formatTanggal(cert.issued_at)}</span></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
