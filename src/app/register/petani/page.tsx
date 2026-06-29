'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Sprout, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useDataStore } from '@/store/useDataStore';
import { toast } from 'sonner';

const MAX_FILE_SIZE = 5000000;
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "application/pdf"];

const farmerSchema = z.object({
  name: z.string().min(3, 'Nama lengkap wajib diisi'),
  email: z.string().email('Format email tidak valid'),
  nik: z.string().regex(/^[0-9]{16}$/, 'NIK harus terdiri dari 16 digit angka'),
  phone: z.string().min(10, 'Nomor HP minimal 10 digit'),
  address: z.string().min(10, 'Alamat lengkap wajib diisi'),
});

type FarmerFormValues = z.infer<typeof farmerSchema>;

export default function RegisterFarmerPage() {
  const router = useRouter();
  const { registerFarmer } = useDataStore();
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FarmerFormValues>({
    resolver: zodResolver(farmerSchema),
  });

  const onSubmit = async (data: FarmerFormValues) => {
    setIsLoading(true);
    
    // Simulate network and file upload delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    registerFarmer(
      {
        name: data.name,
        email: data.email,
        role: 'petani',
      },
      {
        nik: data.nik,
        phone: data.phone,
        address: data.address,
        ktp_url: 'dummy-ktp.jpg',
        land_document_url: 'dummy-sppt.pdf',
      }
    );

    toast.success('Pendaftaran berhasil dikirim', {
      description: 'Akun Anda sedang menunggu verifikasi admin.',
    });
    
    router.push('/login');
  };

  return (
    <div className="min-h-screen py-12 px-4 bg-gray-50 flex justify-center">
      <div className="w-full max-w-2xl">
        <Link href="/register" className="inline-flex items-center text-sm text-gray-500 hover:text-green-600 mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" /> Kembali
        </Link>
        
        <Card className="border-0 shadow-lg">
          <CardHeader className="space-y-1 bg-green-600 text-white rounded-t-xl pb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <Sprout className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-2xl font-bold">Pendaftaran Petani</CardTitle>
            </div>
            <CardDescription className="text-green-100">
              Lengkapi data diri Anda untuk memulai perjalanan karbon.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Lengkap (Sesuai KTP)</Label>
                  <Input id="name" placeholder="Cth: Budi Santoso" {...register('name')} className={errors.name ? 'border-red-500' : ''} />
                  {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="nik">NIK</Label>
                  <Input id="nik" placeholder="16 Digit Angka" {...register('nik')} className={errors.nik ? 'border-red-500' : ''} />
                  {errors.nik && <p className="text-xs text-red-500">{errors.nik.message}</p>}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="budi@email.com" {...register('email')} className={errors.email ? 'border-red-500' : ''} />
                  {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone">No. WhatsApp / HP</Label>
                  <Input id="phone" placeholder="Cth: 08123456789" {...register('phone')} className={errors.phone ? 'border-red-500' : ''} />
                  {errors.phone && <p className="text-xs text-red-500">{errors.phone.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Alamat Domisili</Label>
                <Textarea id="address" placeholder="Jalan, RT/RW, Desa, Kecamatan..." {...register('address')} className={`resize-none ${errors.address ? 'border-red-500' : ''}`} rows={3} />
                {errors.address && <p className="text-xs text-red-500">{errors.address.message}</p>}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="space-y-2">
                  <Label htmlFor="ktp">Foto KTP (JPG/PNG)</Label>
                  <Input id="ktp" type="file" accept=".jpg,.jpeg,.png" className="cursor-pointer" />
                  <p className="text-xs text-gray-500">Maks. 5MB</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sppt">Dokumen Kepemilikan Lahan/SPPT (PDF)</Label>
                  <Input id="sppt" type="file" accept=".pdf" className="cursor-pointer" />
                  <p className="text-xs text-gray-500">Maks. 5MB</p>
                </div>
              </div>

              <Button className="w-full h-12 text-md bg-green-600 hover:bg-green-700" type="submit" disabled={isLoading}>
                {isLoading ? 'Mengirim Data...' : 'Kirim Pendaftaran'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
