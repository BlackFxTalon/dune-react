import type { CellType, FactionType, PropertyType, SetType } from '@/models/enums';

export interface ICard {
  id: number;
  name: string;
  nameEn: string;
  cost: number;
  set: SetType;
  factions: FactionType[];
  cells: CellType[];
  properties: PropertyType[];
  imageUrl: string;
  isOfficial: boolean;
}
