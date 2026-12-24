import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'klepsydra'
  | 'ostrakon'
  | 'pebble'
  | 'cheer'
  | 'murmur'
  | 'coin'
  | 'spartan'
  | 'click';

export class AudioController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.7,
      muteStorageKey: 'orators_pnyx_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/bgm_pnyx.mp3',
      klepsydra: 'assets/audio/sfx_klepsydra.wav',
      ostrakon: 'assets/audio/sfx_ostrakon.wav',
      pebble: 'assets/audio/sfx_pebble.wav',
      cheer: 'assets/audio/sfx_cheer.wav',
      murmur: 'assets/audio/sfx_murmur.wav',
      coin: 'assets/audio/sfx_coin.wav',
      spartan: 'assets/audio/sfx_spartan.wav',
      click: 'assets/audio/sfx_click.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  play(key: SfxKey, volume = 0.72): void {
    this.audio.playSfx(key, { volume, jitter: 0.05 });
  }

  toggleMute(): boolean {
    const muted = this.audio.toggleMute();
    return muted;
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }
}
