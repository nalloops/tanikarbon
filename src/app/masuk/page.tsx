"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Leaf, Eye, EyeOff, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/lib/auth-store";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!username.trim()) { setError("Username wajib diisi"); return; }
    if (!password.trim()) { setError("Password wajib diisi"); return; }

    setLoading(true);
    setTimeout(() => {
      const result = login(username.trim(), password);
      setLoading(false);

      if (!result.success) {
        setError(result.error || "Login gagal");
        toast.error(result.error || "Login gagal");
        return;
      }

      toast.success("Login berhasil!");

      if (result.needsPasswordChange) {
        router.push("/ganti-password");
        return;
      }

      const { currentUser } = useAuthStore.getState();
      if (currentUser?.role === "petani") router.push("/dashboard/petani");
      else if (currentUser?.role === "perusahaan") router.push("/dashboard/perusahaan");
      else if (currentUser?.role === "admin") router.push("/secure-admin");
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 px-4 py-12">
      {/* Decorative */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/5" />
        <div className="absolute bottom-20 -left-20 w-96 h-96 rounded-full bg-white/5" />
      </div>

      <Card className="relative w-full max-w-md shadow-2xl border-0">
        <CardHeader className="text-center pb-2 pt-8">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg mb-4">
            <Leaf className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Masuk ke TaniKarbon</h1>
          <p className="text-sm text-gray-500 mt-1">Masukkan kredensial Anda untuk melanjutkan</p>
        </CardHeader>
        <CardContent className="px-8 pb-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-sm font-medium">Username</Label>
              <Input id="username" placeholder="Masukkan username" value={username} onChange={(e) => setUsername(e.target.value)} className="h-11" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">Password</Label>
              <div className="relative">
                <Input id="password" type={showPassword ? "text" : "password"} placeholder="Masukkan password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-11 pr-10" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-100 text-sm text-red-600">{error}</div>
            )}

            <Button type="submit" className="w-full h-11 bg-green-600 hover:bg-green-700 text-white font-semibold" disabled={loading}>
              {loading ? <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Memproses...</span> : <span className="flex items-center gap-2"><LogIn className="w-4 h-4" />Masuk</span>}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-500">
            Belum punya akun?{" "}
            <Link href="/daftar/petani" className="text-green-600 font-medium hover:underline">Daftar di sini</Link>
          </div>

          {/* Demo credentials */}
          <div className="mt-6 p-4 rounded-xl bg-gray-50 border border-gray-100">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Akun Demo</p>
            <div className="space-y-1.5 text-xs text-gray-600">
              <div className="flex justify-between"><span>Petani:</span><code className="bg-white px-1.5 py-0.5 rounded text-gray-800">budi.santoso / demo1234</code></div>
              <div className="flex justify-between"><span>Perusahaan:</span><code className="bg-white px-1.5 py-0.5 rounded text-gray-800">energi.hijau / demo1234</code></div>
              <div className="flex justify-between"><span>Admin:</span><code className="bg-white px-1.5 py-0.5 rounded text-gray-800">admin / Admin@2026!</code></div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
