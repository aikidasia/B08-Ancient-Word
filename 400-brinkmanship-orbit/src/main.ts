import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import { loadState, registerAutoSave, saveState } from '@pillowfort/web-kit/platform';
import { OpsAudio } from './audio';
import {
  CRISIS_SCENARIOS,
  FALSE_ALARM_EVENTS,
  computeStrategicRank,
} from './data/crises';
import { TelemetryMapScene, TelemetryVisualState } from './scenes/TelemetryMapScene';
import { DefconLevel, GameState, HotspotId, LifetimeSave } from './types';
import { HudController } from './ui/HudController';

const STORAGE_KEY_LIFETIME = 'brinkmanship_orbit_lifetime_v1';
const DEFAULT_LIFETIME: LifetimeSave = {
  bestScore: 0,
  bestRank: '',
  runsCompleted: 0,
};

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function clampDefcon(val: number): DefconLevel {
  return clamp(Math.round(val), 1, 5) as DefconLevel;
}

function createInitialState(): GameState {
  return {
    screen: 'title',
    phase: 'briefing',
    crisisIndex: 0,
    totalCrises: CRISIS_SCENARIOS.length,
    year: CRISIS_SCENARIOS[0].year,
    defcon: 4,
    science: 10,
    trust: 45,
    score: 0,
    lives: 4,
    milestones: [],
    activeHotspot: CRISIS_SCENARIOS[0].hotspot,
    alarmActive: false,
    alarmRemainingSec: 0,
    alarmTotalSec: 0,
    currentAlarm: null,
    lastOutcome: null,
    victory: false,
    rankTitle: '',
    alarmsResolved: 0,
    player: {
      role: 'Senior Diplomatic & Aerospace Advisor',
      activeHotspot: CRISIS_SCENARIOS[0].hotspot,
    },
  };
}

class BrinkmanshipApp {
  public state: GameState = createInitialState();

  private readonly bus = new EventEmitter();
  private readonly audio = new OpsAudio();
  private readonly hud = new HudController(this.bus);

  private phaserGame!: Phaser.Game;
  private mapScene: TelemetryMapScene | null = null;
  private lifetime: LifetimeSave = { ...DEFAULT_LIFETIME };
  private paused = false;
  private alarmQueueIndices = new Set<number>([1, 3]); // Trigger false radar alarms after Crisis 2 & Crisis 4
  private nextAlarmCursor = 0;
  private alarmKlaxonAccum = 0;
  private lastGamepadButtons: boolean[] = [];
  private rafId = 0;
  private lastTickMs = 0;

  public async boot(): Promise<void> {
    // Wait briefly for offline OFL fonts so canvas labels render cleanly
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 600)),
      ]);
    } catch {
      // ignore
    }

    // Hydrate lifetime records safely
    const rawLifetime = await loadState<Partial<LifetimeSave>>(STORAGE_KEY_LIFETIME, DEFAULT_LIFETIME);
    this.lifetime = {
      bestScore: Number.isFinite(rawLifetime?.bestScore) ? Number(rawLifetime.bestScore) : 0,
      bestRank: typeof rawLifetime?.bestRank === 'string' ? rawLifetime.bestRank : '',
      runsCompleted: Number.isFinite(rawLifetime?.runsCompleted) ? Number(rawLifetime.runsCompleted) : 0,
    };
    this.hud.setBestRecord(this.lifetime);
    this.hud.updateMuteButton(this.audio.isMuted());

    // Preload audio buffers
    void this.audio.preload();

    // Wire UI & scene events
    this.bindEvents();

    // Boot Phaser 4 world telemetry scene
    const scene = new TelemetryMapScene();
    this.mapScene = scene;

    this.phaserGame = new Phaser.Game({
      type: Phaser.AUTO,
      parent: 'game-container',
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: '#0b1117',
      scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.NO_CENTER,
      },
      render: {
        antialias: true,
        mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      },
      scene: [scene],
    });

    this.phaserGame.scene.start('TelemetryMapScene', {
      bus: this.bus,
      initialState: this.buildVisualState(),
    });

    // Handle WebGL context loss gracefully
    this.phaserGame.events.once('ready', () => {
      const canvas = this.phaserGame.canvas;
      if (canvas) {
        canvas.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
        });
      }
    });

    // Register auto-save for lifetime records
    registerAutoSave(() => ({ [STORAGE_KEY_LIFETIME]: this.lifetime }), {
      intervalMs: 15000,
    });

    // Expose deterministic window.game handle
    window.game = {
      state: this.state,
      sim: (seconds: number) => this.stepSimulation(seconds),
      pause: () => {
        this.paused = true;
      },
      resume: () => {
        this.paused = false;
      },
      startGame: () => this.startGame(),
      chooseOption: (idx: number) => this.chooseOption(idx),
      continueNext: () => this.continueNext(),
      resolveAlarm: (holdFire: boolean) => this.resolveAlarm(holdFire),
      restart: () => this.restartGame(),
    };

    this.hud.render(this.state);
    this.lastTickMs = performance.now();
    this.rafId = requestAnimationFrame((now) => this.tickLoop(now));
  }

  private bindEvents(): void {
    this.bus.on('scene-ready', () => {
      this.hud.setSceneReady();
      this.syncTelemetryScene();
    });

    this.bus.on('hotspot-selected', (id: HotspotId) => {
      this.audio.unlockAndStartBgm();
      this.audio.playRadarPing();
      this.hud.showHotspotIntel(id);
    });

    this.bus.on('ui-start', () => this.startGame());
    this.bus.on('ui-restart', () => this.restartGame());
    this.bus.on('ui-choose-option', (idx: number) => this.chooseOption(idx));
    this.bus.on('ui-continue', () => this.continueNext());
    this.bus.on('ui-alarm-decision', (holdFire: boolean) => this.resolveAlarm(holdFire));
    this.bus.on('ui-toggle-mute', () => {
      const muted = this.audio.toggleMute();
      this.hud.updateMuteButton(muted);
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      if (e.key === 'm' || e.key === 'M') {
        const muted = this.audio.toggleMute();
        this.hud.updateMuteButton(muted);
        return;
      }
      if (this.state.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        this.startGame();
        return;
      }
      if (this.state.screen === 'gameover' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        this.restartGame();
        return;
      }
      if (this.state.screen === 'playing') {
        if (this.state.alarmActive) {
          if (e.key === '1' || e.key === 'Enter' || e.key === 'h' || e.key === 'H') {
            this.resolveAlarm(true);
          } else if (e.key === '2' || e.key === 'l' || e.key === 'L') {
            this.resolveAlarm(false);
          }
          return;
        }
        if (this.state.phase === 'briefing') {
          const num = Number(e.key);
          if (num >= 1 && num <= 4) {
            this.chooseOption(num - 1);
          }
        } else if (this.state.phase === 'outcome' && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          this.continueNext();
        }
      }
    });
  }

  private tickLoop(now: number): void {
    const dt = Math.min((now - this.lastTickMs) / 1000, 0.1);
    this.lastTickMs = now;

    if (!this.paused) {
      this.updateLogic(dt);
      this.pollGamepad();
    }

    this.rafId = requestAnimationFrame((t) => this.tickLoop(t));
  }

  private stepSimulation(seconds: number): void {
    const total = Math.max(0, seconds);
    const step = 1 / 60;
    let remaining = total;
    while (remaining > 0.0001) {
      const dt = Math.min(step, remaining);
      this.updateLogic(dt);
      this.mapScene?.advanceSim(dt);
      remaining -= dt;
    }
    this.hud.render(this.state);
  }

  private updateLogic(dt: number): void {
    if (this.state.screen === 'playing' && this.state.alarmActive) {
      this.state.alarmRemainingSec = Math.max(0, this.state.alarmRemainingSec - dt);
      this.alarmKlaxonAccum += dt;
      if (this.alarmKlaxonAccum >= 1.35) {
        this.alarmKlaxonAccum = 0;
        this.audio.playAlarmKlaxon();
      }
      if (this.state.alarmRemainingSec <= 0) {
        this.handleAlarmTimeout();
      } else {
        this.hud.render(this.state);
      }
    }
  }

  private pollGamepad(): void {
    const pads = navigator.getGamepads?.();
    if (!pads) return;
    const pad = pads.find((p) => p && p.connected);
    if (!pad) return;

    const pressed = (idx: number): boolean => {
      const cur = Boolean(pad.buttons[idx]?.pressed);
      const prev = Boolean(this.lastGamepadButtons[idx]);
      this.lastGamepadButtons[idx] = cur;
      return cur && !prev;
    };

    if (this.state.screen === 'title' && (pressed(0) || pressed(9))) {
      this.startGame();
    } else if (this.state.screen === 'gameover' && (pressed(0) || pressed(9))) {
      this.restartGame();
    } else if (this.state.screen === 'playing') {
      if (this.state.alarmActive) {
        if (pressed(0)) this.resolveAlarm(true);
        else if (pressed(1)) this.resolveAlarm(false);
      } else if (this.state.phase === 'briefing') {
        if (pressed(0)) this.chooseOption(0);
        else if (pressed(1)) this.chooseOption(1);
        else if (pressed(2)) this.chooseOption(2);
      } else if (this.state.phase === 'outcome' && pressed(0)) {
        this.continueNext();
      }
    }
  }

  public startGame(): void {
    this.audio.unlockAndStartBgm();
    this.audio.playRadarPing();
    this.resetRunState('playing');
    this.bus.emit('telemetry-ping', this.state.activeHotspot, 0xf59e0b);
  }

  public restartGame(): void {
    this.audio.unlockAndStartBgm();
    this.audio.playClick();
    this.resetRunState('playing');
    this.bus.emit('telemetry-ping', this.state.activeHotspot, 0x38bdf8);
  }

  private resetRunState(screen: 'title' | 'playing'): void {
    const fresh = createInitialState();
    Object.assign(this.state, fresh, { screen });
    this.nextAlarmCursor = 0;
    this.alarmKlaxonAccum = 0;
    this.syncTelemetryScene();
    this.hud.render(this.state);
  }

  public chooseOption(index: number): void {
    if (this.state.screen !== 'playing' || this.state.phase !== 'briefing' || this.state.alarmActive) {
      return;
    }
    const crisis = CRISIS_SCENARIOS[this.state.crisisIndex];
    const opt = crisis?.options[index];
    if (!opt) return;

    this.audio.unlockAndStartBgm();
    this.audio.playClick();

    const nextDefcon = clampDefcon(this.state.defcon + opt.defconDelta);
    this.state.defcon = nextDefcon;
    this.state.lives = Math.max(0, nextDefcon - 1);
    this.state.science = clamp(this.state.science + opt.scienceDelta, 0, 100);
    this.state.trust = clamp(this.state.trust + opt.trustDelta, 0, 100);
    this.state.score = Math.max(0, this.state.score + opt.scoreDelta);

    if (opt.milestoneUnlocked && !this.state.milestones.includes(opt.milestoneUnlocked)) {
      this.state.milestones.push(opt.milestoneUnlocked);
    }

    // Immediate DEFCON 1 nuclear brink catastrophe
    if (this.state.defcon <= 1) {
      this.audio.playDefconSpike();
      this.finishGame(false);
      return;
    }

    if (opt.defconDelta < 0) {
      this.audio.playDefconSpike();
      this.bus.emit('telemetry-ping', crisis.hotspot, 0xef4444);
    } else if (opt.milestoneUnlocked || opt.defconDelta > 0) {
      this.audio.playChime();
      this.bus.emit('telemetry-ping', opt.arcTarget ?? crisis.hotspot, 0x10b981);
    } else {
      this.audio.playRadarPing();
      this.bus.emit('telemetry-ping', crisis.hotspot, 0x38bdf8);
    }

    this.state.lastOutcome = {
      headline: opt.outcomeHeadline,
      text: opt.outcomeText,
      defconDelta: opt.defconDelta,
      scienceDelta: opt.scienceDelta,
      trustDelta: opt.trustDelta,
      milestoneUnlocked: opt.milestoneUnlocked,
    };
    this.state.phase = 'outcome';
    this.syncTelemetryScene(opt.arcTarget);
    this.hud.render(this.state);
  }

  public continueNext(): void {
    if (this.state.screen !== 'playing' || this.state.phase !== 'outcome' || this.state.alarmActive) {
      return;
    }
    this.audio.playClick();

    // If this was a crisis outcome (not an alarm outcome), check if a False Radar Alarm interrupts before the next crisis
    const wasAlarmOutcome = Boolean(this.state.lastOutcome?.isAlarmResult);
    if (!wasAlarmOutcome && this.alarmQueueIndices.has(this.state.crisisIndex)) {
      const alarm = FALSE_ALARM_EVENTS[this.nextAlarmCursor % FALSE_ALARM_EVENTS.length];
      this.nextAlarmCursor += 1;
      this.triggerFalseAlarm(alarm);
      return;
    }

    // Advance to next crisis or victory
    const nextIdx = this.state.crisisIndex + 1;
    if (nextIdx >= CRISIS_SCENARIOS.length) {
      this.finishGame(true);
      return;
    }

    const nextCrisis = CRISIS_SCENARIOS[nextIdx];
    this.state.crisisIndex = nextIdx;
    this.state.year = nextCrisis.year;
    this.state.activeHotspot = nextCrisis.hotspot;
    this.state.player.activeHotspot = nextCrisis.hotspot;
    this.state.phase = 'briefing';
    this.state.lastOutcome = null;

    this.audio.playRadarPing();
    this.bus.emit('telemetry-ping', nextCrisis.hotspot, 0xf59e0b);
    this.syncTelemetryScene();
    this.hud.render(this.state);
  }

  private triggerFalseAlarm(alarm: (typeof FALSE_ALARM_EVENTS)[number]): void {
    this.state.alarmActive = true;
    this.state.phase = 'alarm';
    this.state.currentAlarm = alarm;
    this.state.alarmTotalSec = alarm.durationSec;
    this.state.alarmRemainingSec = alarm.durationSec;
    this.state.activeHotspot = alarm.hotspot;
    this.state.player.activeHotspot = alarm.hotspot;
    this.alarmKlaxonAccum = 0;

    this.audio.playAlarmKlaxon();
    this.bus.emit('telemetry-ping', alarm.hotspot, 0xef4444);
    this.syncTelemetryScene();
    this.hud.render(this.state);
  }

  public resolveAlarm(holdFire: boolean): void {
    if (this.state.screen !== 'playing' || !this.state.alarmActive || !this.state.currentAlarm) {
      return;
    }
    const alarm = this.state.currentAlarm;
    this.state.alarmActive = false;
    this.state.currentAlarm = null;

    if (!holdFire) {
      // Panicked retaliation -> immediate DEFCON 1 catastrophe
      this.state.defcon = 1;
      this.state.lives = 0;
      this.audio.playDefconSpike();
      this.finishGame(false);
      return;
    }

    // Held fire on false alarm -> reward nerve & verification
    this.state.alarmsResolved += 1;
    this.state.trust = clamp(this.state.trust + 10, 0, 100);
    this.state.science = clamp(this.state.science + 5, 0, 100);
    this.state.score += 300;
    this.audio.playChime();
    this.bus.emit('telemetry-ping', alarm.hotspot, 0x10b981);

    this.state.lastOutcome = {
      headline: 'FALSE RADAR ALARM VERIFIED',
      text: alarm.verifiedReport,
      defconDelta: 0,
      scienceDelta: 5,
      trustDelta: 10,
      milestoneUnlocked: 'Early-Warning Nerve Discipline',
      isAlarmResult: true,
    };
    if (!this.state.milestones.includes('Early-Warning Nerve Discipline')) {
      this.state.milestones.push('Early-Warning Nerve Discipline');
    }
    this.state.phase = 'outcome';
    this.syncTelemetryScene();
    this.hud.render(this.state);
  }

  private handleAlarmTimeout(): void {
    const alarm = this.state.currentAlarm;
    this.state.alarmActive = false;
    this.state.currentAlarm = null;

    const nextDefcon = clampDefcon(this.state.defcon - 1);
    this.state.defcon = nextDefcon;
    this.state.lives = Math.max(0, nextDefcon - 1);
    this.state.trust = clamp(this.state.trust - 10, 0, 100);
    this.audio.playDefconSpike();

    if (this.state.defcon <= 1) {
      this.finishGame(false);
      return;
    }

    this.state.lastOutcome = {
      headline: 'COMMAND HESITATION — ALERT ELEVATED',
      text: `Countdown expired before ${alarm?.station ?? 'radar'} telemetry was verified. Strategic forces escalated one DEFCON step before engineers confirmed a false positive.`,
      defconDelta: -1,
      scienceDelta: 0,
      trustDelta: -10,
      isAlarmResult: true,
    };
    this.state.phase = 'outcome';
    this.syncTelemetryScene();
    this.hud.render(this.state);
  }

  private finishGame(victory: boolean): void {
    this.state.screen = 'gameover';
    this.state.victory = victory;
    this.state.alarmActive = false;

    if (victory) {
      // Final bonus for low tension, science, and diplomatic trust
      const bonus = this.state.defcon * 150 + this.state.science * 5 + this.state.trust * 5;
      this.state.score += bonus;
      this.audio.playChime();
    }

    this.state.rankTitle = computeStrategicRank(
      victory,
      this.state.defcon,
      this.state.science,
      this.state.trust
    );

    // Save lifetime high score & best rank
    this.lifetime.runsCompleted += 1;
    if (this.state.score > this.lifetime.bestScore) {
      this.lifetime.bestScore = this.state.score;
      this.lifetime.bestRank = this.state.rankTitle;
    }
    this.hud.setBestRecord(this.lifetime);
    void saveState(STORAGE_KEY_LIFETIME, this.lifetime);

    this.syncTelemetryScene();
    this.hud.render(this.state);
  }

  private buildVisualState(arcOverride?: HotspotId): TelemetryVisualState {
    const crisis = CRISIS_SCENARIOS[this.state.crisisIndex] ?? CRISIS_SCENARIOS[0];
    return {
      activeHotspot: this.state.activeHotspot,
      secondaryHotspot: arcOverride ?? crisis.secondaryHotspot,
      defcon: this.state.defcon,
      science: this.state.science,
      alarmActive: this.state.alarmActive,
    };
  }

  private syncTelemetryScene(arcOverride?: HotspotId): void {
    this.bus.emit('telemetry-sync', this.buildVisualState(arcOverride));
  }
}

const app = new BrinkmanshipApp();
void app.boot();
