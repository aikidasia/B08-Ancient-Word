import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'coin'
  | 'caravan_bell'
  | 'manuscript'
  | 'inflation'
  | 'sandstorm'
  | 'click'
  | 'pilgrimage'
  | 'victory';

export class GameAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.72,
      muteStorageKey: 'timbuktu_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.mgr.load({
      bgm: 'assets/audio/bgm_sahara.mp3',
      coin: 'assets/audio/sfx_coin.wav',
      caravan_bell: 'assets/audio/sfx_caravan_bell.wav',
      manuscript: 'assets/audio/sfx_manuscript.wav',
      inflation: 'assets/audio/sfx_inflation.wav',
      sandstorm: 'assets/audio/sfx_sandstorm.wav',
      click: 'assets/audio/sfx_click.wav',
      pilgrimage: 'assets/audio/sfx_pilgrimage.wav',
      victory: 'assets/audio/sfx_victory.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 600 });
    }
  }

  public playSfx(key: SfxKey, volume = 0.8): void {
    this.mgr.playSfx(key, { volume, jitter: 0.05 });
  }

  public toggleMute(): boolean {
    return this.mgr.toggleMute();
  }

  public isMuted(): boolean {
    return this.mgr.isMuted();
  }
}
