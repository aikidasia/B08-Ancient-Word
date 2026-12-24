import { createAudio, AudioManager } from '@pillowfort/web-kit/audio';

export class SoundController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.28,
      sfxVolume: 0.65,
      defaultSfxMinGapMs: 65,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm_chamber: 'assets/audio/bgm_chamber.mp3',
      press_thump: 'assets/audio/press_thump.wav',
      ink_stamp: 'assets/audio/ink_stamp.wav',
      paper_rustle: 'assets/audio/paper_rustle.wav',
      treaty_seal: 'assets/audio/treaty_seal.wav',
      embargo_bell: 'assets/audio/embargo_bell.wav',
      debate_chime: 'assets/audio/debate_chime.wav',
      ui_click: 'assets/audio/ui_click.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm_chamber', { loop: true, volume: 0.28, fadeMs: 600 });
    }
  }

  playSfx(key: string, rate = 1.0): void {
    this.audio.unlock();
    this.audio.playSfx(key, { rate, jitter: 0.05 });
  }

  toggleMute(): boolean {
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }
}
