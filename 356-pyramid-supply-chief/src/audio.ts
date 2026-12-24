import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'chisel'
  | 'splash'
  | 'sandstorm'
  | 'fanfare'
  | 'click'
  | 'warning'
  | 'tier';

export class GameAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'pyramid_supply_chief_muted',
      defaultSfxMinGapMs: 80,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.mgr.load({
      bgm_nile: 'assets/audio/bgm_nile.mp3',
      chisel: 'assets/audio/sfx_chisel.wav',
      splash: 'assets/audio/sfx_splash.wav',
      sandstorm: 'assets/audio/sfx_sandstorm.wav',
      fanfare: 'assets/audio/sfx_fanfare.wav',
      click: 'assets/audio/sfx_click.wav',
      warning: 'assets/audio/sfx_warning.wav',
      tier: 'assets/audio/sfx_tier.wav',
    });
  }

  unlockAndStartBgm(): void {
    void this.mgr.unlock().then(() => {
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm('bgm_nile', { loop: true, volume: 0.34, fadeMs: 900 });
      }
    });
  }

  play(key: SfxKey, opts?: { volume?: number; jitter?: number; minGapMs?: number }): void {
    this.mgr.playSfx(key, {
      volume: opts?.volume ?? 0.65,
      jitter: opts?.jitter ?? 0.06,
      minGapMs: opts?.minGapMs ?? 90,
    });
  }

  toggleMute(): boolean {
    return this.mgr.toggleMute();
  }

  isMuted(): boolean {
    return this.mgr.isMuted();
  }

  dispose(): void {
    this.mgr.dispose();
  }
}
