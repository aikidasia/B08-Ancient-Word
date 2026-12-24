import { createAudio, type AudioManager as KitAudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'parchment'
  | 'wax_stamp'
  | 'quill'
  | 'crisis_horn'
  | 'victory'
  | 'defeat'
  | 'click'
  | 'clout';

const AUDIO_TRACKS: Record<string, string> = {
  bgm: 'assets/audio/runnymede_bgm.mp3',
  parchment: 'assets/audio/sfx_parchment.wav',
  wax_stamp: 'assets/audio/sfx_wax_stamp.wav',
  quill: 'assets/audio/sfx_quill.wav',
  crisis_horn: 'assets/audio/sfx_crisis_horn.wav',
  victory: 'assets/audio/sfx_victory.wav',
  defeat: 'assets/audio/sfx_defeat.wav',
  click: 'assets/audio/sfx_click.wav',
  clout: 'assets/audio/sfx_clout.wav',
};

export class RunnymedeAudio {
  private kit: KitAudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.kit = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.72,
      muteStorageKey: 'seals_of_runnymede_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.kit.load(AUDIO_TRACKS);
    } catch {
      // Non-fatal in headless or audio-restricted environments
    }
  }

  public unlockAndStartBgm(): void {
    try {
      this.kit.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.kit.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 600 });
      }
    } catch {
      // Ignore audio unlock errors
    }
  }

  public playSfx(key: SfxKey, volume = 0.75, jitter = 0.04): void {
    try {
      this.kit.unlock();
      this.kit.playSfx(key, { volume, jitter });
    } catch {
      // Ignore audio errors
    }
  }

  public toggleMute(): boolean {
    try {
      return this.kit.toggleMute();
    } catch {
      return false;
    }
  }

  public isMuted(): boolean {
    try {
      return this.kit.isMuted();
    } catch {
      return false;
    }
  }

  public dispose(): void {
    try {
      this.kit.dispose();
    } catch {
      // Ignore
    }
  }
}
