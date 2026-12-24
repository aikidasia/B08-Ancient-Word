import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'water_rush'
  | 'stone_click'
  | 'harvest_chime'
  | 'season_gong'
  | 'warning_drum';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/nile_bgm.mp3',
  water_rush: 'assets/audio/water_rush.wav',
  stone_click: 'assets/audio/stone_click.wav',
  harvest_chime: 'assets/audio/harvest_chime.wav',
  season_gong: 'assets/audio/season_gong.wav',
  warning_drum: 'assets/audio/warning_drum.wav',
};

export class AudioController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'nilometer_muted',
      defaultSfxMinGapMs: 50,
    });
  }

  async unlockAndStartBgm(): Promise<void> {
    await this.audio.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.audio.load(TRACKS);
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  playSfx(key: SfxKey, volume = 0.72): void {
    if (!this.loaded) {
      void this.unlockAndStartBgm();
      return;
    }
    this.audio.playSfx(key, { volume, jitter: 0.04 });
  }

  toggleMute(): boolean {
    const muted = this.audio.toggleMute();
    return muted;
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }

  dispose(): void {
    this.audio.dispose();
  }
}
