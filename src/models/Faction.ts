import type { ICard } from '@/models/Card';
import type { ILeader } from '@/models/Leader';
import type { FactionType } from '@/models/enums';

export interface IFaction {
  id: number;
  name: FactionType;
  nameEn: string;
  color: string;
  iconUrl: string;
  description: string;
  leaders: ILeader[];
  relatedCards: ICard[];
}

export interface IFactionSeed {
  id: number;
  name: FactionType;
  nameEn: string;
  color: string;
  iconUrl: string;
  description: string;
}
