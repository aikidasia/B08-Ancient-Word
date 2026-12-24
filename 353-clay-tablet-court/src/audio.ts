import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'tablet_tap'
  | 'stele_chisel'
  | 'seal_stamp'
  | 'correct_ruling'
  | 'wrong_class'
  | 'unrest';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/babylon_court_bgm.mp3',
  tablet_tap: 'assets/audio/sfx_tablet_tap.wav',
  stele_chisel: 'assets/audio/sfx_stele_chisel.wav',
  seal_stamp: 'assets/audio/sfx_seal_stamp.wav',
  correct_ruling: 'assets/audio/sfx_correct_ruling.wav',
  wrong_class: 'assets/audio/sfx_wrong_class.wav',
  unrest: 'assets/audio/sfx_unrest.wav',
};

export class CourtAudio {
  private readonly manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.78,
      muteStorageKey: 'clay_tablet_court_muted',
      defaultSfxMinGapMs: 40,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.manager.load(TRACKS);
    } catch {
      // Graceful fallback if audio decode fails in headless environments
    }
  }

  public unlockAndStartBgm(): void {
    try {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
      }
    } catch {
      // Ignore autoplay errors before gesture
    }
  }

  public playSfx(key: SfxKey, volume = 0.85): void {
    try {
      this.manager.unlock();
      this.manager.playSfx(key, { volume, jitter: 0.04 });
    } catch {
      // Ignore if audio context unavailable
    }
  }

  public toggleMute(): boolean {
    const muted = this.manager.toggleMute();
    return muted;
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }
}
