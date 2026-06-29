'use client';

import { useState } from 'react';
import { Activity, CheckCircle2, CircleDashed, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuthStore } from '@/lib/auth-store';
import { useDataStore } from '@/lib/data-store';
import { ErrorBoundary } from '@/components/ui/error-boundary';

export default function PetaniMRVPage() {
  const { currentUser } = useAuthStore();
  const { lands } = useDataStore();
  const [selectedLand, setSelectedLand] = useState<string>('');
  
  const myLands = lands?.filter(l => l?.farmer_id === currentUser?.id) || [];
  const selectedLandData = myLands.find(l => l.id === selectedLand);

  const getStepsForLand = (status: string) => {
    if (status === 'menunggu') {
      return [
        { title: 'Pendaftaran Lahan', description: 'Memasukkan koordinat dan data profil lahan.', status: 'completed' },
        { title: 'Verifikasi Awal', description: 'Tim melakukan pengecekan administratif.', status: 'current' },
        { title: 'Pemantauan Satelit', description: 'Menganalisis kerapatan tajuk & biomassa.', status: 'pending' },
        { title: 'Validasi MRV', description: 'Penerbitan dokumen sertifikasi karbon.', status: 'pending' },
        { title: 'Pencairan Escrow', description: 'Tahap 20% Escrow siap dicairkan.', status: 'pending' },
      ];
    }
    // Terverifikasi (Default)
    return [
      { title: 'Pendaftaran Lahan', description: 'Memasukkan koordinat dan data profil lahan.', status: 'completed' },
      { title: 'Verifikasi Awal', description: 'Tim melakukan pengecekan administratif.', status: 'completed' },
      { title: 'Pemantauan Satelit', description: 'Menganalisis kerapatan tajuk & biomassa.', status: 'current' },
      { title: 'Validasi MRV', description: 'Penerbitan dokumen sertifikasi karbon.', status: 'pending' },
      { title: 'Pencairan Escrow', description: 'Tahap 20% Escrow siap dicairkan.', status: 'pending' },
    ];
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">Monitoring & MRV</h2>
        <p className="text-gray-500">Pantau proses verifikasi satelit (Measurement, Reporting, Verification) secara real-time untuk lahan yang Anda daftarkan.</p>
      </div>

      <ErrorBoundary>
      {myLands.length === 0 ? (
        <Card className="border-dashed bg-gray-50">
          <CardContent className="py-10 text-center text-gray-500">
            Anda belum mendaftarkan lahan.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6">
          {myLands.map(land => (
            <Card key={land.id}>
              <CardHeader className="pb-3 border-b">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-lg">{land.name}</CardTitle>
                    <CardDescription>{land.location}</CardDescription>
                  </div>
                  <div className="text-right">
                    <span className="text-sm text-gray-500">Status Validasi</span>
                    <p className="font-bold text-green-700">Tahap {land.verification_status === 'pending' ? '2 (MRV)' : '1 (Verifikasi Lahan)'}/5</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="relative">
                  {/* Timeline Line */}
                  <div className="absolute left-[15px] top-[15px] bottom-0 w-0.5 bg-gray-200 hidden md:block"></div>
                  
                  <div className="space-y-8 md:space-y-0 md:flex md:justify-between md:relative">
                    {/* Horizontal Line for Desktop */}
                    <div className="hidden md:block absolute top-[15px] left-0 right-0 h-0.5 bg-gray-200 z-0"></div>
                    
                    {getStepsForLand(land.verification_status).map((step, idx) => (
                      <div key={idx} className="relative z-10 flex md:flex-col items-start md:items-center gap-4 md:gap-2">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center bg-white border-2 flex-shrink-0 ${
                          step.status === 'completed' ? 'border-green-600' :
                          step.status === 'current' ? 'border-yellow-500 ring-4 ring-yellow-50' :
                          'border-gray-300'
                        }`}>
                          {step.status === 'completed' ? (
                            <CheckCircle2 className="h-5 w-5 text-green-600" />
                          ) : step.status === 'current' ? (
                            <Activity className="h-4 w-4 text-yellow-500 animate-pulse" />
                          ) : (
                            <CircleDashed className="h-5 w-5 text-gray-300" />
                          )}
                        </div>
                        <div className="md:text-center md:w-32 pt-1 md:pt-0">
                          <h4 className={`text-sm font-bold ${
                            step.status === 'completed' ? 'text-gray-900' :
                            step.status === 'current' ? 'text-yellow-700' :
                            'text-gray-400'
                          }`}>{step.title}</h4>
                          <p className="text-xs text-gray-500 mt-1 md:mt-2 hidden md:block">{step.description}</p>
                          <p className="text-xs text-gray-500 mt-1 md:hidden">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      </ErrorBoundary>
    </div>
  );
}
