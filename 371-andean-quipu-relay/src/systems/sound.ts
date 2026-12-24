import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/andean_bgm.mp3',
  knot_tie: 'assets/audio/sfx_knot_tie.wav',
  knot_untie: 'assets/audio/sfx_knot_untie.wav',
  conch: 'assets/audio/sfx_conch.wav',
  deliver_ok: 'assets/audio/sfx_deliver_ok.wav',
  deliver_bad: 'assets/audio/sfx_deliver_bad.wav',
  bridge_collapse: 'assets/audio/sfx_bridge_collapse.wav',
  fog: 'assets/audio/sfx_fog.wav',
  famine_warn: 'assets/audio/sfx_famine_warn.wav',
  unlock: 'assets/audio/sfx_unlock.wav',
  ui: 'assets/audio/sfx_ui.wav',
};

class SoundSystem {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'andean_quipu_relay_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  async initAndPlayBgm(): Promise<void> {
    this.audio.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.audio.load(TRACKS);
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  play(key: keyof typeof TRACKS, volume = 0.75, jitter = 0.04): void {
    if (!this.loaded) return;
    this.audio.playSfx(key, { volume, jitter });
  }

  toggleMute(): boolean {
    this.audio.unlock();
    return this.audio.toggleMute();
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }
}

export const sound = new SoundSystem();
