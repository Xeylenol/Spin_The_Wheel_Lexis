'use client';
/* eslint-disable react/no-unescaped-entities */

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import Image from 'next/image';

interface GameModalProps {
  isOpen: boolean;
  isWon: boolean;
  word: string;
  onPlayAgain: () => void;
  onNextRound: () => void;
}

function GameModalContent({ isOpen, isWon, word, onPlayAgain, onNextRound }: GameModalProps) {
  // Prevent scrolling when modal is open
  useEffect(() => { 
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4"
          onClick={(e) => e.target === e.currentTarget && onPlayAgain()}
        >
          <motion.div
            initial={{ scale: 0.5, rotateX: -90 }}
            animate={{ scale: 1, rotateX: 0 }}
            exit={{ scale: 0.5, rotateX: 90 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className={`
              max-w-2xl w-full p-8 md:p-12 rounded-2xl shadow-2xl text-center
              ${isWon ? 'bg-green-600' : 'bg-red-600'}
            `}
          >
            <motion.h2
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold text-white mb-6"
            >
              {isWon ? '🎉 You Won! 🎉' : '😢 You Lost 😢'}
            </motion.h2>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mb-8"
            >
              <p className="text-2xl text-white mb-4">The answer was:</p>
              <p className="text-3xl md:text-4xl font-bold text-white break-words">
                {word}
              </p>
            </motion.div>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col gap-4"
            >
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onNextRound}
                  className="px-8 py-4 text-2xl font-bold bg-white text-black rounded-lg shadow-lg hover:bg-gray-200 transition-colors"
                >
                  Same Mode, Next Round
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    onPlayAgain();
                    window.location.href = '/admin';
                  }}
                  className="px-8 py-4 text-2xl font-bold bg-black text-white rounded-lg shadow-lg hover:bg-gray-800 transition-colors"
                >
                  New Game
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onPlayAgain}
                  className="px-8 py-4 text-2xl font-bold bg-gray-700 text-white rounded-lg shadow-lg hover:bg-gray-600 transition-colors"
                >
                  Idle
                </motion.button>

              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function GameModal(props: GameModalProps) {
  return <GameModalContent {...props} />;
}
