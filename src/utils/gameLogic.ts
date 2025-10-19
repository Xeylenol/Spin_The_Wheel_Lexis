import { idioms } from '@/data/idioms';
import { books } from '@/data/books';
import { quotes } from '@/data/quotes';
import { GameMode } from './types';
import { AUTO_REVEAL_CHARS } from './constants';

/**
 * Get a random word from the specified mode that hasn't been used
 */
export function getRandomWord(mode: GameMode, usedWords: Set<string>): string {
  let wordList: string[];
  
  switch (mode) {
    case 'idiom':
      wordList = idioms;
      break;
    case 'book':
      wordList = books;
      break;
    case 'quote':
      wordList = quotes;
      break;
    default:
      wordList = idioms;
  }
  
  // Filter out used words
  const availableWords = wordList.filter(word => !usedWords.has(word));
  
  // If all words have been used, reset and use all words
  if (availableWords.length === 0) {
    return wordList[Math.floor(Math.random() * wordList.length)];
  }
  
  return availableWords[Math.floor(Math.random() * availableWords.length)];
}

/**
 * Check if a letter is in the word
 */
export function isLetterInWord(letter: string, word: string): boolean {
  return word.includes(letter.toUpperCase());
}

/**
 * Generate display word with blanks for unguessed letters
 */
export function getDisplayWord(word: string, guessedLetters: Set<string>): string {
  return word
    .split('')
    .map(char => {
      // Auto-reveal non-letters (spaces, punctuation)
      if (AUTO_REVEAL_CHARS.test(char)) {
        return char;
      }
      // Show guessed letters
      if (guessedLetters.has(char)) {
        return char;
      }
      // Hide unguessed letters
      return '_';
    })
    .join('');
}

/**
 * Get display word split into lines for better display
 */
export function getDisplayWordLines(word: string, guessedLetters: Set<string>): string[] {
  const displayWord = getDisplayWord(word, guessedLetters);
  const words = displayWord.split(' ');
  const lines: string[] = [];
  let currentLine = '';
  
  for (const word of words) {
    // If adding this word would make the line too long, start a new line
    if (currentLine && (currentLine + ' ' + word).length > 30) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = currentLine ? currentLine + ' ' + word : word;
    }
  }
  
  if (currentLine) {
    lines.push(currentLine);
  }
  
  return lines;
}

/**
 * Check if the player has won
 */
export function checkWinCondition(word: string, guessedLetters: Set<string>): boolean {
  return word
    .split('')
    .every(char => AUTO_REVEAL_CHARS.test(char) || guessedLetters.has(char));
}

/**
 * Get letters that should be auto-revealed
 */
export function getAutoRevealedLetters(word: string): Set<string> {
  const autoRevealed = new Set<string>();
  
  word.split('').forEach(char => {
    if (AUTO_REVEAL_CHARS.test(char)) {
      autoRevealed.add(char);
    }
  });
  
  return autoRevealed;
}

/**
 * Get the number of remaining words in a category
 */
export function getRemainingWordsCount(mode: GameMode, usedWords: Set<string>): number {
  let wordList: string[];
  
  switch (mode) {
    case 'idiom':
      wordList = idioms;
      break;
    case 'book':
      wordList = books;
      break;
    case 'quote':
      wordList = quotes;
      break;
    default:
      return 0;
  }
  
  return wordList.length - usedWords.size;
}

/**
 * Format time display (MM:SS)
 */
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
