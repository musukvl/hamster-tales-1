# Phaser.js Game Project

A modern HTML5 game built with Phaser.js framework.

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- A modern web browser

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd phaser-demo
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open your browser and navigate to `http://localhost:3000`

## 📁 Project Structure

```
phaser-demo/
├── src/                    # Source code
│   ├── scenes/            # Game scenes
│   ├── objects/           # Game objects and sprites
│   ├── utils/             # Utility functions
│   └── main.js            # Main game entry point
├── assets/                # Game assets
│   ├── images/           # Image files
│   ├── audio/            # Sound files
│   └── fonts/            # Font files
├── public/               # Static files
├── dist/                 # Build output
└── package.json          # Project configuration
```

## 🎮 Development

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run serve` - Serve production build locally
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

### Adding New Scenes

1. Create a new scene file in `src/scenes/`
2. Extend the Phaser.Scene class
3. Register the scene in `src/main.js`

### Adding Assets

1. Place images in `assets/images/`
2. Place audio files in `assets/audio/`
3. Load assets in your scene's `preload()` method

## 🛠️ IDE Configuration

This project is configured to work seamlessly with:

- **VS Code** - Includes recommended extensions and settings
- **Cursor IDE** - Optimized for AI-assisted development

### Recommended VS Code Extensions

- Phaser 3 Snippets
- Live Server
- Prettier - Code formatter
- ESLint
- Auto Rename Tag
- Bracket Pair Colorizer

## 🎯 Game Features

- [ ] Feature 1
- [ ] Feature 2
- [ ] Feature 3

## 📝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Useful Links

- [Phaser.js Documentation](https://photonstorm.github.io/phaser3-docs/)
- [Phaser.js Examples](https://phaser.io/examples)
- [Phaser.js Community](https://phaser.io/community)

## 🐛 Troubleshooting

### Common Issues

1. **Assets not loading**: Check file paths and ensure assets are in the correct directory
2. **Build errors**: Make sure all dependencies are installed with `npm install`
3. **Performance issues**: Check browser console for errors and optimize asset sizes

### Getting Help

- Check the [Phaser.js Forum](https://phaser.io/community/forum)
- Join the [Phaser.js Discord](https://discord.gg/phaser)
- Review the [GitHub Issues](https://github.com/your-repo/issues)
