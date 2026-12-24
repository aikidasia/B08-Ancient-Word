import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class GameAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.42,
      sfxVolume: 0.72,
      muteStorageKey: 'mandate_river_muted',
      defaultSfxMinGapMs: 55,
    });
  }

  async init(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.manager.load({
      bgm: 'assets/audio/zhou_court_bgm.mp3',
      bamboo_click: 'assets/audio/bamboo_click.wav',
      seal_stamp: 'assets/audio/seal_stamp.wav',
      bronze_chime: 'assets/audio/bronze_chime.wav',
      mandate_gong: 'assets/audio/mandate_gong.wav',
      flood_rush: 'assets/audio/flood_rush.wav',
      drought_wind: 'assets/audio/drought_wind.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.42, fadeMs: 600 });
    }
  }

  playClick(): void {
    this.manager.playSfx('bamboo_click', { volume: 0.65, jitter: 0.06 });
  }

  playSeal(): void {
    this.manager.playSfx('seal_stamp', { volume: 0.8 });
  }

  playChime(): void {
    this.manager.playSfx('bronze_chime', { volume: 0.72 });
  }

  playGong(): void {
    this.manager.playSfx('mandate_gong', { volume: 0.78 });
  }

  playFlood(): void {
    this.manager.playSfx('flood_rush', { volume: 0.85 });
  }

  playDrought(): void {
    this.manager.playSfx('drought_wind', { volume: 0.7 });
  }

  toggleMute(): boolean {
    this.manager.toggleMute();
    return this.manager.isMuted();
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }
}
