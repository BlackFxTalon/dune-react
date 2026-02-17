import { makeAutoObservable } from 'mobx';
import factionsData from '@/data/factions.json';
import type { IFaction, IFactionSeed } from '@/models/Faction';
import type { RootStore } from '@/stores/RootStore';

export class FactionsStore {
  factionSeeds: IFactionSeed[] = factionsData as IFactionSeed[];
  expandedFactionId: number | null = null;

  private readonly rootStore: RootStore;

  constructor(rootStore: RootStore) {
    this.rootStore = rootStore;
    makeAutoObservable(this);
  }

  get factions(): IFaction[] {
    return this.factionSeeds.map((seed) => {
      const leaders = this.rootStore.leadersStore.leaders.filter(
        (leader) => leader.faction === seed.name,
      );
      const relatedCards = this.rootStore.cardsStore.cards
        .filter((card) => card.factions.includes(seed.name))
        .slice(0, 8);

      return {
        ...seed,
        leaders,
        relatedCards,
      };
    });
  }

  toggleExpanded(id: number): void {
    this.expandedFactionId = this.expandedFactionId === id ? null : id;
  }
}

