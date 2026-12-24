import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxName =
  | 'parchment'
  | 'brass_snap'
  | 'remove'
  | 'quill'
  | 'crisis_bell'
  | 'gavel'
  | 'collapse';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/salon_harpsichord.mp3',
  parchment: 'assets/audio/sfx_parchment.wav',
  brass_snap: 'assets/audio/sfx_brass_snap.wav',
  remove: 'assets/audio/sfx_remove.wav',
  quill: 'assets/audio/sfx_quill.wav',
  crisis_bell: 'assets/audio/sfx_crisis_bell.wav',
  gavel: 'assets/audio/sfx_gavel.wav',
  collapse: 'assets/audio/sfx_collapse.wav'
};

export class SalonAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'parchment_and_power_muted',
      defaultSfxMinGapMs: 45
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.manager.load(TRACKS);
    } catch {
      // Ignore load issues in headless environments
    }
  }

  public unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  public playSfx(name: SfxName, opts?: { volume?: number; jitter?: number }): void {
    this.manager.unlock();
    this.manager.playSfx(name, {
      volume: opts?.volume ?? 0.8,
      jitter: opts?.jitter ?? 0.05
    });
  }

  public toggleMute(): boolean {
    this.manager.unlock();
    return this.manager.toggleMute();
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }
}
