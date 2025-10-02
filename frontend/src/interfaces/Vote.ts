import { Idea } from './Idea';

export interface Vote {
  id: number;
  idea?: Idea;
  ideaId: number;
  ipAddress: string;
  createdAt: string;
  updatedAt: string;
}
