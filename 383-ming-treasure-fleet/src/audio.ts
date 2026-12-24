import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey = 'gong' | 'chime' | 'click' | 'sail' | 'trade' | 'hazard';

export class FleetAudio {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.38,
      sfxVolume: 0.65,
      muteStorageKey: 'ming_treasure_fleet_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/ming_voyage_bgm.mp3',
      gong: 'assets/audio/sfx_gong.wav',
      chime: 'assets/audio/sfx_chime.wav',
      click: 'assets/audio/sfx_click.wav',
      sail: 'assets/audio/sfx_sail.wav',
      trade: 'assets/audio/sfx_trade.wav',
      hazard: 'assets/audio/sfx_hazard.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 900 });
    }
  }

  playSfx(key: SfxKey, opts?: { volume?: number; jitter?: number }): void {
    this.audio.unlock();
    this.audio.playSfx(key, {
      volume: opts?.volume ?? 0.72,
      jitter: opts?.jitter ?? 0.04,
    });
  }

  toggleMute(): boolean {
    const muted = this.audio.toggleMute();
    return muted;
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }
}
