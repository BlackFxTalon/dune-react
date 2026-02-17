import { makeAutoObservable } from 'mobx';
import cardsData from '@/data/cards.json';
import type { ICard } from '@/models/Card';
import type {
  CellType,
  FactionType,
  PropertyType,
  SetType,
} from '@/models/enums';
import type { RootStore } from '@/stores/RootStore';

type FilterType = 'set' | 'faction' | 'cell' | 'property';

type SortField = 'name' | 'cost';
type SortDirection = 'asc' | 'desc';

export class CardsStore {
  cards: ICard[] = cardsData as ICard[];
  selectedSets: SetType[] = [];
  selectedFactions: FactionType[] = [];
  selectedCells: CellType[] = [];
  selectedProperties: PropertyType[] = [];
  sortField: SortField = 'name';
  sortDirection: SortDirection = 'asc';
  searchQuery = '';

  private readonly rootStore: RootStore;

  constructor(rootStore: RootStore) {
    this.rootStore = rootStore;
    makeAutoObservable(this);
  }

  get filteredCards(): ICard[] {
    const normalizedQuery = this.searchQuery.trim().toLowerCase();

    const filtered = this.cards.filter((card) => {
      const bySet = this.selectedSets.length === 0 || this.selectedSets.includes(card.set);
      const byFaction =
        this.selectedFactions.length === 0 ||
        this.selectedFactions.some((faction) => card.factions.includes(faction));
      const byCell =
        this.selectedCells.length === 0 ||
        this.selectedCells.some((cell) => card.cells.includes(cell));
      const byProperties =
        this.selectedProperties.length === 0 ||
        this.selectedProperties.every((property) => card.properties.includes(property));
      const bySearch =
        normalizedQuery.length === 0 ||
        card.name.toLowerCase().includes(normalizedQuery) ||
        card.nameEn.toLowerCase().includes(normalizedQuery);

      return bySet && byFaction && byCell && byProperties && bySearch;
    });

    return filtered.sort((a, b) => {
      if (this.sortField === 'cost') {
        return this.sortDirection === 'asc' ? a.cost - b.cost : b.cost - a.cost;
      }

      const compare = a.name.localeCompare(b.name, 'ru');
      return this.sortDirection === 'asc' ? compare : -compare;
    });
  }

  setFilter(type: FilterType, value: SetType | FactionType | CellType | PropertyType): void {
    const toggle = <T extends string>(bucket: T[], currentValue: T): T[] =>
      bucket.includes(currentValue)
        ? bucket.filter((item) => item !== currentValue)
        : [...bucket, currentValue];

    if (type === 'set') {
      this.selectedSets = toggle(this.selectedSets, value as SetType);
      return;
    }

    if (type === 'faction') {
      this.selectedFactions = toggle(this.selectedFactions, value as FactionType);
      return;
    }

    if (type === 'cell') {
      this.selectedCells = toggle(this.selectedCells, value as CellType);
      return;
    }

    this.selectedProperties = toggle(this.selectedProperties, value as PropertyType);
  }

  setSearchQuery(query: string): void {
    this.searchQuery = query;
  }

  resetFilters(): void {
    this.selectedSets = [];
    this.selectedFactions = [];
    this.selectedCells = [];
    this.selectedProperties = [];
    this.searchQuery = '';
    this.sortField = 'name';
    this.sortDirection = 'asc';
  }

  setSorting(field: SortField, direction: SortDirection): void {
    this.sortField = field;
    this.sortDirection = direction;
  }

  hydrateFromSearchParams(params: URLSearchParams): void {
    const parseList = <T extends string>(key: string): T[] => {
      const value = params.get(key);
      return value ? (value.split(',').filter(Boolean) as T[]) : [];
    };

    this.selectedSets = parseList<SetType>('sets');
    this.selectedFactions = parseList<FactionType>('factions');
    this.selectedCells = parseList<CellType>('cells');
    this.selectedProperties = parseList<PropertyType>('properties');
    this.searchQuery = params.get('q') ?? '';

    const field = params.get('sortField');
    const direction = params.get('sortDirection');

    if (field === 'name' || field === 'cost') {
      this.sortField = field;
    }

    if (direction === 'asc' || direction === 'desc') {
      this.sortDirection = direction;
    }
  }

  get searchParams(): URLSearchParams {
    const params = new URLSearchParams();

    if (this.selectedSets.length) {
      params.set('sets', this.selectedSets.join(','));
    }

    if (this.selectedFactions.length) {
      params.set('factions', this.selectedFactions.join(','));
    }

    if (this.selectedCells.length) {
      params.set('cells', this.selectedCells.join(','));
    }

    if (this.selectedProperties.length) {
      params.set('properties', this.selectedProperties.join(','));
    }

    if (this.searchQuery.trim()) {
      params.set('q', this.searchQuery.trim());
    }

    if (this.sortField !== 'name') {
      params.set('sortField', this.sortField);
    }

    if (this.sortDirection !== 'asc') {
      params.set('sortDirection', this.sortDirection);
    }

    return params;
  }
}

