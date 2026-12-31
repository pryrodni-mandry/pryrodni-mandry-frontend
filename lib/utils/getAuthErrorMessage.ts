import { isAxiosError } from 'axios';

export const getAuthErrorMessage = (error: unknown) => {
  if (isAxiosError(error)) {
    switch (error.response?.status) {
      case 401:
        return 'Невірна пошта або пароль';
      case 409:
        return 'Користувач з такою поштою вже існує';
      case 400:
        return 'Перевірте правильність заповнення полів';
    }
  }

  return 'Щось пішло не так. Спробуйте ще раз';
};
