import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class WorkshopAudio {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'ink_movable_type_mute',
      defaultSfxMinGapMs: 55,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/workshop_bgm.mp3',
      sizzle: 'assets/audio/sfx_sizzle.wav',
      clink: 'assets/audio/sfx_type_clink.wav',
      press: 'assets/audio/sfx_press_thud.wav',
      parchment: 'assets/audio/sfx_parchment.wav',
      coin: 'assets/audio/sfx_coin.wav',
      bell: 'assets/audio/sfx_inspector_bell.wav',
      wave: 'assets/audio/sfx_wave_chime.wav',
      click: 'assets/audio/sfx_ui_click.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  playSfx(
    key: 'sizzle' | 'clink' | 'press' | 'parchment' | 'coin' | 'bell' | 'wave' | 'click',
    opts?: { volume?: number; jitter?: number }
  ): void {
    this.audio.unlock();
    this.audio.playSfx(key, {
      volume: opts?.volume ?? 0.65,
      jitter: opts?.jitter ?? 0.06,
    });
  }

  toggleMute(): boolean {
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }
}
