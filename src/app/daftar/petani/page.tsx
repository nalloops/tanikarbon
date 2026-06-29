"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Sprout, ArrowLeft, ArrowRight, CheckCircle2, Upload, User, MapPin, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useDataStore } from "@/lib/data-store";
import { toast } from "sonner";

const STEPS = [
  { label: "Data Pribadi", icon: User },
  { label: "Data Lahan", icon: MapPin },
  { label: "Dokumen", icon: FileText },
];

const COMMODITIES = ["Padi Organik", "Kopi Arabika", "Kopi Robusta", "Kakao", "Jagung", "Kelapa Sawit", "Karet", "Vanili", "Jati", "Mahoni", "Lainnya"];
const METHODS = ["Pertanian Organik", "Konvensional", "Agroforestri", "System of Rice Intensification (SRI)", "Subak Tradisional", "Hutan Rakyat Campuran", "Lainnya"];

export default function FarmerRegistrationPage() {
  const router = useRouter();
  const { registerFarmer } = useDataStore();
  const [step, setStep] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    name: "", nik: "", address: "", phone: "", email: "",
    ktp_file: null as File | null,
    land_name: "", land_location: "", gps_lat: "", gps_lng: "",
    area: "", commodity: "", method: "", fertilizer_history: "",
    land_document_file: null as File | null,
    land_photo_file: null as File | null,
  });

  const updateField = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => { const e = { ...prev }; delete e[field]; return e; });
  };

  const validateStep = (s: number): boolean => {
    const errs: Record<string, string> = {};
    if (s === 0) {
      if (!form.name.trim()) errs.name = "Nama lengkap wajib diisi";
      if (!form.nik.trim()) errs.nik = "NIK wajib diisi";
      else if (!/^\d{16}$/.test(form.nik)) errs.nik = "NIK harus terdiri dari 16 digit angka";
      if (!form.address.trim()) errs.address = "Alamat wajib diisi";
      else if (form.address.trim().length < 20) errs.address = "Alamat minimal 20 karakter";
      if (!form.phone.trim()) errs.phone = "Nomor HP wajib diisi";
      else if (!/^\d+$/.test(form.phone)) errs.phone = "Nomor HP hanya boleh berisi angka";
      if (!form.email.trim()) errs.email = "Email wajib diisi";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Format email tidak valid";
    } else if (s === 1) {
      if (!form.land_name.trim()) errs.land_name = "Nama lahan wajib diisi";
      if (!form.land_location.trim()) errs.land_location = "Lokasi lahan wajib diisi";
      if (!form.gps_lat.trim()) errs.gps_lat = "Latitude wajib diisi";
      else if (isNaN(Number(form.gps_lat))) errs.gps_lat = "Latitude harus berupa angka";
      if (!form.gps_lng.trim()) errs.gps_lng = "Longitude wajib diisi";
      else if (isNaN(Number(form.gps_lng))) errs.gps_lng = "Longitude harus berupa angka";
      if (!form.area.trim()) errs.area = "Luas lahan wajib diisi";
      else if (isNaN(Number(form.area)) || Number(form.area) <= 0) errs.area = "Luas lahan harus angka positif";
      if (!form.commodity) errs.commodity = "Jenis komoditas wajib dipilih";
      if (!form.method) errs.method = "Metode pertanian wajib dipilih";
      if (!form.fertilizer_history.trim()) errs.fertilizer_history = "Riwayat pupuk wajib diisi";
    } else if (s === 2) {
      if (!agreed) errs.agreed = "Anda harus menyetujui pernyataan ini";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => { if (validateStep(step)) setStep(step + 1); };
  const handlePrev = () => setStep(step - 1);

  const handleSubmit = () => {
    if (!validateStep(2)) return;
    const result = registerFarmer({
      name: form.name, email: form.email, nik: form.nik, address: form.address,
      phone: form.phone, land_name: form.land_name, land_location: form.land_location,
      gps_lat: form.gps_lat, gps_lng: form.gps_lng, area: form.area,
      commodity: form.commodity, method: form.method, fertilizer_history: form.fertilizer_history,
      ktp_file: form.ktp_file || undefined, land_document_file: form.land_document_file || undefined,
      land_photo_file: form.land_photo_file || undefined,
    });
    if (result.success) {
      setShowSuccess(true);
    } else {
      toast.error(result.error || "Pendaftaran gagal");
    }
  };

  const FieldError = ({ field }: { field: string }) => errors[field] ? <p className="text-xs text-red-500 mt-1">{errors[field]}</p> : null;

  const FileInput = ({ label, field }: { label: string; field: "ktp_file" | "land_document_file" | "land_photo_file" }) => (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 hover:border-green-300 transition-colors cursor-pointer">
        <input type="file" accept=".jpg,.jpeg,.png,.pdf" className="hidden" id={field}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              const ext = file.name.split('.').pop()?.toLowerCase();
              if (!['jpg', 'jpeg', 'png', 'pdf'].includes(ext || '')) {
                toast.error('Format file harus JPG, PNG, atau PDF');
                return;
              }
              setForm(prev => ({ ...prev, [field]: file }));
            }
          }}
        />
        <label htmlFor={field} className="flex flex-col items-center gap-2 cursor-pointer">
          <Upload className="w-8 h-8 text-gray-400" />
          {form[field] ? (
            <span className="text-sm text-green-600 font-medium">{form[field]!.name}</span>
          ) : (
            <span className="text-sm text-gray-500">Klik untuk mengunggah (JPG, PNG, PDF)</span>
          )}
        </label>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      {/* Header */}
      <div className="bg-gradient-to-br from-green-600 to-emerald-700 pt-24 pb-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur px-4 py-1.5 rounded-full text-white text-sm mb-4">
            <Sprout className="w-4 h-4" /> Pendaftaran Petani
          </div>
          <h1 className="text-3xl font-bold text-white">Daftarkan Lahan Anda</h1>
          <p className="text-green-100 mt-2">Mulai perjalanan karbon Anda dengan mendaftarkan data dan lahan</p>
        </div>
      </div>

      {/* Step indicator */}
      <div className="max-w-2xl mx-auto px-4 -mt-6">
        <Card className="shadow-lg border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              {STEPS.map((s, i) => (
                <div key={i} className="flex items-center gap-2 flex-1">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${i <= step ? "bg-green-600 text-white" : "bg-gray-100 text-gray-400"}`}>
                    {i < step ? <CheckCircle2 className="w-5 h-5" /> : i + 1}
                  </div>
                  <span className={`text-sm font-medium hidden sm:block ${i <= step ? "text-green-700" : "text-gray-400"}`}>{s.label}</span>
                  {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-2 ${i < step ? "bg-green-400" : "bg-gray-200"}`} />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Form */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Card className="shadow-md border-0">
          <CardContent className="p-6 sm:p-8">
            {step === 0 && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Data Pribadi</h2>
                <div className="space-y-2"><Label htmlFor="name">Nama Lengkap (sesuai KTP) *</Label><Input id="name" placeholder="Masukkan nama lengkap" value={form.name} onChange={(e) => updateField("name", e.target.value)} /><FieldError field="name" /></div>
                <div className="space-y-2"><Label htmlFor="nik">NIK *</Label><Input id="nik" placeholder="16 digit angka" maxLength={16} value={form.nik} onChange={(e) => updateField("nik", e.target.value.replace(/\D/g, ""))} /><FieldError field="nik" /></div>
                <div className="space-y-2"><Label htmlFor="address">Alamat Domisili *</Label><Textarea id="address" placeholder="Alamat lengkap" value={form.address} onChange={(e) => updateField("address", e.target.value)} /><FieldError field="address" /></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2"><Label htmlFor="phone">Nomor HP/WhatsApp *</Label><Input id="phone" placeholder="08xxxxxxxxxx" value={form.phone} onChange={(e) => updateField("phone", e.target.value.replace(/\D/g, ""))} /><FieldError field="phone" /></div>
                  <div className="space-y-2"><Label htmlFor="email">Email *</Label><Input id="email" type="email" placeholder="email@contoh.com" value={form.email} onChange={(e) => updateField("email", e.target.value)} /><FieldError field="email" /></div>
                </div>
                <FileInput label="Foto KTP" field="ktp_file" />
              </div>
            )}

            {step === 1 && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Data Lahan</h2>
                <div className="space-y-2"><Label htmlFor="land_name">Nama Lahan *</Label><Input id="land_name" placeholder="Contoh: Sawah Organik Cianjur" value={form.land_name} onChange={(e) => updateField("land_name", e.target.value)} /><FieldError field="land_name" /></div>
                <div className="space-y-2"><Label htmlFor="land_location">Lokasi Lahan *</Label><Input id="land_location" placeholder="Contoh: Cianjur, Jawa Barat" value={form.land_location} onChange={(e) => updateField("land_location", e.target.value)} /><FieldError field="land_location" /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label htmlFor="gps_lat">Latitude (GPS) *</Label><Input id="gps_lat" placeholder="-6.8169" value={form.gps_lat} onChange={(e) => updateField("gps_lat", e.target.value)} /><FieldError field="gps_lat" /></div>
                  <div className="space-y-2"><Label htmlFor="gps_lng">Longitude (GPS) *</Label><Input id="gps_lng" placeholder="107.1401" value={form.gps_lng} onChange={(e) => updateField("gps_lng", e.target.value)} /><FieldError field="gps_lng" /></div>
                </div>
                <div className="space-y-2"><Label htmlFor="area">Luas Lahan (Hektar) *</Label><Input id="area" placeholder="Contoh: 5.2" value={form.area} onChange={(e) => updateField("area", e.target.value)} /><FieldError field="area" /></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Jenis Komoditas *</Label>
                    <Select value={form.commodity} onValueChange={(v) => updateField("commodity", v || "")}>
                      <SelectTrigger><SelectValue placeholder="Pilih komoditas" /></SelectTrigger>
                      <SelectContent>{COMMODITIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                    </Select>
                    <FieldError field="commodity" />
                  </div>
                  <div className="space-y-2">
                    <Label>Metode Pertanian *</Label>
                    <Select value={form.method} onValueChange={(v) => updateField("method", v || "")}>
                      <SelectTrigger><SelectValue placeholder="Pilih metode" /></SelectTrigger>
                      <SelectContent>{METHODS.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent>
                    </Select>
                    <FieldError field="method" />
                  </div>
                </div>
                <div className="space-y-2"><Label htmlFor="fertilizer">Riwayat Penggunaan Pupuk/Pestisida *</Label><Textarea id="fertilizer" placeholder="Jelaskan riwayat penggunaan pupuk dan pestisida" value={form.fertilizer_history} onChange={(e) => updateField("fertilizer_history", e.target.value)} /><FieldError field="fertilizer_history" /></div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Dokumen Pendukung</h2>
                <FileInput label="Dokumen Kepemilikan Lahan / SPPT" field="land_document_file" />
                <FileInput label="Foto Lahan" field="land_photo_file" />
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl mt-4">
                  <Checkbox id="agree" checked={agreed} onCheckedChange={(c) => setAgreed(c === true)} className="mt-0.5" />
                  <div>
                    <label htmlFor="agree" className="text-sm font-medium text-gray-700 cursor-pointer">Saya menyatakan bahwa data yang diisi adalah benar dan dapat dipertanggungjawabkan.</label>
                    <FieldError field="agreed" />
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              {step > 0 ? (
                <Button variant="outline" onClick={handlePrev} className="gap-2"><ArrowLeft className="w-4 h-4" />Sebelumnya</Button>
              ) : <div />}
              {step < 2 ? (
                <Button onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white gap-2">Selanjutnya<ArrowRight className="w-4 h-4" /></Button>
              ) : (
                <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700 text-white gap-2"><CheckCircle2 className="w-4 h-4" />Kirim Pendaftaran</Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={(o) => { if (!o) router.push("/masuk"); }}>
        <DialogContent className="max-w-md text-center">
          <DialogHeader>
            <div className="mx-auto w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4"><CheckCircle2 className="w-8 h-8 text-green-600" /></div>
            <DialogTitle className="text-xl">Pendaftaran Berhasil!</DialogTitle>
            <DialogDescription className="mt-2">Pendaftaran berhasil dikirim. Akun Anda sedang menunggu verifikasi admin. Anda akan menerima kredensial login setelah akun disetujui.</DialogDescription>
          </DialogHeader>
          <Button onClick={() => router.push("/masuk")} className="mt-4 bg-green-600 hover:bg-green-700 text-white w-full">Kembali ke Halaman Masuk</Button>
        </DialogContent>
      </Dialog>

      <Footer />
    </main>
  );
}
