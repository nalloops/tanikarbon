"use client";

import { ClipboardCheck, CheckCircle2, Play, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useDataStore } from "@/lib/data-store";
import { formatCO2, formatArea, getStatusColor, translateStatus } from "@/lib/utils";
import { toast } from "sonner";

export default function MRVPage() {
  const { lands, updateMRVStatus } = useDataStore();

  const statusCount = { pending: lands.filter(l => l.mrv_status === "belum_dimulai").length, in_progress: lands.filter(l => l.mrv_status === "sedang_berjalan").length, verified: lands.filter(l => l.mrv_status === "selesai").length, failed: lands.filter(l => l.mrv_status === "gagal").length };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Monitoring MRV</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Total Lahan", value: lands.length, icon: ClipboardCheck, color: "text-blue-600 bg-blue-100" },
          { title: "Menunggu", value: statusCount.pending, icon: Clock, color: "text-amber-600 bg-amber-100" },
          { title: "Berlangsung", value: statusCount.in_progress, icon: Play, color: "text-purple-600 bg-purple-100" },
          { title: "Terverifikasi", value: statusCount.verified, icon: CheckCircle2, color: "text-green-600 bg-green-100" },
        ].map(s => (
          <Card key={s.title} className="border-gray-100"><CardContent className="p-5">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}><s.icon className="w-5 h-5" /></div>
            <p className="text-sm text-gray-500">{s.title}</p><p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
          </CardContent></Card>
        ))}
      </div>
      <Card className="border-gray-100">
        <CardHeader><CardTitle className="text-lg">Daftar Lahan MRV</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            {lands.map(l => (
              <div key={l.id} className="p-4 bg-gray-50 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2"><h4 className="font-semibold text-gray-900">{l.name}</h4><Badge className={`${getStatusColor(l.mrv_status)} text-xs`}>{translateStatus(l.mrv_status)}</Badge></div>
                  <p className="text-sm text-gray-500 mt-1">{l.location} • {formatArea(l.area)} • {l.commodity}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                    <span>Karbon: <strong className="text-green-700">{formatCO2(l.carbon_estimation)}</strong></span>
                    <span>Skor: <strong>{l.sustainability_score}/10</strong></span>
                    <span>Trust: <strong>{l.trust_score}/10</strong></span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {l.mrv_status === "belum_dimulai" && <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white gap-1 text-xs" onClick={() => updateMRVStatus(l.id, "sedang_berjalan")}><Play className="w-3 h-3" />Mulai MRV</Button>}
                  {l.mrv_status === "sedang_berjalan" && (
                    <>
                      <Button size="sm" variant="outline" className="border-red-200 text-red-600 hover:bg-red-50 gap-1 text-xs" onClick={() => { updateMRVStatus(l.id, "gagal"); toast.error("Aktivitas MRV ditolak."); }}>Tolak</Button>
                      <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white gap-1 text-xs" onClick={() => { updateMRVStatus(l.id, "selesai"); toast.success("MRV disetujui (Selesai)."); }}><CheckCircle2 className="w-3 h-3" />ACC</Button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
