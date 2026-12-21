'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store/authStore';
import { ROUTES } from '@/constants/routes';
import Loader from '@/components/Loader/Loader';

type AuthGuardProps = {
  children: ReactNode;
};

export default function AuthGuard({ children }: AuthGuardProps) {
  const isAuthChecked = useAuthStore((state) => state.isAuthChecked);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const router = useRouter();

  useEffect(() => {
    if (isAuthChecked && !isAuthenticated) {
      router.replace(ROUTES.LOGIN);
    }
  }, [isAuthChecked, isAuthenticated, router]);

  if (!isAuthChecked) {
    return <Loader fullScreen />;
  }

  if (!isAuthenticated) {
    return null;
  }
  return children;
}
