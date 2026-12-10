import type { Category } from './category';
import type { Traveller } from './user';

export interface Story {
  _id: string;
  img: string;
  title: string;
  article: string;
  category: string;
  rate: number;
  ownerId: string;
  date: string;
}

export interface StoryWithDetails extends Omit<Story, 'category' | 'ownerId'> {
  category: Category;
  ownerId: Traveller;
}
