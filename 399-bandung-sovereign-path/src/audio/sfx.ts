import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'stamp'
  | 'seal'
  | 'pact'
  | 'crisis'
  | 'build'
  | 'decline'
  | 'turn'
  | 'victory'
  | 'gameover';

const SFX_MAP: Record<SfxKey, string> = {
  stamp: 'assets/audio/sfx_stamp.wav',
  seal: 'assets/audio/sfx_seal.wav',
  pact: 'assets/audio/sfx_pact.wav',
  crisis: 'assets/audio/sfx_crisis.wav',
  build: 'assets/audio/sfx_build.wav',
  decline: 'assets/audio/sfx_decline.wav',
  turn: 'assets/audio/sfx_turn.wav',
  victory: 'assets/audio/sfx_victory.wav',
  gameover: 'assets/audio/sfx_gameover.wav',
};

const BGM_KEY = 'bgm_bandung';

class GameAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'bandung_sovereign_muted',
      defaultSfxMinGapMs: 60,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    const tracks: Record<string, string> = {
      [BGM_KEY]: 'assets/audio/bandung_theme.mp3',
      ...SFX_MAP,
    };
    await this.mgr.load(tracks);
  }

  public unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm(BGM_KEY, { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  public play(key: SfxKey): void {
    this.mgr.unlock();
    this.mgr.playSfx(key, { volume: 0.75, jitter: 0.04 });
  }

  public toggleMute(): boolean {
    const next = this.mgr.toggleMute();
    return next;
  }

  public isMuted(): boolean {
    return this.mgr.isMuted();
  }
}

export const gameAudio = new GameAudio();
