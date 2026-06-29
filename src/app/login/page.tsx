'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Leaf, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useDataStore } from '@/store/useDataStore';
import { useAuthStore } from '@/store/useAuthStore';
import { toast } from 'sonner';

const loginSchema = z.object({
  username: z.string().min(1, 'Username wajib diisi'),
  password: z.string().min(1, 'Password wajib diisi'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { users } = useDataStore();
  const { login } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const user = users.find(u => u.username === data.username && u.password === data.password);

    if (user) {
      login(user);
      toast.success('Login berhasil!');
      
      if (user.role === 'admin') {
        router.push('/secure-admin');
      } else if (user.status === 'menunggu_verifikasi') {
        router.push('/pending-verification');
      } else if (user.status === 'ditolak') {
        toast.error('Akun Anda ditolak oleh admin.');
      } else if (user.status === 'suspended') {
        toast.error('Akun Anda sedang disuspensi.');
      } else {
        router.push(`/dashboard/${user.role === 'petani' ? 'petani' : 'perusahaan'}`);
      }
    } else {
      toast.error('Username atau password salah');
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 bg-gray-50">
      <Card className="w-full max-w-md shadow-lg border-0">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
              <Leaf className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold">Masuk ke Akun</CardTitle>
          <CardDescription>
            Masukkan username dan password Anda
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                placeholder="Masukkan username Anda"
                {...register('username')}
                className={errors.username ? 'border-red-500' : ''}
              />
              {errors.username && <p className="text-xs text-red-500">{errors.username.message}</p>}
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                {...register('password')}
                className={errors.password ? 'border-red-500' : ''}
              />
              {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
            </div>
            <Button className="w-full bg-green-600 hover:bg-green-700" type="submit" disabled={isLoading}>
              {isLoading ? 'Memproses...' : (
                <>
                  <LogIn className="mr-2 h-4 w-4" /> Masuk
                </>
              )}
            </Button>
          </form>
          
          {/* Petunjuk Login Demo */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-blue-800 border border-blue-100">
            <p className="font-semibold mb-1">Kredensial Demo:</p>
            <p>Admin: <code className="bg-white px-1 rounded">admin</code> / <code className="bg-white px-1 rounded">password123</code></p>
            <p className="mt-1 text-xs">Untuk Petani/Perusahaan, buat akun dan setujui via Admin untuk mendapatkan username/password sementara.</p>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4 text-center">
          <div className="text-sm text-gray-500">
            Belum punya akun?{' '}
            <Link href="/register" className="font-medium text-green-600 hover:underline">
              Daftar sekarang
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
