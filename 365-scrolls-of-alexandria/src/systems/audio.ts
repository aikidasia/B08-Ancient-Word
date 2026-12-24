import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const SFX_TRACKS: Record<string, string> = {
  bgm: 'assets/audio/alexandria_theme.mp3',
  scroll: 'assets/audio/sfx_scroll.wav',
  dispatch: 'assets/audio/sfx_dispatch.wav',
  catalog: 'assets/audio/sfx_catalog.wav',
  breakthrough: 'assets/audio/sfx_breakthrough.wav',
  wildcard: 'assets/audio/sfx_wildcard.wav',
  lecture: 'assets/audio/sfx_lecture.wav',
  ship: 'assets/audio/sfx_ship.wav',
  forgery: 'assets/audio/sfx_forgery.wav',
  warning: 'assets/audio/sfx_warning.wav',
  click: 'assets/audio/sfx_click.wav',
};

export class AudioSystem {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'scrolls_of_alexandria_muted',
      defaultSfxMinGapMs: 65,
    });
  }

  async init(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.manager.load(SFX_TRACKS);
    } catch {
      // Non-fatal in headless environments without audio device
    }
  }

  unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  play(key: keyof typeof SFX_TRACKS, volume = 0.7, jitter = 0.04): void {
    if (key === 'bgm') return;
    this.manager.playSfx(key, { volume, jitter });
  }

  toggleMute(): boolean {
    return this.manager.toggleMute();
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }
}
