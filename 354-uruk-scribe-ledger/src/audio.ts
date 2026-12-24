import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'stylus'
  | 'stamp'
  | 'bell'
  | 'success'
  | 'buzz'
  | 'clear'
  | 'decree';

class GameAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'uruk_scribe_ledger_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.manager.load({
      bgm: 'assets/audio/uruk_ambience.mp3',
      stylus: 'assets/audio/stylus_press.wav',
      stamp: 'assets/audio/stamp_thud.wav',
      bell: 'assets/audio/caravan_bell.wav',
      success: 'assets/audio/chime_success.wav',
      buzz: 'assets/audio/dispute_buzz.wav',
      clear: 'assets/audio/tablet_clear.wav',
      decree: 'assets/audio/decree_carve.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, fadeMs: 600 });
    }
  }

  public playSfx(key: SfxKey, jitter = 0.06): void {
    this.manager.unlock();
    this.manager.playSfx(key, { jitter });
  }

  public toggleMute(): boolean {
    return this.manager.toggleMute();
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }
}

export const gameAudio = new GameAudio();
