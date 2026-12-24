import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_qin_road.mp3',
  seal: 'assets/audio/sfx_seal_stamp.wav',
  coin: 'assets/audio/sfx_coin_clink.wav',
  dispatch: 'assets/audio/sfx_cart_dispatch.wav',
  gong: 'assets/audio/sfx_unrest_gong.wav',
  promotion: 'assets/audio/sfx_promotion.wav',
  relief: 'assets/audio/sfx_relief.wav',
  dock: 'assets/audio/sfx_censor_dock.wav',
  click: 'assets/audio/sfx_ui_click.wav',
};

export class QinAudio {
  private readonly manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'qin_road_muted',
      defaultSfxMinGapMs: 55,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.manager.load(TRACKS);
  }

  unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  toggleMute(): boolean {
    this.manager.unlock();
    this.manager.toggleMute();
    return this.manager.isMuted();
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }

  playSeal(): void {
    this.manager.playSfx('seal', { volume: 0.72, jitter: 0.06 });
  }

  playCoin(): void {
    this.manager.playSfx('coin', { volume: 0.62, jitter: 0.08 });
  }

  playDispatch(): void {
    this.manager.playSfx('dispatch', { volume: 0.52, jitter: 0.05 });
  }

  playGong(): void {
    this.manager.playSfx('gong', { volume: 0.7, minGapMs: 1400 });
  }

  playPromotion(): void {
    this.manager.playSfx('promotion', { volume: 0.72, minGapMs: 400 });
  }

  playRelief(): void {
    this.manager.playSfx('relief', { volume: 0.65, minGapMs: 300 });
  }

  playCensorDock(): void {
    this.manager.playSfx('dock', { volume: 0.78, minGapMs: 400 });
  }

  playClick(): void {
    this.manager.playSfx('click', { volume: 0.45, jitter: 0.04 });
  }

  dispose(): void {
    this.manager.dispose();
  }
}
