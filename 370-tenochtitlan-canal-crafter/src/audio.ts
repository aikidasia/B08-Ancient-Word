import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const SFX_TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_texcoco.mp3',
  ripple: 'assets/audio/sfx_ripple.wav',
  plant: 'assets/audio/sfx_plant.wav',
  chinampa: 'assets/audio/sfx_chinampa.wav',
  dike: 'assets/audio/sfx_dike.wav',
  sluice: 'assets/audio/sfx_sluice.wav',
  harvest: 'assets/audio/sfx_harvest.wav',
  coin: 'assets/audio/sfx_coin.wav',
  event: 'assets/audio/sfx_event.wav',
  click: 'assets/audio/sfx_click.wav',
  error: 'assets/audio/sfx_error.wav',
};

export class GameAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'tenochtitlan_muted',
      defaultSfxMinGapMs: 65,
    });
  }

  async init(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.mgr.load(SFX_TRACKS);
    } catch {
      // Ignore load errors in headless environments
    }
  }

  unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  playSfx(name: string, opts?: { volume?: number; rate?: number; jitter?: number }): void {
    if (!name || !SFX_TRACKS[name]) return;
    this.mgr.playSfx(name, {
      volume: opts?.volume ?? 0.65,
      rate: opts?.rate ?? 1,
      jitter: opts?.jitter ?? 0.06,
    });
  }

  toggleMute(): boolean {
    this.mgr.toggleMute();
    return this.mgr.isMuted();
  }

  isMuted(): boolean {
    return this.mgr.isMuted();
  }
}
