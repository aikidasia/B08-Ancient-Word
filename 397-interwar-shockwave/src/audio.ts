import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey = 'ticker' | 'select' | 'lever' | 'telegram' | 'alarm' | 'victory';

export class SoundController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.62,
      muteStorageKey: 'interwar_shockwave_muted',
      defaultSfxMinGapMs: 55,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/bgm_interwar.mp3',
      ticker: 'assets/audio/sfx_ticker.wav',
      select: 'assets/audio/sfx_select.wav',
      lever: 'assets/audio/sfx_lever.wav',
      telegram: 'assets/audio/sfx_telegram.wav',
      alarm: 'assets/audio/sfx_alarm.wav',
      victory: 'assets/audio/sfx_victory.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, fadeMs: 600 });
    }
  }

  public play(key: SfxKey, volume = 1.0): void {
    this.audio.playSfx(key, { volume, jitter: 0.04 });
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
