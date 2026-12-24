import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class GameAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'manchester_mill_steam_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.mgr.load({
      bgm: 'assets/audio/bgm_victorian.mp3',
      build: 'assets/audio/sfx_build.wav',
      upgrade: 'assets/audio/sfx_upgrade.wav',
      steam: 'assets/audio/sfx_steam.wav',
      whistle: 'assets/audio/sfx_whistle.wav',
      coin: 'assets/audio/sfx_coin.wav',
      reform: 'assets/audio/sfx_reform.wav',
      alert: 'assets/audio/sfx_alert.wav',
      click: 'assets/audio/sfx_click.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.32, fadeMs: 900 });
    }
  }

  public play(
    key: 'build' | 'upgrade' | 'steam' | 'whistle' | 'coin' | 'reform' | 'alert' | 'click',
    volume = 0.65,
    jitter = 0.05
  ): void {
    this.mgr.playSfx(key, { volume, jitter });
  }

  public toggleMute(): boolean {
    return this.mgr.toggleMute();
  }

  public isMuted(): boolean {
    return this.mgr.isMuted();
  }
}
