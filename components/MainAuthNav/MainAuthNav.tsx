'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ROUTES } from '@/constants/routes';
import css from './MainAuthNav.module.css';

const authLinks = [
  { href: ROUTES.REGISTER, label: 'Реєстрація' },
  { href: ROUTES.LOGIN, label: 'Вхід' },
];

export default function MainAuthNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Вхід або реєстрація">
      <ul className={css.list}>
        {authLinks.map(({ href, label }) => (
          <li key={href} className={css.item}>
            <Link
              href={href}
              className={css.link}
              aria-current={pathname === href ? 'page' : undefined}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
