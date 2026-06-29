'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Leaf, MapPin, UploadCloud, Sprout } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { useAuthStore } from '@/lib/auth-store';
import { useDataStore } from '@/lib/data-store';

export default function TambahLahanPage() {
  const router = useRouter();
  const { currentUser } = useAuthStore();
  const { addLand } = useDataStore();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fileName, setFileName] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    gpsLat: '',
    gpsLng: '',
    area: '',
    commodity: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API delay
    await new Promise(res => setTimeout(res, 1500));
    
    addLand({
      farmer_id: currentUser?.id || '',
      name: formData.name,
      location: formData.location,
      gps_lat: Number(formData.gpsLat) || 0,
      gps_lng: Number(formData.gpsLng) || 0,
      area: Number(formData.area),
      commodity: formData.commodity,
      method: "Organik", // Default method or can be added to form later
      carbon_estimation: Number(formData.area) * 1.5, // 1.5 ton per hektar contoh perhitungan kasar
      price_per_tco2e: 150000,
      sustainability_score: 0,
      trust_score: 0,
      verification_status: 'pending',
      mrv_status: 'belum_dimulai',
      created_at: new Date().toISOString(),
    });

    toast.success('Lahan Berhasil Didaftarkan!', {
      description: 'Lahan sedang dalam antrean verifikasi MRV (Tahap 1).'
    });
    
    setIsSubmitting(false);
    router.push('/dashboard/petani/mrv');
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Daftarkan Lahan Baru</h1>
        <p className="text-gray-500">Isi detail aset hijau Anda untuk memulai kalkulasi dan penerbitan sertifikat karbon.</p>
      </div>

      <Card>
        <CardHeader className="bg-gray-50/50 border-b">
          <CardTitle className="text-lg flex items-center">
            <Sprout className="w-5 h-5 text-green-600 mr-2" /> Formulir Pendaftaran Aset
          </CardTitle>
          <CardDescription>Semua data wajib diisi dengan benar untuk keperluan verifikasi satelit.</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6 pt-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Nama Lahan / Proyek</Label>
                <Input id="name" name="name" required placeholder="Contoh: Kebun Organik Subak Bali" value={formData.name} onChange={handleChange} />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="commodity">Jenis Komoditas</Label>
                <select id="commodity" name="commodity" required value={formData.commodity} onChange={handleChange} className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                  <option value="">-- Pilih Jenis Komoditas --</option>
                  <option value="Agroforestri Kopi">Agroforestri Kopi</option>
                  <option value="Padi Organik">Padi Organik</option>
                  <option value="Hutan Bambu">Hutan Bambu</option>
                  <option value="Gambut Konservasi">Gambut Konservasi</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Alamat Lengkap Lahan</Label>
              <Input id="location" name="location" required placeholder="Kecamatan, Kabupaten, Provinsi" value={formData.location} onChange={handleChange} />
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="area">Luas Lahan (Hektar)</Label>
                <Input id="area" name="area" type="number" step="0.1" required placeholder="Contoh: 2.5" value={formData.area} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gpsLat">Latitude (Titik GPS)</Label>
                <Input id="gpsLat" name="gpsLat" type="number" step="0.0000001" placeholder="-8.409518" value={formData.gpsLat} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gpsLng">Longitude (Titik GPS)</Label>
                <Input id="gpsLng" name="gpsLng" type="number" step="0.0000001" placeholder="115.188916" value={formData.gpsLng} onChange={handleChange} />
              </div>
            </div>

            <Label htmlFor="file-upload" className="w-full cursor-pointer">
              <div className="p-4 border-2 border-dashed rounded-xl bg-gray-50 flex flex-col items-center justify-center text-center hover:bg-gray-100 transition-colors">
                <UploadCloud className="w-8 h-8 text-gray-400 mb-2" />
                <p className="text-sm font-medium text-gray-900">Unggah Bukti Kepemilikan (Sertifikat Hak Milik/Girik)</p>
                <p className="text-xs text-gray-500 mt-1">{fileName || 'PDF, JPG atau PNG (Maksimal 5MB)'}</p>
                <input 
                  id="file-upload" 
                  type="file" 
                  className="hidden" 
                  accept=".pdf,.jpg,.jpeg,.png" 
                  onChange={(e) => setFileName(e.target.files?.[0]?.name || '')} 
                />
              </div>
            </Label>
            
            <div className="bg-blue-50 text-blue-800 text-sm p-4 rounded-lg flex items-start gap-3">
              <MapPin className="w-5 h-5 flex-shrink-0 text-blue-600 mt-0.5" />
              <div>
                <p className="font-semibold">Informasi Audit MRV</p>
                <p className="mt-1 opacity-90">Koordinat yang Anda masukkan akan dipantau menggunakan pencitraan satelit (Remote Sensing) untuk menghitung serapan karbon riil selama fase MRV.</p>
              </div>
            </div>

          </CardContent>
          <CardFooter className="bg-gray-50 border-t flex justify-end gap-3 py-4">
            <Button type="button" variant="outline" onClick={() => router.back()}>Batal</Button>
            <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white" disabled={isSubmitting}>
              {isSubmitting ? 'Menyimpan...' : 'Kirim Pendaftaran'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
