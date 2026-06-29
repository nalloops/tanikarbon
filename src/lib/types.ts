// ============================================
// TaniKarbon — Core Type Definitions
// ============================================

export type UserRole = 'petani' | 'perusahaan' | 'admin';
export type UserStatus = 'pending' | 'verified' | 'rejected' | 'suspended';
export type VerificationStatus = 'pending' | 'verified' | 'rejected';
export type TransactionStatus = 'pending' | 'processing' | 'completed' | 'cancelled';
export type EscrowStatus = 'held' | 'released' | 'refunded';
export type MRVStatus = 'belum_dimulai' | 'sedang_berjalan' | 'selesai' | 'gagal';
export type CertificateStatus = 'active' | 'claimed' | 'expired' | 'revoked' | 'locked' | 'pending_unlock' | 'unlocked';
export type AdminAction = 'approve' | 'reject' | 'suspend' | 'activate';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  username?: string;
  password_hash: string;
  first_login: boolean;
  phone?: string;
  created_at: string;
  updated_at: string;
}

export interface Farmer {
  id: string;
  user_id: string;
  nik: string;
  address: string;
  phone: string;
  ktp_url?: string;
  land_document_url?: string;
}

export interface Company {
  id: string;
  user_id: string;
  company_name: string;
  sector: string;
  npwp: string;
  legal_document_url?: string;
  email_company: string;
  contact_number: string;
  baseline_emission: number;
  employee_count: number;
  business_activity: string;
  sustainability_goal: string;
}

export interface Land {
  id: string;
  farmer_id: string;
  farmer_name?: string;
  name: string;
  location: string;
  gps_lat: number;
  gps_lng: number;
  area: number;
  commodity: string;
  method: string;
  fertilizer_history?: string;
  land_photo_url?: string;
  carbon_estimation: number;
  price_per_tco2e: number;
  sustainability_score: number;
  trust_score: number;
  verification_status: VerificationStatus;
  mrv_status: MRVStatus;
  created_at: string;
}

export interface Transaction {
  id: string;
  company_id: string;
  company_name?: string;
  land_id: string;
  land_name?: string;
  farmer_name?: string;
  amount: number;
  carbon_volume: number;
  status: TransactionStatus;
  escrow_status: EscrowStatus;
  created_at: string;
}

export interface Certificate {
  id: string;
  company_id: string;
  company_name?: string;
  land_id: string;
  land_name?: string;
  farmer_id: string;
  farmer_name?: string;
  serial_number: string;
  volume: number;
  status: CertificateStatus;
  issued_at: string;
}

export interface VerificationLog {
  id: string;
  admin_id: string;
  admin_name?: string;
  user_id: string;
  user_name?: string;
  action: AdminAction;
  note?: string;
  created_at: string;
}

export interface AuditLog {
  id: string;
  actor_id: string;
  actor_name?: string;
  action: string;
  target: string;
  details?: string;
  created_at: string;
}

export interface Product {
  id: string;
  farmer_id: string;
  farmer_name?: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  unit: string;
  image_url?: string;
  category: string;
  created_at: string;
}

// Form types
export interface FarmerRegistrationData {
  name: string;
  email: string;
  nik: string;
  address: string;
  phone: string;
  ktp_file?: File;
  land_document_file?: File;
  land_name: string;
  land_location: string;
  gps_lat: string;
  gps_lng: string;
  area: string;
  commodity: string;
  method: string;
  fertilizer_history: string;
  land_photo_file?: File;
}

export interface CompanyRegistrationData {
  name: string;
  company_name: string;
  sector: string;
  npwp: string;
  legal_document_file?: File;
  email: string;
  contact_number: string;
  baseline_emission: string;
  employee_count: string;
  business_activity: string;
  sustainability_goal: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface ChangePasswordData {
  new_password: string;
  confirm_password: string;
}

// Dashboard stat types
export interface StatCard {
  title: string;
  value: string | number;
  icon: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  description?: string;
}

// Emission calculator types
export interface EmissionScope {
  scope: 1 | 2 | 3;
  category: string;
  source: string;
  quantity: number;
  unit: string;
  emission_factor: number;
  total_emission: number;
}

// Chart data types
export interface ChartDataPoint {
  month: string;
  value: number;
  value2?: number;
  label?: string;
}
