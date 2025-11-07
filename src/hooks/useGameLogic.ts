import { useState, useEffect, useCallback } from 'react';
import { GameState } from '../types/game.types';
import { generateCards, checkGameCompletion } from '../utils/gameHelpers';

const INITIAL_GAME_STATE: GameState = {
  cards: [],
  flippedCards: [],
  matchedPairs: 0,
  moves: 0,
  gameStarted: false,
  gameCompleted: false,
  startTime: null,
  elapsedTime: 0,
};

export const useGameLogic = (totalPairs: number = 8) => {
  const [gameState, setGameState] = useState<GameState>(INITIAL_GAME_STATE);

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (gameState.gameStarted && !gameState.gameCompleted) {
      interval = setInterval(() => {
        setGameState(prev => ({
          ...prev,
          elapsedTime: prev.startTime ? Math.floor((Date.now() - prev.startTime) / 1000) : 0,
        }));
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [gameState.gameStarted, gameState.gameCompleted]);

  // Initialize game
  const initializeGame = useCallback(() => {
    const cards = generateCards(totalPairs);
    setGameState({
      ...INITIAL_GAME_STATE,
      cards,
    });
  }, [totalPairs]);

  // Reset game
  const resetGame = useCallback(() => {
    initializeGame();
  }, [initializeGame]);

  // Flip card logic
  const flipCard = useCallback((cardId: string) => {
    setGameState(prev => {
      const card = prev.cards.find(c => c.id === cardId);
      
      // Don't flip if card is already flipped, matched, or game is completed
      if (!card || card.isFlipped || card.isMatched || prev.gameCompleted) {
        return prev;
      }

      // Start the game on first card flip
      const shouldStartGame = !prev.gameStarted;
      const startTime = shouldStartGame ? Date.now() : prev.startTime;

      // Update the specific card to be flipped
      const updatedCards = prev.cards.map(c => 
        c.id === cardId ? { ...c, isFlipped: true } : c
      );

      const newFlippedCards = [...prev.flippedCards, cardId];

      // If this is the second card being flipped, check for match
      if (newFlippedCards.length === 2) {
        const [firstCardId, secondCardId] = newFlippedCards;
        const firstCard = prev.cards.find(c => c.id === firstCardId);
        const secondCard = updatedCards.find(c => c.id === secondCardId);

        if (firstCard && secondCard && firstCard.symbol === secondCard.symbol) {
          // Match found
          setTimeout(() => {
            setGameState(current => {
              const matchedCards = current.cards.map(c => 
                (c.id === firstCardId || c.id === secondCardId) 
                  ? { ...c, isMatched: true } 
                  : c
              );
              
              const newMatchedPairs = current.matchedPairs + 1;
              const isGameCompleted = checkGameCompletion(matchedCards);

              return {
                ...current,
                cards: matchedCards,
                flippedCards: [],
                matchedPairs: newMatchedPairs,
                gameCompleted: isGameCompleted,
              };
            });
          }, 1000);

          return {
            ...prev,
            cards: updatedCards,
            flippedCards: newFlippedCards,
            moves: prev.moves + 1,
            gameStarted: true,
            startTime,
          };
        } else {
          // No match - flip cards back after delay
          setTimeout(() => {
            setGameState(current => ({
              ...current,
              cards: current.cards.map(c => 
                (c.id === firstCardId || c.id === secondCardId) 
                  ? { ...c, isFlipped: false } 
                  : c
              ),
              flippedCards: [],
            }));
          }, 1500);

          return {
            ...prev,
            cards: updatedCards,
            flippedCards: newFlippedCards,
            moves: prev.moves + 1,
            gameStarted: true,
            startTime,
          };
        }
      }

      // First card flip or invalid flip
      return {
        ...prev,
        cards: updatedCards,
        flippedCards: newFlippedCards,
        gameStarted: shouldStartGame,
        startTime,
      };
    });
  }, []);

  // Initialize game on mount
  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  return {
    gameState,
    flipCard,
    resetGame,
  };
};