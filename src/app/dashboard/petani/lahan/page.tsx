"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Leaf, Plus, Eye, Edit } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  const [isEditing, setIsEditing] = useState(false);
  const [editFormData, setEditFormData] = useState<Partial<Land>>({});
  const { updateLand } = useDataStore();

  const handleEditClick = (land: Land) => {
    setSelectedLand(land);
    setIsEditing(true);
    setEditFormData({ name: land.name, location: land.location, commodity: land.commodity, area: land.area });
  };

  const handleSaveEdit = () => {
    if (selectedLand) {
      updateLand(selectedLand.id, editFormData);
      toast.success("Lahan berhasil diperbarui! Status dikembalikan ke Menunggu Verifikasi.");
      setIsEditing(false);
      setSelectedLand(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Lahan Saya</h1>
        <Link href="/dashboard/petani/lahan/tambah">
          <Button className="bg-green-600 hover:bg-green-700 text-white gap-2 w-full sm:w-auto"><Plus className="w-4 h-4" />Tambah Lahan</Button>
        </Link>
      </div>

      {myLands.length === 0 ? (
        <Card className="border-gray-100"><CardContent className="py-16 text-center">
          <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="font-semibold text-gray-900 mb-2">Belum Ada Lahan</h3>
          <p className="text-sm text-gray-500 mb-4">Tambahkan lahan Anda untuk mulai menjual kredit karbon</p>
          <Link href="/dashboard/petani/lahan/tambah">
            <Button className="bg-green-600 hover:bg-green-700 text-white">Tambah Lahan Pertama</Button>
          </Link>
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
                  <Button size="sm" variant="outline" className="flex-1 gap-1 text-xs" onClick={() => { setSelectedLand(land); setIsEditing(false); }}><Eye className="w-3 h-3" />Detail</Button>
                  <Button size="sm" variant="outline" className="flex-1 gap-1 text-xs" onClick={() => handleEditClick(land)}><Edit className="w-3 h-3" />Edit</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={!!selectedLand} onOpenChange={() => { setSelectedLand(null); setIsEditing(false); }}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>{isEditing ? "Edit Lahan" : selectedLand?.name}</DialogTitle></DialogHeader>
          {selectedLand && (
            isEditing ? (
              <div className="space-y-4 py-2 text-sm">
                <div className="space-y-2">
                  <label className="font-medium text-gray-700">Nama Paguyuban / Lahan</label>
                  <Input value={editFormData.name || ""} onChange={e => setEditFormData({...editFormData, name: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="font-medium text-gray-700">Lokasi / Desa</label>
                  <Input value={editFormData.location || ""} onChange={e => setEditFormData({...editFormData, location: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="font-medium text-gray-700">Komoditas</label>
                    <Input value={editFormData.commodity || ""} onChange={e => setEditFormData({...editFormData, commodity: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="font-medium text-gray-700">Luas (Hektar)</label>
                    <Input type="number" value={editFormData.area || ""} onChange={e => setEditFormData({...editFormData, area: Number(e.target.value)})} />
                  </div>
                </div>
                <div className="pt-4 flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsEditing(false)}>Batal</Button>
                  <Button className="bg-green-600 text-white hover:bg-green-700" onClick={handleSaveEdit}>Simpan Perubahan</Button>
                </div>
              </div>
            ) : (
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
            )
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
