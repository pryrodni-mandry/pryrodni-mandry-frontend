import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import Icon from '../Icon/Icon';
import css from './Logo.module.css';

export default function Logo() {
  return (
    <Link href={ROUTES.HOME} className={css.logo}>
      <Icon name="eco" size={32} className={css.icon} />
      <span className={css.text}>
        Природні <br />
        мандри
      </span>
    </Link>
  );
}
