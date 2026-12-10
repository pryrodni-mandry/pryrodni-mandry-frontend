import { api } from './api';
import type { User } from '@/types/user';

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export type LoginData = Omit<RegisterData, 'name'>;

export const register = async (body: RegisterData) => {
  const { data } = await api.post<User>('/auth/register', body);
  return data;
};

export const login = async (body: LoginData) => {
  const { data } = await api.post<User>('/auth/login', body);
  return data;
};

export const logout = async () => {
  await api.post('/auth/logout');
};

export const refreshSession = async () => {
  await api.post('/auth/refresh');
};

export const getMe = async () => {
  const { data } = await api.get<User>('/users/me');
  return data;
};
