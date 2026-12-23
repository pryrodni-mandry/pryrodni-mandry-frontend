'use client';

import Image from 'next/image';
import { useAuthStore } from '@/lib/store/authStore';
import Icon from '@/components/Icon/Icon';
import css from './UserBar.module.css';

export default function UserBar() {
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return null;
  }

  // TODO(#13): відкрити ConfirmModal і виконати вихід
  const handleLogoutClick = () => {};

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
        onClick={handleLogoutClick}
        aria-label="Вийти"
      >
        <Icon name="logout" />
      </button>
    </div>
  );
}
