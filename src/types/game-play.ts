import type { SessionPlayerData } from "../types/session-player";
import type { Question } from "../types/question";
import type { RoundState } from "../types/round-state";

export interface GamePlay {
  id: number;
  sessionId: number;
  players: SessionPlayerData[];
  questionsTemplate: Question[];
  questions: Question[];
  roundState: RoundState;
}
