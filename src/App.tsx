import React from 'react';
import { useGameLogic } from './hooks/useGameLogic';
import GameBoard from './components/GameBoard';
import ScoreBoard from './components/ScoreBoard';
import ResetButton from './components/ResetButton';

const App: React.FC = () => {
  const { gameState, flipCard, resetGame } = useGameLogic(4); // 8 pairs for 4x4 grid

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-6xl md:text-8xl font-light text-white mb-4 drop-shadow-lg font-['Playfair_Display'] italic">
            Memory Match
          </h1>
        </div>

        {/* Score Board */}
        <ScoreBoard
          moves={gameState.moves}
          elapsedTime={gameState.elapsedTime}
          matchedPairs={gameState.matchedPairs}
          totalPairs={8}
        />

        {/* Game Board */}
        <div className="mb-8">
          <GameBoard
            cards={gameState.cards}
            onCardClick={flipCard}
            flippedCards={gameState.flippedCards}
            isGameDisabled={gameState.gameCompleted}
            moves={gameState.moves}
          />
        </div>

        {/* Controls */}
        <div className="text-center">
          <ResetButton
            onReset={resetGame}
            isGameCompleted={gameState.gameCompleted}
          />
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-white opacity-75">
          <p className="text-sm">
            Built with React & TypeScript • 
            <span className="ml-1">Flip cards to find matching pairs</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;