import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'telegraph'
  | 'stamp'
  | 'pageTurn'
  | 'dialClunk'
  | 'alarm'
  | 'summit'
  | 'click';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_telegraph_room.mp3',
  telegraph: 'assets/audio/sfx_telegraph.wav',
  stamp: 'assets/audio/sfx_stamp.wav',
  pageTurn: 'assets/audio/sfx_page_turn.wav',
  dialClunk: 'assets/audio/sfx_dial_clunk.wav',
  alarm: 'assets/audio/sfx_alarm.wav',
  summit: 'assets/audio/sfx_summit.wav',
  click: 'assets/audio/sfx_click.wav',
};

export class AudioController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'july1914_muted',
      defaultSfxMinGapMs: 55,
    });
  }

  async unlockAndStart(): Promise<void> {
    try {
      await this.audio.unlock();
      if (!this.loaded) {
        await this.audio.load(TRACKS);
        this.loaded = true;
      }
      if (!this.bgmStarted) {
        this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 650 });
        this.bgmStarted = true;
      }
    } catch {
      // Safe fallback in headless or audio-restricted environments
    }
  }

  play(key: SfxKey, opts?: { volume?: number; rate?: number; jitter?: number }): void {
    if (!this.loaded) return;
    try {
      this.audio.playSfx(key, {
        volume: opts?.volume ?? 0.75,
        rate: opts?.rate ?? 1,
        jitter: opts?.jitter ?? 0.04,
      });
    } catch {
      // Ignore if audio context not unlocked yet
    }
  }

  toggleMute(): boolean {
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }

  dispose(): void {
    this.audio.dispose();
  }
}
