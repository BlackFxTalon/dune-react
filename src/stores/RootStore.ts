import { CardsStore } from '@/stores/CardsStore';
import { FactionsStore } from '@/stores/FactionsStore';
import { LeadersStore } from '@/stores/LeadersStore';
import { NewsStore } from '@/stores/NewsStore';
import { RatingStore } from '@/stores/RatingStore';
import { SetsStore } from '@/stores/SetsStore';
import { UIStore } from '@/stores/UIStore';

export class RootStore {
  cardsStore: CardsStore;
  leadersStore: LeadersStore;
  setsStore: SetsStore;
  ratingStore: RatingStore;
  factionsStore: FactionsStore;
  newsStore: NewsStore;
  uiStore: UIStore;

  constructor() {
    this.cardsStore = new CardsStore(this);
    this.leadersStore = new LeadersStore(this);
    this.setsStore = new SetsStore(this);
    this.ratingStore = new RatingStore(this);
    this.factionsStore = new FactionsStore(this);
    this.newsStore = new NewsStore(this);
    this.uiStore = new UIStore(this);
  }
}
