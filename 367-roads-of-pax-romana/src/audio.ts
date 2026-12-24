import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/pax_romana_bgm.mp3',
  pave: 'assets/audio/sfx_pave.wav',
  aqueduct: 'assets/audio/sfx_aqueduct.wav',
  coin: 'assets/audio/sfx_coin.wav',
  repair: 'assets/audio/sfx_repair.wav',
  quake: 'assets/audio/sfx_quake.wav',
  riot: 'assets/audio/sfx_riot.wav',
  dispatch: 'assets/audio/sfx_dispatch.wav',
  error: 'assets/audio/sfx_error.wav',
  click: 'assets/audio/sfx_click.wav',
  victory: 'assets/audio/sfx_victory.wav',
};

export class AudioController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.62,
      muteStorageKey: 'pax_romana_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.loaded) {
      this.loaded = true;
      void this.audio.load(TRACKS).then(() => {
        if (!this.bgmStarted) {
          this.bgmStarted = true;
          this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
        }
      });
    } else if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 400 });
    }
  }

  public playSfx(
    key: 'pave' | 'aqueduct' | 'coin' | 'repair' | 'quake' | 'riot' | 'dispatch' | 'error' | 'click' | 'victory',
    volume = 0.7
  ): void {
    if (!this.loaded) return;
    this.audio.playSfx(key, { volume, jitter: 0.06 });
  }

  public toggleMute(): boolean {
    this.audio.unlock();
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }
}
