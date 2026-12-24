import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_mediterranean.mp3',
  coin: 'assets/audio/sfx_coin.wav',
  dock: 'assets/audio/sfx_dock.wav',
  jingle: 'assets/audio/sfx_jingle.wav',
  alphabet: 'assets/audio/sfx_alphabet.wav',
  damage: 'assets/audio/sfx_damage.wav',
  storm: 'assets/audio/sfx_storm_warn.wav',
  click: 'assets/audio/sfx_click.wav',
};

class GameAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'phoenician_trade_winds_muted',
      defaultSfxMinGapMs: 65,
    });
  }

  async init(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.mgr.load(TRACKS);
    } catch {
      // Audio decode may defer until unlock on strict browsers
    }
  }

  unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  toggleMute(): boolean {
    this.mgr.unlock();
    const muted = this.mgr.toggleMute();
    if (!muted && !this.bgmStarted) {
      this.unlockAndStartBgm();
    }
    return muted;
  }

  isMuted(): boolean {
    return this.mgr.isMuted();
  }

  playCoin(): void {
    this.mgr.playSfx('coin', { volume: 0.78, jitter: 0.06 });
  }

  playDock(): void {
    this.mgr.playSfx('dock', { volume: 0.82, jitter: 0.04 });
  }

  playJingle(): void {
    this.mgr.playSfx('jingle', { volume: 0.85 });
  }

  playAlphabet(): void {
    this.mgr.playSfx('alphabet', { volume: 0.8 });
  }

  playDamage(): void {
    this.mgr.playSfx('damage', { volume: 0.82, jitter: 0.08, minGapMs: 220 });
  }

  playStormWarn(): void {
    this.mgr.playSfx('storm', { volume: 0.78, minGapMs: 1500 });
  }

  playClick(): void {
    this.mgr.playSfx('click', { volume: 0.55, jitter: 0.05 });
  }
}

export const gameAudio = new GameAudio();
