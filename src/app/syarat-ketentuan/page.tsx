import { Card, CardContent } from "@/components/ui/card";

export default function SyaratKetentuanPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Syarat & Ketentuan</h1>
      <Card className="border-gray-100">
        <CardContent className="p-8 prose prose-green max-w-none text-gray-600">
          <p>Terakhir Diperbarui: Juni 2026</p>
          
          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-3">1. Pendahuluan</h2>
          <p>Dengan mengakses atau menggunakan platform TaniKarbon, Anda menyetujui untuk terikat oleh Syarat dan Ketentuan ini. Jika Anda tidak setuju dengan bagian mana pun dari persyaratan ini, Anda mungkin tidak mengakses layanan kami.</p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-3">2. Pendaftaran Akun</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Anda harus memberikan informasi yang akurat dan lengkap saat membuat akun.</li>
            <li>Akun "Petani" harus menyertakan data NIK dan legalitas lahan yang sah.</li>
            <li>Akun "Perusahaan" harus memberikan NIB (Nomor Induk Berusaha) yang valid di Indonesia.</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-3">3. Perdagangan Karbon</h2>
          <p>Perdagangan kredit karbon dilakukan melalui platform dengan mengandalkan estimasi dari teknologi satelit. TaniKarbon tidak menjamin 100% akurasi dari volume karbon, namun kami menggunakan standar terbaik untuk mendekati angka sebenarnya.</p>

          <h2 className="text-xl font-semibold text-gray-900 mt-6 mb-3">4. Hak dan Kewajiban</h2>
          <p>Petani wajib menjaga lahan agar tetap hijau dan sesuai dengan dokumen pendaftaran. TaniKarbon berhak membekukan akun jika ditemukan indikasi pembalakan liar atau deforestasi di lahan yang didaftarkan.</p>
        </CardContent>
      </Card>
    </div>
  );
}
