import { makeAutoObservable } from 'mobx';
import leadersData from '@/data/leaders.json';
import type { ILeader } from '@/models/Leader';
import type { FactionType } from '@/models/enums';
import type { RootStore } from '@/stores/RootStore';

export class LeadersStore {
  leaders: ILeader[] = leadersData as ILeader[];
  selectedFactions: FactionType[] = [];

  private readonly rootStore: RootStore;

  constructor(rootStore: RootStore) {
    this.rootStore = rootStore;
    makeAutoObservable(this);
  }

  get filteredLeaders(): ILeader[] {
    if (this.selectedFactions.length === 0) {
      return this.leaders;
    }

    return this.leaders.filter((leader) => this.selectedFactions.includes(leader.faction));
  }

  toggleFaction(faction: FactionType): void {
    this.selectedFactions = this.selectedFactions.includes(faction)
      ? this.selectedFactions.filter((item) => item !== faction)
      : [...this.selectedFactions, faction];
  }

  resetFilters(): void {
    this.selectedFactions = [];
  }
}


