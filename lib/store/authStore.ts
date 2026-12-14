import { create } from 'zustand';
import type { User } from '@/types/user';

type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
  isAuthChecked: boolean; // проверку сессии завершено
  setUser: (user: User) => void;
  clearUser: () => void;
};

export const useAuthStore = create<AuthState>()((set) => ({
  user: null,
  isAuthenticated: false,
  isAuthChecked: false,
  setUser: (user) => set({ user, isAuthenticated: true, isAuthChecked: true }),
  clearUser: () =>
    set({ user: null, isAuthenticated: false, isAuthChecked: true }),
}));
