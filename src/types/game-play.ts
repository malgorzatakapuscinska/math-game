import type { GamePlayPlayerData } from "./game-play-player-data";
import type { Question } from "../types/question";
import type { RoundState } from "../types/round-state";

export interface GamePlay {
  id: number;
  sessionId: number;
  players: GamePlayPlayerData[];
  questionsTemplate: Question[];
  questions: Question[];
  roundState: RoundState;
}
