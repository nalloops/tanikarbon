'use client';

import { useState } from 'react';
import { Search, MapPin, Leaf, ShieldCheck, Filter, AlertTriangle, ShoppingCart, Info } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useDataStore } from '@/store/useDataStore';
import { useAuthStore } from '@/store/useAuthStore';
import { Navbar } from '@/components/layout/navbar';
import { toast } from 'sonner';

export default function MarketplacePage() {
  const { user } = useAuthStore();
  const { lands, buyCarbon } = useDataStore();
  const [searchTerm, setSearchTerm] = useState('');
  
  // State for Carbon Modal
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedLand, setSelectedLand] = useState<any>(null);

  // State for Organic Product Modal
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState<number>(1);

  // Carbon Lands Dummy Data
  const dummyLands = [
    { id: '1', name: 'Agroforestri Kopi Robusta', location: 'Pagar Alam, Sumatera Selatan', area: 5, carbon_estimation: 120, price_per_tco2e: 150000, sustainability_score: 92, verification_status: 'terverifikasi', commodity: 'Kopi' },
    { id: '2', name: 'Perkebunan Karet Berkelanjutan', location: 'Muara Enim, Sumatera Selatan', area: 12, carbon_estimation: 350, price_per_tco2e: 140000, sustainability_score: 85, verification_status: 'terverifikasi', commodity: 'Karet' },
    { id: '3', name: 'Hutan Bambu Rakyat', location: 'Gianyar, Bali', area: 3.5, carbon_estimation: 180, price_per_tco2e: 175000, sustainability_score: 96, verification_status: 'terverifikasi', commodity: 'Bambu' },
    { id: '4', name: 'Lahan Gambut Restorasi', location: 'Palangkaraya, Kalteng', area: 50, carbon_estimation: 1500, price_per_tco2e: 200000, sustainability_score: 98, verification_status: 'terverifikasi', commodity: 'Konservasi' },
  ];

  // Organic Products Dummy Data
  const dummyProducts = [
    { id: 'p1', name: 'Beras Organik Tani Jaya', location: 'Subang, Jawa Barat', price_per_kg: 25000, stock: 500, image_id: '1595039843666-15fb86259e88' },
    { id: 'p2', name: 'Kopi Arabika Gayo (Green Bean)', location: 'Aceh Tengah, Aceh', price_per_kg: 85000, stock: 200, image_id: '1559525839-b184a4d698c7' },
    { id: 'p3', name: 'Gula Aren Cair Premium', location: 'Lebak, Banten', price_per_kg: 35000, stock: 350, image_id: '1587049352841-8d4e8946a804' },
    { id: 'p4', name: 'Sayuran Campur Hidroponik', location: 'Lembang, Jawa Barat', price_per_kg: 30000, stock: 150, image_id: '1592417817098-8fd3d9eb14a5' },
  ];

  const displayLands = lands.filter(l => l.verification_status === 'terverifikasi').length > 0 
    ? lands.filter(l => l.verification_status === 'terverifikasi') 
    : dummyLands;

  const filteredLands = displayLands.filter(l => 
    l.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    l.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredProducts = dummyProducts.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handlePurchaseCarbon = async (land: any) => {
    if (!user || user.role !== 'perusahaan') {
      toast.error('Akses Ditolak', { description: 'Hanya perusahaan terdaftar yang dapat melakukan pembelian.' });
      return;
    }
    setIsProcessing(true);
    await new Promise(res => setTimeout(res, 1500));
    buyCarbon({
      company_id: user.id,
      land_id: land.id,
      amount: land.carbon_estimation * land.price_per_tco2e,
      carbon_volume: land.carbon_estimation,
    });
    toast.success('Pembelian Berhasil!', {
      description: `Anda berhasil membeli ${land.carbon_estimation} tCO2e dari ${land.name}.`,
    });
    setIsProcessing(false);
    setSelectedLand(null);
  };

  const handlePurchaseProduct = async (product: any) => {
    if (!user) {
      toast.error('Silakan Login', { description: 'Anda harus login untuk membeli produk organik.' });
      return;
    }
    setIsProcessing(true);
    await new Promise(res => setTimeout(res, 1500));
    toast.success('Pesanan Dibuat!', {
      description: `Anda berhasil memesan ${quantity} kg ${product.name}. Aksi ini setara dengan offset ${quantity * 0.5} kg CO2e.`,
    });
    setIsProcessing(false);
    setSelectedProduct(null);
    setQuantity(1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-8 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="w-full md:w-auto">
            <h1 className="text-3xl font-bold text-gray-900">Marketplace</h1>
            <p className="text-gray-500 mt-2 max-w-xl">
              Temukan dan beli aset hijau, dari Kredit Karbon terverifikasi hingga Produk Pertanian Organik bebas emisi.
            </p>
          </div>
          <div className="w-full md:w-96 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input 
                placeholder="Cari lokasi, nama, komoditas..." 
                className="pl-9 bg-gray-50"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon"><Filter className="h-4 w-4" /></Button>
          </div>
        </div>

        <Tabs defaultValue="karbon" className="w-full">
          <TabsList className="grid w-full md:w-96 grid-cols-2 mb-8 bg-white border">
            <TabsTrigger value="karbon" className="data-[state=active]:bg-green-50 data-[state=active]:text-green-700">Kredit Karbon</TabsTrigger>
            <TabsTrigger value="organik" className="data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700">Produk Organik</TabsTrigger>
          </TabsList>

          <TabsContent value="karbon" className="animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredLands.map((land: any) => (
                <Card key={land.id} className="overflow-hidden hover:shadow-lg transition-shadow border-gray-200">
                  <div className="h-48 bg-gray-200 relative">
                    <img src={`https://images.unsplash.com/photo-1599839619722-39751411ea63?q=80&w=600&auto=format&fit=crop&sig=${land.id}`} alt="Lahan" className="w-full h-full object-cover" />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-green-600 hover:bg-green-700 font-semibold shadow-sm">
                        <ShieldCheck className="w-3 h-3 mr-1" /> Terverifikasi MRV
                      </Badge>
                    </div>
                    <div className="absolute bottom-4 right-4">
                      <Badge variant="secondary" className="bg-white/90 text-gray-900 font-bold backdrop-blur-sm">Skor ESG: {land.sustainability_score}</Badge>
                    </div>
                  </div>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-sm font-medium text-green-600 flex items-center"><Leaf className="w-3 h-3 mr-1" /> {land.commodity || 'Agroforestri'}</p>
                      <p className="text-sm font-bold text-gray-900">Rp {((land.price_per_tco2e || 150000)).toLocaleString('id-ID')} <span className="text-gray-500 font-normal text-xs">/ tCO2e</span></p>
                    </div>
                    <CardTitle className="text-xl leading-tight">{land.name}</CardTitle>
                    <div className="flex items-center text-gray-500 text-sm mt-2"><MapPin className="w-4 h-4 mr-1 flex-shrink-0" /><span className="truncate">{land.location}</span></div>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <div className="grid grid-cols-2 gap-4 mt-2 p-3 bg-gray-50 rounded-lg">
                      <div><p className="text-xs text-gray-500">Luas Lahan</p><p className="font-bold text-gray-900">{land.area} Ha</p></div>
                      <div><p className="text-xs text-gray-500">Potensi Offset</p><p className="font-bold text-green-700">{land.carbon_estimation} tCO2e</p></div>
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Dialog open={selectedLand?.id === land.id} onOpenChange={(open) => !open && setSelectedLand(null)}>
                      <DialogTrigger render={<Button className="w-full bg-gray-900 hover:bg-gray-800 text-white" onClick={() => setSelectedLand(land)} />}>
                        Beli Kredit Karbon
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle>Konfirmasi Pembelian Karbon</DialogTitle>
                          <DialogDescription>Anda akan meng-offset emisi perusahaan Anda menggunakan aset karbon dari lahan ini.</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="space-y-2 p-4 bg-gray-50 rounded-lg border">
                            <div className="flex justify-between"><span className="text-gray-500">Lahan</span><span className="font-medium">{land.name}</span></div>
                            <div className="flex justify-between"><span className="text-gray-500">Volume</span><span className="font-bold text-green-600">{land.carbon_estimation} tCO2e</span></div>
                            <div className="flex justify-between pt-2 border-t mt-2"><span className="text-gray-900 font-bold">Total Pembayaran</span><span className="font-bold text-gray-900">Rp {((land.carbon_estimation * (land.price_per_tco2e || 150000))).toLocaleString('id-ID')}</span></div>
                          </div>
                          
                          {/* Secure Escrow Info */}
                          <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 flex gap-3 mt-2">
                            <ShieldCheck className="h-5 w-5 text-blue-600 flex-shrink-0" />
                            <div>
                              <p className="text-sm font-medium text-blue-900">Pembayaran Aman via Secure Escrow</p>
                              <p className="text-xs text-blue-700 mt-1">
                                Dana Anda akan ditahan di rekening bersama TaniKarbon (Escrow). Dana baru akan dicairkan penuh ke Petani setelah lahan terbukti dimonitor (MRV) sesuai standar untuk mencegah kecurangan.
                              </p>
                            </div>
                          </div>
                          {!user && <div className="p-3 bg-red-50 text-red-600 text-sm rounded border border-red-100 flex items-center"><AlertTriangle className="h-4 w-4 mr-2" /> Anda harus login sebagai Perusahaan untuk membeli.</div>}
                        </div>
                        <DialogFooter>
                          <Button variant="outline" onClick={() => setSelectedLand(null)}>Batal</Button>
                          <Button onClick={() => handlePurchaseCarbon(land)} disabled={isProcessing || !user || user.role !== 'perusahaan'} className="bg-green-600 hover:bg-green-700">
                            {isProcessing ? 'Memproses...' : 'Bayar & Klaim Sertifikat'}
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </CardFooter>
                </Card>
              ))}
              {filteredLands.length === 0 && (
                 <div className="col-span-full text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
                  <Leaf className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <h3 className="text-xl font-medium text-gray-900">Pencarian tidak ditemukan</h3>
                  <p className="text-gray-500">Coba ubah kata kunci pencarian Anda.</p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="organik" className="animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product: any) => (
                <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow border-gray-200 flex flex-col">
                  <div className="h-48 bg-gray-200 relative">
                    <img src={`https://images.unsplash.com/photo-${product.image_id}?q=80&w=400&auto=format&fit=crop`} alt={product.name} className="w-full h-full object-cover" />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-emerald-600 hover:bg-emerald-700 font-semibold shadow-sm">Organik Tersertifikasi</Badge>
                    </div>
                  </div>
                  <CardHeader className="pb-2 flex-grow">
                    <CardTitle className="text-lg leading-tight">{product.name}</CardTitle>
                    <div className="flex items-center text-gray-500 text-sm mt-1"><MapPin className="w-4 h-4 mr-1 flex-shrink-0" /><span className="truncate">{product.location}</span></div>
                  </CardHeader>
                  <CardContent className="pb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-gray-500">Harga / kg</span>
                      <span className="font-bold text-gray-900">Rp {product.price_per_kg.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">Stok Tersedia</span>
                      <span className="text-sm font-medium text-emerald-700">{product.stock} kg</span>
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Dialog open={selectedProduct?.id === product.id} onOpenChange={(open) => {
                      if (!open) {
                        setSelectedProduct(null);
                        setQuantity(1);
                      }
                    }}>
                      <DialogTrigger render={<Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white" onClick={() => setSelectedProduct(product)} />}>
                        <ShoppingCart className="w-4 h-4 mr-2" /> Beli Produk
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle>Beli Produk Organik</DialogTitle>
                          <DialogDescription>Dukung petani lokal dan berkontribusi langsung pada penyerapan emisi karbon.</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="flex gap-4">
                            <div className="w-24 h-24 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                               <img src={`https://images.unsplash.com/photo-${product.image_id}?q=80&w=200&auto=format&fit=crop`} alt={product.name} className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-900">{product.name}</h4>
                              <p className="text-sm text-gray-500">{product.location}</p>
                              <p className="font-semibold text-emerald-600 mt-1">Rp {product.price_per_kg.toLocaleString('id-ID')} / kg</p>
                            </div>
                          </div>

                          <div className="space-y-2 mt-2">
                            <label className="text-sm font-medium text-gray-700">Kuantitas (kg)</label>
                            <Input 
                              type="number" 
                              min="1" 
                              max={product.stock} 
                              value={quantity} 
                              onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, Number(e.target.value))))}
                            />
                          </div>
                          
                          {/* Dinamic Carbon Calculator */}
                          <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-100 flex gap-3 mt-2">
                            <Info className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                            <div>
                              <p className="text-sm text-emerald-900 font-medium">Dampak Lingkungan (Estimasi Real-time)</p>
                              <p className="text-xs text-emerald-700 mt-1">
                                Pembelian ini setara dengan menyerap/offset <strong className="text-emerald-900 text-sm">±{(quantity * 0.5).toFixed(1)} kg CO2e</strong>.
                              </p>
                            </div>
                          </div>

                          <div className="flex justify-between pt-4 border-t border-gray-100 mt-2">
                            <span className="text-gray-900 font-bold">Total Harga</span>
                            <span className="font-bold text-xl text-gray-900">
                              Rp {(quantity * product.price_per_kg).toLocaleString('id-ID')}
                            </span>
                          </div>
                          
                          {!user && <div className="p-3 bg-red-50 text-red-600 text-sm rounded border border-red-100 flex items-center"><AlertTriangle className="h-4 w-4 mr-2" /> Silakan login terlebih dahulu untuk membeli.</div>}
                        </div>
                        <DialogFooter>
                          <Button variant="outline" onClick={() => { setSelectedProduct(null); setQuantity(1); }}>Batal</Button>
                          <Button onClick={() => handlePurchaseProduct(product)} disabled={isProcessing || !user} className="bg-emerald-600 hover:bg-emerald-700">
                            {isProcessing ? 'Memproses...' : 'Proses Pesanan'}
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
