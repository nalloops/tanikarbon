import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FAQPage() {
  const faqs = [
    {
      q: "Apa itu TaniKarbon?",
      a: "TaniKarbon adalah platform perdagangan karbon (carbon trading) yang menghubungkan petani atau pemilik lahan dengan perusahaan yang ingin melakukan offset karbon (carbon offset)."
    },
    {
      q: "Bagaimana cara petani mendaftar?",
      a: "Petani dapat menekan tombol 'Daftar' di halaman utama, memilih peran 'Petani', dan mengisi data diri. Setelah itu, tim TaniKarbon akan memverifikasi data Anda sebelum akun aktif."
    },
    {
      q: "Berapa persen pembagian hasil untuk petani?",
      a: "Petani mendapatkan 40% pencairan dana di muka, dan 20% pencairan tambahan yang ditahan (escrow) hingga proses verifikasi satelit dan panen karbon selesai. Sisa persentase adalah biaya platform."
    },
    {
      q: "Apa itu MRV?",
      a: "MRV (Measurement, Reporting, and Verification) adalah proses pengukuran, pelaporan, dan verifikasi menggunakan teknologi satelit untuk memastikan lahan Anda benar-benar menyerap karbon sesuai estimasi."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Pertanyaan Umum (FAQ)</h1>
      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <Card key={idx} className="border-gray-100 hover:shadow-sm transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-green-800">{faq.q}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed">{faq.a}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
