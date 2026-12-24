import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'parchment'
  | 'bell'
  | 'splash'
  | 'stamp'
  | 'alert'
  | 'milestone';

export class AudioController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'columbian_bio_ledger_muted',
      defaultSfxMinGapMs: 70
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.audio.load({
        bgm: 'assets/audio/atlas_bgm.mp3',
        parchment: 'assets/audio/sfx_parchment.wav',
        bell: 'assets/audio/sfx_bell.wav',
        splash: 'assets/audio/sfx_splash.wav',
        stamp: 'assets/audio/sfx_stamp.wav',
        alert: 'assets/audio/sfx_alert.wav',
        milestone: 'assets/audio/sfx_milestone.wav'
      });
    } catch {
      // Ignore audio preload failures in headless/offline environments
    }
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  public play(key: SfxKey, volume = 0.7): void {
    this.audio.unlock();
    this.audio.playSfx(key, { volume, jitter: 0.04 });
  }

  public toggleMute(): boolean {
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }
}
