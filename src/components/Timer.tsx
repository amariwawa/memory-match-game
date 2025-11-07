import React from 'react';
import { TimerProps } from '../types/game.types';
import { formatTime } from '../utils/gameHelpers';

const Timer: React.FC<TimerProps> = ({ elapsedTime, isRunning }) => {
  const getTimerClasses = (): string => {
    const baseClasses = 'inline-flex items-center px-3 py-2 rounded-lg font-mono text-lg font-bold';
    
    if (!isRunning) {
      return `${baseClasses} bg-gray-100 text-gray-500`;
    }
    
    if (elapsedTime < 60) {
      return `${baseClasses} bg-green-100 text-green-700`;
    } else if (elapsedTime < 120) {
      return `${baseClasses} bg-yellow-100 text-yellow-700`;
    } else {
      return `${baseClasses} bg-red-100 text-red-700 animate-pulse`;
    }
  };

  const getTimeIcon = (): string => {
    if (!isRunning) {
      return '⏸️';
    }
    
    if (elapsedTime < 60) {
      return '⚡';
    } else if (elapsedTime < 120) {
      return '⏰';
    } else {
      return '🚨';
    }
  };

  return (
    <div className="text-center">
      <div className="text-sm text-blue-200 uppercase tracking-wide mb-1">Time</div>
      <div className="text-2xl md:text-3xl font-bold text-white">{formatTime(elapsedTime)}</div>
    </div>
  );
};

export default Timer;