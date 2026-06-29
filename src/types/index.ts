export type Role = 'pengunjung' | 'petani' | 'perusahaan' | 'admin';
export type UserStatus = 'menunggu_verifikasi' | 'aktif' | 'ditolak' | 'suspended';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: UserStatus;
  username?: string;
  password?: string;
  first_login: boolean;
  created_at: string;
}

export interface Farmer {
  user_id: string;
  nik: string;
  address: string;
  phone: string;
  ktp_url?: string;
  land_document_url?: string;
}

export interface Company {
  user_id: string;
  company_name: string;
  sector: string;
  npwp: string;
  legal_document_url?: string;
  baseline_emission: number;
  sustainability_goal?: string;
}

export interface Land {
  id: string;
  farmer_id: string;
  name: string;
  location: string;
  gps_lat?: number;
  gps_lng?: number;
  area: number;
  commodity?: string;
  method?: string;
  carbon_estimation?: number;
  price_per_tco2e?: number;
  sustainability_score: number;
  verification_status: 'menunggu' | 'terverifikasi' | 'ditolak';
  mrv_status?: 'unverified' | 'pending' | 'in_progress' | 'verified' | 'failed';
  trust_score?: number;
  created_at: string;
}

export interface Transaction {
  id: string;
  company_id: string;
  land_id: string;
  amount: number;
  carbon_volume: number;
  status: 'pending' | 'selesai' | 'batal';
  escrow_released?: boolean; // Menyimpan status dana 20%
  created_at: string;
}

export interface CertificateClaim {
  id: string;
  company_id: string;
  transaction_id: string;
  carbon_volume: number;
  reason: string;
  status: 'menunggu' | 'disetujui' | 'ditolak';
  created_at: string;
}
