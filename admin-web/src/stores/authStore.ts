import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Admin, AdminLogin } from '@/types';
import { adminApi } from '@/services/api';

interface AuthState {
  admin: Admin | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (credentials: AdminLogin) => Promise<void>;
  logout: () => void;
  fetchCurrentAdmin: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      admin: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (credentials) => {
        set({ isLoading: true, error: null });
        try {
          const tokenData = await adminApi.login(credentials);
          set({
            admin: tokenData.admin,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error: any) {
          set({
            admin: null,
            isAuthenticated: false,
            isLoading: false,
            error: error.response?.data?.detail || 'Login failed',
          });
          throw error;
        }
      },

      logout: () => {
        adminApi.logout();
        set({
          admin: null,
          isAuthenticated: false,
          error: null,
        });
      },

      fetchCurrentAdmin: async () => {
        const token = localStorage.getItem('admin_access_token');
        if (!token) {
          set({ isAuthenticated: false, admin: null });
          return;
        }

        set({ isLoading: true });
        try {
          const admin = await adminApi.getCurrentAdmin();
          set({
            admin,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({
            admin: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'admin-auth-storage',
      partialize: (state) => ({
        admin: state.admin,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
