'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/lib/store/authStore';
import { ROUTES } from '@/constants/routes';
import { guestLinks, isLinkActive, userLinks } from '@/constants/navigation';
import AuthBar from '@/components/AuthBar/AuthBar';
import Button from '@/components/Button/Button';
import UserBar from '@/components/UserBar/UserBar';
import { useScrollLock } from '@/lib/hooks/useScrollLock';
import css from './BurgerMenu.module.css';

type BurgerMenuProps = {
  onClose: () => void;
};

export default function BurgerMenu({ onClose }: BurgerMenuProps) {
  const pathName = usePathname();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const links = isAuthenticated ? userLinks : guestLinks;

  useScrollLock();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const desktop = window.matchMedia('(min-width: 1440px)');
    const handleDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    desktop.addEventListener('change', handleDesktop);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      desktop.removeEventListener('change', handleDesktop);
    };
  }, [onClose]);
  return (
    <div id="burger-menu" className={css.menu}>
      <nav aria-label="Мобільна навігація">
        <ul className={css.list}>
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                onClick={onClose}
                className={`${css.link} ${isLinkActive(pathName, href) ? css.active : ''}`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className={css.bottom}>
        {isAuthenticated ? (
          <>
            <Button
              href={ROUTES.NEW_STORY}
              onClick={onClose}
              className={css.mobileOnly}
            >
              Опублікувати статтю
            </Button>
            <UserBar onLogout={onClose} />
          </>
        ) : (
          <div className={css.mobileOnly} onClick={onClose}>
            <AuthBar />
          </div>
        )}
      </div>
    </div>
  );
}
