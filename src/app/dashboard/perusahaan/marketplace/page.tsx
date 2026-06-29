"use client";

import { useState } from "react";
import { MapPin, Search, Sparkles, Eye, ShoppingCart, Filter, Package } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { useAuthStore } from "@/lib/auth-store";
import { useDataStore } from "@/lib/data-store";
import { formatRupiah, formatCO2, formatArea } from "@/lib/utils";
import { Land, Product } from "@/lib/types";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { toast } from "sonner";

export default function MarketplacePage() {
  const { currentUser } = useAuthStore();
  const { companies, getVerifiedLands, createTransaction } = useDataStore();
  const company = companies.find(c => c.user_id === currentUser?.id);
  const allLands = getVerifiedLands();
  const allProducts = MOCK_PRODUCTS;

  const [search, setSearch] = useState("");
  const [filterCommodity, setFilterCommodity] = useState("all");
  const [filterLocation, setFilterLocation] = useState("all");
  const [activeTab, setActiveTab] = useState<"all" | "lahan" | "produk">("all");
  const [selectedLand, setSelectedLand] = useState<Land | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [buyLand, setBuyLand] = useState<Land | null>(null);
  const [buyVolume, setBuyVolume] = useState("");
  const [buyProduct, setBuyProduct] = useState<Product | null>(null);
  const [buyQty, setBuyQty] = useState("");

  const commodities = [...new Set(allLands.map(l => l.commodity))];
  const provinces = [...new Set(allLands.map(l => l.location.split(', ')[1] || l.location))];

  const filteredLands = allLands.filter(l => {
    if (activeTab === "produk") return false;
    if (search && !l.name.toLowerCase().includes(search.toLowerCase()) && !l.farmer_name?.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterCommodity !== "all" && l.commodity !== filterCommodity) return false;
    const landProvince = l.location.split(', ')[1] || l.location;
    if (filterLocation !== "all" && landProvince !== filterLocation) return false;
    return true;
  });

  const filteredProducts = allProducts.filter(p => {
    if (activeTab === "lahan") return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.farmer_name?.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const topLands = [...allLands].sort((a, b) => b.sustainability_score - a.sustainability_score).slice(0, 3);
  const aiTags = ["🏆 Skor Tertinggi", "🌱 Terbaik untuk Offset", "💎 Nilai Terbaik"];

  const handleBuy = () => {
    if (!buyLand || !company) return;
    const vol = parseFloat(buyVolume);
    if (isNaN(vol) || vol <= 0 || vol > buyLand.carbon_estimation) { toast.error("Volume tidak valid"); return; }
    const amount = vol * buyLand.price_per_tco2e;
    createTransaction(company.id, buyLand.id, vol, amount);
    toast.success("Pembelian kredit karbon berhasil diproses!");
    setBuyLand(null);
    setBuyVolume("");
  };

  const handleBuyProduct = () => {
    if (!buyProduct) return;
    toast.success(`Pembelian ${buyProduct.name} berhasil!`, { description: "Menunggu konfirmasi petani." });
    setBuyProduct(null);
    setBuyQty("");
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">Marketplace</h1>
        <div className="flex bg-white rounded-lg p-1 border shadow-sm overflow-x-auto w-full sm:w-auto">
          <button 
            className={`whitespace-nowrap px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${activeTab === 'all' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
            onClick={() => setActiveTab('all')}
          >
            Semua Produk
          </button>
          <button 
            className={`whitespace-nowrap px-4 py-1.5 text-sm font-medium rounded-md transition-colors flex items-center gap-1.5 ${activeTab === 'lahan' ? 'bg-green-100 text-green-700' : 'text-gray-500 hover:text-green-700'}`}
            onClick={() => setActiveTab('lahan')}
          >
            <Sparkles className="w-4 h-4"/> Lahan Organik
          </button>
          <button 
            className={`whitespace-nowrap px-4 py-1.5 text-sm font-medium rounded-md transition-colors flex items-center gap-1.5 ${activeTab === 'produk' ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:text-blue-700'}`}
            onClick={() => setActiveTab('produk')}
          >
            <Package className="w-4 h-4"/> Produk Organik
          </button>
        </div>
      </div>

      {activeTab !== 'produk' && (
        <Card className="border-purple-200 bg-gradient-to-r from-purple-50 to-indigo-50">
          <CardHeader className="pb-3"><CardTitle className="text-lg flex items-center gap-2"><Sparkles className="w-5 h-5 text-purple-600" />Rekomendasi AI (Kredit Karbon)</CardTitle></CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {topLands.map((land, i) => (
                <div key={land.id} className="p-4 bg-white rounded-xl border border-purple-100 hover:shadow-md transition-shadow">
                  <Badge className="bg-purple-100 text-purple-700 border-purple-200 text-xs mb-2">{aiTags[i]}</Badge>
                  <h4 className="font-semibold text-gray-900">{land.name}</h4>
                  <p className="text-xs text-gray-500 mt-1">{land.location} • {land.commodity}</p>
                  <div className="flex justify-between mt-2 text-sm"><span className="text-gray-500">Skor</span><span className="font-bold text-purple-700">{land.sustainability_score}/10</span></div>
                  <Button size="sm" className="w-full mt-3 bg-purple-600 hover:bg-purple-700 text-white text-xs" onClick={() => setBuyLand(land)}>Beli Kredit</Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <Card className="border-gray-100">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><Input placeholder="Cari nama atau petani..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
            {activeTab !== 'produk' && (
              <>
                <Select value={filterLocation} onValueChange={(v) => setFilterLocation(v || "")}>
                  <SelectTrigger className="w-full sm:w-[220px]"><SelectValue placeholder="Lokasi (Provinsi)" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Provinsi</SelectItem>
                    {provinces.map(prov => (
                      <SelectItem key={prov} value={prov}>{prov}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={filterCommodity} onValueChange={(v) => setFilterCommodity(v || "")}>
                  <SelectTrigger className="w-full sm:w-[180px]"><SelectValue placeholder="Komoditas" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Komoditas</SelectItem>
                    {commodities.map(com => (
                      <SelectItem key={com} value={com}>{com}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredLands.map(land => (
          <Card key={land.id} className="border-gray-100 hover:shadow-lg transition-all overflow-hidden group">
            <div className="h-2 bg-gradient-to-r from-green-400 to-emerald-500" />
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div><h3 className="font-semibold text-gray-900">{land.name}</h3><p className="text-xs text-gray-500 mt-0.5">{land.farmer_name}</p></div>
                <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 text-xs">Kredit Karbon</Badge>
              </div>
              <div className="flex items-center gap-1 text-sm text-gray-500 mb-3"><MapPin className="w-3.5 h-3.5" />{land.location}</div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Komoditas</span><Badge variant="outline" className="text-xs">{land.commodity}</Badge></div>
                <div className="flex justify-between"><span className="text-gray-500">Luas</span><span className="font-medium">{formatArea(land.area)}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Karbon Tersedia</span><span className="font-medium text-green-700">{formatCO2(land.carbon_estimation)}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Harga</span><span className="font-medium">{formatRupiah(land.price_per_tco2e)}/tCO₂e</span></div>
              </div>
              <div className="mt-3"><div className="flex justify-between text-xs mb-1"><span className="text-gray-500">Skor</span><span className="font-semibold text-green-700">{land.sustainability_score}/10</span></div><Progress value={land.sustainability_score * 10} className="h-1.5" /></div>
              <div className="flex gap-2 mt-4">
                <Button size="sm" variant="outline" className="flex-1 gap-1 text-xs" onClick={() => setSelectedLand(land)}><Eye className="w-3 h-3" />Detail</Button>
                <Button size="sm" className="flex-1 gap-1 text-xs bg-green-600 hover:bg-green-700 text-white" onClick={() => setBuyLand(land)}><ShoppingCart className="w-3 h-3" />Beli</Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredProducts.map(product => (
          <Card key={product.id} className="border-gray-100 hover:shadow-lg transition-all overflow-hidden group">
            <div className="h-2 bg-gradient-to-r from-blue-400 to-indigo-500" />
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div><h3 className="font-semibold text-gray-900">{product.name}</h3><p className="text-xs text-gray-500 mt-0.5">{product.farmer_name}</p></div>
                <Badge className="bg-blue-50 text-blue-700 border-blue-200 text-xs">Produk Fisik</Badge>
              </div>
              <p className="text-sm text-gray-600 line-clamp-2 mb-4">{product.description}</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Kategori</span><Badge variant="outline" className="text-xs">{product.category}</Badge></div>
                <div className="flex justify-between"><span className="text-gray-500">Stok Tersedia</span><span className="font-medium text-blue-700">{product.stock} {product.unit}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Harga</span><span className="font-medium">{formatRupiah(product.price)}/{product.unit}</span></div>
              </div>
              <div className="flex gap-2 mt-6">
                <Button size="sm" variant="outline" className="flex-1 gap-1 text-xs" onClick={() => setSelectedProduct(product)}><Eye className="w-3 h-3" />Detail</Button>
                <Button size="sm" className="flex-1 gap-1 text-xs bg-blue-600 hover:bg-blue-700 text-white" onClick={() => setBuyProduct(product)}><ShoppingCart className="w-3 h-3" />Beli</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      {filteredLands.length === 0 && filteredProducts.length === 0 && <div className="text-center py-12 text-gray-500"><p>Tidak ada item yang sesuai dengan filter</p></div>}

      <Dialog open={!!selectedLand} onOpenChange={() => setSelectedLand(null)}>
        <DialogContent className="max-w-lg"><DialogHeader><DialogTitle>{selectedLand?.name}</DialogTitle><DialogDescription>Detail lahan karbon</DialogDescription></DialogHeader>
          {selectedLand && <div className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <div><span className="text-gray-500">Petani</span><p className="font-medium">{selectedLand.farmer_name}</p></div>
              <div><span className="text-gray-500">Lokasi</span><p className="font-medium">{selectedLand.location}</p></div>
              <div><span className="text-gray-500">Komoditas</span><p className="font-medium">{selectedLand.commodity}</p></div>
              <div><span className="text-gray-500">Metode</span><p className="font-medium">{selectedLand.method}</p></div>
              <div><span className="text-gray-500">Luas</span><p className="font-medium">{formatArea(selectedLand.area)}</p></div>
              <div><span className="text-gray-500">Karbon</span><p className="font-medium text-green-700">{formatCO2(selectedLand.carbon_estimation)}</p></div>
              <div><span className="text-gray-500">Harga</span><p className="font-medium">{formatRupiah(selectedLand.price_per_tco2e)}/tCO₂e</p></div>
              <div><span className="text-gray-500">Skor</span><p className="font-medium">{selectedLand.sustainability_score}/10</p></div>
            </div>
            {selectedLand.fertilizer_history && <div><span className="text-gray-500">Riwayat Pupuk</span><p className="font-medium mt-1">{selectedLand.fertilizer_history}</p></div>}
            <Button className="w-full bg-green-600 hover:bg-green-700 text-white mt-2" onClick={() => { setSelectedLand(null); setBuyLand(selectedLand); }}>Beli Kredit Karbon</Button>
          </div>}
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="max-w-lg"><DialogHeader><DialogTitle>{selectedProduct?.name}</DialogTitle><DialogDescription>Detail produk fisik</DialogDescription></DialogHeader>
          {selectedProduct && <div className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <div><span className="text-gray-500">Petani</span><p className="font-medium">{selectedProduct.farmer_name}</p></div>
              <div><span className="text-gray-500">Kategori</span><p className="font-medium">{selectedProduct.category}</p></div>
              <div><span className="text-gray-500">Stok</span><p className="font-medium text-blue-700">{selectedProduct.stock} {selectedProduct.unit}</p></div>
              <div><span className="text-gray-500">Harga</span><p className="font-medium">{formatRupiah(selectedProduct.price)}/{selectedProduct.unit}</p></div>
            </div>
            <div><span className="text-gray-500">Deskripsi</span><p className="font-medium mt-1">{selectedProduct.description}</p></div>
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-2" onClick={() => { setSelectedProduct(null); setBuyProduct(selectedProduct); }}>Beli Produk</Button>
          </div>}
        </DialogContent>
      </Dialog>

      <Dialog open={!!buyLand} onOpenChange={() => { setBuyLand(null); setBuyVolume(""); }}>
        <DialogContent className="max-w-md"><DialogHeader><DialogTitle>Beli Kredit Karbon</DialogTitle><DialogDescription>{buyLand?.name} — {buyLand?.farmer_name}</DialogDescription></DialogHeader>
          {buyLand && <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-xl space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-600">Karbon Tersedia</span><span className="font-semibold text-green-700">{formatCO2(buyLand.carbon_estimation)}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Harga per tCO₂e</span><span className="font-semibold">{formatRupiah(buyLand.price_per_tco2e)}</span></div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Volume yang dibeli (tCO₂e)</label>
              <Input type="number" placeholder={`Maks: ${buyLand.carbon_estimation}`} value={buyVolume} onChange={(e) => setBuyVolume(e.target.value)} max={buyLand.carbon_estimation} min={0.1} step={0.1} />
            </div>
            {buyVolume && parseFloat(buyVolume) > 0 && (
              <div className="p-4 bg-blue-50 rounded-xl"><div className="flex justify-between text-sm"><span className="text-gray-600">Total Pembayaran</span><span className="text-xl font-bold text-blue-700">{formatRupiah(parseFloat(buyVolume) * buyLand.price_per_tco2e)}</span></div></div>
            )}
            <Button className="w-full bg-green-600 hover:bg-green-700 text-white" onClick={handleBuy} disabled={!buyVolume || parseFloat(buyVolume) <= 0}>Konfirmasi Pembelian</Button>
          </div>}
        </DialogContent>
      </Dialog>

      <Dialog open={!!buyProduct} onOpenChange={() => { setBuyProduct(null); setBuyQty(""); }}>
        <DialogContent className="max-w-md"><DialogHeader><DialogTitle>Beli Produk Fisik</DialogTitle><DialogDescription>{buyProduct?.name} — {buyProduct?.farmer_name}</DialogDescription></DialogHeader>
          {buyProduct && <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-xl space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-600">Stok Tersedia</span><span className="font-semibold text-blue-700">{buyProduct.stock} {buyProduct.unit}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Harga</span><span className="font-semibold">{formatRupiah(buyProduct.price)}/{buyProduct.unit}</span></div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Kuantitas ({buyProduct.unit})</label>
              <Input type="number" placeholder={`Maks: ${buyProduct.stock}`} value={buyQty} onChange={(e) => setBuyQty(e.target.value)} max={buyProduct.stock} min={1} step={1} />
            </div>
            {buyQty && parseInt(buyQty) > 0 && (
              <div className="p-4 bg-green-50 rounded-xl"><div className="flex justify-between text-sm"><span className="text-gray-600">Total Pembayaran</span><span className="text-xl font-bold text-green-700">{formatRupiah(parseInt(buyQty) * buyProduct.price)}</span></div></div>
            )}
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white" onClick={handleBuyProduct} disabled={!buyQty || parseInt(buyQty) <= 0}>Konfirmasi Pembelian</Button>
          </div>}
        </DialogContent>
      </Dialog>
    </div>
  );
}
