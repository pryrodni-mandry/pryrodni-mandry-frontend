export interface User {
  _id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  articlesAmount: number;
  savedArticles: string[];
}

export type Traveller = Pick<
  User,
  '_id' | 'name' | 'avatarUrl' | 'articlesAmount'
>;
