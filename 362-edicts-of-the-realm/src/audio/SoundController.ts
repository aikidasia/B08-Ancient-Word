import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'click'
  | 'chisel'
  | 'tribute'
  | 'build'
  | 'academy'
  | 'monsoon_good'
  | 'monsoon_harsh'
  | 'victory'
  | 'defeat';

export class SoundController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'edicts_realm_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/bgm_realm.mp3',
      click: 'assets/audio/sfx_click.wav',
      chisel: 'assets/audio/sfx_chisel.wav',
      tribute: 'assets/audio/sfx_tribute.wav',
      build: 'assets/audio/sfx_build.wav',
      academy: 'assets/audio/sfx_academy.wav',
      monsoon_good: 'assets/audio/sfx_monsoon_good.wav',
      monsoon_harsh: 'assets/audio/sfx_monsoon_harsh.wav',
      victory: 'assets/audio/sfx_victory.wav',
      defeat: 'assets/audio/sfx_defeat.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  public play(key: SfxKey, opts?: { volume?: number; jitter?: number }): void {
    this.audio.unlock();
    this.audio.playSfx(key, {
      volume: opts?.volume ?? 0.65,
      jitter: opts?.jitter ?? 0.04,
    });
  }

  public toggleMute(): boolean {
    const muted = this.audio.toggleMute();
    return muted;
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }

  public dispose(): void {
    this.audio.dispose();
  }
}
