import React from 'react';
import { CardProps } from '../types/game.types';

const Card: React.FC<CardProps> = ({ card, onCardClick, isDisabled }) => {
  const handleClick = () => {
    if (!isDisabled && !card.isFlipped && !card.isMatched) {
      onCardClick(card.id);
    }
  };

  const getCardClasses = (): string => {
    const baseClasses = 'relative w-full h-full rounded-lg cursor-pointer transition-all duration-300 transform hover:scale-105';
    
    if (card.isMatched) {
      return `${baseClasses} bg-gradient-to-br from-white to-blue-50 text-blue-900 ring-4 ring-blue-300 shadow-2xl scale-105`;
    }
    
    if (card.isFlipped) {
      return `${baseClasses} bg-gradient-to-br from-white to-blue-50 text-blue-900 shadow-lg`;
    }
    
    return `${baseClasses} bg-gradient-to-br from-blue-900 to-black hover:from-blue-800 hover:to-gray-900 shadow-md`;
  };

  const getSymbolClasses = (): string => {
    if (card.isMatched) {
      return 'text-blue-900 text-4xl md:text-5xl animate-pulse font-light italic';
    }
    
    if (card.isFlipped) {
      return 'text-blue-900 text-4xl md:text-5xl font-light italic';
    }
    
    return 'text-white text-2xl md:text-3xl';
  };

  return (
    <div className="aspect-square">
      <div
        className={getCardClasses()}
        onClick={handleClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
          }
        }}
        aria-label={`Memory card ${card.isFlipped || card.isMatched ? 'revealed' : 'hidden'}`}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          {card.isFlipped || card.isMatched ? (
            <span className={getSymbolClasses()} role="img" aria-label="Card symbol">
              {card.symbol}
            </span>
          ) : (
            <div className="text-gray-300 text-center">
              <span className="text-4xl md:text-5xl font-light">?</span>
            </div>
          )}
        </div>
        
        {/* Visual feedback for matched cards */}
        {card.isMatched && (
          <div className="absolute inset-0 bg-green-400 bg-opacity-30 rounded-lg animate-ping" />
        )}
        
        {/* Subtle animation for flipped cards */}
        {card.isFlipped && !card.isMatched && (
          <div className="absolute inset-0 bg-blue-400 bg-opacity-20 rounded-lg" />
        )}
      </div>
    </div>
  );
};

export default Card;