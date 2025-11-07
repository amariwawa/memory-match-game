import React from 'react';
import { ResetButtonProps } from '../types/game.types';

const ResetButton: React.FC<ResetButtonProps> = ({ onReset, isGameCompleted }) => {
  const getButtonClasses = (): string => {
    const baseClasses = 'px-6 py-3 rounded-lg font-semibold text-white transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-opacity-50';
    
    if (isGameCompleted) {
      return `${baseClasses} bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-400 hover:to-blue-400 focus:ring-green-300 shadow-lg`;
    }
    
    return `${baseClasses} bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 focus:ring-purple-300 shadow-md`;
  };

  const getButtonText = (): string => {
    return isGameCompleted ? 'Play Again' : 'New Game';
  };

  const getButtonIcon = (): string => {
    return '';
  };

  return (
    <button
      onClick={onReset}
      className="px-8 py-3 bg-gradient-to-r from-blue-900 to-black text-white font-bold rounded-xl shadow-lg hover:from-blue-800 hover:to-gray-900 transform hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-400 border border-blue-300"
    >
      Reset Game
    </button>
  );
};

export default ResetButton;