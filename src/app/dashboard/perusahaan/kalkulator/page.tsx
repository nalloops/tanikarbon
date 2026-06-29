'use client';

import { useState } from 'react';
import { Calculator, Factory, Zap, Truck, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

export default function KalkulatorEmisiPage() {
  const router = useRouter();
  
  // States
  const [scope1, setScope1] = useState<number>(0);
  const [scope2, setScope2] = useState<number>(0);
  const [scope3, setScope3] = useState<number>(0);

  // Conversion factors (dummy)
  const factorFuel = 2.68; // kg CO2e per liter diesel
  const factorElectricity = 0.85; // kg CO2e per kWh
  const factorWaste = 0.5; // kg CO2e per kg waste

  // Form values
  const [fuel, setFuel] = useState<string>('');
  const [electricity, setElectricity] = useState<string>('');
  const [waste, setWaste] = useState<string>('');

  const calculateScope1 = (val: string) => {
    setFuel(val);
    setScope1((Number(val) || 0) * factorFuel / 1000); // to ton
  };

  const calculateScope2 = (val: string) => {
    setElectricity(val);
    setScope2((Number(val) || 0) * factorElectricity / 1000);
  };

  const calculateScope3 = (val: string) => {
    setWaste(val);
    setScope3((Number(val) || 0) * factorWaste / 1000);
  };

  const totalEmissions = scope1 + scope2 + scope3;

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Kalkulator Emisi Karbon</h1>
        <p className="text-gray-500">Hitung total jejak karbon perusahaan Anda berdasarkan GHG Protocol.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Tabs defaultValue="scope1" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="scope1" className="data-[state=active]:bg-gray-900 data-[state=active]:text-white"><Factory className="w-4 h-4 mr-2" /> Scope 1</TabsTrigger>
              <TabsTrigger value="scope2" className="data-[state=active]:bg-gray-900 data-[state=active]:text-white"><Zap className="w-4 h-4 mr-2" /> Scope 2</TabsTrigger>
              <TabsTrigger value="scope3" className="data-[state=active]:bg-gray-900 data-[state=active]:text-white"><Truck className="w-4 h-4 mr-2" /> Scope 3</TabsTrigger>
            </TabsList>
            
            <TabsContent value="scope1">
              <Card>
                <CardHeader>
                  <CardTitle>Emisi Langsung (Scope 1)</CardTitle>
                  <CardDescription>Emisi dari sumber yang dimiliki atau dikendalikan perusahaan (misal: genset, kendaraan operasional).</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="fuel">Konsumsi Bahan Bakar Solar (Liter / Bulan)</Label>
                    <Input id="fuel" type="number" placeholder="Contoh: 5000" value={fuel} onChange={(e) => calculateScope1(e.target.value)} />
                  </div>
                  <div className="p-3 bg-gray-50 rounded text-sm text-gray-500">
                    Estimasi Emisi: <strong className="text-gray-900">{scope1.toFixed(2)} tCO2e</strong>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="scope2">
              <Card>
                <CardHeader>
                  <CardTitle>Emisi Tidak Langsung (Scope 2)</CardTitle>
                  <CardDescription>Emisi dari pembelian energi berupa listrik, pemanas, atau pendingin.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="electricity">Konsumsi Listrik PLN (kWh / Bulan)</Label>
                    <Input id="electricity" type="number" placeholder="Contoh: 15000" value={electricity} onChange={(e) => calculateScope2(e.target.value)} />
                  </div>
                  <div className="p-3 bg-gray-50 rounded text-sm text-gray-500">
                    Estimasi Emisi: <strong className="text-gray-900">{scope2.toFixed(2)} tCO2e</strong>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="scope3">
              <Card>
                <CardHeader>
                  <CardTitle>Rantai Pasok & Lainnya (Scope 3)</CardTitle>
                  <CardDescription>Emisi dari rantai pasokan, limbah, dan perjalanan bisnis yang tidak dikendalikan langsung.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="waste">Total Limbah Organik (kg / Bulan)</Label>
                    <Input id="waste" type="number" placeholder="Contoh: 2000" value={waste} onChange={(e) => calculateScope3(e.target.value)} />
                  </div>
                  <div className="p-3 bg-gray-50 rounded text-sm text-gray-500">
                    Estimasi Emisi: <strong className="text-gray-900">{scope3.toFixed(2)} tCO2e</strong>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="md:col-span-1">
          <Card className="bg-gray-900 text-white shadow-xl sticky top-6">
            <CardHeader>
              <CardTitle className="text-white flex items-center"><Calculator className="w-5 h-5 mr-2" /> Total Emisi</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-green-400 mb-2">{totalEmissions.toFixed(2)} <span className="text-lg font-normal text-gray-400">tCO2e</span></div>
              <p className="text-xs text-gray-400 border-t border-gray-700 pt-3">
                Ini adalah estimasi emisi bulanan Anda. Untuk mengkompensasi (offset) emisi ini, Anda perlu membeli kredit karbon dengan jumlah yang setara.
              </p>
            </CardContent>
            <CardFooter>
              <Button onClick={() => {
                toast.success('Emisi Disimpan!', { description: 'Target Net-Zero Anda telah diperbarui.'});
                router.push('/marketplace');
              }} className="w-full bg-green-600 hover:bg-green-700 text-white border-0">
                Cari Offset Sekarang <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
