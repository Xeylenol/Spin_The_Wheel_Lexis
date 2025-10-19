'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { getDisplayWordLines } from '@/utils/gameLogic';

interface WordDisplayProps {
  word: string;
  guessedLetters: Set<string>;
}

export default function WordDisplay({ word, guessedLetters }: WordDisplayProps) {
  const lines = getDisplayWordLines(word, guessedLetters);

  return (
    <div className="flex flex-col items-center justify-center space-y-4 min-h-[200px]">
      {lines.map((line, lineIndex) => (
        <div key={lineIndex} className="flex flex-wrap justify-center gap-1">
          {line.split('').map((char, charIndex) => {
            const isSpace = char === ' ';
            const isUnderscore = char === '_';
            const isPunctuation = /[,.'";:!?-]/.test(char);
            
            return (
              <motion.div
                key={`${lineIndex}-${charIndex}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (lineIndex * 0.1) + (charIndex * 0.02) }}
                className={`
                  ${isSpace ? 'w-4' : isPunctuation ? 'w-3' : 'min-w-[2rem]'}
                  ${isUnderscore ? 'h-12 border-b-4 border-white' : 'h-12'}
                  flex items-center justify-center
                `}
              >
                <AnimatePresence mode="wait">
                  {!isSpace && !isUnderscore && (
                    <motion.span
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, rotate: 180 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                      className={`${isPunctuation ? 'text-4xl' : 'text-5xl md:text-6xl'} font-bold text-white`}
                    >
                      {char}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
