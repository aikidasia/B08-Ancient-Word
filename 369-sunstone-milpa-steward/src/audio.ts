import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class GameAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.38,
      sfxVolume: 0.62,
      muteStorageKey: 'sunstone_milpa_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.manager.load({
      bgm: 'assets/audio/bgm_rainforest.mp3',
      tick: 'assets/audio/sfx_tick.wav',
      plant: 'assets/audio/sfx_plant.wav',
      harvest: 'assets/audio/sfx_harvest.wav',
      dredge: 'assets/audio/sfx_dredge.wav',
      rain: 'assets/audio/sfx_rain.wav',
      drought: 'assets/audio/sfx_drought.wav',
      trade: 'assets/audio/sfx_trade.wav',
      click: 'assets/audio/sfx_click.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, fadeMs: 900 });
    }
  }

  playSfx(key: string, opts?: { volume?: number; jitter?: number }): void {
    this.manager.playSfx(key, {
      volume: opts?.volume ?? 0.65,
      jitter: opts?.jitter ?? 0.06,
    });
  }

  toggleMute(): boolean {
    return this.manager.toggleMute();
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }
}
