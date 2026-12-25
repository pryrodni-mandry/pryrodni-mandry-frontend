import Logo from '@/components/Logo/Logo';
import css from './AuthHeader.module.css';

export default function AuthHeader() {
  return (
    <header className={css.header}>
      <div className={css.container}>
        <Logo />
      </div>
    </header>
  );
}
