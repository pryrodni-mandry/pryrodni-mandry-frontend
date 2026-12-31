import AuthFormTitle from '@/components/AuthFormTitle/AuthFormTitle';
import LoginForm from '@/components/LoginForm/LoginForm';

export default function RegisterPage() {
  return (
    <section>
      <AuthFormTitle
        title="Вхід"
        subtitle="Вітаємо знову у спільноту мандрівників!"
      />
      <LoginForm />
    </section>
  );
}
