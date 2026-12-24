import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxName =
  | 'wax_stamp'
  | 'parchment'
  | 'quill'
  | 'deal'
  | 'crisis'
  | 'ratify'
  | 'click';

export class SoundManager {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'versailles1919_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.audio.load({
        bgm: 'assets/audio/bgm_versailles.mp3',
        wax_stamp: 'assets/audio/sfx_wax_stamp.wav',
        parchment: 'assets/audio/sfx_parchment.wav',
        quill: 'assets/audio/sfx_quill.wav',
        deal: 'assets/audio/sfx_deal.wav',
        crisis: 'assets/audio/sfx_crisis.wav',
        ratify: 'assets/audio/sfx_ratify.wav',
        click: 'assets/audio/sfx_click.wav',
      });
    } catch {
      // Ignore load errors in headless or offline contexts
    }
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  public playSfx(name: SfxName, volume = 0.78): void {
    this.audio.unlock();
    this.audio.playSfx(name, { volume, jitter: 0.04 });
  }

  public toggleMute(): boolean {
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }

  public setBgmVolume(vol: number): void {
    this.audio.setBgmVolume(vol);
  }
}
