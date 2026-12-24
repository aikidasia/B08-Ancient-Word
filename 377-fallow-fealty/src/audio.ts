import { createAudio } from '@pillowfort/web-kit/audio';

export type SfxName = 'step' | 'tally' | 'harvest' | 'mill' | 'feast' | 'winter' | 'warn' | 'ui';

const audio = createAudio({
  bgmVolume: 0.34,
  sfxVolume: 0.62,
  muteStorageKey: 'fallow_fealty_muted',
  defaultSfxMinGapMs: 45,
});

let loadedPromise: Promise<void> | null = null;
let bgmStarted = false;

export function preloadAudioTracks(): Promise<void> {
  if (!loadedPromise) {
    loadedPromise = audio
      .load({
        bgm: 'assets/audio/manor_theme.mp3',
        step: 'assets/audio/sfx_step.wav',
        tally: 'assets/audio/sfx_tally.wav',
        harvest: 'assets/audio/sfx_harvest.wav',
        mill: 'assets/audio/sfx_mill.wav',
        feast: 'assets/audio/sfx_feast.wav',
        winter: 'assets/audio/sfx_winter.wav',
        warn: 'assets/audio/sfx_warn.wav',
        ui: 'assets/audio/sfx_ui.wav',
      })
      .then(() => undefined)
      .catch(() => undefined);
  }
  return loadedPromise;
}

export function unlockAndStartBgm(): void {
  audio.unlock();
  void preloadAudioTracks().then(() => {
    if (!bgmStarted) {
      bgmStarted = true;
      audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  });
}

export function playSfx(name: SfxName, opts?: { volume?: number; rate?: number; jitter?: number }): void {
  audio.playSfx(name, {
    volume: opts?.volume ?? 0.65,
    rate: opts?.rate ?? 1,
    jitter: opts?.jitter ?? 0.05,
  });
}

export function toggleAudioMute(): boolean {
  return audio.toggleMute();
}

export function isAudioMuted(): boolean {
  return audio.isMuted();
}
