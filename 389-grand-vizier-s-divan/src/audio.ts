import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey = 'seal' | 'coin' | 'cannon' | 'scroll' | 'alert' | 'chime';

class DivanAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.72,
      muteStorageKey: 'grand_vizier_divan_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  async initAndUnlock(): Promise<void> {
    this.manager.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.manager.load({
        bgm: 'assets/audio/divan_bgm.mp3',
        seal: 'assets/audio/sfx_seal.wav',
        coin: 'assets/audio/sfx_coin.wav',
        cannon: 'assets/audio/sfx_cannon.wav',
        scroll: 'assets/audio/sfx_scroll.wav',
        alert: 'assets/audio/sfx_alert.wav',
        chime: 'assets/audio/sfx_chime.wav',
      });
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, fadeMs: 900 });
    }
  }

  play(key: SfxKey): void {
    if (!this.loaded) return;
    this.manager.playSfx(key, { jitter: 0.04 });
  }

  toggleMute(): boolean {
    const muted = this.manager.toggleMute();
    return muted;
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }
}

export const divanAudio = new DivanAudio();
