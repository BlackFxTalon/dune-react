import { makeAutoObservable } from 'mobx';
import setsData from '@/data/sets.json';
import type { ISet, ISetSeed } from '@/models/Set';
import type { SetType } from '@/models/enums';
import type { RootStore } from '@/stores/RootStore';

export class SetsStore {
  setSeeds: ISetSeed[] = setsData as ISetSeed[];
  selectedSet: SetType = 'Дюна Империя';

  private readonly rootStore: RootStore;

  constructor(rootStore: RootStore) {
    this.rootStore = rootStore;
    makeAutoObservable(this);
  }

  get sets(): ISet[] {
    return this.setSeeds.map((seed) => {
      const cards = this.rootStore.cardsStore.cards.filter((card) => card.set === seed.name);

      return {
        ...seed,
        cards,
        cardCount: cards.length,
      };
    });
  }

  get currentSet(): ISet | undefined {
    return this.sets.find((setItem) => setItem.name === this.selectedSet);
  }

  setSelectedSet(value: SetType): void {
    this.selectedSet = value;
  }
}


