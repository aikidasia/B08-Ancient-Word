import { createAudio, AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'coin'
  | 'camel_bell'
  | 'water'
  | 'event'
  | 'click'
  | 'victory'
  | 'defeat';

export class GameAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.72,
      muteStorageKey: 'silk_sand_caravans_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  public async unlockAndStartBgm(): Promise<void> {
    this.mgr.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.mgr.load({
        bgm: 'assets/audio/desert_theme.mp3',
        coin: 'assets/audio/sfx_coin.wav',
        camel_bell: 'assets/audio/sfx_camel_bell.wav',
        water: 'assets/audio/sfx_water.wav',
        event: 'assets/audio/sfx_event.wav',
        click: 'assets/audio/sfx_click.wav',
        victory: 'assets/audio/sfx_victory.wav',
        defeat: 'assets/audio/sfx_defeat.wav',
      });
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 600 });
    }
  }

  public play(key: SfxKey, rate = 1): void {
    this.mgr.playSfx(key, { rate, jitter: 0.04 });
  }

  public toggleMute(): boolean {
    const muted = this.mgr.toggleMute();
    return muted;
  }

  public isMuted(): boolean {
    return this.mgr.isMuted();
  }
}
