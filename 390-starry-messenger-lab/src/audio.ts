import { createAudio } from '@pillowfort/web-kit/audio';

const audio = createAudio({
  bgmVolume: 0.34,
  sfxVolume: 0.7,
  muteStorageKey: 'starry_messenger_muted',
  defaultSfxMinGapMs: 65
});

let loaded = false;
let bgmStarted = false;

export const sound = {
  async initAndUnlock(): Promise<void> {
    audio.unlock();
    if (!loaded) {
      loaded = true;
      await audio.load({
        bgm: 'assets/audio/bgm_padua_observatory.mp3',
        grind: 'assets/audio/sfx_grind.wav',
        ink: 'assets/audio/sfx_ink.wav',
        brass: 'assets/audio/sfx_brass_click.wav',
        fog: 'assets/audio/sfx_fog.wav',
        discovery: 'assets/audio/sfx_discovery.wav',
        page: 'assets/audio/sfx_page.wav',
        error: 'assets/audio/sfx_error.wav'
      });
    }
    if (!bgmStarted) {
      bgmStarted = true;
      audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  },

  grind(): void {
    audio.playSfx('grind', { volume: 0.42, jitter: 0.12, minGapMs: 140 });
  },

  ink(): void {
    audio.playSfx('ink', { volume: 0.65, jitter: 0.08, minGapMs: 80 });
  },

  brass(): void {
    audio.playSfx('brass', { volume: 0.6, jitter: 0.06, minGapMs: 70 });
  },

  fog(): void {
    audio.playSfx('fog', { volume: 0.38, minGapMs: 900 });
  },

  discovery(): void {
    audio.playSfx('discovery', { volume: 0.78, minGapMs: 250 });
  },

  page(): void {
    audio.playSfx('page', { volume: 0.52, jitter: 0.06, minGapMs: 120 });
  },

  error(): void {
    audio.playSfx('error', { volume: 0.55, minGapMs: 160 });
  },

  toggleMute(): boolean {
    return audio.toggleMute();
  },

  isMuted(): boolean {
    return audio.isMuted();
  }
};
