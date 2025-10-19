'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useGame } from '@/context/GameContext';
import { GameMode } from '@/utils/types';
import { getRemainingWordsCount } from '@/utils/gameLogic';

export default function AdminPage() {
  const router = useRouter();
  const { selectMode, usedWords } = useGame();

  const handleModeSelect = (mode: GameMode) => {
    selectMode(mode);
    router.push('/');
  };

  const modes = [
    {
      id: 'idiom' as GameMode,
      title: 'Idioms',
      example: 'A BIRD IN THE HAND IS WORTH TWO IN THE BUSH',
      description: 'Classic idioms and expressions',
      color: 'from-blue-600 to-blue-800',
      emoji: '💬',
    },
    {
      id: 'book' as GameMode,
      title: 'Book Opening Lines',
      example: 'IT WAS THE BEST OF TIMES, IT WAS THE WORST OF TIMES',
      description: 'Famous first lines from classic literature',
      color: 'from-purple-600 to-purple-800',
      emoji: '📚',
    },
    {
      id: 'quote' as GameMode,
      title: 'Famous Quotes',
      example: 'TO BE OR NOT TO BE, THAT IS THE QUESTION',
      description: 'Inspirational and famous quotes',
      color: 'from-green-600 to-green-800',
      emoji: '💭',
    },
  ];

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
          <p className="text-2xl md:text-3xl text-gray-300">
            Choose Your Game Mode
          </p>
        </motion.div>

        {/* Mode Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {modes.map((mode, index) => {
            const remaining = getRemainingWordsCount(mode.id, usedWords[mode.id]);
            
            return (
              <motion.div
                key={mode.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -10 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleModeSelect(mode.id)}
                className={`
                  bg-gradient-to-br ${mode.color}
                  rounded-2xl p-8 cursor-pointer
                  shadow-2xl hover:shadow-3xl
                  transition-all duration-300
                  border-4 border-white border-opacity-20
                `}
              >
                <div className="text-6xl mb-4 text-center">
                  {mode.emoji}
                </div>
                
                <h3 className="text-3xl font-bold text-white mb-3 text-center">
                  {mode.title}
                </h3>
                
                <p className="text-lg text-white text-opacity-90 mb-4 text-center">
                  {mode.description}
                </p>
                
                <div className="bg-black bg-opacity-30 rounded-lg p-4 mb-4">
                  <p className="text-sm text-white text-center italic">
                    &ldquo;{mode.example}&rdquo;
                  </p>
                </div>
                
                <div className="text-center">
                  <span className="inline-block bg-white bg-opacity-20 rounded-full px-4 py-2 text-white font-semibold">
                    {remaining} phrases remaining
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center text-gray-500"
        >
          <p>Click a card to start playing!</p>
        </motion.div>
      </div>
    </main>
  );
}
