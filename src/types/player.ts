import type { PlayerStats } from "./player-stats";

export interface Player {
  id: number;
  name: string;
  stats: PlayerStats;
  coins: number;
}
