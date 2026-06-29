"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Leaf, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/lib/auth-store";
import { toast } from "sonner";

export default function ChangePasswordPage() {
  const router = useRouter();
  const { currentUser, isAuthenticated, changePassword } = useAuthStore();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated || !currentUser) { router.push("/masuk"); return; }
    if (!currentUser.first_login) {
      const dest = currentUser.role === "petani" ? "/dashboard/petani" : currentUser.role === "perusahaan" ? "/dashboard/perusahaan" : "/secure-admin";
      router.push(dest);
    }
  }, [isAuthenticated, currentUser, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (newPassword.length < 8) { setError("Password minimal 8 karakter"); return; }
    if (!/\d/.test(newPassword)) { setError("Password harus mengandung minimal 1 angka"); return; }
    if (newPassword !== confirmPassword) { setError("Password tidak cocok"); return; }

    const result = changePassword(newPassword);
    if (result.success) {
      toast.success("Password berhasil diubah!");
      const dest = currentUser?.role === "petani" ? "/dashboard/petani" : currentUser?.role === "perusahaan" ? "/dashboard/perusahaan" : "/secure-admin";
      router.push(dest);
    } else {
      setError(result.error || "Gagal mengubah password");
    }
  };

  if (!currentUser?.first_login) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 px-4">
      <Card className="w-full max-w-md shadow-2xl border-0">
        <CardHeader className="text-center pb-2 pt-8">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg mb-4">
            <KeyRound className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Ganti Password</h1>
          <p className="text-sm text-gray-500 mt-1">Anda harus mengganti password sementara sebelum melanjutkan</p>
        </CardHeader>
        <CardContent className="px-8 pb-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="new-password">Password Baru</Label>
              <Input id="new-password" type="password" placeholder="Minimal 8 karakter, harus mengandung angka" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="h-11" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password">Konfirmasi Password</Label>
              <Input id="confirm-password" type="password" placeholder="Ulangi password baru" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="h-11" />
            </div>
            {error && <div className="p-3 rounded-lg bg-red-50 border border-red-100 text-sm text-red-600">{error}</div>}
            <Button type="submit" className="w-full h-11 bg-green-600 hover:bg-green-700 text-white font-semibold">Ubah Password</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
