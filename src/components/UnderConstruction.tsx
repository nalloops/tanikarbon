import { HardHat } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function UnderConstruction({ title = "Fitur dalam Tahap Pengembangan" }: { title?: string }) {
  return (
    <div className="flex-1 flex items-center justify-center p-8 animate-fade-in">
      <Card className="w-full max-w-md border-dashed border-2 bg-gray-50/50">
        <CardContent className="flex flex-col items-center text-center pt-10 pb-10">
          <div className="h-16 w-16 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mb-4">
            <HardHat className="h-8 w-8" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">{title}</h2>
          <p className="text-sm text-gray-500">
            Halaman ini belum terhubung dengan backend dan masih dalam proses pengembangan. 
            Nantikan pembaruan berikutnya!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
