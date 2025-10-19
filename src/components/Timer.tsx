'use client';

import { motion } from 'framer-motion';
import { WARNING_TIME } from '@/utils/constants';

interface TimerProps {
  timeRemaining: number;
}

export default function Timer({ timeRemaining }: TimerProps) {
  const isWarning = timeRemaining <= WARNING_TIME;
  
  return (
    <motion.div
      animate={isWarning ? { scale: [1, 1.1, 1] } : {}}
      transition={isWarning ? { repeat: Infinity, duration: 0.8 } : {}}
      className={`
        text-4xl md:text-5xl font-bold px-6 py-3 rounded-lg
        ${isWarning ? 'bg-red-600 text-white' : 'bg-white text-black'}
        shadow-lg
      `}
    >
      {timeRemaining}s
    </motion.div>
  );
}
