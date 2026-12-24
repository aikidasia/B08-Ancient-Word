import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_voyage.mp3',
  sailTrim: 'assets/audio/sfx_sail_trim.wav',
  astrolabeChime: 'assets/audio/sfx_astrolabe_chime.wav',
  astrolabeLock: 'assets/audio/sfx_astrolabe_lock.wav',
  reefHit: 'assets/audio/sfx_reef_hit.wav',
  resupply: 'assets/audio/sfx_resupply.wav',
  victory: 'assets/audio/sfx_victory.wav',
  gameover: 'assets/audio/sfx_gameover.wav',
  uiClick: 'assets/audio/sfx_ui_click.wav',
};

export class VoyageAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.42,
      sfxVolume: 0.72,
      muteStorageKey: 'astrolabe_trade_winds_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  async unlockAndStartBgm(): Promise<void> {
    try {
      await this.mgr.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.mgr.load(TRACKS);
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm('bgm', { loop: true, volume: 0.42, fadeMs: 600 });
      }
    } catch {
      // Ignore audio unlock errors in headless environments
    }
  }

  playSfx(key: keyof typeof TRACKS, opts?: { volume?: number; rate?: number; jitter?: number; minGapMs?: number }): void {
    if (!this.loaded) return;
    try {
      this.mgr.playSfx(key, opts);
    } catch {
      // Safe fallback
    }
  }

  toggleMute(): boolean {
    const next = !this.mgr.isMuted();
    this.mgr.setMuted(next);
    return next;
  }

  isMuted(): boolean {
    return this.mgr.isMuted();
  }
}
