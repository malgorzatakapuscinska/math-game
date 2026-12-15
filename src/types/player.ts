import type { PlayerStats } from "./player-stats";

export interface Player {
  id: number;
  name: string;
  stats: PlayerStats;
  // hp: number;
  // power: number;
  // wins: number;
}
