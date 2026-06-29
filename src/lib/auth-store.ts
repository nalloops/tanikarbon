// ============================================
// TaniKarbon — Auth Store (Zustand)
// ============================================

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, UserRole } from './types';
import { simpleHash } from './utils';
import { useDataStore } from './data-store';

interface AuthState {
  currentUser: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  _hasHydrated: boolean;
  
  // Actions
  setHasHydrated: (state: boolean) => void;
  login: (username: string, password: string) => { success: boolean; error?: string; needsPasswordChange?: boolean };
  logout: () => void;
  register: (userData: Partial<User>) => { success: boolean; error?: string };
  changePassword: (newPassword: string) => { success: boolean; error?: string };
  updateCurrentUser: (userData: Partial<User>) => void;
  
  // Helpers
  hasRole: (role: UserRole) => boolean;
  isVerified: () => boolean;
  needsPasswordChange: () => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      isAuthenticated: false,
      isLoading: false,
      _hasHydrated: false,
      
      setHasHydrated: (state) => set({ _hasHydrated: state }),

      login: (username: string, password: string) => {
        const { users } = useDataStore.getState();
        const user = users.find((u: User) => u.username === username);
        
        if (!user) {
          return { success: false, error: 'Username tidak ditemukan' };
        }
        
        if (user.password_hash !== simpleHash(password)) {
          return { success: false, error: 'Password salah' };
        }
        
        if (user.status === 'pending') {
          return { success: false, error: 'Akun Anda belum diverifikasi. Silakan tunggu verifikasi admin.' };
        }
        
        if (user.status === 'rejected') {
          return { success: false, error: 'Akun Anda ditolak. Silakan hubungi admin untuk informasi lebih lanjut.' };
        }
        
        if (user.status === 'suspended') {
          return { success: false, error: 'Akun Anda dinonaktifkan. Silakan hubungi admin.' };
        }
        
        set({ currentUser: user, isAuthenticated: true });
        
        if (user.first_login) {
          return { success: true, needsPasswordChange: true };
        }
        
        return { success: true };
      },

      logout: () => {
        set({ currentUser: null, isAuthenticated: false });
      },

      register: (userData: Partial<User>) => {
        // Register now handled directly by data-store for Petani and Perusahaan
        // This function shouldn't be used directly anymore
        return { success: false, error: 'Silakan gunakan pendaftaran spesifik' };
      },

      changePassword: (newPassword: string) => {
        const { currentUser } = get();
        if (!currentUser) {
          return { success: false, error: 'Tidak ada user yang login' };
        }
        
        // Memperbarui password di data-store
        const { users } = useDataStore.getState();
        const userIndex = users.findIndex((u: User) => u.id === currentUser.id);
        
        if (userIndex === -1) {
          return { success: false, error: 'User tidak ditemukan' };
        }
        
        // Perbarui data-store secara aman
        useDataStore.setState(state => {
           const updatedUsers = [...state.users];
           updatedUsers[userIndex] = {
             ...updatedUsers[userIndex],
             password_hash: simpleHash(newPassword),
             first_login: false,
             updated_at: new Date().toISOString()
           };
           return { users: updatedUsers };
        });
        
        set({ currentUser: { ...currentUser, first_login: false, password_hash: simpleHash(newPassword) } });
        
        return { success: true };
      },

      updateCurrentUser: (userData: Partial<User>) => {
        const { currentUser } = get();
        if (currentUser) {
          set({ currentUser: { ...currentUser, ...userData } });
        }
      },

      hasRole: (role: UserRole) => {
        const { currentUser } = get();
        return currentUser?.role === role;
      },

      isVerified: () => {
        const { currentUser } = get();
        return currentUser?.status === 'verified';
      },

      needsPasswordChange: () => {
        const { currentUser } = get();
        return currentUser?.first_login === true;
      },
    }),
    {
      name: 'tanikarbon-auth',
      partialize: (state) => ({
        currentUser: state.currentUser,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
