import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { User, AccountType } from '../types';

interface AuthState {
  token: string | null;
  user: User | null;
  tenantAccountType: AccountType | null;
  setAuth: (payload: { token: string; user: User; accountType?: AccountType | null }) => void;
  logout: () => void;
}

export const AUTH_STORAGE_KEY = 'melamina-auth';

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      tenantAccountType: null,
      setAuth: ({ token, user, accountType }) =>
        set({ token, user, tenantAccountType: accountType ?? null }),
      logout: () => {
        set({ token: null, user: null, tenantAccountType: null });
        localStorage.removeItem(AUTH_STORAGE_KEY);
        if (window.location.pathname !== '/login') {
          window.location.assign('/login');
        }
      },
    }),
    {
      name: AUTH_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export const useAuthToken = (): string | null => useAuthStore((s) => s.token);
export const useAuthUser = (): User | null => useAuthStore((s) => s.user);
export const useIsAuthenticated = (): boolean => useAuthStore((s) => Boolean(s.token && s.user));
export const useTenantAccountType = (): AccountType | null =>
  useAuthStore((s) => s.tenantAccountType);
