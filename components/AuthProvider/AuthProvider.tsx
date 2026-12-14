'use client';

import { useEffect, type ReactNode } from 'react';
import { useAuthStore } from '@/lib/store/authStore';
import { getMe, refreshSession } from '@/lib/api/authApi';

type AuthProviderProps = {
  children: ReactNode;
};

export default function AuthProvider({ children }: AuthProviderProps) {
  const setUser = useAuthStore((state) => state.setUser);
  const clearUser = useAuthStore((state) => state.clearUser);

  useEffect(() => {
    let cancelled = false;

    const checkSession = async () => {
      try {
        const user = await getMe();
        if (!cancelled) {
          setUser(user);
        }
      } catch {
        try {
          await refreshSession();
          const user = await getMe();
          if (!cancelled) {
            setUser(user);
          }
        } catch {
          if (!cancelled) {
            clearUser();
          }
        }
      }
    };

    void checkSession();

    return () => {
      cancelled = true;
    };
  }, [setUser, clearUser]);

  return children;
}
