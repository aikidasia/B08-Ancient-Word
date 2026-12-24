import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class SoundManager {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.32,
      sfxVolume: 0.65,
      muteStorageKey: 'quarantina_muted_v1',
      defaultSfxMinGapMs: 70,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    await this.audio.load({
      bgm: 'assets/audio/bgm_venice.mp3',
      quill: 'assets/audio/quill_click.wav',
      bell: 'assets/audio/harbor_bell.wav',
      coin: 'assets/audio/coin_clink.wav',
      scuttle: 'assets/audio/rodent_scuttle.wav',
      intercept: 'assets/audio/intercept.wav',
    });
    this.loaded = true;
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted && this.loaded) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  public playQuill(): void {
    this.audio.playSfx('quill', { volume: 0.55, jitter: 0.06 });
  }

  public playBell(): void {
    this.audio.playSfx('bell', { volume: 0.48, jitter: 0.03, minGapMs: 350 });
  }

  public playCoin(): void {
    this.audio.playSfx('coin', { volume: 0.55, jitter: 0.05 });
  }

  public playRodentScuttle(): void {
    this.audio.playSfx('scuttle', { volume: 0.85, jitter: 0.08, minGapMs: 600 });
  }

  public playIntercept(): void {
    this.audio.playSfx('intercept', { volume: 0.65, jitter: 0.04 });
  }

  public toggleMute(): boolean {
    const muted = this.audio.toggleMute();
    return muted;
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }
}
