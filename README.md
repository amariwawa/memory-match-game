# Memory Match Game 🎮

A modern, responsive memory match (concentration) game built with React and TypeScript. Test your memory and concentration skills by finding matching pairs of cards!

## 🌟 Features

- **Interactive Gameplay**: Flip two cards at a time to find matching pairs
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Real-time Tracking**: Monitor your moves, elapsed time, and progress
- **Visual Feedback**: Clear indicators for matched, unmatched, and flipped cards
- **Accessibility**: Full keyboard navigation and screen reader support
- **Smooth Animations**: Beautiful card flip animations and transitions
- **Game Completion**: Celebrate when you match all pairs!

## 🎯 Game Rules

1. The game displays a grid of face-down cards in pairs (4x4 grid with 8 pairs)
2. On each turn, flip two cards:
   - If they match, they remain face up
   - If they don't match, they flip back after a brief delay
3. The game tracks the number of moves and time taken
4. Win by matching all pairs!

## 🚀 Demo

[Live Demo](https://your-vercel-app-url.vercel.app) - *Replace with your actual Vercel URL*

## 📱 Screenshots

*Screenshots will be added here once deployed*

## 🛠️ Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom animations
- **State Management**: Custom React hooks
- **Build Tool**: Create React App (CRA)
- **Deployment**: Vercel

## 📦 Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/memory-match-game.git
   cd memory-match-game
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
# or
yarn build
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow the prompts** to complete deployment

### Deploy to GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json**
   ```json
   {
     "homepage": "https://yourusername.github.io/memory-match-game",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d build"
     }
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

## 🎮 Game Architecture

### Component Structure

```
src/
├── components/           # Reusable UI components
│   ├── Card.tsx       # Individual card component
│   ├── GameBoard.tsx  # Game grid layout
│   ├── ScoreBoard.tsx # Score and progress display
│   ├── Timer.tsx      # Time tracking component
│   └── ResetButton.tsx # Game reset functionality
├── hooks/             # Custom React hooks
│   └── useGameLogic.ts # Core game logic and state management
├── types/             # TypeScript type definitions
│   └── game.types.ts  # Game interfaces and types
├── utils/             # Utility functions
│   └── gameHelpers.ts # Helper functions for game logic
└── App.tsx           # Main application component
```

### Key Features Implementation

- **State Management**: Custom hook (`useGameLogic`) manages all game state
- **Card Generation**: Randomized card pairs with emoji symbols
- **Flip Logic**: Handles card flipping, matching, and timing
- **Responsive Grid**: Dynamic grid layout based on game difficulty
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support

## 🎨 Customization

### Changing Card Symbols

Edit the `CARD_SYMBOLS` array in `src/utils/gameHelpers.ts`:

```typescript
const CARD_SYMBOLS = [
  '🎮', '🎯', '🎪', '🎨', // Add your preferred emojis
  // ... more symbols
];
```

### Adjusting Game Difficulty

Modify the `totalPairs` parameter in `src/App.tsx`:

```typescript
const { gameState, flipCard, resetGame } = useGameLogic(8); // Change 8 to desired number of pairs
```

### Styling Customization

- Edit `src/index.css` for custom styles
- Modify `tailwind.config.js` for Tailwind customizations
- Update component-specific styles in individual `.tsx` files

## 🧪 Testing

```bash
npm test
# or
yarn test
```

## 📝 Code Style

This project follows:
- **TypeScript**: Strict type checking enabled
- **ESLint**: Airbnb TypeScript style guide
- **Prettier**: Code formatting

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🐛 Bug Reports

If you find a bug, please open an issue with:
- A clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Browser/device information

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Emoji symbols from [Emojipedia](https://emojipedia.org)
- Built with [Create React App](https://create-react-app.dev)
- Styled with [Tailwind CSS](https://tailwindcss.com)

## 📞 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter) - email@example.com

Project Link: [https://github.com/yourusername/memory-match-game](https://github.com/yourusername/memory-match-game)

---

**Happy Gaming! 🎮✨**# memory-match-game
