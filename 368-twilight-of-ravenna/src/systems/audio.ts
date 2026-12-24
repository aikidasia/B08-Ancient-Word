import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SoundKey =
  | 'wax_click'
  | 'coin_clink'
  | 'debase_forge'
  | 'parchment'
  | 'crisis_horn'
  | 'rebel_drum'
  | 'season_advance'
  | 'victory_fanfare';

export class WarRoomAudio {
  private readonly audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.65,
      muteStorageKey: 'twilight_of_ravenna_muted',
      defaultSfxMinGapMs: 40,
    });
  }

  public async initAndUnlock(): Promise<void> {
    this.audio.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.audio.load({
        bgm: 'assets/audio/ravenna_theme.mp3',
        wax_click: 'assets/audio/wax_click.wav',
        coin_clink: 'assets/audio/coin_clink.wav',
        debase_forge: 'assets/audio/debase_forge.wav',
        parchment: 'assets/audio/parchment.wav',
        crisis_horn: 'assets/audio/crisis_horn.wav',
        rebel_drum: 'assets/audio/rebel_drum.wav',
        season_advance: 'assets/audio/season_advance.wav',
        victory_fanfare: 'assets/audio/victory_fanfare.wav',
      });
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 900 });
    }
  }

  public playSfx(key: SoundKey, volume = 0.7): void {
    this.audio.unlock();
    if (!this.loaded) {
      void this.initAndUnlock();
      return;
    }
    this.audio.playSfx(key, { volume, jitter: 0.04 });
  }

  public toggleMute(): boolean {
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }

  public dispose(): void {
    this.audio.dispose();
  }
}
