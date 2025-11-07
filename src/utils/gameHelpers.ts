import { CardData, GameSettings } from '../types/game.types';

const CARD_SYMBOLS = [
  '🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼',
  '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔',
  '🐧', '🐦', '🐤', '🦆', '🦅', '🦉', '🦇', '🐺',
  '🐗', '🐴', '🦄', '🐝', '🐛', '🦋', '🐌', '🐞'
];

export const generateCards = (totalPairs: number): CardData[] => {
  if (totalPairs > CARD_SYMBOLS.length) {
    throw new Error(`Cannot generate ${totalPairs} pairs. Maximum supported pairs: ${CARD_SYMBOLS.length}`);
  }

  const selectedSymbols = CARD_SYMBOLS.slice(0, totalPairs);
  const cardPairs: CardData[] = [];

  selectedSymbols.forEach((symbol, index) => {
    // Create two cards for each symbol (a pair)
    cardPairs.push(
      {
        id: `card-${index * 2}`,
        symbol,
        isFlipped: false,
        isMatched: false,
      },
      {
        id: `card-${index * 2 + 1}`,
        symbol,
        isFlipped: false,
        isMatched: false,
      }
    );
  });

  return shuffleArray(cardPairs);
};

export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  return shuffled;
};

export const getGameSettings = (difficulty: 'easy' | 'medium' | 'hard'): GameSettings => {
  switch (difficulty) {
    case 'easy':
      return {
        difficulty: 'easy',
        gridSize: 4,
        totalPairs: 4, // 4x2 layout for 8 cards
      };
    case 'medium':
      return {
        difficulty: 'medium',
        gridSize: 6,
        totalPairs: 18,
      };
    case 'hard':
      return {
        difficulty: 'hard',
        gridSize: 8,
        totalPairs: 32,
      };
    default:
      return {
        difficulty: 'easy',
        gridSize: 4,
        totalPairs: 4, // 4x2 layout for 8 cards
      };
  }
};

export const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export const checkGameCompletion = (cards: CardData[]): boolean => {
  return cards.every(card => card.isMatched);
};

export const getGridClassName = (gridSize: number): string => {
  switch (gridSize) {
    case 4:
      return 'grid-cols-4 max-w-xl';
    case 6:
      return 'grid-cols-6';
    case 8:
      return 'grid-cols-8';
    default:
      return 'grid-cols-4 max-w-xl';
  }
};