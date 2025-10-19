'use client';

import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import { GameContextType, GameState, GameMode } from '@/utils/types';
import { getRandomWord, isLetterInWord, checkWinCondition } from '@/utils/gameLogic';
import { MAX_WRONG_GUESSES, GAME_DURATION } from '@/utils/constants';

const GameContext = createContext<GameContextType | undefined>(undefined);

const initialState: GameState = {
  currentWord: '',
  gameMode: null,
  guessedLetters: new Set<string>(),
  wrongGuesses: 0,
  timeRemaining: GAME_DURATION,
  isWon: false,
  isLost: false,
  isPlaying: false,
  usedWords: {
    idiom: new Set<string>(),
    book: new Set<string>(),
    quote: new Set<string>(),
  },
};

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GameState>(initialState);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Timer tick function
  const tick = useCallback(() => {
    setState(prev => {
      if (!prev.isPlaying || prev.isWon || prev.isLost) {
        return prev;
      }

      const newTime = prev.timeRemaining - 1;
      
      if (newTime <= 0) {
        return {
          ...prev,
          timeRemaining: 0,
          isLost: true,
          isPlaying: false,
        };
      }

      return {
        ...prev,
        timeRemaining: newTime,
      };
    });
  }, []);

  // Start timer when playing
  useEffect(() => {
    if (state.isPlaying && !state.isWon && !state.isLost) {
      timerRef.current = setInterval(tick, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [state.isPlaying, state.isWon, state.isLost, tick]);

  const selectMode = useCallback((mode: GameMode) => {
    const word = getRandomWord(mode, state.usedWords[mode]);
    
    setState(prev => ({
      ...prev,
      gameMode: mode,
      currentWord: word,
      guessedLetters: new Set<string>(),
      wrongGuesses: 0,
      timeRemaining: GAME_DURATION,
      isWon: false,
      isLost: false,
      isPlaying: true,
      usedWords: {
        ...prev.usedWords,
        [mode]: new Set([...Array.from(prev.usedWords[mode]), word]),
      },
    }));
  }, [state.usedWords]);

  const guessLetter = useCallback((letter: string) => {
    setState(prev => {
      if (!prev.isPlaying || prev.isWon || prev.isLost) {
        return prev;
      }

      const upperLetter = letter.toUpperCase();
      
      // Already guessed
      if (prev.guessedLetters.has(upperLetter)) {
        return prev;
      }

      const newGuessedLetters = new Set(prev.guessedLetters);
      newGuessedLetters.add(upperLetter);

      const isCorrect = isLetterInWord(upperLetter, prev.currentWord);
      const newWrongGuesses = isCorrect ? prev.wrongGuesses : prev.wrongGuesses + 1;
      
      const isWon = checkWinCondition(prev.currentWord, newGuessedLetters);
      const isLost = newWrongGuesses >= MAX_WRONG_GUESSES;

      return {
        ...prev,
        guessedLetters: newGuessedLetters,
        wrongGuesses: newWrongGuesses,
        isWon,
        isLost,
        isPlaying: !isWon && !isLost,
      };
    });
  }, []);

  const resetGame = useCallback(() => {
    setState(initialState);
  }, []);

  const nextRound = useCallback(() => {
    if (!state.gameMode) return;
    
    const word = getRandomWord(state.gameMode, state.usedWords[state.gameMode]);
    
    setState(prev => ({
      ...prev,
      currentWord: word,
      guessedLetters: new Set<string>(),
      wrongGuesses: 0,
      timeRemaining: GAME_DURATION,
      isWon: false,
      isLost: false,
      isPlaying: true,
      usedWords: {
        ...prev.usedWords,
        [state.gameMode!]: new Set([...Array.from(prev.usedWords[state.gameMode!]), word]),
      },
    }));
  }, [state.gameMode, state.usedWords]);

  const value: GameContextType = {
    ...state,
    selectMode,
    guessLetter,
    resetGame,
    nextRound,
    tick,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
