import MainScene from './scenes/MainScene.js';

const gameConfig = {
  type: Phaser.AUTO,
  parent: 'game-container',
  backgroundColor: '#1a1a1a',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 800,
    height: 600
  },
  scene: [MainScene]
};

// eslint-disable-next-line no-unused-vars
const game = new Phaser.Game(gameConfig);


