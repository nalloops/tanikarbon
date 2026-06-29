// ============================================
// TaniKarbon — Data Store (Zustand)
// ============================================

import { create } from 'zustand';
import { persist, StateStorage, createJSONStorage } from 'zustand/middleware';
import { supabase } from './supabase';
import {
  User, Farmer, Company, Land, Transaction, Certificate,
  VerificationLog, AuditLog, FarmerRegistrationData, CompanyRegistrationData, CertificateStatus
} from './types';
import {
  MOCK_USERS, MOCK_FARMERS, MOCK_COMPANIES, MOCK_LANDS,
  MOCK_TRANSACTIONS, MOCK_CERTIFICATES, MOCK_VERIFICATION_LOGS, MOCK_AUDIT_LOGS
} from './mock-data';
import { generateId, generateUsername, generateTempPassword, simpleHash } from './utils';

// Custom Storage Engine untuk Zustand Persist (menggunakan Supabase)
const supabaseStorage: StateStorage = {
  getItem: async (name): Promise<string | null> => {
    try {
      const { data, error } = await supabase.from('tanikarbon_state').select('state').eq('id', 1).single();
      if (error || !data) return null;
      return JSON.stringify(data.state);
    } catch (err) {
      console.error("Error reading from Supabase", err);
      return null;
    }
  },
  setItem: async (name, value): Promise<void> => {
    try {
      await supabase.from('tanikarbon_state').update({ state: JSON.parse(value) }).eq('id', 1);
    } catch (err) {
      console.error("Error writing to Supabase", err);
    }
  },
  removeItem: async (name): Promise<void> => {
    try {
      await supabase.from('tanikarbon_state').update({ state: {} }).eq('id', 1);
    } catch (err) {
      console.error("Error removing from Supabase", err);
    }
  }
};

interface DataState {
  users: User[];
  farmers: Farmer[];
  companies: Company[];
  lands: Land[];
  transactions: Transaction[];
  certificates: Certificate[];
  verificationLogs: VerificationLog[];
  auditLogs: AuditLog[];
  _hasHydrated: boolean;

  // Data initialization
  initData: () => void;
  setHasHydrated: (state: boolean) => void;

  // User operations
  getUser: (id: string) => User | undefined;
  getUserByEmail: (email: string) => User | undefined;
  getPendingUsers: () => User[];
  updateUserStatus: (userId: string, status: User['status']) => void;
  updateUserProfile: (userId: string, name: string, phone: string) => void;
  updateFarmerProfile: (farmerId: string, address: string) => void;
  updateCompanyProfile: (companyId: string, contactNumber: string, emailCompany: string, businessActivity: string, sustainabilityGoal: string) => void;

  // Farmer operations
  getFarmer: (userId: string) => Farmer | undefined;
  registerFarmer: (data: FarmerRegistrationData) => { success: boolean; error?: string };

  // Company operations
  getCompany: (userId: string) => Company | undefined;
  registerCompany: (data: CompanyRegistrationData) => { success: boolean; error?: string };

  // Land operations
  getLandsByFarmer: (farmerId: string) => Land[];
  getVerifiedLands: () => Land[];
  getLand: (id: string) => Land | undefined;
  addLand: (land: Omit<Land, 'id'> | Land) => void;
  updateLand: (landId: string, updates: Partial<Land>) => void;
  updateMRVStatus: (landId: string, status: Land['mrv_status']) => void;

  // Transaction operations
  getTransactionsByCompany: (companyId: string) => Transaction[];
  getTransactionsByLand: (landId: string) => Transaction[];
  createTransaction: (companyId: string, landId: string, volume: number, amount: number) => Transaction;

  // Certificate operations
  getCertificatesByCompany: (companyId: string) => Certificate[];
  getCertificatesByFarmer: (farmerId: string) => Certificate[];
  getCertificate: (certId: string) => Certificate | undefined;
  requestCertificateUnlock: (certId: string, reason: string) => void;
  unlockCertificate: (certId: string, status: CertificateStatus) => void;

  // Admin operations
  approveUser: (userId: string, adminId: string, note: string) => { username: string; tempPassword: string };
  rejectUser: (userId: string, adminId: string, note: string) => void;
  suspendUser: (userId: string, adminId: string, note: string) => void;
  activateUser: (userId: string, adminId: string, note: string) => void;
  addAuditLog: (actorId: string, actorName: string, action: string, target: string, details: string) => void;
}

export const useDataStore = create<DataState>()(
  persist(
    (set, get) => ({
      users: [...MOCK_USERS],
      farmers: [...MOCK_FARMERS],
      companies: [...MOCK_COMPANIES],
      lands: [...MOCK_LANDS],
      transactions: [...MOCK_TRANSACTIONS],
      certificates: [...MOCK_CERTIFICATES],
      verificationLogs: [...MOCK_VERIFICATION_LOGS],
      auditLogs: [...MOCK_AUDIT_LOGS],
      _hasHydrated: false,
      
      setHasHydrated: (state) => set({ _hasHydrated: state }),

      initData: () => {
        // initData tidak lagi melakukan load dari localStorage karena di-handle oleh persist
      },

  getUser: (id) => get().users.find(u => u.id === id),
  getUserByEmail: (email) => get().users.find(u => u.email === email),
  getPendingUsers: () => get().users.filter(u => u.status === 'pending'),

  updateUserStatus: (userId, status) => {
    set((state) => {
      const users = state.users.map(u => u.id === userId ? { ...u, status, updated_at: new Date().toISOString() } : u);
      return { users };
    });
  },

  updateUserProfile: (userId, name, phone) => {
    set((state) => {
      const users = state.users.map(u => u.id === userId ? { ...u, name, phone, updated_at: new Date().toISOString() } : u);
      return { users };
    });
  },

  updateFarmerProfile: (farmerId, address) => {
    set((state) => {
      const farmers = state.farmers.map(f => f.id === farmerId ? { ...f, address, updated_at: new Date().toISOString() } : f);
      return { farmers };
    });
  },

  updateCompanyProfile: (companyId, contactNumber, emailCompany, businessActivity, sustainabilityGoal) => {
    set((state) => {
      const companies = state.companies.map(c => c.id === companyId ? { ...c, contact_number: contactNumber, email_company: emailCompany, business_activity: businessActivity, sustainability_goal: sustainabilityGoal, updated_at: new Date().toISOString() } : c);
      return { companies };
    });
  },

  getFarmer: (userId) => get().farmers.find(f => f.user_id === userId),

  registerFarmer: (data) => {
    const state = get();
    const emailExists = state.users.some(u => u.email === data.email);
    if (emailExists) return { success: false, error: 'Email sudah terdaftar' };

    const userId = generateId();
    const farmerId = generateId();

    const newUser: User = {
      id: userId,
      name: data.name,
      email: data.email,
      role: 'petani',
      status: 'pending',
      password_hash: '',
      first_login: true,
      phone: data.phone,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const newFarmer: Farmer = {
      id: farmerId,
      user_id: userId,
      nik: data.nik,
      address: data.address,
      phone: data.phone,
      ktp_url: data.ktp_file ? `/uploads/ktp-${userId}.jpg` : undefined,
      land_document_url: data.land_document_file ? `/uploads/doc-${userId}.pdf` : undefined,
    };

    const newLand: Land = {
      id: generateId(),
      farmer_id: farmerId,
      farmer_name: data.name,
      name: data.land_name,
      location: data.land_location,
      gps_lat: parseFloat(data.gps_lat) || 0,
      gps_lng: parseFloat(data.gps_lng) || 0,
      area: parseFloat(data.area) || 0,
      commodity: data.commodity,
      method: data.method,
      fertilizer_history: data.fertilizer_history,
      land_photo_url: data.land_photo_file ? `/uploads/land-${userId}.jpg` : undefined,
      carbon_estimation: (parseFloat(data.area) || 0) * 8.5,
      price_per_tco2e: 175000,
      sustainability_score: 0,
      trust_score: 0,
      verification_status: 'pending',
      mrv_status: 'belum_dimulai',
      created_at: new Date().toISOString(),
    };

    set(state => ({
      users: [...state.users, newUser],
      farmers: [...state.farmers, newFarmer],
      lands: [...state.lands, newLand],
    }));

    return { success: true };
  },

  getCompany: (userId) => get().companies.find(c => c.user_id === userId),

  registerCompany: (data) => {
    const state = get();
    const emailExists = state.users.some(u => u.email === data.email);
    if (emailExists) return { success: false, error: 'Email sudah terdaftar' };

    const userId = generateId();
    const companyId = generateId();

    const newUser: User = {
      id: userId,
      name: data.name,
      email: data.email,
      role: 'perusahaan',
      status: 'pending',
      password_hash: '',
      first_login: true,
      phone: data.contact_number,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const newCompany: Company = {
      id: companyId,
      user_id: userId,
      company_name: data.company_name,
      sector: data.sector,
      npwp: data.npwp,
      legal_document_url: data.legal_document_file ? `/uploads/legal-${userId}.pdf` : undefined,
      email_company: data.email,
      contact_number: data.contact_number,
      baseline_emission: parseFloat(data.baseline_emission) || 0,
      employee_count: parseInt(data.employee_count) || 0,
      business_activity: data.business_activity,
      sustainability_goal: data.sustainability_goal,
    };

    set(state => ({
      users: [...state.users, newUser],
      companies: [...state.companies, newCompany],
    }));

    return { success: true };
  },

  getLandsByFarmer: (farmerId) => get().lands.filter(l => l.farmer_id === farmerId),
  getVerifiedLands: () => get().lands.filter(l => l.verification_status === 'verified'),
  getLand: (id) => get().lands.find(l => l.id === id),
  addLand: (land) => set((state) => {
    const newLand = 'id' in land ? land as Land : { ...land, id: Math.random().toString(36).substring(7) } as Land;
    return { lands: [...state.lands, newLand] };
  }),
  updateLand: (landId, updates) => set((state) => {
    const lands = state.lands.map(l => l.id === landId ? { ...l, ...updates, verification_status: 'pending' as const } : l);
    return { lands };
  }),
  updateMRVStatus: (landId, status) => {
    set(state => {
      const lands = state.lands.map(l => l.id === landId ? { ...l, mrv_status: status } : l);
      return { lands };
    });
  },

  getTransactionsByCompany: (companyId) => get().transactions.filter(t => t.company_id === companyId),
  getTransactionsByLand: (landId) => get().transactions.filter(t => t.land_id === landId),

  createTransaction: (companyId, landId, volume, amount) => {
    const land = get().lands.find(l => l.id === landId);
    const company = get().companies.find(c => c.id === companyId);
    const farmer = get().farmers.find(f => f.id === land?.farmer_id);
    const farmerUser = farmer ? get().users.find(u => u.id === farmer.user_id) : undefined;

    const newTransaction: Transaction = {
      id: generateId(),
      company_id: companyId,
      company_name: company?.company_name,
      land_id: landId,
      land_name: land?.name,
      farmer_name: farmerUser?.name,
      amount,
      carbon_volume: volume,
      status: 'processing',
      escrow_status: 'held',
      created_at: new Date().toISOString(),
    };

    set(state => ({
      transactions: [...state.transactions, newTransaction],
    }));

    return newTransaction;
  },

  getCertificatesByCompany: (companyId) => get().certificates.filter(c => c.company_id === companyId),
  getCertificatesByFarmer: (farmerId) => get().certificates.filter(c => c.farmer_id === farmerId),
  getCertificate: (certId) => get().certificates.find(c => c.id === certId),
  requestCertificateUnlock: (certId, reason) => {
    set(state => {
      const certificates = state.certificates.map(c => c.id === certId ? { ...c, status: 'pending_unlock' as const } : c);
      return { certificates };
    });
  },
  unlockCertificate: (certId, status) => {
    set(state => {
      const certificates = state.certificates.map(c => c.id === certId ? { ...c, status } : c);
      return { certificates };
    });
  },

  approveUser: (userId, adminId, note) => {
    const user = get().users.find(u => u.id === userId);
    if (!user) return { username: '', tempPassword: '' };

    const username = generateUsername(user.name);
    const tempPassword = generateTempPassword();

    set(state => {
      const users = state.users.map(u =>
        u.id === userId
          ? { ...u, status: 'verified' as const, username, password_hash: simpleHash(tempPassword), first_login: true, updated_at: new Date().toISOString() }
          : u
      );

      const newVerLog: VerificationLog = {
        id: generateId(),
        admin_id: adminId,
        admin_name: 'Admin Utama',
        user_id: userId,
        user_name: user.name,
        action: 'approve',
        note,
        created_at: new Date().toISOString(),
      };

      const newAuditLog: AuditLog = {
        id: generateId(),
        actor_id: adminId,
        actor_name: 'Admin Utama',
        action: `Menyetujui pendaftaran ${user.role}`,
        target: user.name,
        details: `Status diubah dari pending ke verified. Username: ${username}`,
        created_at: new Date().toISOString(),
      };

      return {
        users,
        verificationLogs: [...state.verificationLogs, newVerLog],
        auditLogs: [...state.auditLogs, newAuditLog],
      };
    });

    return { username, tempPassword };
  },

  rejectUser: (userId, adminId, note) => {
    const user = get().users.find(u => u.id === userId);
    if (!user) return;

    set(state => {
      const users = state.users.map(u =>
        u.id === userId ? { ...u, status: 'rejected' as const, updated_at: new Date().toISOString() } : u
      );

      const newVerLog: VerificationLog = {
        id: generateId(),
        admin_id: adminId,
        admin_name: 'Admin Utama',
        user_id: userId,
        user_name: user.name,
        action: 'reject',
        note,
        created_at: new Date().toISOString(),
      };

      const newAuditLog: AuditLog = {
        id: generateId(),
        actor_id: adminId,
        actor_name: 'Admin Utama',
        action: `Menolak pendaftaran ${user.role}`,
        target: user.name,
        details: `Alasan: ${note}`,
        created_at: new Date().toISOString(),
      };

      return {
        users,
        verificationLogs: [...state.verificationLogs, newVerLog],
        auditLogs: [...state.auditLogs, newAuditLog],
      };
    });
  },

  suspendUser: (userId, adminId, note) => {
    const user = get().users.find(u => u.id === userId);
    if (!user) return;

    set(state => {
      const users = state.users.map(u =>
        u.id === userId ? { ...u, status: 'suspended' as const, updated_at: new Date().toISOString() } : u
      );

      const newAuditLog: AuditLog = {
        id: generateId(),
        actor_id: adminId,
        actor_name: 'Admin Utama',
        action: 'Menonaktifkan akun',
        target: user.name,
        details: `Alasan: ${note}`,
        created_at: new Date().toISOString(),
      };

      return { users, auditLogs: [...state.auditLogs, newAuditLog] };
    });
  },

  activateUser: (userId, adminId, note) => {
    const user = get().users.find(u => u.id === userId);
    if (!user) return;

    set(state => {
      const users = state.users.map(u =>
        u.id === userId ? { ...u, status: 'verified' as const, updated_at: new Date().toISOString() } : u
      );

      const newAuditLog: AuditLog = {
        id: generateId(),
        actor_id: adminId,
        actor_name: 'Admin Utama',
        action: 'Mengaktifkan kembali akun',
        target: user.name,
        details: note,
        created_at: new Date().toISOString(),
      };

      return { users, auditLogs: [...state.auditLogs, newAuditLog] };
    });
  },

  addAuditLog: (actorId, actorName, action, target, details) => {
    set(state => {
      const newLog: AuditLog = {
        id: generateId(),
        actor_id: actorId,
        actor_name: actorName,
        action,
        target,
        details,
        created_at: new Date().toISOString(),
      };
      return { auditLogs: [...state.auditLogs, newLog] };
    });
  },
}),
    {
      name: 'tanikarbon-data',
      storage: createJSONStorage(() => supabaseStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
