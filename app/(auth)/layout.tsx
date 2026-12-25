import AuthHeader from '@/components/AuthHeader/AuthHeader';
import MainAuthNav from '@/components/MainAuthNav/MainAuthNav';
import AuthFooter from '@/components/AuthFooter/AuthFooter';
import css from './layout.module.css';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={css.wrapper}>
      <AuthHeader />
      <main className={css.main}>
        <MainAuthNav />
        {children}
      </main>
      <AuthFooter />
    </div>
  );
}
