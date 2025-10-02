import { Vote } from './Vote';

export interface Idea {
  id: number;
  title: string;
  description?: string | undefined;
  votes?: Vote[];
  createdAt: string;
  updatedAt: string;
}
