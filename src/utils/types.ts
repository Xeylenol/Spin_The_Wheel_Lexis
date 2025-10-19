export type GameMode = 'idiom' | 'book' | 'quote';

export interface GameState {
  currentWord: string;
  gameMode: GameMode | null;
  guessedLetters: Set<string>;
  wrongGuesses: number;
  timeRemaining: number;
  isWon: boolean;
  isLost: boolean;
  isPlaying: boolean;
  usedWords: {
    idiom: Set<string>;
    book: Set<string>;
    quote: Set<string>;
  };
}

export interface GameContextType extends GameState {
  selectMode: (mode: GameMode) => void;
  guessLetter: (letter: string) => void;
  resetGame: () => void;
  nextRound: () => void;
  tick: () => void;
}
