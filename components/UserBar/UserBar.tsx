'use client';

import { useState } from 'react';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/lib/store/authStore';
import { logout } from '@/lib/api/authApi';
import { ROUTES } from '@/constants/routes';
import Icon from '@/components/Icon/Icon';
import ConfirmModal from '@/components/ConfirmModal/ConfirmModal';
import css from './UserBar.module.css';

type UserBarProps = {
  onLogout?: () => void;
};

export default function UserBar({ onLogout }: UserBarProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const clearUser = useAuthStore((state) => state.clearUser);

  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  if (!user) {
    return null;
  }

  const handleLogoutConfirm = async () => {
    setIsLoggingOut(true);

    try {
      await logout();
    } catch {
      toast.error('Не вдалося вийти. Перевірте з’єднання та спробуйте ще раз.');
      setIsLoggingOut(false);
      return;
    }

    clearUser();
    queryClient.clear();
    router.replace(ROUTES.HOME);
    onLogout?.();
  };

  return (
    <div className={css.bar}>
      {user.avatarUrl ? (
        <Image
          src={user.avatarUrl}
          alt={user.name}
          width={32}
          height={32}
          className={css.avatar}
        />
      ) : (
        <span className={css.avatarDefault} aria-hidden="true">
          {user.name.charAt(0).toUpperCase()}
        </span>
      )}

      <span className={css.name}>{user.name}</span>

      <span className={css.divider} aria-hidden="true" />

      <button
        type="button"
        className={css.logout}
        onClick={() => setIsConfirmOpen(true)}
        aria-label="Вийти"
      >
        <Icon name="logout" />
      </button>

      {isConfirmOpen && (
        <ConfirmModal
          title="Ви точно хочете вийти?"
          description="Ми будемо сумувати за вами!"
          confirmButtonText="Вийти"
          cancelButtonText="Відмінити"
          onConfirm={handleLogoutConfirm}
          onCancel={() => setIsConfirmOpen(false)}
          isLoading={isLoggingOut}
        />
      )}
    </div>
  );
}
