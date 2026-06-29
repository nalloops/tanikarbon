"use client";

import { useState } from "react";
import { Calculator, Save } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { formatCO2 } from "@/lib/utils";

interface EmissionItem { source: string; quantity: number; unit: string; factor: number; }

const SCOPE1_ITEMS: EmissionItem[] = [
  { source: "Pembakaran Bahan Bakar Stasioner", quantity: 5000, unit: "Liter", factor: 2.68 },
  { source: "Kendaraan Perusahaan", quantity: 12000, unit: "Liter", factor: 2.31 },
  { source: "Emisi Proses Industri", quantity: 800, unit: "ton", factor: 3.15 },
  { source: "Emisi Fugitif (Refrigeran)", quantity: 50, unit: "kg", factor: 1.81 },
];
const SCOPE2_ITEMS: EmissionItem[] = [
  { source: "Konsumsi Listrik", quantity: 250000, unit: "kWh", factor: 0.794 },
  { source: "Konsumsi Uap/Panas", quantity: 15000, unit: "GJ", factor: 56.1 },
  { source: "Pendinginan (Chiller)", quantity: 80000, unit: "kWh", factor: 0.794 },
];
const SCOPE3_ITEMS: EmissionItem[] = [
  { source: "Transportasi Bisnis", quantity: 100000, unit: "km", factor: 0.171 },
  { source: "Perjalanan Karyawan", quantity: 50000, unit: "km", factor: 0.255 },
  { source: "Limbah Operasional", quantity: 200, unit: "ton", factor: 0.587 },
  { source: "Pembelian Barang/Jasa", quantity: 500000, unit: "Rp(rb)", factor: 0.001 },
];

export default function EmisiPage() {
  const [scope1, setScope1] = useState(SCOPE1_ITEMS);
  const [scope2, setScope2] = useState(SCOPE2_ITEMS);
  const [scope3, setScope3] = useState(SCOPE3_ITEMS);

  const calcTotal = (items: EmissionItem[]) => items.reduce((s, i) => s + (i.quantity * i.factor) / 1000, 0);
  const t1 = calcTotal(scope1); const t2 = calcTotal(scope2); const t3 = calcTotal(scope3);
  const grandTotal = t1 + t2 + t3;

  const updateQuantity = (scope: EmissionItem[], setScope: (items: EmissionItem[]) => void, idx: number, val: number) => {
    const updated = [...scope]; updated[idx] = { ...updated[idx], quantity: val }; setScope(updated);
  };

  const ScopeTable = ({ items, setItems }: { items: EmissionItem[]; setItems: (items: EmissionItem[]) => void }) => (
    <div className="overflow-x-auto">
      <table className="w-full text-sm min-w-[600px]">
        <thead><tr className="border-b text-left text-gray-500"><th className="pb-3 font-medium whitespace-nowrap">Sumber Emisi</th><th className="pb-3 font-medium w-32 whitespace-nowrap">Kuantitas</th><th className="pb-3 font-medium whitespace-nowrap">Satuan</th><th className="pb-3 font-medium text-right whitespace-nowrap">Faktor</th><th className="pb-3 font-medium text-right whitespace-nowrap">Total (tCO₂e)</th></tr></thead>
        <tbody>{items.map((item, i) => (
          <tr key={i} className="border-b last:border-0">
            <td className="py-3 font-medium text-gray-900 whitespace-nowrap">{item.source}</td>
            <td className="py-3"><Input type="number" value={item.quantity} onChange={(e) => updateQuantity(items, setItems, i, Number(e.target.value))} className="h-8 w-28" /></td>
            <td className="py-3 text-gray-600 whitespace-nowrap">{item.unit}</td>
            <td className="py-3 text-right text-gray-500 whitespace-nowrap">{item.factor}</td>
            <td className="py-3 text-right font-medium text-red-600 whitespace-nowrap">{((item.quantity * item.factor) / 1000).toFixed(2)}</td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Kalkulator Emisi Karbon</h1>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2 w-full sm:w-auto" onClick={() => toast.success("Perhitungan emisi berhasil disimpan (simulasi)")}><Save className="w-4 h-4" />Simpan</Button>
      </div>

      <Tabs defaultValue="scope1">
        <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 h-auto p-1 gap-1">
          <TabsTrigger value="scope1" className="py-2">Scope 1 — Langsung</TabsTrigger>
          <TabsTrigger value="scope2" className="py-2">Scope 2 — Energi</TabsTrigger>
          <TabsTrigger value="scope3" className="py-2">Scope 3 — Rantai Pasok</TabsTrigger>
        </TabsList>
        <TabsContent value="scope1"><Card className="border-gray-100 mt-4"><CardContent className="p-6"><ScopeTable items={scope1} setItems={setScope1} /></CardContent></Card></TabsContent>
        <TabsContent value="scope2"><Card className="border-gray-100 mt-4"><CardContent className="p-6"><ScopeTable items={scope2} setItems={setScope2} /></CardContent></Card></TabsContent>
        <TabsContent value="scope3"><Card className="border-gray-100 mt-4"><CardContent className="p-6"><ScopeTable items={scope3} setItems={setScope3} /></CardContent></Card></TabsContent>
      </Tabs>

      <Card className="border-gray-100 bg-gradient-to-r from-red-50 to-orange-50">
        <CardHeader><CardTitle className="text-lg flex items-center gap-2"><Calculator className="w-5 h-5 text-red-600" />Ringkasan Emisi</CardTitle></CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-4 gap-4">
            <div className="p-4 bg-white rounded-xl"><p className="text-sm text-gray-500">Scope 1</p><p className="text-xl font-bold text-gray-900">{t1.toFixed(1)} tCO₂e</p></div>
            <div className="p-4 bg-white rounded-xl"><p className="text-sm text-gray-500">Scope 2</p><p className="text-xl font-bold text-gray-900">{t2.toFixed(1)} tCO₂e</p></div>
            <div className="p-4 bg-white rounded-xl"><p className="text-sm text-gray-500">Scope 3</p><p className="text-xl font-bold text-gray-900">{t3.toFixed(1)} tCO₂e</p></div>
            <div className="p-4 bg-red-600 rounded-xl text-white"><p className="text-sm text-red-100">Total Emisi</p><p className="text-xl font-bold">{grandTotal.toFixed(1)} tCO₂e</p></div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
