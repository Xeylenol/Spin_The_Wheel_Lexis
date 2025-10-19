'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '@/context/GameContext';
import HangmanDrawing from '@/components/HangmanDrawing';
import WordDisplay from '@/components/WordDisplay';
import LetterButtons from '@/components/LetterButtons';
import Timer from '@/components/Timer';
import Header from '@/components/Header';
import GameModal from '@/components/GameModal';
import { MAX_WRONG_GUESSES } from '@/utils/constants';
import { GAME_DURATION } from '@/utils/constants';

export default function GamePage() {
  const {
    currentWord,
    gameMode,
    guessedLetters,
    wrongGuesses,
    timeRemaining,
    isWon,
    isLost,
    isPlaying,
    guessLetter,
    resetGame,
    nextRound,
  } = useGame();

  // Handle keyboard input
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (!isPlaying || isWon || isLost) return;
      
      const key = event.key.toUpperCase();
      if (key.length === 1 && key >= 'A' && key <= 'Z') {
        guessLetter(key);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isPlaying, isWon, isLost, guessLetter]);

  const handleBackToIdle = () => {
    resetGame();
  };

  // Show idle screen when no game is active
  if (!gameMode || (!isPlaying && !isWon && !isLost)) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-4">
              Hangman
            </h1>
          </motion.div>

          {/* Game Rules */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="bg-gray-800 bg-opacity-50 rounded-xl p-8 max-w-3xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-white mb-6 text-center">
              How to Play
            </h2>
            <ul className="text-xl text-gray-300 space-y-3">
              <li className="flex items-start">
                <span>You have <strong className="text-white">{GAME_DURATION} seconds</strong> to guess the phrase</span>
              </li>
              <li className="flex items-start">
                <span>You can make up to <strong className="text-white">{MAX_WRONG_GUESSES} wrong guesses</strong></span>
              </li>
              <li className="flex items-start">
                <span>Click letters or use your <strong className="text-white">keyboard</strong> to guess</span>
              </li>
              <li className="flex items-start">
                <span>Spaces and punctuation are automatically revealed</span>
              </li>
              <li className="flex items-start">
                <span>Win by guessing all letters before time runs out!</span>
              </li>
            </ul>
          </motion.div>

          {/* Start Game Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex justify-center mt-12"
          >
            <motion.a
              href="/admin"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-6 text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl shadow-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
            >
              Start Game 
            </motion.a>
          </motion.div>
        </div>
      </main>
    );
  }

  // Show game screen when playing
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header with Timer */}
        <div className="flex justify-between items-center mb-8">
          <Header />
          <Timer timeRemaining={timeRemaining} />
        </div>

        {/* Game Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {/* Hangman Drawing */}
          <div className="flex items-center justify-center">
            <HangmanDrawing wrongGuesses={wrongGuesses} />
          </div>

          {/* Word Display */}
          <div className="flex items-center justify-center">
            <WordDisplay word={currentWord} guessedLetters={guessedLetters} />
          </div>
        </div>

        {/* Letter Buttons */}
        <div className="mt-12">
          <LetterButtons
            guessedLetters={guessedLetters}
            onGuess={guessLetter}
            disabled={!isPlaying || isWon || isLost}
          />
        </div>

        {/* Game Status Info */}
        <div className="mt-8 text-center">
          <p className="text-xl text-white">
            Wrong Guesses: {wrongGuesses} / {MAX_WRONG_GUESSES}
          </p>
          <p className="text-lg text-gray-400 mt-2">
            Mode: {gameMode === 'idiom' ? 'Idioms' : gameMode === 'book' ? 'Book Opening Lines' : 'Famous Quotes'}
          </p>
        </div>
      </div>

      {/* Win/Loss Modal - Admin controls what happens next */}
      <GameModal
        isOpen={isWon || isLost}
        isWon={isWon}
        word={currentWord}
        onPlayAgain={handleBackToIdle}
        onNextRound={nextRound}
      />
    </main>
  );
}
