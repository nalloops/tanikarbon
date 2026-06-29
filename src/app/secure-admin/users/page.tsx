"use client";

import { useState } from "react";
import { Search, Eye, Ban, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAuthStore } from "@/lib/auth-store";
import { useDataStore } from "@/lib/data-store";
import { formatTanggal, getStatusColor, translateStatus } from "@/lib/utils";
import { User } from "@/lib/types";
import { toast } from "sonner";

export default function UsersPage() {
  const { currentUser } = useAuthStore();
  const { users, suspendUser, activateUser } = useDataStore();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState<User | null>(null);

  const filtered = users.filter(u => {
    if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.email.toLowerCase().includes(search.toLowerCase())) return false;
    if (roleFilter !== "all" && u.role !== roleFilter) return false;
    if (statusFilter !== "all" && u.status !== statusFilter) return false;
    return true;
  });

  const roleBadge = (role: string) => {
    const colors: Record<string, string> = { petani: "bg-green-100 text-green-700", perusahaan: "bg-blue-100 text-blue-700", admin: "bg-purple-100 text-purple-700" };
    return colors[role] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Manajemen User</h1>
      <Card className="border-gray-100">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" /><Input placeholder="Cari nama atau email..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
            <Select value={roleFilter} onValueChange={(v) => setRoleFilter(v || "")}><SelectTrigger className="w-40"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">Semua Role</SelectItem><SelectItem value="petani">Petani</SelectItem><SelectItem value="perusahaan">Perusahaan</SelectItem><SelectItem value="admin">Admin</SelectItem></SelectContent></Select>
            <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v || "")}><SelectTrigger className="w-40"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">Semua Status</SelectItem><SelectItem value="verified">Aktif</SelectItem><SelectItem value="pending">Pending</SelectItem><SelectItem value="rejected">Ditolak</SelectItem><SelectItem value="suspended">Suspended</SelectItem></SelectContent></Select>
          </div>
        </CardContent>
      </Card>
      <Card className="border-gray-100">
        <CardContent className="p-0">
          <div className="overflow-x-auto"><table className="w-full text-sm min-w-[800px]">
            <thead><tr className="border-b text-left text-gray-500 bg-gray-50"><th className="p-4 font-medium whitespace-nowrap">Nama</th><th className="p-4 font-medium whitespace-nowrap">Email</th><th className="p-4 font-medium whitespace-nowrap">Role</th><th className="p-4 font-medium whitespace-nowrap">Status</th><th className="p-4 font-medium whitespace-nowrap">Username</th><th className="p-4 font-medium whitespace-nowrap">Terdaftar</th><th className="p-4 font-medium text-center whitespace-nowrap">Aksi</th></tr></thead>
            <tbody>{filtered.map(u => (
              <tr key={u.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="p-4 font-medium text-gray-900 whitespace-nowrap">{u.name}</td>
                <td className="p-4 text-gray-600 whitespace-nowrap">{u.email}</td>
                <td className="p-4 whitespace-nowrap"><Badge className={`${roleBadge(u.role)} text-xs`}>{u.role}</Badge></td>
                <td className="p-4 whitespace-nowrap"><Badge className={`${getStatusColor(u.status)} text-xs`}>{translateStatus(u.status)}</Badge></td>
                <td className="p-4 text-gray-600 font-mono text-xs whitespace-nowrap">{u.username || "—"}</td>
                <td className="p-4 text-gray-500 text-xs whitespace-nowrap">{formatTanggal(u.created_at)}</td>
                <td className="p-4 text-center whitespace-nowrap">
                  <div className="flex items-center justify-center gap-1">
                    <Button size="sm" variant="ghost" onClick={() => setSelected(u)}><Eye className="w-4 h-4" /></Button>
                    {u.role !== "admin" && u.status === "verified" && (
                      <Button size="sm" variant="ghost" className="text-red-600" onClick={() => { suspendUser(u.id, currentUser!.id, "Dinonaktifkan oleh admin"); toast.info(`Akun ${u.name} dinonaktifkan`); }}><Ban className="w-4 h-4" /></Button>
                    )}
                    {u.status === "suspended" && (
                      <Button size="sm" variant="ghost" className="text-green-600" onClick={() => { activateUser(u.id, currentUser!.id, "Diaktifkan kembali oleh admin"); toast.success(`Akun ${u.name} diaktifkan kembali`); }}><CheckCircle2 className="w-4 h-4" /></Button>
                    )}
                  </div>
                </td>
              </tr>
            ))}</tbody>
          </table></div>
        </CardContent>
      </Card>
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent><DialogHeader><DialogTitle>Detail User</DialogTitle></DialogHeader>
          {selected && <div className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <div><span className="text-gray-500">Nama</span><p className="font-medium">{selected.name}</p></div>
              <div><span className="text-gray-500">Email</span><p className="font-medium">{selected.email}</p></div>
              <div><span className="text-gray-500">Role</span><p><Badge className={`${roleBadge(selected.role)} text-xs`}>{selected.role}</Badge></p></div>
              <div><span className="text-gray-500">Status</span><p><Badge className={`${getStatusColor(selected.status)} text-xs`}>{translateStatus(selected.status)}</Badge></p></div>
              <div><span className="text-gray-500">Username</span><p className="font-medium font-mono">{selected.username || "—"}</p></div>
              <div><span className="text-gray-500">Telepon</span><p className="font-medium">{selected.phone || "—"}</p></div>
              <div><span className="text-gray-500">Terdaftar</span><p>{formatTanggal(selected.created_at)}</p></div>
              <div><span className="text-gray-500">Login Pertama</span><p>{selected.first_login ? "Ya" : "Tidak"}</p></div>
            </div>
          </div>}
        </DialogContent>
      </Dialog>
    </div>
  );
}
