import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Farmer, Company, Land, Transaction, CertificateClaim } from '@/types';
import { supabase } from '@/lib/supabase';
import { StateStorage, createJSONStorage } from 'zustand/middleware';

// Custom Storage Engine untuk Zustand Persist (menggunakan Supabase)
const supabaseStorage: StateStorage = {
  getItem: async (name): Promise<string | null> => {
    try {
      const { data, error } = await supabase
        .from('tanikarbon_state')
        .select('state')
        .eq('id', 1)
        .single();
      
      if (error || !data) return null;
      return JSON.stringify(data.state);
    } catch (err) {
      console.error("Error reading from Supabase", err);
      return null;
    }
  },
  setItem: async (name, value): Promise<void> => {
    try {
      await supabase
        .from('tanikarbon_state')
        .update({ state: JSON.parse(value) })
        .eq('id', 1);
    } catch (err) {
      console.error("Error writing to Supabase", err);
    }
  },
  removeItem: async (name): Promise<void> => {
    try {
      await supabase
        .from('tanikarbon_state')
        .update({ state: {} })
        .eq('id', 1);
    } catch (err) {
      console.error("Error removing from Supabase", err);
    }
  }
};

// Data dummy awal
const initialAdmin: User = {
  id: 'admin-1',
  name: 'Admin Utama',
  email: 'admin@tanikarbon.id',
  role: 'admin',
  status: 'aktif',
  username: 'admin',
  password: 'password123',
  first_login: false,
  created_at: new Date().toISOString(),
};

interface DataState {
  users: User[];
  farmers: Farmer[];
  companies: Company[];
  lands: Land[];
  transactions: Transaction[];
  certificateClaims: CertificateClaim[];
  
  // Actions
  registerFarmer: (user: Omit<User, 'id' | 'status' | 'first_login' | 'created_at'>, farmer: Omit<Farmer, 'user_id'>) => void;
  registerCompany: (user: Omit<User, 'id' | 'status' | 'first_login' | 'created_at'>, company: Omit<Company, 'user_id'>) => void;
  approveUser: (id: string) => { username: string; passwordTemp: string } | null;
  rejectUser: (id: string) => void;
  addLand: (land: Omit<Land, 'id' | 'created_at' | 'sustainability_score' | 'verification_status'>) => void;
  approveLand: (id: string) => void;
  buyCarbon: (transaction: Omit<Transaction, 'id' | 'status' | 'created_at' | 'escrow_released'>) => void;
  releaseEscrow: (transactionId: string) => void;
  submitClaim: (claim: Omit<CertificateClaim, 'id' | 'status' | 'created_at'>) => void;
  approveClaim: (claimId: string) => void;
  rejectClaim: (claimId: string) => void;
}

export const useDataStore = create<DataState>()(
  persist(
    (set, get) => ({
      users: [initialAdmin],
      farmers: [],
      companies: [],
      lands: [],
      transactions: [],
      certificateClaims: [],

      registerFarmer: (userData, farmerData) => {
    const id = `user-${Date.now()}`;
    const newUser: User = {
      ...userData,
      id,
      status: 'menunggu_verifikasi',
      first_login: true,
      created_at: new Date().toISOString(),
    };
    const newFarmer: Farmer = {
      ...farmerData,
      user_id: id,
    };
    set((state) => ({
      users: [...state.users, newUser],
      farmers: [...state.farmers, newFarmer],
    }));
  },

  registerCompany: (userData, companyData) => {
    const id = `user-${Date.now()}`;
    const newUser: User = {
      ...userData,
      id,
      status: 'menunggu_verifikasi',
      first_login: true,
      created_at: new Date().toISOString(),
    };
    const newCompany: Company = {
      ...companyData,
      user_id: id,
    };
    set((state) => ({
      users: [...state.users, newUser],
      companies: [...state.companies, newCompany],
    }));
  },

  approveUser: (id) => {
    let credentials = null;
    set((state) => {
      const userIndex = state.users.findIndex((u) => u.id === id);
      if (userIndex === -1) return state;

      const user = state.users[userIndex];
      const username = user.name.toLowerCase().replace(/\s+/g, '') + Math.floor(Math.random() * 1000);
      const passwordTemp = Math.random().toString(36).slice(-8);
      
      credentials = { username, passwordTemp };

      const updatedUsers = [...state.users];
      updatedUsers[userIndex] = {
        ...user,
        status: 'aktif',
        username,
        password: passwordTemp,
      };

      return { users: updatedUsers };
    });
    return credentials;
  },

  rejectUser: (id) => {
    set((state) => ({
      users: state.users.map((u) => (u.id === id ? { ...u, status: 'ditolak' } : u)),
    }));
  },

  addLand: (landData) => {
    const newLand: Land = {
      ...landData,
      id: `land-${Date.now()}`,
      sustainability_score: Math.floor(Math.random() * 40) + 60, // Dummy score 60-100
      verification_status: 'menunggu',
      created_at: new Date().toISOString(),
    };
    set((state) => ({
      lands: [...state.lands, newLand],
    }));
  },

  approveLand: (id) => {
    set((state) => ({
      lands: state.lands.map((l) => (l.id === id ? { ...l, verification_status: 'terverifikasi' } : l)),
    }));
  },

      buyCarbon: (txData) => {
        const newTx: Transaction = {
          ...txData,
          id: `tx-${Date.now()}`,
          status: 'selesai',
          escrow_released: false,
          created_at: new Date().toISOString(),
        };
        set((state) => ({
          transactions: [...state.transactions, newTx],
        }));
      },
      releaseEscrow: (transactionId) => {
        set((state) => ({
          transactions: state.transactions.map(tx => 
            tx.id === transactionId ? { ...tx, escrow_released: true } : tx
          )
        }));
      },
      submitClaim: (claimData) => {
        const newClaim: CertificateClaim = {
          ...claimData,
          id: `claim-${Date.now()}`,
          status: 'menunggu',
          created_at: new Date().toISOString(),
        };
        set((state) => ({
          certificateClaims: [...state.certificateClaims, newClaim],
        }));
      },
      approveClaim: (claimId) => {
        set((state) => ({
          certificateClaims: state.certificateClaims.map(c => 
            c.id === claimId ? { ...c, status: 'disetujui' } : c
          )
        }));
      },
      rejectClaim: (claimId) => {
        set((state) => ({
          certificateClaims: state.certificateClaims.map(c => 
            c.id === claimId ? { ...c, status: 'ditolak' } : c
          )
        }));
      },
    }),
    {
      name: 'tanikarbon-db',
      storage: createJSONStorage(() => supabaseStorage),
    }
  )
);
