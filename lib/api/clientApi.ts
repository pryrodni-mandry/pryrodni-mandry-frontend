import { api } from './api';
import type { Category } from '@/types/category';
import type { StoryWithDetails } from '@/types/story';
import type { Traveller } from '@/types/user';
import type { PaginatedResponse } from '@/types/api';

export interface PaginationParams {
  page?: number;
  perPage?: number;
}

export interface StoriesParams extends PaginationParams {
  category?: string;
  sort?: 'popular';
}

export const fetchStories = async (params: StoriesParams = {}) => {
  const { data } = await api.get<PaginatedResponse<StoryWithDetails>>(
    '/stories',
    { params },
  );
  return data;
};

export const fetchStoryById = async (storyId: string) => {
  const { data } = await api.get<StoryWithDetails>(`/stories/${storyId}`);
  return data;
};

export const createStory = async (formData: FormData) => {
  const { data } = await api.post<StoryWithDetails>('/stories', formData);
  return data;
};

export const fetchCategories = async () => {
  const { data } = await api.get<Category[]>('/categories');
  return data;
};

export const fetchTravellers = async (params: PaginationParams = {}) => {
  const { data } = await api.get<PaginatedResponse<Traveller>>('/users', {
    params,
  });
  return data;
};

export const fetchTravellerById = async (travellerId: string) => {
  const { data } = await api.get<Traveller>(`/users/${travellerId}`);
  return data;
};

export const fetchMyStories = async (params: PaginationParams = {}) => {
  const { data } = await api.get<PaginatedResponse<StoryWithDetails>>(
    '/users/me/stories',
    { params },
  );
  return data;
};

export const fetchSavedStories = async (params: PaginationParams = {}) => {
  const { data } = await api.get<PaginatedResponse<StoryWithDetails>>(
    '/users/me/saved',
    { params },
  );
  return data;
};

export const addToSaved = async (storyId: string) => {
  await api.post(`/users/me/saved/${storyId}`);
};

export const removeFromSaved = async (storyId: string) => {
  await api.delete(`/users/me/saved/${storyId}`);
};
