# Hangman Game 

Hangman game built with Next.js.

### Installation

1. Install dependencies:

\`\`\`bash
npm install
\`\`\`

2. Run the development server:

\`\`\`bash
npm run dev
\`\`\`

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

\`\`\`bash
npm run build
npm start
```

## How to Play

### Quick Start
1. **Open Admin Page**: Navigate to `http://localhost:3000/admin` on your control device
2. **Open Player Display**: Navigate to `http://localhost:3000/` on the main display (TV/projector)
3. **Start Game**: Admin clicks a game mode card
4. **Play**: Players guess letters using keyboard (A-Z) or clicking buttons
5. **End Round**: Admin chooses "Next Round" or "Back to Idle"

## Game Rules

- Spaces and punctuation are automatically revealed
- Each wrong guess advances the hangman drawing
- Timer shows in red when less than 5 seconds remain
- All letters (A-Z) are available to guess
- Game ends when you either:
  - Complete the phrase (WIN)
  - Make 8 wrong guesses (LOSE)
  - Run out of time (LOSE)

## Customization

### Adding More Phrases

Edit the data files in `src/data/`:
- `idioms.ts` - Add more idioms
- `books.ts` - Add more book opening lines
- `quotes.ts` - Add more famous quotes

### Changing Game Settings

Edit `src/utils/constants.ts`:
- `GAME_DURATION` - Change timer length (default: 30 seconds)
- `MAX_WRONG_GUESSES` - Change allowed wrong guesses (default: 8)
- `WARNING_TIME` - Change when timer turns red (default: 5 seconds)

## License

This project is provided as-is for educational and entertainment purposes.

## Credits

Original Python/Pygame version by dsarkar (2023)
Next.js web port (2025)
