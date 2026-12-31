'use client';

import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { register, type RegisterData } from '@/lib/api/authApi';
import { useAuthStore } from '@/lib/store/authStore';
import { ROUTES } from '@/constants/routes';
import { getAuthErrorMessage } from '@/lib/utils/getAuthErrorMessage';
import FormField from '@/components/FormField/FormField';
import Button from '@/components/Button/Button';
import css from './RegistrationForm.module.css';

const initialValues: RegisterData = {
  name: '',
  email: '',
  password: '',
};

// Обмеження — ті самі, що в Joi-схемі бекенду (registerUserSchema)
const validationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, 'Мінімум 2 символи')
    .max(32, 'Максимум 32 символи')
    .required("Введіть ім'я та прізвище"),
  email: Yup.string()
    .trim()
    .email('Невірний формат пошти')
    .max(64, 'Максимум 64 символи')
    .required('Введіть пошту'),
  password: Yup.string()
    .min(8, 'Мінімум 8 символів')
    .max(128, 'Максимум 128 символів')
    .required('Введіть пароль'),
});

export default function RegistrationForm() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  const handleSubmit = async (values: RegisterData) => {
    try {
      const user = await register({
        ...values,
        name: values.name.trim(),
        email: values.email.trim(),
      });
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
            name="name"
            label="Ім’я та Прізвище*"
            placeholder="Ваше ім’я та прізвище"
            autoComplete="name"
          />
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
            autoComplete="new-password"
          />

          <Button type="submit" fullWidth disabled={isSubmitting}>
            {isSubmitting ? 'Реєстрація…' : 'Зареєструватись'}
          </Button>
        </Form>
      )}
    </Formik>
  );
}
