import React from 'react';
import { GameBoardProps } from '../types/game.types';
import Card from './Card';
import { getGridClassName } from '../utils/gameHelpers';

const GameBoard: React.FC<GameBoardProps> = ({ 
  cards, 
  onCardClick, 
  flippedCards, 
  isGameDisabled,
  moves 
}) => {
  const gridSize = Math.sqrt(cards.length);
  const gridClassName = getGridClassName(gridSize);

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white bg-opacity-95 backdrop-blur-lg rounded-2xl p-6 border border-blue-300 shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-blue-900 font-['Playfair_Display']">Game Board</h2>
          <div className="text-blue-900">
            <span className="text-lg font-semibold">Moves: </span>
            <span className="text-xl font-bold text-blue-800">{moves}</span>
          </div>
        </div>
        
        <div 
          className={`grid ${gridClassName} gap-3 md:gap-4 p-4 bg-white bg-opacity-50 rounded-xl shadow-lg backdrop-blur-sm`}
          role="grid"
          aria-label="Memory game board"
        >
          {cards.map((card, index) => (
            <div 
              key={card.id} 
              className="aspect-square"
              role="gridcell"
              aria-label={`Card ${index + 1}`}
            >
              <Card
                card={card}
                onCardClick={onCardClick}
                isDisabled={isGameDisabled || flippedCards.length >= 2}
              />
            </div>
          ))}
        </div>
        
        {/* Game completion overlay */}
        {isGameDisabled && (
          <div className="mt-4 text-center">
            <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-lg">
              <span className="text-2xl mr-2">🎉</span>
              <span className="font-semibold">Congratulations! You won!</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GameBoard;