export interface IPlayer {
  id: number;
  nickname: string;
  gamesPlayed: number;
  places: {
    first: number;
    second: number;
    third: number;
    fourth: number;
  };
  winRate: number;
  efficiency: number;
  mode: 'imperium' | 'uprising';
}
