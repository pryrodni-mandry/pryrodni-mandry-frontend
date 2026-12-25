import Copyright from '@/components/Copyright/Copyright';
import css from './AuthFooter.module.css';

export default function AuthFooter() {
  return (
    <footer className={css.footer}>
      <Copyright />
    </footer>
  );
}
