import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/angkor_bgm.mp3',
  place: 'assets/audio/sfx_place.wav',
  canal: 'assets/audio/sfx_canal.wav',
  sluice: 'assets/audio/sfx_sluice.wav',
  dredge: 'assets/audio/sfx_dredge.wav',
  demolish: 'assets/audio/sfx_demolish.wav',
  harvest: 'assets/audio/sfx_harvest.wav',
  offering: 'assets/audio/sfx_offering.wav',
  festival: 'assets/audio/sfx_festival.wav',
  flood: 'assets/audio/sfx_flood.wav',
  click: 'assets/audio/sfx_click.wav',
};

export class AngkorAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.68,
      muteStorageKey: 'angkor_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  public async unlockAndStart(): Promise<void> {
    this.mgr.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.mgr.load(TRACKS);
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  public playSfx(key: keyof typeof TRACKS, volume = 0.72, jitter = 0.06): void {
    if (!this.loaded) return;
    this.mgr.playSfx(key, { volume, jitter });
  }

  public toggleMute(): boolean {
    return this.mgr.toggleMute();
  }

  public isMuted(): boolean {
    return this.mgr.isMuted();
  }
}
