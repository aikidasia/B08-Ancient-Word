import EventEmitter from 'eventemitter3';
import type {
  ActiveEvent,
  BargeEntity,
  CrewAllocation,
  PyramidStyle,
  ScreenState,
  SeasonId,
  SimSnapshot,
  SiteId,
} from './types';

export interface SimEvents {
  stateChanged: (snap: SimSnapshot) => void;
  bargeArrived: (cargo: number) => void;
  tierCompleted: (tier: number) => void;
  sandstormStarted: () => void;
  floodStarted: () => void;
  inspectionResult: (passed: boolean, summary: string) => void;
  blockPlaced: () => void;
  warning: (reason: string) => void;
  gameOver: (victory: boolean, snap: SimSnapshot) => void;
}

const SECONDS_PER_DAY = 2.0;
const MAX_DAYS = 90;
const TOTAL_CREWS = 12;
const INSPECTION_DAYS = [25, 50, 75];

export class PyramidSim extends EventEmitter<SimEvents> {
  private screen: ScreenState = 'title';
  private style: PyramidStyle = 'stepped';
  private paused = false;
  private speedMultiplier: 1 | 2 = 1;

  private elapsedDays = 0;
  private stone = 45;
  private rations = 65;
  private morale = 86;
  private crews: CrewAllocation = { quarry: 3, harbor: 2, bakery: 3, pyramid: 2 };
  private blocksPlaced = 0;
  private blocksRequired = 320;
  private lastTier = 0;

  private emergencyRations = false;
  private bargeCooldown = 0;
  private autoBargeTimer = 3.5;
  private nextBargeId = 1;
  private barges: BargeEntity[] = [];

  private activeEvent: ActiveEvent = {
    type: 'none',
    title: '',
    detail: '',
    remainingSeconds: 0,
  };
  private nextWeatherTimer = 18;
  private weatherCycleIndex = 0;
  private triggeredInspections = new Set<number>();
  private inspectionsPassed = 0;
  private inspectionsTotal = 0;

  private score = 0;
  private bestScore = 0;
  private victory = false;
  private endReason = '';
  private selectedSite: SiteId = 'pyramid';

  private blockSfxAccum = 0;
  private lastHaltState = false;

  constructor() {
    super();
    this.seedAmbientBarges();
  }

  private seedAmbientBarges(): void {
    this.barges = [
      { id: this.nextBargeId++, progress: 0.35, cargo: 12, delivered: false, express: false },
    ];
  }

  setBestScore(val: number): void {
    if (Number.isFinite(val) && val > this.bestScore) {
      this.bestScore = Math.floor(val);
    }
  }

  setStyle(style: PyramidStyle): void {
    this.style = style;
    this.blocksRequired = style === 'smooth' ? 400 : 320;
    this.emit('stateChanged', this.getSnapshot());
  }

  startNewRun(style?: PyramidStyle): void {
    if (style) this.style = style;
    this.screen = 'playing';
    this.paused = false;
    this.speedMultiplier = 1;
    this.elapsedDays = 0;
    this.stone = 45;
    this.rations = 65;
    this.morale = 86;
    this.crews = { quarry: 3, harbor: 2, bakery: 3, pyramid: 2 };
    this.blocksPlaced = 0;
    this.blocksRequired = this.style === 'smooth' ? 400 : 320;
    this.lastTier = 0;
    this.emergencyRations = false;
    this.bargeCooldown = 0;
    this.autoBargeTimer = 2.5;
    this.barges = [
      { id: this.nextBargeId++, progress: 0.25, cargo: 14, delivered: false, express: false },
    ];
    this.activeEvent = { type: 'none', title: '', detail: '', remainingSeconds: 0 };
    this.nextWeatherTimer = 16;
    this.weatherCycleIndex = 0;
    this.triggeredInspections.clear();
    this.inspectionsPassed = 0;
    this.inspectionsTotal = 0;
    this.score = 0;
    this.victory = false;
    this.endReason = '';
    this.selectedSite = 'pyramid';
    this.blockSfxAccum = 0;
    this.lastHaltState = false;
    this.emit('stateChanged', this.getSnapshot());
  }

  setPaused(p: boolean): void {
    if (this.screen !== 'playing') return;
    this.paused = p;
    this.emit('stateChanged', this.getSnapshot());
  }

  togglePause(): boolean {
    if (this.screen !== 'playing') return false;
    this.paused = !this.paused;
    this.emit('stateChanged', this.getSnapshot());
    return this.paused;
  }

  toggleSpeed(): 1 | 2 {
    this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
    this.emit('stateChanged', this.getSnapshot());
    return this.speedMultiplier;
  }

  selectSite(site: SiteId): void {
    this.selectedSite = site;
    this.emit('stateChanged', this.getSnapshot());
  }

  getRestingCrews(): number {
    const used =
      this.crews.quarry + this.crews.harbor + this.crews.bakery + this.crews.pyramid;
    return Math.max(0, TOTAL_CREWS - used);
  }

  assignCrew(site: SiteId, delta: number): boolean {
    if (this.screen !== 'playing') return false;
    if (delta > 0) {
      if (this.getRestingCrews() < delta) return false;
      this.crews[site] += delta;
    } else if (delta < 0) {
      if (this.crews[site] + delta < 0) return false;
      this.crews[site] += delta;
    } else {
      return false;
    }
    this.selectedSite = site;
    this.emit('stateChanged', this.getSnapshot());
    return true;
  }

  dispatchBarge(): boolean {
    if (this.screen !== 'playing') return false;
    if (this.bargeCooldown > 0) return false;
    if (this.activeEvent.type === 'sandstorm') return false;
    const season = this.getSeason();
    const isFlood = season === 'akhet' || this.activeEvent.type === 'flood';
    const cargo = Math.round((14 + this.crews.harbor * 4) * (isFlood ? 1.4 : 1.0));
    this.barges.push({
      id: this.nextBargeId++,
      progress: 0.0,
      cargo,
      delivered: false,
      express: true,
    });
    this.bargeCooldown = isFlood ? 7.5 : 10.5;
    this.emit('stateChanged', this.getSnapshot());
    return true;
  }

  toggleEmergencyRations(): boolean {
    if (this.screen !== 'playing') return false;
    this.emergencyRations = !this.emergencyRations;
    if (this.emergencyRations) {
      this.rations = Math.min(140, this.rations + 22);
      this.morale = Math.max(5, this.morale - 4);
    }
    this.emit('stateChanged', this.getSnapshot());
    return this.emergencyRations;
  }

  getSeason(): SeasonId {
    const cycleDay = this.elapsedDays % 45;
    if (cycleDay < 15) return 'akhet';
    if (cycleDay < 30) return 'peret';
    return 'shemu';
  }

  private getSeasonMeta(season: SeasonId): { label: string; effect: string } {
    if (season === 'akhet') {
      return { label: 'Akhet (Flood)', effect: 'Barges +40% • Quarry Flooded' };
    }
    if (season === 'peret') {
      return { label: 'Peret (Growing)', effect: 'Balanced Quarry & River' };
    }
    return { label: 'Shemu (Harvest)', effect: 'Bakery +30% • Low River' };
  }

  private computeRates() {
    const season = this.getSeason();
    const isSandstorm = this.activeEvent.type === 'sandstorm';
    const isFloodSurge = this.activeEvent.type === 'flood';
    const isFlood = season === 'akhet' || isFloodSurge;

    const moraleFactor = this.morale >= 60 ? 1.0 : this.morale >= 35 ? 0.78 : 0.55;
    const quarryMult = isSandstorm ? 0 : isFlood ? 0.55 : 1.0;
    const bakeryMult = season === 'shemu' ? 1.3 : 1.0;
    const harborMult = isSandstorm ? 0 : isFlood ? 1.45 : season === 'shemu' ? 0.75 : 1.0;

    const activeCrews = TOTAL_CREWS - this.getRestingCrews();
    const rationDrainBase = activeCrews * 1.15 + this.getRestingCrews() * 0.45;
    const rationDrainPerDay = this.emergencyRations
      ? rationDrainBase * 0.52
      : rationDrainBase;

    const bakeryRationsPerDay = this.crews.bakery * 4.4 * bakeryMult * moraleFactor;
    const quarryStonePerDay = this.crews.quarry * 2.5 * quarryMult * moraleFactor;
    const harborStonePerDay = this.crews.harbor * 2.3 * harborMult * moraleFactor;

    let haltReason = '';
    if (isSandstorm) {
      haltReason = 'Sandstorm halts outdoor labor';
    } else if (this.rations <= 0.2) {
      haltReason = 'Food shortage halts stone haulers';
    } else if (this.stone <= 0.5 && this.crews.pyramid > 0) {
      haltReason = 'Quarry & barge bottleneck (no stone)';
    }

    const haulersHalted =
      isSandstorm || this.rations <= 0.2 || (this.stone <= 0.5 && this.crews.pyramid > 0);

    const pyramidBlocksPerDay = haulersHalted
      ? 0
      : this.crews.pyramid * 2.65 * moraleFactor;

    return {
      quarryStonePerDay,
      harborStonePerDay,
      bakeryRationsPerDay,
      rationDrainPerDay,
      pyramidBlocksPerDay,
      haulersHalted,
      haltReason,
      isSandstorm,
      isFlood,
    };
  }

  step(realDtSeconds: number): void {
    const clampedDt = Math.min(Math.max(realDtSeconds, 0), 0.25);

    // Gentle ambient barge motion on title screen so the live world feels alive
    if (this.screen === 'title') {
      for (const b of this.barges) {
        b.progress += clampedDt * 0.08;
      }
      this.barges = this.barges.filter((b) => b.progress < 2.0);
      if (this.barges.length === 0) {
        this.barges.push({
          id: this.nextBargeId++,
          progress: 0,
          cargo: 12,
          delivered: false,
          express: false,
        });
      }
      return;
    }

    if (this.screen !== 'playing' || this.paused) return;

    const dt = clampedDt * this.speedMultiplier;
    const dayDt = dt / SECONDS_PER_DAY;
    this.elapsedDays = Math.min(MAX_DAYS, this.elapsedDays + dayDt);

    if (this.bargeCooldown > 0) {
      this.bargeCooldown = Math.max(0, this.bargeCooldown - dt);
    }

    // Active event countdown
    if (this.activeEvent.type !== 'none') {
      this.activeEvent.remainingSeconds -= dt;
      if (this.activeEvent.remainingSeconds <= 0) {
        this.activeEvent = { type: 'none', title: '', detail: '', remainingSeconds: 0 };
      }
    }

    // Scheduled weather events (Flood Surge & Sandstorm Surge)
    this.nextWeatherTimer -= dt;
    if (this.nextWeatherTimer <= 0 && this.activeEvent.type === 'none') {
      this.triggerWeatherEvent();
    }

    // Periodic Royal Inspections (Days 25, 50, 75)
    const currentDayInt = Math.floor(this.elapsedDays);
    for (const inspDay of INSPECTION_DAYS) {
      if (currentDayInt >= inspDay && !this.triggeredInspections.has(inspDay)) {
        this.triggeredInspections.add(inspDay);
        this.runRoyalInspection(inspDay);
      }
    }

    const rates = this.computeRates();

    // Update rations
    this.rations = Math.max(
      0,
      Math.min(160, this.rations + (rates.bakeryRationsPerDay - rates.rationDrainPerDay) * dayDt)
    );

    // Update quarry stone production
    this.stone = Math.min(260, this.stone + rates.quarryStonePerDay * dayDt);

    // Auto-dispatch scheduled barges when harbor crews are assigned
    if (this.crews.harbor > 0 && !rates.isSandstorm) {
      const bargeInterval = rates.isFlood ? 5.2 : this.getSeason() === 'shemu' ? 8.5 : 6.8;
      this.autoBargeTimer -= dt;
      if (this.autoBargeTimer <= 0) {
        this.autoBargeTimer = bargeInterval;
        const cargo = Math.round(
          (6 + this.crews.harbor * 3.4) * (rates.isFlood ? 1.35 : 1.0)
        );
        this.barges.push({
          id: this.nextBargeId++,
          progress: 0,
          cargo,
          delivered: false,
          express: false,
        });
      }
    }

    // Move barges along the Nile
    const bargeSpeed = rates.isSandstorm
      ? 0.04
      : rates.isFlood
      ? 0.24
      : this.getSeason() === 'shemu'
      ? 0.12
      : 0.17;
    for (const b of this.barges) {
      b.progress += dt * bargeSpeed * (b.express ? 1.25 : 1.0);
      if (!b.delivered && b.progress >= 1.0) {
        b.delivered = true;
        this.stone = Math.min(260, this.stone + b.cargo);
        this.emit('bargeArrived', b.cargo);
      }
    }
    this.barges = this.barges.filter((b) => b.progress < 2.0);

    // Pyramid construction
    if (!rates.haulersHalted && rates.pyramidBlocksPerDay > 0) {
      const possibleBlocks = Math.min(this.stone, rates.pyramidBlocksPerDay * dayDt);
      this.stone = Math.max(0, this.stone - possibleBlocks);
      this.blocksPlaced = Math.min(this.blocksRequired, this.blocksPlaced + possibleBlocks);
      this.score += possibleBlocks * 2.2;
      this.blockSfxAccum += possibleBlocks;
      if (this.blockSfxAccum >= 6) {
        this.blockSfxAccum -= 6;
        this.emit('blockPlaced');
      }
    }

    // Tier completion check (5 tiers: 20%, 40%, 60%, 80%, 100%)
    const currentTier = Math.min(
      4,
      Math.floor((this.blocksPlaced / this.blocksRequired) * 4.999)
    );
    if (currentTier > this.lastTier) {
      this.lastTier = currentTier;
      this.morale = Math.min(100, this.morale + 5);
      this.score += 75;
      this.emit('tierCompleted', currentTier);
    }

    // Morale dynamics
    let moraleDeltaPerDay = 0;
    const resting = this.getRestingCrews();
    moraleDeltaPerDay += resting * 1.15; // Resting crews boost morale
    if (resting === 0) moraleDeltaPerDay -= 1.6; // Overworked workforce!
    if (this.rations <= 0.2) moraleDeltaPerDay -= 8.5; // Starvation drains morale fast
    else if (this.rations >= 35) moraleDeltaPerDay += 0.9;
    if (this.emergencyRations) moraleDeltaPerDay -= 3.2;
    if (rates.isSandstorm) moraleDeltaPerDay -= 1.2;

    this.morale = Math.max(0, Math.min(100, this.morale + moraleDeltaPerDay * dayDt));

    if (rates.haulersHalted && !this.lastHaltState && !rates.isSandstorm) {
      this.emit('warning', rates.haltReason);
    }
    this.lastHaltState = rates.haulersHalted;

    // Check victory / defeat
    if (this.blocksPlaced >= this.blocksRequired - 0.01) {
      this.blocksPlaced = this.blocksRequired;
      const daysRemaining = Math.max(0, Math.ceil(MAX_DAYS - this.elapsedDays));
      const styleBonus = this.style === 'smooth' ? 350 : 120;
      this.score = Math.round(
        this.score + daysRemaining * 22 + this.morale * 4 + styleBonus
      );
      this.bestScore = Math.max(this.bestScore, this.score);
      this.screen = 'gameover';
      this.victory = true;
      this.endReason =
        this.style === 'smooth'
          ? `The gleaming smooth-cased pyramid rises over Giza with ${daysRemaining} days to spare before the Pharaoh's Jubilee!`
          : `The majestic stepped pyramid stands complete with ${daysRemaining} days to spare before the Pharaoh's Jubilee!`;
      const snap = this.getSnapshot();
      this.emit('gameOver', true, snap);
      this.emit('stateChanged', snap);
      return;
    }

    if (this.morale <= 0.05) {
      this.morale = 0;
      this.score = Math.round(this.score);
      this.bestScore = Math.max(this.bestScore, this.score);
      this.screen = 'gameover';
      this.victory = false;
      this.endReason =
        'Worker morale collapsed after prolonged shortages and fatigue. The crews laid down their ropes and halted construction.';
      const snap = this.getSnapshot();
      this.emit('gameOver', false, snap);
      this.emit('stateChanged', snap);
      return;
    }

    if (this.elapsedDays >= MAX_DAYS) {
      this.score = Math.round(this.score);
      this.bestScore = Math.max(this.bestScore, this.score);
      this.screen = 'gameover';
      this.victory = false;
      this.endReason = `The Pharaoh's Jubilee arrived with the pyramid at ${Math.floor(
        (this.blocksPlaced / this.blocksRequired) * 100
      )}% completion. Tighter barge and quarry scheduling is needed!`;
      const snap = this.getSnapshot();
      this.emit('gameOver', false, snap);
      this.emit('stateChanged', snap);
      return;
    }

    this.emit('stateChanged', this.getSnapshot());
  }

  private triggerWeatherEvent(): void {
    const season = this.getSeason();
    // Alternate meaningfully between Sandstorm Surge and Rising Nile Flood
    const wantSandstorm = season === 'shemu' || this.weatherCycleIndex % 2 === 0;
    this.weatherCycleIndex++;
    this.nextWeatherTimer = 24;

    if (wantSandstorm) {
      this.activeEvent = {
        type: 'sandstorm',
        title: 'Sandstorm Surge!',
        detail: 'Blinding desert winds halt outdoor quarry, barge & ramp labor.',
        remainingSeconds: 6.5,
      };
      this.emit('sandstormStarted');
    } else {
      this.activeEvent = {
        type: 'flood',
        title: 'Rising Nile Flood!',
        detail: 'High water accelerates barges (+45%) but floods low limestone quarries.',
        remainingSeconds: 10.0,
      };
      this.emit('floodStarted');
    }
  }

  private runRoyalInspection(day: number): void {
    this.inspectionsTotal++;
    const expectedPct = (day / MAX_DAYS) * 78; // Fair schedule benchmark
    const actualPct = (this.blocksPlaced / this.blocksRequired) * 100;
    const onSchedule = actualPct >= expectedPct - 6;
    const moraleOk = this.morale >= 55;
    const foodOk = this.rations >= 12 && !this.emergencyRations;

    const checksPassed = (onSchedule ? 1 : 0) + (moraleOk ? 1 : 0) + (foodOk ? 1 : 0);
    const passed = checksPassed >= 2;

    if (passed) {
      this.inspectionsPassed++;
      this.morale = Math.min(100, this.morale + 10);
      this.stone = Math.min(260, this.stone + 24);
      this.score += 180;
      const summary = `Day ${day} Royal Inspection PASSED! (+24 Stone, +10% Morale)`;
      this.activeEvent = {
        type: 'inspection',
        title: 'Royal Inspection Passed',
        detail: summary,
        remainingSeconds: 5.5,
      };
      this.emit('inspectionResult', true, summary);
    } else {
      this.morale = Math.max(5, this.morale - 10);
      const issues: string[] = [];
      if (!onSchedule) issues.push('behind schedule');
      if (!moraleOk) issues.push('low morale');
      if (!foodOk) issues.push(this.emergencyRations ? 'seed rationing' : 'low rations');
      const summary = `Day ${day} Royal Inspection FAILED (${issues.join(', ')}). -10% Morale.`;
      this.activeEvent = {
        type: 'inspection',
        title: 'Vizier Warning',
        detail: summary,
        remainingSeconds: 5.5,
      };
      this.emit('inspectionResult', false, summary);
    }
  }

  getSnapshot(): SimSnapshot {
    const season = this.getSeason();
    const meta = this.getSeasonMeta(season);
    const rates = this.computeRates();
    const completionPct = Math.min(
      100,
      Math.round((this.blocksPlaced / this.blocksRequired) * 100)
    );
    const pyramidTier = Math.min(
      4,
      Math.floor((this.blocksPlaced / this.blocksRequired) * 4.999)
    );

    return {
      screen: this.screen,
      style: this.style,
      paused: this.paused,
      speedMultiplier: this.speedMultiplier,
      day: Math.min(MAX_DAYS, Math.floor(this.elapsedDays) + 1),
      maxDays: MAX_DAYS,
      daysLeft: Math.max(0, Math.ceil(MAX_DAYS - this.elapsedDays)),
      season,
      seasonLabel: meta.label,
      seasonEffect: meta.effect,
      stone: Math.floor(this.stone),
      rations: Math.floor(this.rations),
      morale: Math.round(this.morale),
      totalCrews: TOTAL_CREWS,
      crews: { ...this.crews },
      restingCrews: this.getRestingCrews(),
      blocksPlaced: Math.floor(this.blocksPlaced),
      blocksRequired: this.blocksRequired,
      completionPct,
      pyramidTier,
      emergencyRations: this.emergencyRations,
      bargeCooldown: Math.ceil(this.bargeCooldown),
      haulersHalted: rates.haulersHalted,
      haltReason: rates.haltReason,
      activeEvent: { ...this.activeEvent },
      inspectionsPassed: this.inspectionsPassed,
      inspectionsTotal: this.inspectionsTotal,
      score: Math.round(this.score),
      bestScore: this.bestScore,
      victory: this.victory,
      endReason: this.endReason,
      barges: this.barges.map((b) => ({ ...b })),
      selectedSite: this.selectedSite,
      rates: {
        quarryStonePerDay: Math.round(rates.quarryStonePerDay * 10) / 10,
        harborStonePerDay: Math.round(rates.harborStonePerDay * 10) / 10,
        bakeryRationsPerDay: Math.round(rates.bakeryRationsPerDay * 10) / 10,
        rationDrainPerDay: Math.round(rates.rationDrainPerDay * 10) / 10,
        pyramidBlocksPerDay: Math.round(rates.pyramidBlocksPerDay * 10) / 10,
      },
    };
  }
}
