import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'wood_clack'
  | 'cipher_click'
  | 'radar_ping'
  | 'paper_rustle'
  | 'alert_chime'
  | 'convoy_arrive'
  | 'torpedo_hit';

export class AudioController {
  private readonly audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'convoy_cipher_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  async initAndUnlock(): Promise<void> {
    await this.audio.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.audio.load({
        bgm: 'assets/audio/ops_room_bgm.mp3',
        wood_clack: 'assets/audio/wood_clack.wav',
        cipher_click: 'assets/audio/cipher_click.wav',
        radar_ping: 'assets/audio/radar_ping.wav',
        paper_rustle: 'assets/audio/paper_rustle.wav',
        alert_chime: 'assets/audio/alert_chime.wav',
        convoy_arrive: 'assets/audio/convoy_arrive.wav',
        torpedo_hit: 'assets/audio/torpedo_hit.wav',
      });
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 700 });
    }
  }

  playSfx(key: SfxKey, opts?: { volume?: number; jitter?: number }): void {
    if (!this.loaded) return;
    this.audio.playSfx(key, {
      volume: opts?.volume ?? 0.7,
      jitter: opts?.jitter ?? 0.06,
    });
  }

  toggleMute(): boolean {
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }

  dispose(): void {
    this.audio.dispose();
  }
}
