'use client';

import { useState } from 'react';
import { Check, X, Eye, FileText, User as UserIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useDataStore } from '@/store/useDataStore';
import { toast } from 'sonner';

export default function VerificationPage() {
  const { users, farmers, companies, approveUser, rejectUser } = useDataStore();
  const [isProcessing, setIsProcessing] = useState<string | null>(null);

  const pendingUsers = users.filter((u) => u.status === 'menunggu_verifikasi');

  const handleApprove = async (id: string, name: string) => {
    setIsProcessing(id);
    // Simulasi delay
    await new Promise((res) => setTimeout(res, 800));
    
    const credentials = approveUser(id);
    if (credentials) {
      toast.success(`User ${name} berhasil disetujui!`, {
        description: 'Sistem telah mengirim kredensial ke email pengguna.',
        duration: 8000,
      });
      // Simulasi email (Toast)
      toast.info('Simulasi Email Terkirim', {
        description: `Kredensial untuk ${name}:\nUsername: ${credentials.username}\nPassword: ${credentials.passwordTemp}`,
        duration: 15000,
      });
    }
    setIsProcessing(null);
  };

  const handleReject = async (id: string, name: string) => {
    setIsProcessing(id);
    await new Promise((res) => setTimeout(res, 800));
    rejectUser(id);
    toast.error(`Pendaftaran ${name} telah ditolak.`);
    setIsProcessing(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Verifikasi Pengguna</h1>
        <p className="text-gray-500">Kelola pendaftaran akun Petani dan Perusahaan baru.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Antrean Verifikasi</CardTitle>
          <CardDescription>
            Daftar pengguna yang menunggu peninjauan dokumen.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {pendingUsers.length === 0 ? (
            <div className="text-center py-12 flex flex-col items-center">
              <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <Check className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">Tidak ada antrean</h3>
              <p className="text-gray-500">Semua pendaftaran telah ditinjau.</p>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama / Entitas</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Tipe Akun</TableHead>
                    <TableHead>Tanggal Daftar</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingUsers.map((user) => {
                    const isPetani = user.role === 'petani';
                    // Ambil detail spesifik
                    let entityName = user.name;
                    if (!isPetani) {
                      const company = companies.find(c => c.user_id === user.id);
                      if (company) entityName = company.company_name;
                    }

                    return (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-medium text-gray-900">{entityName}</span>
                            {!isPetani && <span className="text-xs text-gray-500">PIC: {user.name}</span>}
                          </div>
                        </TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Badge variant={isPetani ? 'default' : 'secondary'} className={isPetani ? 'bg-green-100 text-green-800' : 'bg-indigo-100 text-indigo-800'}>
                            {isPetani ? 'Petani' : 'Perusahaan'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-500">
                          {new Date(user.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Dialog>
                              <DialogTrigger render={
                                <Button size="sm" variant="outline" title="Lihat Dokumen">
                                  <Eye className="h-4 w-4" />
                                </Button>
                              } />
                              <DialogContent className="sm:max-w-[425px]">
                                <DialogHeader>
                                  <DialogTitle>Detail Pendaftar</DialogTitle>
                                  <DialogDescription>
                                    Informasi dokumen dan profil pengguna.
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="py-4 space-y-3 text-sm">
                                  <div className="grid grid-cols-3 gap-2"><span className="text-gray-500">Nama/Entitas</span><span className="col-span-2 font-medium">{entityName}</span></div>
                                  <div className="grid grid-cols-3 gap-2"><span className="text-gray-500">Email</span><span className="col-span-2">{user.email}</span></div>
                                  <div className="grid grid-cols-3 gap-2"><span className="text-gray-500">Tipe Akun</span><span className="col-span-2">{isPetani ? 'Petani' : 'Perusahaan'}</span></div>
                                  <div className="grid grid-cols-3 gap-2"><span className="text-gray-500">Tanggal Daftar</span><span className="col-span-2">{new Date(user.created_at).toLocaleDateString('id-ID')}</span></div>
                                  <div className="mt-4 p-3 bg-gray-50 border rounded flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-gray-700">
                                      <FileText className="h-4 w-4" /> Dokumen Pendukung
                                    </div>
                                    <Button size="sm" variant="secondary">Unduh PDF</Button>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                            <Button 
                              size="sm" 
                              className="bg-green-600 hover:bg-green-700 text-white"
                              disabled={isProcessing === user.id}
                              onClick={() => handleApprove(user.id, entityName)}
                            >
                              <Check className="h-4 w-4 mr-1" /> Setuju
                            </Button>
                            <Button 
                              size="sm" 
                              variant="destructive"
                              disabled={isProcessing === user.id}
                              onClick={() => handleReject(user.id, entityName)}
                            >
                              <X className="h-4 w-4 mr-1" /> Tolak
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
