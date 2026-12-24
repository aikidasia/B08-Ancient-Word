import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'assign'
  | 'harvest'
  | 'unlock'
  | 'season'
  | 'winter_alert'
  | 'fallow'
  | 'gameover';

export class GameAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.6,
      muteStorageKey: 'neolithic_hearth_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  async init(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.manager.load({
      bgm: 'assets/audio/bgm_valley.mp3',
      assign: 'assets/audio/sfx_assign.wav',
      harvest: 'assets/audio/sfx_harvest.wav',
      unlock: 'assets/audio/sfx_unlock.wav',
      season: 'assets/audio/sfx_season.wav',
      winter_alert: 'assets/audio/sfx_winter_alert.wav',
      fallow: 'assets/audio/sfx_fallow.wav',
      gameover: 'assets/audio/sfx_gameover.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, fadeMs: 900 });
    }
  }

  play(key: SfxKey, opts?: { volume?: number; jitter?: number }): void {
    this.manager.playSfx(key, {
      volume: opts?.volume ?? 0.65,
      jitter: opts?.jitter ?? 0.06,
    });
  }

  toggleMute(): boolean {
    this.manager.toggleMute();
    return this.manager.isMuted();
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }

  dispose(): void {
    this.manager.dispose();
  }
}
