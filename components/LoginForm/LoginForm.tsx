'use client';

import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { login, type LoginData } from '@/lib/api/authApi';
import { useAuthStore } from '@/lib/store/authStore';
import { ROUTES } from '@/constants/routes';
import { getAuthErrorMessage } from '@/lib/utils/getAuthErrorMessage';
import FormField from '@/components/FormField/FormField';
import Button from '@/components/Button/Button';
import css from './LoginForm.module.css';

const initialValues: LoginData = {
  email: '',
  password: '',
};

const validationSchema = Yup.object({
  email: Yup.string()
    .trim()
    .email('Невірний формат пошти')
    .required('Введіть пошту'),
  password: Yup.string().required('Введіть пароль'),
});

export default function LoginForm() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  const handleSubmit = async (values: LoginData) => {
    try {
      const user = await login({ ...values, email: values.email.trim() });
      setUser(user);
      router.replace(ROUTES.HOME);
    } catch (error) {
      toast.error(getAuthErrorMessage(error));
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form className={css.form} noValidate>
          <FormField
            name="email"
            label="Пошта*"
            type="email"
            placeholder="hello@podorozhnyky.ua"
            autoComplete="email"
          />
          <FormField
            name="password"
            label="Пароль*"
            type="password"
            placeholder="********"
            autoComplete="current-password"
          />

          <Button type="submit" fullWidth disabled={isSubmitting}>
            {isSubmitting ? 'Вхід…' : 'Увійти'}
          </Button>
        </Form>
      )}
    </Formik>
  );
}
