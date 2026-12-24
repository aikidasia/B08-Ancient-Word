import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload(): void {
    this.load.image('andean_map', 'assets/backgrounds/andean_map.png');
    this.load.image('qollqa_coast', 'assets/sprites/qollqa_coast.png');
    this.load.image('qollqa_terraces', 'assets/sprites/qollqa_terraces.png');
    this.load.image('qollqa_highlands', 'assets/sprites/qollqa_highlands.png');
    this.load.image('tambo_station', 'assets/sprites/tambo_station.png');
    this.load.image('chasqui_idle', 'assets/chasqui_idle.png');
    this.load.spritesheet('resources', 'assets/sprites/resources_sheet_4x1.png', {
      frameWidth: 256,
      frameHeight: 256,
    });
    // Animated chasqui runner pack generated via video-animation
    this.load.pack('chasqui_run_pack', 'assets/chasqui_run/pack.json');
  }

  create(): void {
    this.scene.start('GameScene');
  }
}
