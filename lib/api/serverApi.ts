import { cookies } from 'next/headers';
import { backendApi } from './api';
import type { Category } from '@/types/category';
import type { StoryWithDetails } from '@/types/story';
import type { Traveller, User } from '@/types/user';
import type { PaginatedResponse } from '@/types/api';
import type { StoriesParams } from './clientApi';

const withCookies = async () => {
  const cookieStore = await cookies();
  return { headers: { Cookie: cookieStore.toString() } };
};

export const fetchStoriesServer = async (params: StoriesParams = {}) => {
  const { data } = await backendApi.get<PaginatedResponse<StoryWithDetails>>(
    '/stories',
    { params, ...(await withCookies()) },
  );
  return data;
};

export const fetchStoryByIdServer = async (storyId: string) => {
  const { data } = await backendApi.get<StoryWithDetails>(
    `/stories/${storyId}`,
    await withCookies(),
  );
  return data;
};

export const fetchCategoriesServer = async () => {
  const { data } = await backendApi.get<Category[]>('/categories');
  return data;
};

export const fetchTravellerByIdServer = async (travellerId: string) => {
  const { data } = await backendApi.get<Traveller>(
    `/users/${travellerId}`,
    await withCookies(),
  );
  return data;
};

export const getMeServer = async () => {
  const { data } = await backendApi.get<User>('/users/me', await withCookies());
  return data;
};
