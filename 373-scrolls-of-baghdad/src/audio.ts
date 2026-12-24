import { createAudio, AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'parchment'
  | 'quill'
  | 'complete'
  | 'breakthrough'
  | 'alert'
  | 'press'
  | 'click';

export class SoundController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.72,
      muteStorageKey: 'scrolls_of_baghdad_muted',
      defaultSfxMinGapMs: 65,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/bgm_baghdad.mp3',
      parchment: 'assets/audio/sfx_parchment.wav',
      quill: 'assets/audio/sfx_quill.wav',
      complete: 'assets/audio/sfx_complete.wav',
      breakthrough: 'assets/audio/sfx_breakthrough.wav',
      alert: 'assets/audio/sfx_alert.wav',
      press: 'assets/audio/sfx_press.wav',
      click: 'assets/audio/sfx_click.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 900 });
    }
  }

  play(key: SfxKey, opts?: { volume?: number; rate?: number; jitter?: number }): void {
    this.audio.playSfx(key, opts);
  }

  toggleMute(): boolean {
    const next = this.audio.toggleMute();
    return next;
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }

  dispose(): void {
    this.audio.dispose();
  }
}
