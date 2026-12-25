import { ROUTES } from '@/constants/routes';
import Button from '@/components/Button/Button';
import css from './AuthBar.module.css';

export default function AuthBar() {
  return (
    <div className={css.bar}>
      <Button href={ROUTES.LOGIN} variant="secondary">
        Вхід
      </Button>
      <Button href={ROUTES.REGISTER}>Реєестрація</Button>
    </div>
  );
}
