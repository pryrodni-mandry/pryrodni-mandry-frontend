import { ROUTES } from '@/constants/routes';

export type NavLink = {
  href: string;
  label: string;
};

export const guestLinks = [
  { href: ROUTES.HOME, label: 'Головна' },
  { href: ROUTES.STORIES, label: 'Статті' },
  { href: ROUTES.TRAVELLERS, label: 'Еко-Мандрівники' },
];

export const userLinks = [
  ...guestLinks,
  { href: ROUTES.PROFILE, label: 'Мій профіль' },
];

export const isLinkActive = (pathname: string, href: string) =>
  href === ROUTES.HOME ? pathname === href : pathname.startsWith(href);
