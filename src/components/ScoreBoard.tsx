import React from 'react';
import { ScoreBoardProps } from '../types/game.types';
import { formatTime } from '../utils/gameHelpers';

const ScoreBoard: React.FC<ScoreBoardProps> = ({ 
  moves, 
  elapsedTime, 
  matchedPairs, 
  totalPairs 
}) => {
  const progressPercentage = (matchedPairs / totalPairs) * 100;

  return (
    <div className="w-full max-w-4xl mx-auto mb-6">
      <div className="bg-white bg-opacity-95 backdrop-blur-lg rounded-2xl p-6 mb-8 border border-blue-300 shadow-xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Moves Counter */}
          <div className="bg-gradient-to-br from-blue-900 to-black rounded-lg p-4 text-center border border-blue-300">
            <div className="text-sm text-blue-200 opacity-90">Moves</div>
            <div className="text-2xl font-bold text-white">{moves}</div>
          </div>

          {/* Matched Pairs */}
          <div className="bg-gradient-to-br from-blue-900 to-black rounded-lg p-4 text-center border border-blue-300">
              <div className="text-sm text-blue-200 opacity-90">Pairs</div>
              <div className="text-2xl font-bold text-white">{matchedPairs}/{totalPairs}</div>
            </div>

          {/* Matched Pairs */}
          <div className="bg-gradient-to-br from-blue-900 to-black rounded-lg p-4 text-center border border-blue-300">
              <div className="text-sm text-blue-200 opacity-90">Time</div>
              <div className="text-2xl font-bold text-white">{formatTime(elapsedTime)}</div>
            </div>

          {/* Progress Bar */}
          <div className="col-span-2 md:col-span-1">
            <div className="text-center mb-2">
              <div className="text-xs md:text-sm text-blue-900 uppercase tracking-wide font-semibold">
                Progress
              </div>
            </div>
            <div className="w-full bg-blue-100 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-blue-600 to-blue-800 h-3 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <div className="text-xs text-blue-700 mt-1 text-center">
              {Math.round(progressPercentage)}% Complete
            </div>
          </div>
        </div>

        {/* Motivational Messages */}
        <div className="mt-4 text-center">
          {progressPercentage > 0 && progressPercentage < 100 && (
            <p className="text-blue-600 text-sm font-medium">
              Keep going! You're doing great!
            </p>
          )}
          {progressPercentage === 100 && (
            <p className="text-green-600 text-sm font-bold animate-bounce">
              Congratulations! You've matched all pairs!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScoreBoard;