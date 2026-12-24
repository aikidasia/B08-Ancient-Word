import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'stamp'
  | 'rail'
  | 'school'
  | 'industry'
  | 'turn'
  | 'alert'
  | 'victory';

export class GameAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'meiji_blueprint_mute',
      defaultSfxMinGapMs: 60,
    });
  }

  async init(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.mgr.load({
      bgm: 'assets/audio/bgm_meiji.mp3',
      stamp: 'assets/audio/sfx_stamp.wav',
      rail: 'assets/audio/sfx_rail.wav',
      school: 'assets/audio/sfx_school.wav',
      industry: 'assets/audio/sfx_industry.wav',
      turn: 'assets/audio/sfx_turn.wav',
      alert: 'assets/audio/sfx_alert.wav',
      victory: 'assets/audio/sfx_victory.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 700 });
    }
  }

  play(key: SfxKey): void {
    this.mgr.unlock();
    this.mgr.playSfx(key, { jitter: 0.04 });
  }

  toggleMute(): boolean {
    const muted = this.mgr.toggleMute();
    if (!muted && !this.bgmStarted) {
      this.unlockAndStartBgm();
    }
    return muted;
  }

  isMuted(): boolean {
    return this.mgr.isMuted();
  }
}
