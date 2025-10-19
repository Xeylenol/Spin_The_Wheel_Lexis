'use client';

import { motion } from 'framer-motion';
import { MAX_WRONG_GUESSES } from '@/utils/constants';
interface HangmanDrawingProps {
  wrongGuesses: number;
}

export default function HangmanDrawing({ wrongGuesses }: HangmanDrawingProps) {
  // Map wrong guesses to image index (0-8)
  const imageIndex = Math.min(wrongGuesses, MAX_WRONG_GUESSES);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="flex items-center justify-center"
    >
      <div className="relative w-full max-w-md aspect-square">
        <motion.img
          key={imageIndex}
          src={`/hang${imageIndex}.jpg`}
          alt={`Hangman stage ${imageIndex}`}
          className="w-full h-full object-contain rounded-lg shadow-2xl"
          initial={{ opacity: 0, rotateY: -90 }}
          animate={{ opacity: 1, rotateY: 0 }}
          transition={{ duration: 0.4 }}
        />
      </div>
    </motion.div>
  );
}
