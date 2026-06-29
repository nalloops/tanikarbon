import { Card, CardContent } from "@/components/ui/card";

export default function KebijakanPrivasiPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Kebijakan Privasi</h1>
      <Card className="border-gray-100">
        <CardContent className="p-8 prose prose-green max-w-none text-gray-600">
          <p>Terakhir Diperbarui: Juni 2026</p>
          
          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-3">1. Pengumpulan Data</h2>
          <p>TaniKarbon mengumpulkan data pribadi yang Anda berikan secara langsung kepada kami saat mendaftar, seperti nama, email, NIK, dan dokumen lahan (bagi Petani) serta NIB (bagi Perusahaan).</p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-3">2. Penggunaan Data Geospasial</h2>
          <p>Untuk memastikan keakuratan jumlah karbon yang diserap, kami menggunakan data koordinat lahan Anda dan menghubungkannya dengan layanan pencitraan satelit pihak ketiga. Data geospasial ini tidak dibagikan kepada entitas periklanan atau digunakan di luar konteks verifikasi MRV (Measurement, Reporting, Verification).</p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-3">3. Keamanan Informasi</h2>
          <p>Kami menerapkan langkah-langkah keamanan fisik, teknis, dan administratif yang wajar untuk melindungi informasi Anda dari akses yang tidak sah, kehilangan, atau penyalahgunaan.</p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-3">4. Hak Pengguna</h2>
          <p>Anda memiliki hak untuk meminta akses, koreksi, atau penghapusan data pribadi Anda. Silakan hubungi tim dukungan kami melalui email di info@tanikarbon.id untuk permintaan lebih lanjut.</p>
        </CardContent>
      </Card>
    </div>
  );
}
