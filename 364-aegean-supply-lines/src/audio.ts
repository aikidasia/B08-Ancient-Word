import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class AegeanAudio {
  private audio: AudioManager;
  private bgmLoaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'aegean_supply_lines_muted',
    });
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmLoaded) {
      this.bgmLoaded = true;
      this.audio
        .load({ bgm: 'assets/audio/aegean_theme.mp3' })
        .then(() => {
          if (!this.bgmStarted) {
            this.bgmStarted = true;
            this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
          }
        })
        .catch(() => {
          // Graceful fallback if audio decode fails in headless environments
        });
    } else if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 400 });
    }
  }

  public toggleMute(): boolean {
    this.audio.unlock();
    return this.audio.toggleMute();
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }

  /** Crisp bronze/parchment UI click */
  public playClick(): void {
    const ctx = this.audio.context;
    const dest = this.audio.sfxGain;
    if (!ctx || !dest || this.audio.isMuted()) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(260, now + 0.06);

    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  /** Trireme oar stroke & Aegean water splash */
  public playOarSplash(): void {
    const ctx = this.audio.context;
    const dest = this.audio.sfxGain;
    if (!ctx || !dest || this.audio.isMuted()) return;

    const now = ctx.currentTime;
    // Filtered noise burst for water splash
    const dur = 0.24;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.09));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(750, now);
    filter.frequency.exponentialRampToValueAtTime(320, now + dur);
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(dest);
    noise.start(now);

    // Subtle wooden hull/oar thud
    const thud = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(145, now);
    thud.frequency.exponentialRampToValueAtTime(68, now + 0.11);
    thudGain.gain.setValueAtTime(0.18, now);
    thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    thud.connect(thudGain);
    thudGain.connect(dest);
    thud.start(now);
    thud.stop(now + 0.13);
  }

  /** Silver drachma coin clink */
  public playCoinClink(): void {
    const ctx = this.audio.context;
    const dest = this.audio.sfxGain;
    if (!ctx || !dest || this.audio.isMuted()) return;

    const now = ctx.currentTime;
    const freqs = [1568, 2093];
    freqs.forEach((f, idx) => {
      const start = now + idx * 0.055;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, start);
      gain.gain.setValueAtTime(0.18, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(start);
      osc.stop(start + 0.23);
    });
  }

  /** Bronze war horn & frame drum for Spartan raids, revolts, or combat */
  public playWarHorn(): void {
    const ctx = this.audio.context;
    const dest = this.audio.sfxGain;
    if (!ctx || !dest || this.audio.isMuted()) return;

    const now = ctx.currentTime;
    // Low bronze salpinx horn
    const horn = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    horn.type = 'sawtooth';
    horn.frequency.setValueAtTime(165, now);
    horn.frequency.linearRampToValueAtTime(220, now + 0.14);
    horn.frequency.setValueAtTime(218, now + 0.36);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(680, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.07);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

    horn.connect(filter);
    filter.connect(gain);
    gain.connect(dest);
    horn.start(now);
    horn.stop(now + 0.52);

    // Frame drum beat
    const drum = ctx.createOscillator();
    const drumGain = ctx.createGain();
    drum.type = 'sine';
    drum.frequency.setValueAtTime(110, now);
    drum.frequency.exponentialRampToValueAtTime(48, now + 0.18);
    drumGain.gain.setValueAtTime(0.32, now);
    drumGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    drum.connect(drumGain);
    drumGain.connect(dest);
    drum.start(now);
    drum.stop(now + 0.21);
  }

  /** Season transition lyre chord */
  public playSeasonChime(): void {
    const ctx = this.audio.context;
    const dest = this.audio.sfxGain;
    if (!ctx || !dest || this.audio.isMuted()) return;

    const now = ctx.currentTime;
    const notes = [293.66, 349.23, 440.0, 587.33]; // D minor / Dorian lyre arpeggio
    notes.forEach((freq, i) => {
      const t = now + i * 0.06;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  }
}
