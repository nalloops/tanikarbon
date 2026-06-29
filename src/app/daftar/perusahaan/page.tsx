"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Building2, ArrowLeft, ArrowRight, CheckCircle2, Upload, Briefcase, BarChart3, FileText } from "lucide-react";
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
  { label: "Data Perusahaan", icon: Briefcase },
  { label: "Detail Operasional", icon: BarChart3 },
  { label: "Dokumen", icon: FileText },
];

const SECTORS = ["Energi & Pertambangan", "Manufaktur", "Logistik & Transportasi", "Konstruksi", "Teknologi", "Pertanian & Perkebunan", "Lainnya"];

export default function CompanyRegistrationPage() {
  const router = useRouter();
  const { registerCompany } = useDataStore();
  const [step, setStep] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    name: "", company_name: "", sector: "", npwp: "", email: "", contact_number: "",
    baseline_emission: "", employee_count: "", business_activity: "", sustainability_goal: "",
    legal_document_file: null as File | null,
  });

  const updateField = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => { const e = { ...prev }; delete e[field]; return e; });
  };

  const validateStep = (s: number): boolean => {
    const errs: Record<string, string> = {};
    if (s === 0) {
      if (!form.name.trim()) errs.name = "Nama penanggung jawab wajib diisi";
      if (!form.company_name.trim()) errs.company_name = "Nama perusahaan wajib diisi";
      if (!form.sector) errs.sector = "Sektor industri wajib dipilih";
      if (!form.npwp.trim()) errs.npwp = "NPWP wajib diisi";
      else if (!/^\d{16}$/.test(form.npwp.replace(/\D/g, ""))) errs.npwp = "NPWP harus terdiri dari 16 digit angka";
      if (!form.email.trim()) errs.email = "Email wajib diisi";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Format email tidak valid";
      if (!form.contact_number.trim()) errs.contact_number = "Nomor kontak wajib diisi";
      else if (!/^\d+$/.test(form.contact_number)) errs.contact_number = "Nomor kontak hanya boleh berisi angka";
    } else if (s === 1) {
      if (!form.baseline_emission.trim()) errs.baseline_emission = "Estimasi emisi wajib diisi";
      else if (isNaN(Number(form.baseline_emission)) || Number(form.baseline_emission) <= 0) errs.baseline_emission = "Estimasi emisi harus angka positif";
      if (!form.employee_count.trim()) errs.employee_count = "Jumlah karyawan wajib diisi";
      else if (isNaN(Number(form.employee_count)) || Number(form.employee_count) <= 0) errs.employee_count = "Jumlah karyawan harus angka positif";
      if (!form.business_activity.trim()) errs.business_activity = "Aktivitas bisnis wajib diisi";
      else if (form.business_activity.trim().length < 50) errs.business_activity = "Aktivitas bisnis minimal 50 karakter";
      if (!form.sustainability_goal.trim()) errs.sustainability_goal = "Target keberlanjutan wajib diisi";
      else if (form.sustainability_goal.trim().length < 50) errs.sustainability_goal = "Target keberlanjutan minimal 50 karakter";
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
    const result = registerCompany({
      name: form.name, company_name: form.company_name, sector: form.sector, npwp: form.npwp,
      email: form.email, contact_number: form.contact_number, baseline_emission: form.baseline_emission,
      employee_count: form.employee_count, business_activity: form.business_activity,
      sustainability_goal: form.sustainability_goal, legal_document_file: form.legal_document_file || undefined,
    });
    if (result.success) setShowSuccess(true);
    else toast.error(result.error || "Pendaftaran gagal");
  };

  const FieldError = ({ field }: { field: string }) => errors[field] ? <p className="text-xs text-red-500 mt-1">{errors[field]}</p> : null;

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 pt-24 pb-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur px-4 py-1.5 rounded-full text-white text-sm mb-4">
            <Building2 className="w-4 h-4" /> Pendaftaran Perusahaan
          </div>
          <h1 className="text-3xl font-bold text-white">Daftarkan Perusahaan Anda</h1>
          <p className="text-blue-100 mt-2">Mulai offset emisi karbon dan wujudkan target net-zero</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 -mt-6">
        <Card className="shadow-lg border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              {STEPS.map((s, i) => (
                <div key={i} className="flex items-center gap-2 flex-1">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${i <= step ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-400"}`}>
                    {i < step ? <CheckCircle2 className="w-5 h-5" /> : i + 1}
                  </div>
                  <span className={`text-sm font-medium hidden sm:block ${i <= step ? "text-blue-700" : "text-gray-400"}`}>{s.label}</span>
                  {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-2 ${i < step ? "bg-blue-400" : "bg-gray-200"}`} />}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <Card className="shadow-md border-0">
          <CardContent className="p-6 sm:p-8">
            {step === 0 && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Data Perusahaan</h2>
                <div className="space-y-2"><Label>Nama Penanggung Jawab *</Label><Input placeholder="Nama lengkap" value={form.name} onChange={(e) => updateField("name", e.target.value)} /><FieldError field="name" /></div>
                <div className="space-y-2"><Label>Nama Perusahaan *</Label><Input placeholder="PT Contoh Indonesia" value={form.company_name} onChange={(e) => updateField("company_name", e.target.value)} /><FieldError field="company_name" /></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Sektor Industri *</Label>
                    <Select value={form.sector} onValueChange={(v) => updateField("sector", v || "")}>
                      <SelectTrigger><SelectValue placeholder="Pilih sektor" /></SelectTrigger>
                      <SelectContent>{SECTORS.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                    </Select>
                    <FieldError field="sector" />
                  </div>
                  <div className="space-y-2"><Label>NPWP *</Label><Input placeholder="16 digit angka" maxLength={16} value={form.npwp} onChange={(e) => updateField("npwp", e.target.value.replace(/\D/g, ""))} /><FieldError field="npwp" /></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Email Perusahaan *</Label><Input type="email" placeholder="email@perusahaan.co.id" value={form.email} onChange={(e) => updateField("email", e.target.value)} /><FieldError field="email" /></div>
                  <div className="space-y-2"><Label>Nomor Kontak *</Label><Input placeholder="021xxxxxxx" value={form.contact_number} onChange={(e) => updateField("contact_number", e.target.value.replace(/\D/g, ""))} /><FieldError field="contact_number" /></div>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Detail Operasional</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Estimasi Emisi Karbon Dasar (tCO₂e/tahun) *</Label><Input placeholder="15000" value={form.baseline_emission} onChange={(e) => updateField("baseline_emission", e.target.value)} /><FieldError field="baseline_emission" /></div>
                  <div className="space-y-2"><Label>Jumlah Karyawan *</Label><Input placeholder="250" value={form.employee_count} onChange={(e) => updateField("employee_count", e.target.value)} /><FieldError field="employee_count" /></div>
                </div>
                <div className="space-y-2"><Label>Aktivitas Bisnis Utama *</Label><Textarea placeholder="Jelaskan aktivitas bisnis utama perusahaan" value={form.business_activity} onChange={(e) => updateField("business_activity", e.target.value)} /><FieldError field="business_activity" /></div>
                <div className="space-y-2"><Label>Target Keberlanjutan / Net-Zero *</Label><Textarea placeholder="Jelaskan target keberlanjutan perusahaan" value={form.sustainability_goal} onChange={(e) => updateField("sustainability_goal", e.target.value)} /><FieldError field="sustainability_goal" /></div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Dokumen Legalitas</h2>
                <div className="space-y-2">
                  <Label>Dokumen Legalitas Perusahaan</Label>
                  <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 hover:border-blue-300 transition-colors cursor-pointer">
                    <input type="file" accept=".jpg,.jpeg,.png,.pdf" className="hidden" id="legal_doc"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setForm(prev => ({ ...prev, legal_document_file: file }));
                      }}
                    />
                    <label htmlFor="legal_doc" className="flex flex-col items-center gap-2 cursor-pointer">
                      <Upload className="w-8 h-8 text-gray-400" />
                      {form.legal_document_file ? (
                        <span className="text-sm text-blue-600 font-medium">{form.legal_document_file.name}</span>
                      ) : (
                        <span className="text-sm text-gray-500">Klik untuk mengunggah (JPG, PNG, PDF)</span>
                      )}
                    </label>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                  <Checkbox id="agree" checked={agreed} onCheckedChange={(c) => setAgreed(c === true)} className="mt-0.5" />
                  <div>
                    <label htmlFor="agree" className="text-sm font-medium text-gray-700 cursor-pointer">Saya menyatakan bahwa data perusahaan yang diisi adalah benar dan dapat dipertanggungjawabkan.</label>
                    <FieldError field="agreed" />
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8 pt-6 border-t">
              {step > 0 ? <Button variant="outline" onClick={handlePrev} className="gap-2"><ArrowLeft className="w-4 h-4" />Sebelumnya</Button> : <div />}
              {step < 2 ? <Button onClick={handleNext} className="bg-blue-600 hover:bg-blue-700 text-white gap-2">Selanjutnya<ArrowRight className="w-4 h-4" /></Button>
                : <Button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700 text-white gap-2"><CheckCircle2 className="w-4 h-4" />Kirim Pendaftaran</Button>}
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={showSuccess} onOpenChange={(o) => { if (!o) router.push("/masuk"); }}>
        <DialogContent className="max-w-md text-center">
          <DialogHeader>
            <div className="mx-auto w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4"><CheckCircle2 className="w-8 h-8 text-blue-600" /></div>
            <DialogTitle className="text-xl">Pendaftaran Berhasil!</DialogTitle>
            <DialogDescription className="mt-2">Pendaftaran berhasil dikirim. Tim admin akan memverifikasi data perusahaan Anda. Kredensial login akan dikirim setelah verifikasi selesai.</DialogDescription>
          </DialogHeader>
          <Button onClick={() => router.push("/masuk")} className="mt-4 bg-blue-600 hover:bg-blue-700 text-white w-full">Kembali ke Halaman Masuk</Button>
        </DialogContent>
      </Dialog>

      <Footer />
    </main>
  );
}
