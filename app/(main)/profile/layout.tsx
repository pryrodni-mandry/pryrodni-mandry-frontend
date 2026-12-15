import type { ReactNode } from 'react';
import AuthGuard from '@/components/AuthGuard/AuthGuard';

type ProfileLayoutProps = {
  children: ReactNode;
};

export default function ProfileLayout({ children }: ProfileLayoutProps) {
  return <AuthGuard>{children}</AuthGuard>;
}
