// ============================================
// TaniKarbon — Auth Store (Zustand)
// ============================================

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, UserRole } from './types';
import { MOCK_USERS } from './mock-data';
import { simpleHash, generateUsername, generateTempPassword, generateId } from './utils';

interface AuthState {
  currentUser: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  // Actions
  login: (username: string, password: string) => { success: boolean; error?: string; needsPasswordChange?: boolean };
  logout: () => void;
  register: (userData: Partial<User>) => { success: boolean; error?: string };
  changePassword: (newPassword: string) => { success: boolean; error?: string };
  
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

      login: (username: string, password: string) => {
        const users = JSON.parse(localStorage.getItem('tanikarbon_users') || 'null') || MOCK_USERS;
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
        const users = JSON.parse(localStorage.getItem('tanikarbon_users') || 'null') || [...MOCK_USERS];
        
        const emailExists = users.some((u: User) => u.email === userData.email);
        if (emailExists) {
          return { success: false, error: 'Email sudah terdaftar' };
        }
        
        const newUser: User = {
          id: generateId(),
          name: userData.name || '',
          email: userData.email || '',
          role: userData.role || 'petani',
          status: 'pending',
          username: undefined,
          password_hash: '',
          first_login: true,
          phone: userData.phone,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        
        users.push(newUser);
        localStorage.setItem('tanikarbon_users', JSON.stringify(users));
        
        return { success: true };
      },

      changePassword: (newPassword: string) => {
        const { currentUser } = get();
        if (!currentUser) {
          return { success: false, error: 'Tidak ada user yang login' };
        }
        
        const users = JSON.parse(localStorage.getItem('tanikarbon_users') || 'null') || [...MOCK_USERS];
        const userIndex = users.findIndex((u: User) => u.id === currentUser.id);
        
        if (userIndex === -1) {
          return { success: false, error: 'User tidak ditemukan' };
        }
        
        users[userIndex].password_hash = simpleHash(newPassword);
        users[userIndex].first_login = false;
        users[userIndex].updated_at = new Date().toISOString();
        
        localStorage.setItem('tanikarbon_users', JSON.stringify(users));
        set({ currentUser: { ...currentUser, first_login: false, password_hash: simpleHash(newPassword) } });
        
        return { success: true };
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
    }
  )
);
