"use client";

import { useState } from "react";
import { MapPin, Leaf, Plus, Eye, Edit } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { useAuthStore } from "@/lib/auth-store";
import { useDataStore } from "@/lib/data-store";
import { formatCO2, formatArea, getStatusColor, translateStatus } from "@/lib/utils";
import { Land } from "@/lib/types";
import { toast } from "sonner";

export default function LahanPage() {
  const { currentUser } = useAuthStore();
  const { farmers, lands } = useDataStore();
  const farmer = farmers.find(f => f.user_id === currentUser?.id);
  const myLands = farmer ? lands.filter(l => l.farmer_id === farmer.id) : [];
  const [selectedLand, setSelectedLand] = useState<Land | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Lahan Saya</h1>
        <Button className="bg-green-600 hover:bg-green-700 text-white gap-2" onClick={() => toast.info("Fitur tambah lahan akan segera tersedia")}><Plus className="w-4 h-4" />Tambah Lahan</Button>
      </div>

      {myLands.length === 0 ? (
        <Card className="border-gray-100"><CardContent className="py-16 text-center">
          <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="font-semibold text-gray-900 mb-2">Belum Ada Lahan</h3>
          <p className="text-sm text-gray-500 mb-4">Tambahkan lahan Anda untuk mulai menjual kredit karbon</p>
          <Button className="bg-green-600 hover:bg-green-700 text-white" onClick={() => toast.info("Fitur tambah lahan akan segera tersedia")}>Tambah Lahan Pertama</Button>
        </CardContent></Card>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {myLands.map(land => (
            <Card key={land.id} className="border-gray-100 hover:shadow-md transition-shadow overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-green-400 to-emerald-500" />
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-gray-900">{land.name}</h3>
                  <Badge className={`${getStatusColor(land.verification_status)} text-xs`}>{translateStatus(land.verification_status)}</Badge>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-500"><MapPin className="w-3.5 h-3.5" />{land.location}</div>
                  <div className="flex justify-between"><span className="text-gray-500">Komoditas</span><Badge variant="outline" className="text-xs">{land.commodity}</Badge></div>
                  <div className="flex justify-between"><span className="text-gray-500">Luas</span><span className="font-medium">{formatArea(land.area)}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Estimasi Karbon</span><span className="font-medium text-green-700">{formatCO2(land.carbon_estimation)}</span></div>
                </div>
                <div className="mt-3">
                  <div className="flex justify-between text-xs mb-1"><span className="text-gray-500">Skor Keberlanjutan</span><span className="font-semibold text-green-700">{land.sustainability_score}/10</span></div>
                  <Progress value={land.sustainability_score * 10} className="h-1.5" />
                </div>
                <div className="mt-3"><Badge className={`${getStatusColor(land.mrv_status)} text-xs`}>MRV: {translateStatus(land.mrv_status)}</Badge></div>
                <div className="flex gap-2 mt-4">
                  <Button size="sm" variant="outline" className="flex-1 gap-1 text-xs" onClick={() => setSelectedLand(land)}><Eye className="w-3 h-3" />Detail</Button>
                  <Button size="sm" variant="outline" className="flex-1 gap-1 text-xs" onClick={() => toast.info("Fitur edit lahan akan segera tersedia")}><Edit className="w-3 h-3" />Edit</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={!!selectedLand} onOpenChange={() => setSelectedLand(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>{selectedLand?.name}</DialogTitle></DialogHeader>
          {selectedLand && (
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div><span className="text-gray-500">Lokasi</span><p className="font-medium">{selectedLand.location}</p></div>
                <div><span className="text-gray-500">Komoditas</span><p className="font-medium">{selectedLand.commodity}</p></div>
                <div><span className="text-gray-500">Luas</span><p className="font-medium">{formatArea(selectedLand.area)}</p></div>
                <div><span className="text-gray-500">Metode</span><p className="font-medium">{selectedLand.method}</p></div>
                <div><span className="text-gray-500">GPS</span><p className="font-medium">{selectedLand.gps_lat}, {selectedLand.gps_lng}</p></div>
                <div><span className="text-gray-500">Karbon</span><p className="font-medium text-green-700">{formatCO2(selectedLand.carbon_estimation)}</p></div>
                <div><span className="text-gray-500">Skor Keberlanjutan</span><p className="font-medium">{selectedLand.sustainability_score}/10</p></div>
                <div><span className="text-gray-500">Skor Kepercayaan</span><p className="font-medium">{selectedLand.trust_score}/10</p></div>
              </div>
              {selectedLand.fertilizer_history && <div><span className="text-gray-500">Riwayat Pupuk</span><p className="font-medium mt-1">{selectedLand.fertilizer_history}</p></div>}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
