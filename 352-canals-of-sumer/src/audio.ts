import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'gate'
  | 'build'
  | 'silt'
  | 'harvest'
  | 'raid_horn'
  | 'clash'
  | 'payoff'
  | 'click'
  | 'flood';

const SFX_URLS: Record<SfxKey, string> = {
  gate: 'assets/audio/sfx_gate.wav',
  build: 'assets/audio/sfx_build.wav',
  silt: 'assets/audio/sfx_silt.wav',
  harvest: 'assets/audio/sfx_harvest.wav',
  raid_horn: 'assets/audio/sfx_raid_horn.wav',
  clash: 'assets/audio/sfx_clash.wav',
  payoff: 'assets/audio/sfx_payoff.wav',
  click: 'assets/audio/sfx_click.wav',
  flood: 'assets/audio/sfx_flood.wav',
};

const BGM_KEY = 'bgm_sumer';
const BGM_URL = 'assets/audio/bgm_sumer.mp3';

class SumerAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.68,
      muteStorageKey: 'canals_of_sumer_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.manager.load({
      [BGM_KEY]: BGM_URL,
      ...SFX_URLS,
    });
  }

  unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm(BGM_KEY, { loop: true, volume: 0.36, fadeMs: 600 });
    }
  }

  play(key: SfxKey, volume = 0.7): void {
    this.manager.playSfx(key, { volume, jitter: 0.06 });
  }

  toggleMute(): boolean {
    return this.manager.toggleMute();
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }
}

export const sumerAudio = new SumerAudio();
