import type { ReactNode } from 'react';
import AuthGuard from '@/components/AuthGuard/AuthGuard';

type NewStoryLayoutProps = {
  children: ReactNode;
};

export default function NewStoryLayout({ children }: NewStoryLayoutProps) {
  return <AuthGuard>{children}</AuthGuard>;
}
