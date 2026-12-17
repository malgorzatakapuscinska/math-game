import type { SessionPlayerData } from "./session-player-data";

export interface GameSession {
  id: number;
  players: SessionPlayerData[];
}
