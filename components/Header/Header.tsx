'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '@/lib/store/authStore';
import { ROUTES } from '@/constants/routes';
import { guestLinks, isLinkActive, userLinks } from '@/constants/navigation';
import Logo from '@/components/Logo/Logo';
import Icon from '@/components/Icon/Icon';
import AuthBar from '@/components/AuthBar/AuthBar';
import UserBar from '@/components/UserBar/UserBar';
import BurgerMenu from '@/components/BurgerMenu/BurgerMenu';
import css from './Header.module.css';

export default function Header() {
  const pathname = usePathname();
  const isAuthChecked = useAuthStore((state) => state.isAuthChecked);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const [isMenuOpen, setisMenuOpen] = useState(false);

  const links = isAuthenticated ? userLinks : guestLinks;

  const toggleMenu = () => setisMenuOpen((prev) => !prev);
  const closeMenu = () => setisMenuOpen(false);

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
                  className={`${css.navLink} ${isLinkActive(pathname, href) ? css.active : ''}`}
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
        <button
          type="button"
          className={css.burger}
          onClick={toggleMenu}
          aria-label={isMenuOpen ? 'Закрити меню' : 'Відкрити мен'}
          aria-expanded={isMenuOpen}
          aria-controls="burger-menu"
        >
          <Icon name={isMenuOpen ? 'close' : 'menu'} />
        </button>
      </div>

      {isMenuOpen && <BurgerMenu onClose={closeMenu} />}
    </header>
  );
}
