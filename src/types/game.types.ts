export interface CardData {
  id: string;
  symbol: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameState {
  cards: CardData[];
  flippedCards: string[];
  matchedPairs: number;
  moves: number;
  gameStarted: boolean;
  gameCompleted: boolean;
  startTime: number | null;
  elapsedTime: number;
}

export interface GameActions {
  flipCard: (cardId: string) => void;
  resetGame: () => void;
}

export interface CardProps {
  card: CardData;
  onCardClick: (cardId: string) => void;
  isDisabled: boolean;
}

export interface GameBoardProps {
  cards: CardData[];
  onCardClick: (cardId: string) => void;
  flippedCards: string[];
  isGameDisabled: boolean;
  moves: number;
}

export interface ScoreBoardProps {
  moves: number;
  elapsedTime: number;
  matchedPairs: number;
  totalPairs: number;
}

export interface TimerProps {
  elapsedTime: number;
  isRunning: boolean;
}

export interface ResetButtonProps {
  onReset: () => void;
  isGameCompleted: boolean;
}

export type GameDifficulty = 'easy' | 'medium' | 'hard';

export interface GameSettings {
  difficulty: GameDifficulty;
  gridSize: number;
  totalPairs: number;
}