export const ROUTES = {
  HOME: '/',

  STORIES: '/stories',
  NEW_STORY: '/stories/new',
  STORY: (storyId: string) => `/stories/${storyId}`,

  TRAVELLERS: '/travellers',
  TRAVELLER: (travellerId: string) => `/travellers/${travellerId}`,

  PROFILE: '/profile',
  PROFILE_SAVED: '/profile/saved',
  PROFILE_OWN: '/profile/own',
  PROFILE_EDIT: '/profile/edit',

  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
} as const;
