'use client';

import { useEffect } from 'react';
import { AlertTriangle, RefreshCcw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Fatal Global Error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg border border-red-100 p-8 text-center animate-fade-in">
        <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
          <AlertTriangle className="w-8 h-8 text-red-600" />
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Terjadi Kesalahan Sistem</h2>
        <p className="text-gray-500 mb-8 text-sm leading-relaxed">
          Sistem mendeteksi adanya malfungsi pada komponen saat memuat halaman ini. Data Anda tetap aman.
        </p>

        <div className="space-y-3">
          <Button 
            onClick={() => reset()} 
            className="w-full bg-red-600 hover:bg-red-700 text-white"
          >
            <RefreshCcw className="w-4 h-4 mr-2" /> Muat Ulang Halaman
          </Button>
          <Button 
            variant="outline"
            onClick={() => window.location.href = '/'} 
            className="w-full border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            <Home className="w-4 h-4 mr-2" /> Kembali ke Beranda
          </Button>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-100">
          <p className="text-xs text-gray-400 font-mono break-words text-left bg-gray-50 p-3 rounded border">
            {error.message || 'Unknown Error'}
          </p>
        </div>
      </div>
    </div>
  );
}
