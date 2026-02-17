import type { FactionType, SetType } from '@/models/enums';

export interface ILeader {
  id: number;
  name: string;
  nameEn: string;
  faction: FactionType;
  ability: string;
  sigilAbility: string;
  set: SetType;
  imageUrl: string;
  description: string;
}
