'use client';

import { motion } from 'framer-motion';
import { LETTERS } from '@/utils/constants';

interface LetterButtonsProps {
  guessedLetters: Set<string>;
  onGuess: (letter: string) => void;
  disabled?: boolean;
}

export default function LetterButtons({ guessedLetters, onGuess, disabled = false }: LetterButtonsProps) {
  return (
    <div className="flex flex-col gap-4 items-center">
      {/* Split into 2 rows of 13 letters each */}
      <div className="flex flex-wrap justify-center gap-2 max-w-4xl">
        {LETTERS.slice(0, 13).map((letter, index) => {
          const isGuessed = guessedLetters.has(letter);
          
          return (
            <motion.button
              key={letter}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.03 }}
              whileHover={!isGuessed && !disabled ? { scale: 1.1 } : {}}
              whileTap={!isGuessed && !disabled ? { scale: 0.95 } : {}}
              onClick={() => !isGuessed && !disabled && onGuess(letter)}
              disabled={isGuessed || disabled}
              className={`
                w-12 h-12 md:w-14 md:h-14 rounded-full text-xl md:text-2xl font-bold
                transition-all duration-200
                ${isGuessed
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed opacity-50'
                  : 'bg-white text-black hover:bg-gray-200 active:bg-gray-300 shadow-lg'
                }
                ${disabled && !isGuessed ? 'cursor-not-allowed opacity-50' : ''}
              `}
              aria-label={`Letter ${letter}`}
              aria-pressed={isGuessed}
            >
              {letter}
            </motion.button>
          );
        })}
      </div>
      
      <div className="flex flex-wrap justify-center gap-2 max-w-4xl">
        {LETTERS.slice(13).map((letter, index) => {
          const isGuessed = guessedLetters.has(letter);
          
          return (
            <motion.button
              key={letter}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: (13 + index) * 0.03 }}
              whileHover={!isGuessed && !disabled ? { scale: 1.1 } : {}}
              whileTap={!isGuessed && !disabled ? { scale: 0.95 } : {}}
              onClick={() => !isGuessed && !disabled && onGuess(letter)}
              disabled={isGuessed || disabled}
              className={`
                w-12 h-12 md:w-14 md:h-14 rounded-full text-xl md:text-2xl font-bold
                transition-all duration-200
                ${isGuessed
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed opacity-50'
                  : 'bg-white text-black hover:bg-gray-200 active:bg-gray-300 shadow-lg'
                }
                ${disabled && !isGuessed ? 'cursor-not-allowed opacity-50' : ''}
              `}
              aria-label={`Letter ${letter}`}
              aria-pressed={isGuessed}
            >
              {letter}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
