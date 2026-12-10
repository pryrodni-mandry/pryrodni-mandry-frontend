import axios from 'axios';

export const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
});

export const backendApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});
