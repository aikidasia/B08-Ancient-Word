import EventEmitter from 'eventemitter3';
import type {
  AlertMessage,
  FarmPlotState,
  Role,
  Season,
  SimulationState,
  YieldEvent,
} from './types';

export const SEASONS: Season[] = ['Spring', 'Summer', 'Autumn', 'Dry Winter'];
export const SEASON_DURATION_SEC = 16;

const TOOL_THRESHOLDS = {
  sickles: 60,
  axes: 160,
  irrigation: 300,
} as const;

export interface SimEvents {
  stateChanged: (state: SimulationState) => void;
  seasonChanged: (season: Season, year: number) => void;
  yieldPopup: (event: YieldEvent) => void;
  alert: (alert: AlertMessage) => void;
  unlock: (id: string, title: string, detail: string) => void;
  milestone: (year: number) => void;
  gameover: (state: SimulationState) => void;
}

export class SettlementSim extends EventEmitter<SimEvents> {
  public state: SimulationState;
  private seasonElapsed = 0;
  private yieldTickAccum = 0;
  private alertSeq = 1;
  private fallowWarningCooldown = 0;
  private winterAlertFiredThisYear = false;

  constructor() {
    super();
    this.state = this.createInitialState('title');
  }

  private createInitialState(screen: SimulationState['screen']): SimulationState {
    const plots: FarmPlotState[] = [
      { id: 0, fertility: 95, isFallow: false, visualFrame: 1 },
      { id: 1, fertility: 92, isFallow: false, visualFrame: 1 },
      { id: 2, fertility: 90, isFallow: false, visualFrame: 1 },
      { id: 3, fertility: 100, isFallow: true, visualFrame: 0 },
    ];
    const pop = 6;
    const winterNeed = this.computeWinterNeed(pop, false);
    return {
      screen,
      paused: false,
      speed: 1,
      year: 1,
      decade: 1,
      seasonIndex: 0,
      season: 'Spring',
      seasonProgress: 0,
      population: pop,
      maxPopulation: 16,
      peakPopulation: pop,
      roles: {
        foraging: 2,
        farming: 2,
        herding: 1,
        toolmaking: 1,
      },
      food: 68,
      maxFood: 140,
      winterNeed,
      laborTime: 0,
      nextToolThreshold: TOOL_THRESHOLDS.sickles,
      nextToolName: 'Stone Sickles',
      plots,
      avgSoilHealth: this.computeAvgSoil(plots),
      famineWarning: false,
      starvationTimer: 0,
      unlocks: {
        potters: false,
        weavers: false,
        sickles: false,
        axes: false,
        irrigation: false,
      },
      score: 0,
      decadeMilestoneShown: false,
      hutsCount: 2,
    };
  }

  public startNewGame(): void {
    this.seasonElapsed = 0;
    this.yieldTickAccum = 0;
    this.fallowWarningCooldown = 0;
    this.winterAlertFiredThisYear = false;
    this.state = this.createInitialState('playing');
    this.updatePlotVisuals();
    this.emit('stateChanged', this.state);
  }

  public setPaused(paused: boolean): void {
    if (this.state.screen !== 'playing') return;
    this.state.paused = paused;
    this.emit('stateChanged', this.state);
  }

  public togglePause(): void {
    this.setPaused(!this.state.paused);
  }

  public toggleSpeed(): void {
    if (this.state.screen !== 'playing') return;
    this.state.speed = this.state.speed === 1 ? 2 : 1;
    this.emit('stateChanged', this.state);
  }

  public getAssignedCount(): number {
    const r = this.state.roles;
    return r.foraging + r.farming + r.herding + r.toolmaking;
  }

  public getIdleCount(): number {
    return Math.max(0, this.state.population - this.getAssignedCount());
  }

  public assignRole(role: Role, delta: number): boolean {
    if (this.state.screen !== 'playing') return false;
    const current = this.state.roles[role];
    if (delta > 0) {
      if (this.getIdleCount() > 0) {
        this.state.roles[role] = current + 1;
      } else {
        // Smart borrow: pull 1 worker from the largest other role so +/- always feels responsive
        const others: Role[] = (['foraging', 'farming', 'herding', 'toolmaking'] as Role[]).filter(
          (r) => r !== role && this.state.roles[r] > 0
        );
        if (others.length === 0) return false;
        others.sort((a, b) => this.state.roles[b] - this.state.roles[a]);
        this.state.roles[others[0]] -= 1;
        this.state.roles[role] = current + 1;
      }
      this.emit('stateChanged', this.state);
      return true;
    } else if (delta < 0 && current > 0) {
      this.state.roles[role] = current - 1;
      this.emit('stateChanged', this.state);
      return true;
    }
    return false;
  }

  public togglePlotFallow(plotId: number): boolean {
    if (this.state.screen !== 'playing') return false;
    const plot = this.state.plots[plotId];
    if (!plot) return false;
    plot.isFallow = !plot.isFallow;
    this.updatePlotVisuals();
    this.emit('yieldPopup', {
      source: 'fallow',
      amount: 0,
      label: plot.isFallow ? 'Resting Fallow' : 'Plot Planted',
      color: plot.isFallow ? '#8fd47e' : '#f7d06b',
    });
    this.emit('stateChanged', this.state);
    return true;
  }

  public rotateFallow(): void {
    if (this.state.screen !== 'playing') return;
    // Find the lowest-fertility active plot and rest it, while activating the healthiest fallow plot
    const active = this.state.plots.filter((p) => !p.isFallow);
    const fallow = this.state.plots.filter((p) => p.isFallow);
    if (active.length > 0) {
      active.sort((a, b) => a.fertility - b.fertility);
      active[0].isFallow = true;
    }
    if (fallow.length > 0) {
      fallow.sort((a, b) => b.fertility - a.fertility);
      if (fallow[0].fertility >= 60) {
        fallow[0].isFallow = false;
      }
    }
    this.updatePlotVisuals();
    this.emit('stateChanged', this.state);
  }

  public step(rawDt: number): void {
    if (this.state.screen !== 'playing' || this.state.paused) return;
    const dt = Math.min(rawDt, 0.25) * this.state.speed;
    if (dt <= 0) return;

    this.seasonElapsed += dt;
    this.yieldTickAccum += dt;
    if (this.fallowWarningCooldown > 0) {
      this.fallowWarningCooldown = Math.max(0, this.fallowWarningCooldown - dt);
    }

    // Continuous food, labor, and soil simulation
    this.updateResources(dt);

    // Periodic floating yield popups every 2.8s of game time
    if (this.yieldTickAccum >= 2.8) {
      this.yieldTickAccum -= 2.8;
      this.emitPeriodicYieldPopups();
    }

    // Advance season when elapsed >= SEASON_DURATION_SEC
    while (this.seasonElapsed >= SEASON_DURATION_SEC) {
      this.seasonElapsed -= SEASON_DURATION_SEC;
      this.advanceSeason();
      if (this.state.screen !== 'playing') break;
    }

    this.state.seasonProgress = Math.min(1, this.seasonElapsed / SEASON_DURATION_SEC);
    this.state.avgSoilHealth = this.computeAvgSoil(this.state.plots);
    this.updatePlotVisuals();
    this.checkUnlocks();
    this.emit('stateChanged', this.state);
  }

  private updateResources(dt: number): void {
    const s = this.state;
    const season = s.season;
    const r = s.roles;

    const sickleMult = s.unlocks.sickles ? 1.35 : 1.0;
    const axeMult = s.unlocks.axes ? 1.3 : 1.0;
    const irrigateMult = s.unlocks.irrigation ? 1.35 : 1.0;

    // 1. Foraging output (per second)
    const forageSeasonMult =
      season === 'Spring' ? 1.0 : season === 'Summer' ? 1.15 : season === 'Autumn' ? 0.9 : 0.22;
    const forageRate = r.foraging * 0.62 * forageSeasonMult * axeMult;

    // 2. Farming output (depends on active plots & their soil fertility)
    const activePlots = s.plots.filter((p) => !p.isFallow);
    const farmSeasonMult =
      season === 'Spring' ? 0.35 : season === 'Summer' ? 0.95 : season === 'Autumn' ? 1.85 : 0.0;

    let soilEfficiency = 0;
    if (activePlots.length > 0) {
      let sum = 0;
      for (const p of activePlots) {
        sum += p.fertility < 30 ? 0.3 : 0.55 + (p.fertility / 100) * 0.6;
      }
      // Diminishing return cap if too few plots for farmers
      const plotCoverage = Math.min(1, activePlots.length / Math.max(1, r.farming * 0.5));
      soilEfficiency = (sum / activePlots.length) * plotCoverage;
    }
    const farmRate = r.farming * 1.15 * farmSeasonMult * soilEfficiency * sickleMult * irrigateMult;

    // 3. Herding output (reliable even in Dry Winter!)
    const herdSeasonMult = season === 'Dry Winter' ? 0.68 : 1.0;
    const herdRate = r.herding * 0.72 * herdSeasonMult * axeMult;

    // 4. Community labor time accumulation (Toolmakers + small village base)
    const laborRate = r.toolmaking * 2.4 + this.getAssignedCount() * 0.22 + this.getIdleCount() * 0.15;
    s.laborTime += laborRate * dt;

    // 5. Soil fertility changes during growing seasons
    const depleteBase = s.unlocks.irrigation ? 0.85 : 1.45;
    const farmerPressure = r.farming > 0 ? Math.min(1.6, 0.75 + r.farming * 0.18) : 0.35;
    for (const plot of s.plots) {
      if (plot.isFallow) {
        const recoverRate = season === 'Spring' ? 2.8 : season === 'Dry Winter' ? 1.6 : 2.3;
        plot.fertility = Math.min(100, plot.fertility + recoverRate * dt);
      } else if (season !== 'Dry Winter') {
        plot.fertility = Math.max(5, plot.fertility - depleteBase * farmerPressure * dt);
      }
    }

    // Check famine / soil depletion warning
    const depletedCount = activePlots.filter((p) => p.fertility < 30).length;
    s.famineWarning = depletedCount > 0;
    if (depletedCount > 0 && this.fallowWarningCooldown <= 0) {
      this.fallowWarningCooldown = 14;
      this.pushAlert(
        'Soil Exhausted! Over-planted fields yield poorly. Tap cracked plots or press Rotate Fallow to rest soil.',
        'warn'
      );
    }

    // 6. Food consumption
    const weaverWarmth = s.unlocks.weavers ? 0.85 : 1.0;
    const consumePerVillager = season === 'Dry Winter' ? 0.76 * weaverWarmth : 0.36;
    const consumptionRate = s.population * consumePerVillager;

    const netFood = (forageRate + farmRate + herdRate - consumptionRate) * dt;
    s.food = Math.max(0, Math.min(s.maxFood, s.food + netFood));
    s.winterNeed = this.computeWinterNeed(s.population, s.unlocks.weavers);

    // 7. Starvation handling when food hits 0
    if (s.food <= 0.05) {
      s.starvationTimer += dt;
      if (s.starvationTimer >= 4.2) {
        s.starvationTimer = 0;
        this.loseVillager();
      }
    } else {
      s.starvationTimer = Math.max(0, s.starvationTimer - dt * 1.5);
    }

    // Score ticks up with population, surplus, and artisans
    const artisanBonus = (s.unlocks.potters ? 1.2 : 0) + (s.unlocks.weavers ? 1.8 : 0);
    s.score += (s.population * 0.12 + artisanBonus) * dt;
  }

  private advanceSeason(): void {
    const s = this.state;
    const prevSeason = s.season;
    s.seasonIndex = (s.seasonIndex + 1) % 4;
    s.season = SEASONS[s.seasonIndex];

    // End of Autumn harvest bonus
    if (prevSeason === 'Autumn' && s.roles.farming > 0) {
      const activePlots = s.plots.filter((p) => !p.isFallow);
      if (activePlots.length > 0) {
        const avgActiveFert =
          activePlots.reduce((acc, p) => acc + p.fertility, 0) / activePlots.length;
        const sickleMult = s.unlocks.sickles ? 1.35 : 1.0;
        const irrigateMult = s.unlocks.irrigation ? 1.35 : 1.0;
        const harvestBonus = Math.round(
          s.roles.farming * (avgActiveFert < 30 ? 3 : 8.5) * sickleMult * irrigateMult
        );
        s.food = Math.min(s.maxFood, s.food + harvestBonus);
        s.score += harvestBonus * 1.5;
        this.emit('yieldPopup', {
          source: 'farming',
          amount: harvestBonus,
          label: `+${harvestBonus} Autumn Harvest!`,
          color: '#ffd659',
        });
      }
    }

    // Entering Dry Winter
    if (s.season === 'Dry Winter') {
      this.winterAlertFiredThisYear = true;
      if (s.food < s.winterNeed) {
        this.pushAlert(
          `Dry Winter arrives! Stored grain (${Math.floor(s.food)}) is below winter need (${s.winterNeed}). Assign Herders to survive!`,
          'warn'
        );
      } else {
        this.pushAlert(
          `Dry Winter begins. Granaries hold ${Math.floor(s.food)} grain — enough to keep every villager fed.`,
          'info'
        );
      }
    }

    // New Year on Spring!
    if (s.seasonIndex === 0) {
      s.year += 1;
      s.decade = Math.floor((s.year - 1) / 10) + 1;
      this.winterAlertFiredThisYear = false;
      s.score += 50 + s.population * 10;

      // Population growth if village survived winter with surplus
      if (s.food >= s.winterNeed * 0.45 && s.population < s.maxPopulation) {
        const growth = s.unlocks.axes && s.food >= s.winterNeed ? 2 : 1;
        const added = Math.min(growth, s.maxPopulation - s.population);
        if (added > 0) {
          s.population += added;
          s.peakPopulation = Math.max(s.peakPopulation, s.population);
          s.hutsCount = Math.min(4, 2 + Math.floor((s.population - 6) / 3));
          // Auto-assign new arrival to farming or foraging so they help immediately
          s.roles.farming += added;
          this.pushAlert(
            `Spring of Year ${s.year}! Winter survived — ${added} new clan ${added > 1 ? 'members' : 'member'} joined the settlement.`,
            'unlock'
          );
        }
      } else {
        this.pushAlert(`Spring of Year ${s.year} dawns over the valley. Time to sow the fields!`, 'info');
      }

      // Decade milestone
      if (s.year === 10 && !s.decadeMilestoneShown) {
        s.decadeMilestoneShown = true;
        this.emit('milestone', s.year);
      }
    }

    this.emit('seasonChanged', s.season, s.year);
  }

  private emitPeriodicYieldPopups(): void {
    const s = this.state;
    if (s.season === 'Dry Winter') {
      const drain = Math.round(s.population * (s.unlocks.weavers ? 1.8 : 2.1));
      this.emit('yieldPopup', {
        source: 'winter',
        amount: -drain,
        label: `-${drain} Winter Ration`,
        color: '#a8d5f0',
      });
      if (s.roles.herding > 0) {
        const herdAmt = Math.max(1, Math.round(s.roles.herding * 1.4));
        this.emit('yieldPopup', {
          source: 'herding',
          amount: herdAmt,
          label: `+${herdAmt} Herd Milk`,
          color: '#f5e6c4',
        });
      }
      return;
    }

    if (s.roles.farming > 0 && s.plots.some((p) => !p.isFallow)) {
      const amt = Math.max(2, Math.round(s.roles.farming * (s.season === 'Autumn' ? 4.5 : 2.2)));
      this.emit('yieldPopup', {
        source: 'farming',
        amount: amt,
        label: `+${amt} Grain`,
        color: '#ffdb6e',
      });
    }
    if (s.roles.foraging > 0) {
      const amt = Math.max(1, Math.round(s.roles.foraging * 1.6));
      this.emit('yieldPopup', {
        source: 'foraging',
        amount: amt,
        label: `+${amt} Berries`,
        color: '#a9e38a',
      });
    }
    if (s.roles.herding > 0) {
      const amt = Math.max(1, Math.round(s.roles.herding * 1.8));
      this.emit('yieldPopup', {
        source: 'herding',
        amount: amt,
        label: `+${amt} Flock`,
        color: '#f7ead2',
      });
    }
  }

  private checkUnlocks(): void {
    const s = this.state;

    // 1. Potters: unlock automatically when stored grain surplus exceeds winter consumption
    if (!s.unlocks.potters && s.food >= s.winterNeed * 1.12) {
      s.unlocks.potters = true;
      s.maxFood += 120;
      s.score += 120;
      this.emit(
        'unlock',
        'potters',
        'Potters Unlocked!',
        'Grain surplus exceeds winter need — clay storage jars add +120 Granary capacity.'
      );
      this.pushAlert('Potters Unlocked! Clay jars expand Granary capacity by +120.', 'unlock');
    }

    // 2. Weavers: unlock automatically once Potters exist and surplus is strong
    if (!s.unlocks.weavers && s.unlocks.potters && s.food >= s.winterNeed * 1.42) {
      s.unlocks.weavers = true;
      s.score += 160;
      this.emit(
        'unlock',
        'weavers',
        'Weavers Unlocked!',
        'Abundant surplus supports textile looms — warm woven cloaks cut Winter food need by 15%.'
      );
      this.pushAlert('Weavers Unlocked! Woven wool reduces Winter food consumption by 15%.', 'unlock');
    }

    // 3. Advanced Tools from accumulated community labor time
    if (!s.unlocks.sickles && s.laborTime >= TOOL_THRESHOLDS.sickles) {
      s.unlocks.sickles = true;
      s.score += 100;
      this.emit('unlock', 'sickles', 'Stone Sickles Crafted!', 'Flint-bladed sickles boost Farming grain yield by +35%.');
      this.pushAlert('Stone Sickles Unlocked! Farming grain harvest +35%.', 'unlock');
    }

    if (!s.unlocks.axes && s.laborTime >= TOOL_THRESHOLDS.axes) {
      s.unlocks.axes = true;
      s.score += 140;
      this.emit('unlock', 'axes', 'Polished Stone Axes!', 'Ground stone axes boost Foraging & Herding by +30% and expand huts.');
      this.pushAlert('Polished Stone Axes Unlocked! Foraging & Herding +30%.', 'unlock');
    }

    if (!s.unlocks.irrigation && s.laborTime >= TOOL_THRESHOLDS.irrigation) {
      s.unlocks.irrigation = true;
      s.score += 200;
      this.emit(
        'unlock',
        'irrigation',
        'Irrigation Channels!',
        'River channels boost Farming +35% and slow soil fertility depletion by 40%.'
      );
      this.pushAlert('Irrigation Channels Unlocked! Farming +35% & soil lasts 40% longer.', 'unlock');
    }

    // Update next tool target
    if (!s.unlocks.sickles) {
      s.nextToolThreshold = TOOL_THRESHOLDS.sickles;
      s.nextToolName = 'Stone Sickles';
    } else if (!s.unlocks.axes) {
      s.nextToolThreshold = TOOL_THRESHOLDS.axes;
      s.nextToolName = 'Polished Axes';
    } else if (!s.unlocks.irrigation) {
      s.nextToolThreshold = TOOL_THRESHOLDS.irrigation;
      s.nextToolName = 'Irrigation';
    } else {
      s.nextToolThreshold = null;
      s.nextToolName = null;
    }
  }

  private loseVillager(): void {
    const s = this.state;
    s.population = Math.max(0, s.population - 1);
    // Remove 1 worker from the largest assigned role if assigned > population
    while (this.getAssignedCount() > s.population) {
      const roles: Role[] = ['toolmaking', 'farming', 'foraging', 'herding'];
      roles.sort((a, b) => s.roles[b] - s.roles[a]);
      if (s.roles[roles[0]] > 0) {
        s.roles[roles[0]] -= 1;
      } else {
        break;
      }
    }

    if (s.population <= 0) {
      s.screen = 'gameover';
      this.emit('gameover', s);
      return;
    }

    this.pushAlert(
      `Starvation! A villager perished during ${s.season}. Reassign clan to Herding or Foraging!`,
      'warn'
    );
  }

  private updatePlotVisuals(): void {
    const s = this.state;
    for (const p of s.plots) {
      if (p.isFallow) {
        p.visualFrame = 0; // dark tilled resting loam
      } else if (p.fertility < 30) {
        p.visualFrame = 3; // parched cracked depleted soil
      } else if (s.season === 'Autumn' || (s.season === 'Summer' && s.seasonProgress > 0.55)) {
        p.visualFrame = 2; // golden ripe wheat
      } else if (s.season === 'Dry Winter') {
        p.visualFrame = 0; // dormant winter earth
      } else {
        p.visualFrame = 1; // sprouting green wheat
      }
    }
  }

  private computeWinterNeed(pop: number, hasWeavers: boolean): number {
    const perPop = hasWeavers ? 10.2 : 12;
    return Math.ceil(pop * perPop);
  }

  private computeAvgSoil(plots: FarmPlotState[]): number {
    const sum = plots.reduce((acc, p) => acc + p.fertility, 0);
    return Math.round(sum / plots.length);
  }

  private pushAlert(text: string, kind: AlertMessage['kind']): void {
    this.emit('alert', { id: this.alertSeq++, text, kind });
  }

  public getWinterAlertFired(): boolean {
    return this.winterAlertFiredThisYear;
  }
}
