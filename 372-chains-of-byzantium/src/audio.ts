import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'coin'
  | 'chain'
  | 'catapult'
  | 'impact'
  | 'horn'
  | 'fire'
  | 'decree'
  | 'boycott';

export class ByzantineAudio {
  private readonly manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'chains_of_byzantium_muted',
      defaultSfxMinGapMs: 55,
    });
  }

  async init(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.manager.load({
      bgm: 'assets/audio/bgm_byzantium.mp3',
      coin: 'assets/audio/sfx_coin.wav',
      chain: 'assets/audio/sfx_chain.wav',
      catapult: 'assets/audio/sfx_catapult.wav',
      impact: 'assets/audio/sfx_impact.wav',
      horn: 'assets/audio/sfx_horn.wav',
      fire: 'assets/audio/sfx_fire.wav',
      decree: 'assets/audio/sfx_decree.wav',
      boycott: 'assets/audio/sfx_boycott.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  playSfx(key: SfxKey, opts?: { volume?: number; rate?: number; jitter?: number }): void {
    this.manager.playSfx(key, opts);
  }

  toggleMute(): boolean {
    const muted = this.manager.toggleMute();
    return muted;
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }

  dispose(): void {
    this.manager.dispose();
  }
}
