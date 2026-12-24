import { createAudio, AudioManager } from '@pillowfort/web-kit/audio';

export class OpsAudio {
  private readonly manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.72,
      muteStorageKey: 'brinkmanship_orbit_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.manager.load({
      bgm: 'assets/audio/ops_room_bgm.mp3',
      click: 'assets/audio/sfx_click.wav',
      radar: 'assets/audio/sfx_radar_ping.wav',
      chime: 'assets/audio/sfx_chime.wav',
      spike: 'assets/audio/sfx_defcon_spike.wav',
      alarm: 'assets/audio/sfx_alarm.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 900 });
    }
  }

  public playClick(): void {
    this.manager.playSfx('click', { volume: 0.55, jitter: 0.05 });
  }

  public playRadarPing(): void {
    this.manager.playSfx('radar', { volume: 0.5, jitter: 0.04 });
  }

  public playChime(): void {
    this.manager.playSfx('chime', { volume: 0.68 });
  }

  public playDefconSpike(): void {
    this.manager.playSfx('spike', { volume: 0.75 });
  }

  public playAlarmKlaxon(): void {
    this.manager.playSfx('alarm', { volume: 0.78, minGapMs: 750 });
  }

  public toggleMute(): boolean {
    const muted = this.manager.toggleMute();
    if (!muted) {
      this.unlockAndStartBgm();
      this.playClick();
    }
    return muted;
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }

  public dispose(): void {
    this.manager.dispose();
  }
}
