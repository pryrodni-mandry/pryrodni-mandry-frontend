import AuthFormTitle from '@/components/AuthFormTitle/AuthFormTitle';
import RegistrationForm from '@/components/RegistrationForm/RegistrationForm';

export default function RegisterPage() {
  return (
    <section>
      <AuthFormTitle
        title="Реєстрація"
        subtitle="Раді вас бачити у спільноті мандрівників!"
      />
      <RegistrationForm />
    </section>
  );
}
