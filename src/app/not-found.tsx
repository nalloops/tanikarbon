import Link from 'next/link';
import { FileQuestion, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center p-4 bg-gray-50 text-center">
      <div className="h-24 w-24 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mb-6">
        <FileQuestion className="h-12 w-12" />
      </div>
      <h1 className="text-4xl font-bold text-gray-900 mb-2">404 - Halaman Tidak Ditemukan</h1>
      <p className="text-gray-600 max-w-md mb-8 text-lg">
        Maaf, halaman yang Anda cari mungkin telah dihapus, namanya diubah, atau sementara tidak tersedia.
      </p>
      <Link href="/">
        <Button className="bg-green-600 hover:bg-green-700">
          <ArrowLeft className="mr-2 h-4 w-4" /> Kembali ke Beranda
        </Button>
      </Link>
    </div>
  );
}
