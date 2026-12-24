import { createAudio } from '@pillowfort/web-kit/audio';

export const sound = createAudio({
  bgmVolume: 0.34,
  sfxVolume: 0.65,
  muteStorageKey: 'yam_relay_muted',
  defaultSfxMinGapMs: 65,
});

let loaded = false;
let bgmStarted = false;

export async function initAudio(): Promise<void> {
  sound.unlock();
  if (!loaded) {
    loaded = true;
    await sound.load({
      bgm: 'assets/audio/steppe_theme.mp3',
      build: 'assets/audio/station_build.wav',
      restock: 'assets/audio/fodder_restock.wav',
      paiza: 'assets/audio/paiza_stamp.wav',
      decree: 'assets/audio/decree_horn.wav',
      swap: 'assets/audio/horse_swap.wav',
      deliver: 'assets/audio/delivery_complete.wav',
      bandit: 'assets/audio/bandit_alert.wav',
      blizzard: 'assets/audio/blizzard_wind.wav',
      click: 'assets/audio/ui_click.wav',
    });
  }
  if (!bgmStarted) {
    bgmStarted = true;
    sound.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
  }
}

export function playSfx(
  key: 'build' | 'restock' | 'paiza' | 'decree' | 'swap' | 'deliver' | 'bandit' | 'blizzard' | 'click',
  volume = 0.65,
): void {
  if (!loaded) return;
  sound.playSfx(key, { volume, jitter: 0.05 });
}
