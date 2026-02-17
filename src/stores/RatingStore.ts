import { makeAutoObservable } from 'mobx';
import playersData from '@/data/players.json';
import type { IPlayer } from '@/models/Player';
import type { RootStore } from '@/stores/RootStore';

export type RatingSortField =
  | 'position'
  | 'nickname'
  | 'gamesPlayed'
  | 'first'
  | 'second'
  | 'third'
  | 'fourth'
  | 'winRate'
  | 'efficiency';

export class RatingStore {
  players: IPlayer[] = playersData as IPlayer[];
  selectedMode: 'imperium' | 'uprising' = 'imperium';
  sortField: RatingSortField = 'efficiency';
  sortDirection: 'asc' | 'desc' = 'desc';
  page = 1;
  pageSize = 10;

  private readonly rootStore: RootStore;

  constructor(rootStore: RootStore) {
    this.rootStore = rootStore;
    makeAutoObservable(this);
  }

  get filteredPlayers(): IPlayer[] {
    const source = this.players.filter((player) => player.mode === this.selectedMode);

    const sorted = [...source].sort((a, b) => {
      const factor = this.sortDirection === 'asc' ? 1 : -1;

      if (this.sortField === 'nickname') {
        return a.nickname.localeCompare(b.nickname, 'ru') * factor;
      }

      if (this.sortField === 'first') {
        return (a.places.first - b.places.first) * factor;
      }

      if (this.sortField === 'second') {
        return (a.places.second - b.places.second) * factor;
      }

      if (this.sortField === 'third') {
        return (a.places.third - b.places.third) * factor;
      }

      if (this.sortField === 'fourth') {
        return (a.places.fourth - b.places.fourth) * factor;
      }

      if (this.sortField === 'position') {
        return (b.efficiency - a.efficiency) * factor;
      }

      return ((a[this.sortField] as number) - (b[this.sortField] as number)) * factor;
    });

    return sorted;
  }

  get pagedPlayers(): IPlayer[] {
    const end = this.page * this.pageSize;
    return this.filteredPlayers.slice(0, end);
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredPlayers.length / this.pageSize));
  }

  get stats(): { totalGames: number; avgPlayers: number; avgWinRate: number } {
    const selected = this.players.filter((player) => player.mode === this.selectedMode);
    const totalGames = selected.reduce((acc, player) => acc + player.gamesPlayed, 0);
    const avgPlayers = selected.length === 0 ? 0 : totalGames / selected.length;
    const avgWinRate =
      selected.length === 0
        ? 0
        : selected.reduce((acc, player) => acc + player.winRate, 0) / selected.length;

    return {
      totalGames,
      avgPlayers: Number(avgPlayers.toFixed(1)),
      avgWinRate: Number(avgWinRate.toFixed(1)),
    };
  }

  setMode(mode: 'imperium' | 'uprising'): void {
    this.selectedMode = mode;
    this.page = 1;
  }

  setSorting(field: RatingSortField): void {
    if (this.sortField === field) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
      return;
    }

    this.sortField = field;
    this.sortDirection = field === 'nickname' ? 'asc' : 'desc';
  }

  loadMore(): void {
    if (this.page < this.totalPages) {
      this.page += 1;
    }
  }
}


