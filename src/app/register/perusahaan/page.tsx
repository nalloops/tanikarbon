'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Building, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDataStore } from '@/store/useDataStore';
import { toast } from 'sonner';

const companySchema = z.object({
  name: z.string().min(3, 'Nama perwakilan wajib diisi'),
  email: z.string().email('Format email tidak valid'),
  company_name: z.string().min(3, 'Nama perusahaan wajib diisi'),
  sector: z.string().min(1, 'Sektor industri wajib dipilih'),
  npwp: z.string().min(15, 'NPWP minimal 15 karakter'),
  baseline_emission: z.string().min(1, 'Estimasi emisi wajib diisi').regex(/^\d+$/, 'Hanya boleh angka'),
});

type CompanyFormValues = z.infer<typeof companySchema>;

export default function RegisterCompanyPage() {
  const router = useRouter();
  const { registerCompany } = useDataStore();
  const [isLoading, setIsLoading] = useState(false);
  const [sectorValue, setSectorValue] = useState('');

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<CompanyFormValues>({
    resolver: zodResolver(companySchema),
  });

  const onSubmit = async (data: CompanyFormValues) => {
    setIsLoading(true);
    
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    registerCompany(
      {
        name: data.name,
        email: data.email,
        role: 'perusahaan',
      },
      {
        company_name: data.company_name,
        sector: data.sector,
        npwp: data.npwp,
        baseline_emission: Number(data.baseline_emission),
        legal_document_url: 'dummy-legal.pdf',
      }
    );

    toast.success('Pendaftaran berhasil dikirim', {
      description: 'Tim admin akan memverifikasi data perusahaan Anda.',
    });
    
    router.push('/login');
  };

  return (
    <div className="min-h-screen py-12 px-4 bg-gray-50 flex justify-center">
      <div className="w-full max-w-2xl">
        <Link href="/register" className="inline-flex items-center text-sm text-gray-500 hover:text-indigo-600 mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" /> Kembali
        </Link>
        
        <Card className="border-0 shadow-lg">
          <CardHeader className="space-y-1 bg-indigo-600 text-white rounded-t-xl pb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <Building className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-2xl font-bold">Pendaftaran Perusahaan</CardTitle>
            </div>
            <CardDescription className="text-indigo-100">
              Mulai perjalanan perusahaan Anda menuju Net-Zero Emission.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-4 border-b border-gray-100 pb-6">
                <h3 className="font-semibold text-gray-900">Informasi Perwakilan (PIC)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nama Lengkap PIC</Label>
                    <Input id="name" placeholder="Nama perwakilan" {...register('name')} className={errors.name ? 'border-red-500' : ''} />
                    {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Perusahaan</Label>
                    <Input id="email" type="email" placeholder="pic@company.com" {...register('email')} className={errors.email ? 'border-red-500' : ''} />
                    {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">Informasi Perusahaan</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="company_name">Nama Perusahaan</Label>
                    <Input id="company_name" placeholder="PT Contoh Maju" {...register('company_name')} className={errors.company_name ? 'border-red-500' : ''} />
                    {errors.company_name && <p className="text-xs text-red-500">{errors.company_name.message}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="npwp">NPWP Perusahaan</Label>
                    <Input id="npwp" placeholder="00.000.000.0-000.000" {...register('npwp')} className={errors.npwp ? 'border-red-500' : ''} />
                    {errors.npwp && <p className="text-xs text-red-500">{errors.npwp.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sector">Sektor Industri</Label>
                    <Select onValueChange={(val: string | null) => {
                      const newValue = val || '';
                      setSectorValue(newValue);
                      setValue('sector', newValue, { shouldValidate: true });
                    }}>
                      <SelectTrigger className={errors.sector ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Pilih sektor" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="manufaktur">Manufaktur</SelectItem>
                        <SelectItem value="energi">Energi & Pertambangan</SelectItem>
                        <SelectItem value="transportasi">Transportasi & Logistik</SelectItem>
                        <SelectItem value="teknologi">Teknologi & Komunikasi</SelectItem>
                        <SelectItem value="keuangan">Keuangan & Perbankan</SelectItem>
                        <SelectItem value="lainnya">Lainnya</SelectItem>
                      </SelectContent>
                    </Select>
                    {/* Hidden input for react-hook-form validation */}
                    <input type="hidden" {...register('sector')} value={sectorValue} />
                    {errors.sector && <p className="text-xs text-red-500">{errors.sector.message}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="baseline_emission">Estimasi Emisi Tahunan (tCO2e)</Label>
                    <Input id="baseline_emission" placeholder="Cth: 15000" {...register('baseline_emission')} className={errors.baseline_emission ? 'border-red-500' : ''} />
                    {errors.baseline_emission && <p className="text-xs text-red-500">{errors.baseline_emission.message}</p>}
                  </div>
                </div>

                <div className="space-y-2 p-4 bg-gray-50 rounded-lg border border-gray-200 mt-4">
                  <Label htmlFor="legal_doc">Dokumen Legalitas (NIB/SIUP) (PDF)</Label>
                  <Input id="legal_doc" type="file" accept=".pdf" className="cursor-pointer bg-white" />
                  <p className="text-xs text-gray-500">Upload dokumen untuk verifikasi perusahaan. Maks. 10MB</p>
                </div>
              </div>

              <Button className="w-full h-12 text-md text-white bg-indigo-600 hover:bg-indigo-700 mt-4" type="submit" disabled={isLoading}>
                {isLoading ? 'Mengirim Data...' : 'Kirim Pendaftaran'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
