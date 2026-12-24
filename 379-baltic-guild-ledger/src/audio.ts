import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'quill'
  | 'wax_seal'
  | 'coin_clink'
  | 'harbor_bell'
  | 'storm_waves'
  | 'reject_thud'
  | 'victory_chime';

export class SoundController {
  private audio: AudioManager;
  private loaded = false;
  private unlocked = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'baltic_guild_ledger_mute',
      defaultSfxMinGapMs: 55,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/baltic_bgm.mp3',
      quill: 'assets/audio/quill.wav',
      wax_seal: 'assets/audio/wax_seal.wav',
      coin_clink: 'assets/audio/coin_clink.wav',
      harbor_bell: 'assets/audio/harbor_bell.wav',
      storm_waves: 'assets/audio/storm_waves.wav',
      reject_thud: 'assets/audio/reject_thud.wav',
      victory_chime: 'assets/audio/victory_chime.wav',
    });
  }

  public unlockAndStartMusic(): void {
    this.audio.unlock();
    if (!this.unlocked) {
      this.unlocked = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  public play(key: SfxKey, volume = 0.75): void {
    if (!this.unlocked) return;
    this.audio.playSfx(key, { volume, jitter: 0.04 });
  }

  public toggleMute(): boolean {
    const next = !this.audio.isMuted();
    this.audio.setMuted(next);
    return next;
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }
}
