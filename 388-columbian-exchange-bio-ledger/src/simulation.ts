import EventEmitter from 'eventemitter3';
import {
  CARGOES,
  createInitialMilestones,
  END_YEAR,
  REGION_ORDER,
  REGIONS,
  START_YEAR
} from './data';
import {
  ActiveVoyage,
  CargoId,
  GameMode,
  LedgerEntry,
  Milestone,
  RegionId,
  RegionState,
  ScreenState,
  SimEvent
} from './types';

export interface SimEvents {
  change: () => void;
  event: (ev: SimEvent) => void;
  voyage_arrived: (voyage: ActiveVoyage, triggeredPathogen: boolean) => void;
}

export class Simulation extends EventEmitter<SimEvents> {
  public screen: ScreenState = 'title';
  public mode: GameMode = 'expedition';
  public yearFloat = START_YEAR;
  public year = START_YEAR;
  public coins = 120;
  public score = 0;
  public paused = false;
  public speed = 1; // 1x or 2x
  public transfersCompleted = 0;
  public quarantineEnabled = false;
  public expeditionEnded = false;

  public selectedOrigin: RegionId | null = null;
  public selectedCargo: CargoId | null = null;

  public regions: Record<RegionId, RegionState>;
  public voyages: ActiveVoyage[] = [];
  public ledger: LedgerEntry[] = [];
  public milestones: Milestone[] = [];

  private nextVoyageId = 1;
  private nextEntryId = 1;
  private lastRecordedYear = START_YEAR;
  private lastMarketFluctYear = START_YEAR;

  constructor() {
    super();
    this.regions = this.buildInitialRegions();
    this.milestones = createInitialMilestones();
    this.addEntry(
      START_YEAR,
      '1492: Two Hemispheres Meet',
      'Transatlantic voyages open between the Eastern and Western Hemispheres. Select any region to dispatch crops, livestock, or study pathogen transmission.',
      'neutral'
    );
  }

  private buildInitialRegions(): Record<RegionId, RegionState> {
    const out = {} as Record<RegionId, RegionState>;
    for (const id of REGION_ORDER) {
      const cfg = REGIONS[id];
      out[id] = {
        id,
        populationM: cfg.initialPopulationM,
        initialPopulationM: cfg.initialPopulationM,
        calories: cfg.initialCalories,
        ecoHealth: cfg.initialEcoHealth,
        mobility: cfg.initialMobility,
        marketDemand: 1.0,
        marketLabel: 'Balanced',
        species: [...cfg.nativeCargoes],
        pathogenExposed: cfg.hemisphere === 'eastern',
        pathogenSeverity: 0,
        plantationShift: false,
        popHistory: [{ year: START_YEAR, pop: cfg.initialPopulationM }]
      };
    }
    return out;
  }

  public reset(mode: GameMode): void {
    this.mode = mode;
    this.screen = 'playing';
    this.yearFloat = START_YEAR;
    this.year = START_YEAR;
    this.coins = mode === 'sandbox' ? 250 : 120;
    this.score = 0;
    this.paused = false;
    this.speed = 1;
    this.transfersCompleted = 0;
    this.quarantineEnabled = false;
    this.expeditionEnded = false;
    this.selectedOrigin = null;
    this.selectedCargo = null;
    this.voyages = [];
    this.ledger = [];
    this.milestones = createInitialMilestones();
    this.regions = this.buildInitialRegions();
    this.lastRecordedYear = START_YEAR;
    this.lastMarketFluctYear = START_YEAR;

    this.addEntry(
      START_YEAR,
      mode === 'sandbox' ? '1492: Open Sandbox Mode' : '1492: Expedition Begins',
      'Click a region to load its crops or livestock, then click a destination region across the sea to chart a trade lane.',
      'neutral'
    );
    this.emit('change');
  }

  public togglePause(): void {
    this.paused = !this.paused;
    this.emit('change');
  }

  public setSpeed(speed: number): void {
    this.speed = speed;
    if (this.paused) this.paused = false;
    this.emit('change');
  }

  public toggleQuarantine(): void {
    this.quarantineEnabled = !this.quarantineEnabled;
    this.emit('change');
  }

  public selectOrigin(regionId: RegionId | null): void {
    this.selectedOrigin = regionId;
    this.selectedCargo = null;
    this.emit('change');
  }

  public selectCargo(cargoId: CargoId | null): void {
    this.selectedCargo = cargoId;
    this.emit('change');
  }

  public getRouteCost(cargoId: CargoId, quarantined: boolean): number {
    const base = CARGOES[cargoId].cost;
    return base + (quarantined && cargoId !== 'pathogen' ? 12 : 0);
  }

  public canDispatch(from: RegionId, to: RegionId, cargoId: CargoId): { ok: boolean; reason?: string } {
    if (from === to) return { ok: false, reason: 'Select a different destination region.' };
    const origin = this.regions[from];
    if (!origin.species.includes(cargoId)) {
      return { ok: false, reason: `${REGIONS[from].shortName} does not have ${CARGOES[cargoId].name}.` };
    }
    const cost = this.getRouteCost(cargoId, this.quarantineEnabled);
    if (this.coins < cost) {
      return { ok: false, reason: `Need ${cost} Treasury coins (have ${Math.floor(this.coins)}).` };
    }
    return { ok: true };
  }

  public dispatchRoute(
    from: RegionId,
    to: RegionId,
    cargoId: CargoId,
    quarantineOverride?: boolean
  ): boolean {
    const quarantined = quarantineOverride ?? this.quarantineEnabled;
    const check = this.canDispatch(from, to, cargoId);
    if (!check.ok) {
      this.emit('event', {
        type: 'market_shift',
        title: 'Cannot Dispatch',
        detail: check.reason || 'Invalid trade route.',
        tone: 'alert'
      });
      return false;
    }

    const cost = this.getRouteCost(cargoId, quarantined);
    this.coins = Math.max(0, this.coins - cost);

    const fromHemi = REGIONS[from].hemisphere;
    const toHemi = REGIONS[to].hemisphere;
    const destState = this.regions[to];

    // Old World ships sailing to immunologically isolated Western Hemisphere regions risk carrying pathogens
    let hasHitchhikerPathogen = false;
    if (cargoId === 'pathogen') {
      hasHitchhikerPathogen = true;
    } else if (fromHemi === 'eastern' && toHemi === 'western' && !destState.pathogenExposed) {
      // Unquarantined voyages have a high historical transmission risk; quarantine cuts it sharply
      hasHitchhikerPathogen = !quarantined;
    }

    const durationSec = fromHemi !== toHemi ? 3.8 : 2.6;
    const voyage: ActiveVoyage = {
      id: `v_${this.nextVoyageId++}`,
      from,
      to,
      cargo: cargoId,
      quarantined,
      hasHitchhikerPathogen,
      progress: 0,
      durationSec,
      departedYear: this.year
    };

    this.voyages.push(voyage);
    this.selectedCargo = null;
    this.selectedOrigin = null;

    this.emit('event', {
      type: 'voyage_launched',
      title: `Ship Sailed: ${CARGOES[cargoId].name}`,
      detail: `${REGIONS[from].shortName} → ${REGIONS[to].shortName}${quarantined ? ' (Quarantined)' : ''}`,
      tone: 'neutral',
      regionId: to,
      cargoId
    });
    this.emit('change');
    return true;
  }

  public stepYears(yearsToAdd: number): void {
    if (this.screen !== 'playing') return;
    // Fast-forward voyages & simulation time
    const secondsPerYear = 1 / 1.8;
    const steps = Math.max(1, Math.round(yearsToAdd * 6));
    const dt = (yearsToAdd * secondsPerYear) / steps;
    const wasPaused = this.paused;
    this.paused = false;
    for (let i = 0; i < steps; i++) {
      this.step(dt, true);
    }
    this.paused = wasPaused;
    this.emit('change');
  }

  public step(dtSeconds: number, ignoreSpeed = false): void {
    if (this.screen !== 'playing' || this.paused) return;
    const clampedDt = Math.min(dtSeconds, 0.25);
    const mult = ignoreSpeed ? 1 : this.speed;
    const effDt = clampedDt * mult;

    // 1. Advance active ship voyages
    for (let i = this.voyages.length - 1; i >= 0; i--) {
      const v = this.voyages[i];
      v.progress += effDt / v.durationSec;
      if (v.progress >= 1) {
        this.voyages.splice(i, 1);
        this.resolveArrival(v);
      }
    }

    // 2. Advance historical timeline (~1.8 years per real second at 1x)
    const prevYear = this.year;
    this.yearFloat += effDt * 1.8;
    this.year = Math.floor(this.yearFloat);

    if (this.year > prevYear) {
      const yearsPassed = this.year - prevYear;
      for (let y = 1; y <= yearsPassed; y++) {
        this.tickYear(prevYear + y);
      }
    }

    this.emit('change');
  }

  private tickYear(currentYear: number): void {
    // Passive treasury income from active trade web
    const baseIncome = 2.5 + this.transfersCompleted * 0.65;
    this.coins = Math.min(999, this.coins + baseIncome);

    // Update each region's demographics & ecology
    for (const id of REGION_ORDER) {
      const r = this.regions[id];
      const cfg = REGIONS[id];

      // Natural caloric/eco drift
      const hasNewWorldStaple = r.species.includes('potato') || r.species.includes('maize');
      if (cfg.hemisphere === 'eastern' && !hasNewWorldStaple && currentYear % 18 === 0) {
        // Periodic pre-potato grain harvest dip
        r.calories = Math.max(44, r.calories - 3);
      }

      // Growth rate driven by calories & ecoHealth
      let growthRate = ((r.calories - 58) * 0.00018) + ((r.ecoHealth - 55) * 0.00005);

      // Active epidemic collapse in Western Hemisphere
      if (r.pathogenSeverity > 0.01) {
        const mortality = r.pathogenSeverity * 0.036;
        growthRate -= mortality;
        r.calories = Math.max(30, r.calories - r.pathogenSeverity * 0.7);
        // Epidemic wave gradually subsides over ~25-35 years as immunity develops
        r.pathogenSeverity = Math.max(0, r.pathogenSeverity - 0.026);
      }

      // Forced-labor plantation shift drains West/Central Africa population
      if (id === 'africa' && this.regions.carib_brazil.plantationShift) {
        growthRate -= 0.0038;
      }

      const minPop = r.initialPopulationM * 0.14;
      const maxPop = r.initialPopulationM * 2.4;
      r.populationM = Math.max(minPop, Math.min(maxPop, r.populationM * (1 + growthRate)));

      // Gentle ecological recovery toward equilibrium
      const targetEco = r.species.includes('cattle') && cfg.hemisphere === 'western' ? 76 : 84;
      r.ecoHealth += (targetEco - r.ecoHealth) * 0.02;
      r.ecoHealth = Math.max(25, Math.min(100, r.ecoHealth));
    }

    // Record history every 4 years for clean sparkline curves
    if (currentYear - this.lastRecordedYear >= 4) {
      this.lastRecordedYear = currentYear;
      for (const id of REGION_ORDER) {
        const r = this.regions[id];
        r.popHistory.push({ year: currentYear, pop: Number(r.populationM.toFixed(2)) });
      }
    }

    // Dynamic market fluctuation every 12 years
    if (currentYear - this.lastMarketFluctYear >= 12) {
      this.lastMarketFluctYear = currentYear;
      this.updateMarketFluctuations(currentYear);
    }

    // End of expedition check at 1700 in expedition mode
    if (this.mode === 'expedition' && !this.expeditionEnded && currentYear >= END_YEAR) {
      this.expeditionEnded = true;
      this.screen = 'gameover';
      this.paused = true;
      this.emit('event', {
        type: 'expedition_end',
        title: '1700: Expedition Complete',
        detail: 'Review your hemispheric Bio-Ledger Report to see how biological exchange reshaped the world.',
        tone: 'milestone'
      });
    }
  }

  private updateMarketFluctuations(currentYear: number): void {
    const labels = ['High Demand', 'Steady Trade', 'Surplus Harvest', 'Booming Market'];
    const idx = Math.floor((currentYear - START_YEAR) / 12) % REGION_ORDER.length;
    for (let i = 0; i < REGION_ORDER.length; i++) {
      const r = this.regions[REGION_ORDER[i]];
      if (i === idx) {
        r.marketDemand = 1.35;
        r.marketLabel = labels[(idx + 3) % labels.length];
      } else if ((i + 2) % REGION_ORDER.length === idx) {
        r.marketDemand = 0.85;
        r.marketLabel = 'Surplus Harvest';
      } else {
        r.marketDemand = 1.05;
        r.marketLabel = 'Steady Trade';
      }
    }
  }

  private resolveArrival(v: ActiveVoyage): void {
    const dest = this.regions[v.to];
    const destCfg = REGIONS[v.to];
    const fromCfg = REGIONS[v.from];
    const cargoCfg = CARGOES[v.cargo];

    const isNewToRegion = !dest.species.includes(v.cargo);
    if (isNewToRegion && v.cargo !== 'pathogen') {
      dest.species.push(v.cargo);
    }

    this.transfersCompleted += 1;
    let rewardCoins = Math.round(22 * dest.marketDemand);
    let tone: 'positive' | 'alert' | 'neutral' = 'positive';
    let title = `${cargoCfg.name} Reach ${destCfg.shortName}`;
    let detail = cargoCfg.historicalNote;
    let triggeredPathogen = false;

    // Historical feedback loops
    if (v.cargo === 'potato' && destCfg.hemisphere === 'eastern') {
      dest.calories = Math.min(145, dest.calories + (isNewToRegion ? 34 : 10));
      dest.ecoHealth = Math.min(100, dest.ecoHealth + 8);
      rewardCoins += 16;
      this.score += isNewToRegion ? 140 : 40;
      title = `Potatoes Stabilize ${destCfg.shortName} Harvests!`;
      detail = `Calorie-dense Andean potatoes thrive in ${destCfg.name}, multiplying food output and accelerating population growth.`;
      this.completeMilestone('caloric_rev');
    } else if (v.cargo === 'maize' && destCfg.hemisphere === 'eastern') {
      dest.calories = Math.min(145, dest.calories + (isNewToRegion ? 30 : 9));
      dest.ecoHealth = Math.min(100, dest.ecoHealth + 5);
      rewardCoins += 14;
      this.score += isNewToRegion ? 130 : 35;
      title = `Maize Expands ${destCfg.shortName} Food Supply!`;
      detail = `Hardy Mesoamerican maize adapts to diverse soils in ${destCfg.name}, boosting caloric surplus and demographic resilience.`;
      this.completeMilestone('caloric_rev');
    } else if (v.cargo === 'horse' && destCfg.hemisphere === 'western') {
      dest.mobility = Math.min(100, dest.mobility + (isNewToRegion ? 42 : 12));
      dest.calories = Math.min(145, dest.calories + (isNewToRegion ? 20 : 6));
      rewardCoins += 18;
      this.score += isNewToRegion ? 150 : 40;
      title =
        v.to === 'plains'
          ? 'Horses Transform North American Plains!'
          : `Horses Boost ${destCfg.shortName} Mobility!`;
      detail =
        v.to === 'plains'
          ? 'Iberian horses revolutionize Plains bison hunting, seasonal travel, and long-distance Indigenous trade networks.'
          : `Mounted transport and draft power expand overland trade across ${destCfg.name}.`;
      if (v.to === 'plains') {
        this.completeMilestone('mounted_plains');
      }
    } else if (v.cargo === 'sugarcane' && v.to === 'carib_brazil') {
      rewardCoins += 38;
      dest.ecoHealth = Math.max(35, dest.ecoHealth - 10);
      this.score += isNewToRegion ? 140 : 45;
      title = 'Sugarcane Plantations Boom in Caribbean & Brazil';
      if (dest.pathogenExposed || this.regions.meso_andes.pathogenExposed) {
        dest.plantationShift = true;
        tone = 'alert';
        detail =
          'High European sugar demand combined with Indigenous demographic collapse triggers forced-labor plantation expansion and the transatlantic slave trade from West & Central Africa.';
      } else {
        dest.plantationShift = true;
        detail =
          'Tropical soils yield lucrative sugarcane exports—warning: intensive monoculture strains local ecology and drives labor demand.';
      }
      this.completeMilestone('plantation_loop');
    } else if (v.cargo === 'cacao' && destCfg.hemisphere === 'eastern') {
      rewardCoins += 34;
      this.score += isNewToRegion ? 110 : 35;
      title = `Cacao Luxury Market Booms in ${destCfg.shortName}`;
      detail = `Mesoamerican cacao becomes a prized trade commodity across ${destCfg.name}, enriching Atlantic ports.`;
    } else if (v.cargo === 'cattle' || v.cargo === 'pig') {
      dest.calories = Math.min(145, dest.calories + (isNewToRegion ? 22 : 7));
      if (destCfg.hemisphere === 'western') {
        dest.ecoHealth = Math.max(35, dest.ecoHealth - 8);
      }
      rewardCoins += 12;
      this.score += isNewToRegion ? 95 : 30;
      detail = `${cargoCfg.name} multiply rapidly in ${destCfg.name}, adding meat and hides while grazing reshapes native ecosystems.`;
    } else if (v.cargo === 'wheat') {
      dest.calories = Math.min(145, dest.calories + (isNewToRegion ? 18 : 6));
      rewardCoins += 10;
      this.score += isNewToRegion ? 90 : 25;
    } else if (v.cargo === 'pathogen') {
      rewardCoins = 0;
    }

    // Pathogen transmission & demographic collapse feedback loop
    if (v.hasHitchhikerPathogen && destCfg.hemisphere === 'western') {
      triggeredPathogen = true;
      if (!dest.pathogenExposed) {
        dest.pathogenExposed = true;
        dest.pathogenSeverity = 1.0;
        dest.calories = Math.max(36, dest.calories - 18);
        this.score += 120; // Historical documentation credit
        tone = 'alert';
        const pathogenTitle =
          v.cargo === 'pathogen'
            ? `Smallpox Strikes ${destCfg.shortName}`
            : `Pathogen Hitchhikes to ${destCfg.shortName}!`;
        const pathogenDetail = `Immunologically isolated Indigenous communities in ${destCfg.name} face devastating Old World disease outbreaks—steeply reducing population and farm labor.`;
        this.addEntry(this.year, pathogenTitle, pathogenDetail, 'alert', v.to);
        this.emit('event', {
          type: 'epidemic',
          title: pathogenTitle,
          detail: pathogenDetail,
          tone: 'alert',
          regionId: v.to,
          cargoId: 'pathogen'
        });
        this.completeMilestone('epidemic_record');
      } else if (v.cargo === 'pathogen') {
        dest.pathogenSeverity = Math.min(1.0, dest.pathogenSeverity + 0.4);
        tone = 'alert';
        this.addEntry(
          this.year,
          `Secondary Outbreak in ${destCfg.shortName}`,
          `Recurrent Old World epidemics continue to slow demographic recovery in ${destCfg.name}.`,
          'alert',
          v.to
        );
      }
    } else if (v.cargo === 'pathogen' && destCfg.hemisphere === 'eastern') {
      tone = 'neutral';
      title = `Endemic Immunity in ${destCfg.shortName}`;
      detail = `${destCfg.name} populations already carried partial immunity to Old World livestock-borne diseases, preventing mass collapse.`;
    }

    this.coins = Math.min(999, this.coins + rewardCoins);

    if (v.cargo !== 'pathogen' || destCfg.hemisphere === 'eastern') {
      this.addEntry(this.year, title, detail, tone, v.to);
      this.emit('event', {
        type: 'voyage_arrived',
        title,
        detail,
        tone,
        regionId: v.to,
        cargoId: v.cargo
      });
    }

    if (this.transfersCompleted >= 6) {
      this.completeMilestone('global_web');
    }

    // Check if all 5 milestones completed in expedition mode
    if (
      this.mode === 'expedition' &&
      !this.expeditionEnded &&
      this.milestones.every((m) => m.completed)
    ) {
      this.expeditionEnded = true;
      this.screen = 'gameover';
      this.paused = true;
      this.score += 250;
      this.emit('event', {
        type: 'expedition_end',
        title: 'All 5 Historical Milestones Charted!',
        detail: 'Your Bio-Ledger captures the core biological, ecological, and demographic loops of the Columbian Exchange.',
        tone: 'milestone'
      });
    }

    this.emit('voyage_arrived', v, triggeredPathogen);
    this.emit('change');
  }

  private completeMilestone(id: string): void {
    const m = this.milestones.find((item) => item.id === id);
    if (!m || m.completed) return;
    m.completed = true;
    m.completedYear = this.year;
    this.score += 150;
    this.coins = Math.min(999, this.coins + 35);
    this.addEntry(this.year, `Milestone: ${m.title}`, m.description, 'positive');
    this.emit('event', {
      type: 'milestone',
      title: `Milestone Unlocked: ${m.title}`,
      detail: `${m.description} (+35 Treasury)`,
      tone: 'milestone'
    });
  }

  private addEntry(
    year: number,
    title: string,
    detail: string,
    tone: 'positive' | 'alert' | 'neutral',
    regionId?: RegionId
  ): void {
    this.ledger.unshift({
      id: `e_${this.nextEntryId++}`,
      year,
      title,
      detail,
      tone,
      regionId
    });
    if (this.ledger.length > 40) {
      this.ledger.length = 40;
    }
  }

  public getNextMilestone(): Milestone | undefined {
    return this.milestones.find((m) => !m.completed);
  }

  public getMilestonesCompletedCount(): number {
    return this.milestones.filter((m) => m.completed).length;
  }

  public getHemisphereTotals(): { westernM: number; easternM: number } {
    let westernM = 0;
    let easternM = 0;
    for (const id of REGION_ORDER) {
      if (REGIONS[id].hemisphere === 'western') westernM += this.regions[id].populationM;
      else easternM += this.regions[id].populationM;
    }
    return {
      westernM: Number(westernM.toFixed(1)),
      easternM: Number(easternM.toFixed(1))
    };
  }
}
