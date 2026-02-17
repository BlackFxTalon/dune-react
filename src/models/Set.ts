import type { ICard } from '@/models/Card';
import type { SetType } from '@/models/enums';

export interface ISet {
  id: number;
  name: SetType;
  nameEn: string;
  description: string;
  releaseYear: number;
  cardCount: number;
  coverImageUrl: string;
  leaderImageUrl: string;
  cards: ICard[];
  isOfficial: boolean;
}

export interface ISetSeed {
  id: number;
  name: SetType;
  nameEn: string;
  description: string;
  releaseYear: number;
  coverImageUrl: string;
  leaderImageUrl: string;
  isOfficial: boolean;
}
