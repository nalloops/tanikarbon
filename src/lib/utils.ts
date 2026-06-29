import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ============ Formatting Helpers ============

export function formatRupiah(amount: number): string {
  return 'Rp ' + amount.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatTanggal(dateStr: string): string {
  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];
  const d = new Date(dateStr);
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatTanggalPendek(dateStr: string): string {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
    'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
  ];
  const d = new Date(dateStr);
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatCO2(volume: number): string {
  return volume.toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' tCO₂e';
}

export function formatArea(area: number): string {
  return area.toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' Ha';
}

export function formatNumber(num: number): string {
  return num.toLocaleString('id-ID');
}

export function formatPercentage(value: number): string {
  return value.toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%';
}

// ============ Status Helpers ============

export function getStatusColor(status: string): string {
  const map: Record<string, string> = {
    verified: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
    pending: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
    rejected: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    suspended: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
    locked: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
    pending_unlock: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
    unlocked: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    active: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
    claimed: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    expired: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
    revoked: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    completed: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
    processing: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    cancelled: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    held: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
    released: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
    refunded: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    selesai: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
    sedang_berjalan: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    belum_dimulai: 'bg-gray-100 text-gray-600 dark:bg-gray-900/30 dark:text-gray-400',
    gagal: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  };
  return map[status] || 'bg-gray-100 text-gray-800';
}

export function translateStatus(status: string): string {
  const map: Record<string, string> = {
    verified: 'Terverifikasi',
    pending: 'Menunggu',
    rejected: 'Ditolak',
    suspended: 'Dinonaktifkan',
    locked: 'Aktif (Terkunci)',
    pending_unlock: 'Menunggu Persetujuan',
    unlocked: 'Tidak Aktif',
    active: 'Aktif',
    claimed: 'Diklaim',
    expired: 'Kadaluarsa',
    revoked: 'Dicabut',
    completed: 'Selesai',
    processing: 'Diproses',
    cancelled: 'Dibatalkan',
    held: 'Ditahan',
    released: 'Dicairkan',
    refunded: 'Dikembalikan',
    selesai: 'Selesai',
    sedang_berjalan: 'Sedang Berjalan',
    belum_dimulai: 'Belum Dimulai',
    gagal: 'Gagal',
  };
  return map[status] || status;
}

// ============ Generators ============

export function generateId(): string {
  return 'id-' + Math.random().toString(36).substring(2, 11) + '-' + Date.now().toString(36);
}

export function generateSerialNumber(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'TK-CERT-' + new Date().getFullYear() + '-';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function generateUsername(name: string): string {
  return name.toLowerCase().replace(/\s+/g, '.').replace(/[^a-z.]/g, '');
}

export function generateTempPassword(): string {
  return 'Temp' + Math.random().toString(36).substring(2, 8) + '!';
}

export function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36);
}
