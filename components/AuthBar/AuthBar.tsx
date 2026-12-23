import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import css from './AuthBar.module.css';

export default function AuthBar() {
  return (
    <div className={css.bar}>
      <Link href={ROUTES.LOGIN} className={css.login}>
        Вхід
      </Link>
      <Link href={ROUTES.REGISTER} className={css.register}>
        Реєестрація
      </Link>{' '}
    </div>
  );
}
