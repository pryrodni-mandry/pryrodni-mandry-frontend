'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/lib/store/authStore';
import { ROUTES } from '@/constants/routes';
import Logo from '@/components/Logo/Logo';
import Icon from '@/components/Icon/Icon';
import AuthBar from '@/components/AuthBar/AuthBar';
import UserBar from '@/components/UserBar/UserBar';
import css from './Header.module.css';

const guestLinks = [
  { href: ROUTES.HOME, label: 'Головна' },
  { href: ROUTES.STORIES, label: 'Статті' },
  { href: ROUTES.TRAVELLERS, label: 'Еко-Мандрівники' },
];

const userLinks = [
  ...guestLinks,
  { href: ROUTES.PROFILE, label: 'Мій профіль' },
];
export default function Header() {
  const pathname = usePathname();
  const isAuthChecked = useAuthStore((state) => state.isAuthChecked);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const links = isAuthenticated ? userLinks : guestLinks;

  const isActive = (href: string) =>
    href === ROUTES.HOME ? pathname === href : pathname.startsWith(href);

  return (
    <header className={css.header}>
      <div className={css.container}>
        <Logo />

        <nav className={css.nav} aria-label="Головна навігіція">
          <ul className={css.navList}>
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`${css.navLink} ${isActive(href) ? css.active : ''}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {isAuthChecked && (
          <div className={css.actions}>
            {isAuthenticated ? (
              <>
                <Link href={ROUTES.NEW_STORY} className={css.publish}>
                  Опублікувати статтю
                </Link>
                <div className={css.userBar}>
                  <UserBar />
                </div>
              </>
            ) : (
              <AuthBar />
            )}
          </div>
        )}

        {/* TODO(#11): відкривати BurgerMenu*/}
        <button type="button" className={css.burger} aria-label="Відкрити меню">
          <Icon name="menu" />
        </button>
      </div>
    </header>
  );
}
