import { computeCalendar, TOTAL_GOAL_DAYS } from './calendar';
import {
  CalendarInfo,
  GameScreen,
  MilpaPlot,
  Polity,
  SelectionTarget,
  SimEvent,
  SimSnapshot,
} from './types';

// Days per real second at 1x speed (so a 365-day year takes ~73s at 1x, ~18s at 4x)
export const BASE_DAYS_PER_SECOND = 5.0;

export const PLOT_LAYOUT: Array<{ name: string; x: number; y: number }> = [
  { name: 'North-West Terrace', x: -340, y: -180 },
  { name: 'North Canopy', x: -165, y: -235 },
  { name: 'North-East Clearing', x: 175, y: -235 },
  { name: 'East Riverbank', x: 350, y: -170 },
  { name: 'West Forest-Garden', x: -365, y: 20 },
  { name: 'South-West Milpa', x: -295, y: 168 },
  { name: 'South Basin Plot', x: 175, y: 185 },
  { name: 'East Floodplain', x: 355, y: 35 },
];

export const RESERVOIR_POS = { x: 245, y: -20 };
export const CHULTUN_POSITIONS = [
  { x: -155, y: 95 },
  { x: 130, y: 105 },
];
export const OBSERVATORY_POS = { x: 0, y: -18 };

export class Simulation {
  public screen: GameScreen = 'title';
  public paused = false;
  public speed: 1 | 2 | 4 = 1;

  public dayAccumulator = 0;
  public totalDay = 0;
  public calendar: CalendarInfo = computeCalendar(0);

  public population = 180;
  public maxPopulationReached = 180;
  public food = 260;
  public reservoirWater = 480;
  public reservoirCapacity = 600;
  public chultunWater = 160;
  public chultunCapacity = 320;
  public divertRunoff = false;
  public waterRationing = false;
  public jadePrestige = 3;
  public dredgeCooldownDays = 0;
  public totalHarvests = 0;
  public endReason = '';

  public plots: MilpaPlot[] = [];
  public polities: Polity[] = [];
  public selection: SelectionTarget = { kind: 'observatory' };

  private eventQueue: SimEvent[] = [];
  private lastSeason = this.calendar.season;
  private lastDrought = this.calendar.droughtSeverity;
  private lastZenith = this.calendar.isZenith;
  private tickSoundCounter = 0;

  constructor() {
    this.reset('title');
  }

  public reset(initialScreen: GameScreen = 'playing'): void {
    this.screen = initialScreen;
    this.paused = false;
    this.speed = 1;
    this.dayAccumulator = 0;
    this.totalDay = 40; // Start late Dry Season, 45 days before Early Rains!
    this.calendar = computeCalendar(this.totalDay);
    this.lastSeason = this.calendar.season;
    this.lastDrought = this.calendar.droughtSeverity;
    this.lastZenith = this.calendar.isZenith;
    this.tickSoundCounter = 0;

    this.population = 180;
    this.maxPopulationReached = 180;
    this.food = 260;
    this.reservoirWater = 460;
    this.reservoirCapacity = 600;
    this.chultunWater = 150;
    this.chultunCapacity = 320;
    this.divertRunoff = false;
    this.waterRationing = false;
    this.jadePrestige = 3;
    this.dredgeCooldownDays = 0;
    this.totalHarvests = 0;
    this.endReason = '';
    this.selection = { kind: 'observatory' };
    this.eventQueue = [];

    // Initialize 8 milpa plots with a lively starting mix
    this.plots = PLOT_LAYOUT.map((cfg, idx) => {
      let state: MilpaPlot['state'] = 'forest';
      let growth = 0;
      let soilFertility = 94;
      if (idx === 0 || idx === 3) {
        state = 'cleared';
        soilFertility = 98;
      } else if (idx === 4) {
        state = 'growing';
        growth = 42;
        soilFertility = 88;
      } else if (idx === 6) {
        state = 'fallow';
        soilFertility = 68;
      }
      return {
        id: idx,
        name: cfg.name,
        x: cfg.x,
        y: cfg.y,
        state,
        soilFertility,
        growth,
        fallowProgress: state === 'fallow' ? 40 : 0,
        consecutiveCrops: 0,
        zenithBlessed: false,
        hydration: 75,
      };
    });

    // Initialize 3 neighboring Maya polities
    this.polities = [
      {
        id: 'yaxkin',
        name: "Yaxk'in Valley",
        specialty: 'River-valley Maize Growers',
        trust: 72,
        importDaysLeft: 26,
        foodPerImport: 42,
        waterBonusPerImport: 0,
        brokenWarningSent: false,
      },
      {
        id: 'kanbalam',
        name: "K'anb'alam",
        specialty: 'Highland Obsidian & Grain',
        trust: 60,
        importDaysLeft: 32,
        foodPerImport: 34,
        waterBonusPerImport: 18,
        brokenWarningSent: false,
      },
      {
        id: 'chakha',
        name: "Chakha' Coast",
        specialty: 'Salt, Dried Fish & Water-Bearers',
        trust: 52,
        importDaysLeft: 36,
        foodPerImport: 28,
        waterBonusPerImport: 35,
        brokenWarningSent: false,
      },
    ];
  }

  public drainEvents(): SimEvent[] {
    if (this.eventQueue.length === 0) return [];
    const copy = this.eventQueue;
    this.eventQueue = [];
    return copy;
  }

  private emit(ev: SimEvent): void {
    this.eventQueue.push(ev);
  }

  public setSelection(target: SelectionTarget): void {
    this.selection = target;
    this.emit({ type: 'sfx', sfx: 'click' });
  }

  public setSpeed(speed: 1 | 2 | 4): void {
    this.speed = speed;
    this.paused = false;
    this.emit({ type: 'sfx', sfx: 'click' });
  }

  public togglePause(): void {
    if (this.screen !== 'playing') return;
    this.paused = !this.paused;
    this.emit({ type: 'sfx', sfx: 'click' });
  }

  public step(dtSeconds: number): boolean {
    if (this.screen !== 'playing' || this.paused) return false;
    const clampedDt = Math.min(dtSeconds, 0.25);
    this.dayAccumulator += clampedDt * BASE_DAYS_PER_SECOND * this.speed;

    let advanced = false;
    while (this.dayAccumulator >= 1) {
      this.dayAccumulator -= 1;
      this.advanceOneDay();
      advanced = true;
      if (this.screen !== 'playing') break;
    }
    return advanced;
  }

  public advanceBySecondsDeterministic(seconds: number): void {
    if (this.screen !== 'playing') return;
    const days = Math.max(0, seconds * BASE_DAYS_PER_SECOND * this.speed);
    this.dayAccumulator += days;
    while (this.dayAccumulator >= 1) {
      this.dayAccumulator -= 1;
      this.advanceOneDay();
      if (this.screen !== 'playing') break;
    }
  }

  private advanceOneDay(): void {
    this.totalDay += 1;
    this.calendar = computeCalendar(this.totalDay);

    if (this.dredgeCooldownDays > 0) {
      this.dredgeCooldownDays -= 1;
    }

    // Periodic gentle wooden calendar tick every 10 days (half a Haab' month)
    this.tickSoundCounter += 1;
    if (this.tickSoundCounter >= 10) {
      this.tickSoundCounter = 0;
      this.emit({ type: 'sfx', sfx: 'tick' });
    }

    // Detect season / zenith / drought transitions
    if (this.calendar.season !== this.lastSeason) {
      if (this.calendar.season === 'early_rain') {
        this.emit({
          type: 'toast',
          text: '🌧️ Early Rains arrive! Ideal window to plant cleared milpa plots.',
        });
        this.emit({ type: 'sfx', sfx: 'rain' });
      } else if (this.calendar.season === 'monsoon') {
        this.emit({
          type: 'toast',
          text: '🌊 Peak Monsoon! Reservoirs refill—divert runoff to chultunes!',
        });
        this.emit({ type: 'sfx', sfx: 'rain' });
      } else if (this.calendar.season === 'dry') {
        this.emit({
          type: 'toast',
          text: '☀️ Dry Season begins. Clear forest plots and dredge the reservoir.',
        });
      }
      this.lastSeason = this.calendar.season;
    }

    if (this.calendar.isZenith && !this.lastZenith) {
      this.jadePrestige += 2;
      this.emit({
        type: 'toast',
        text: '☀️ Zenith Sun Alignment! +2 Jade Prestige & +20% yield for crops planted now!',
      });
      this.emit({
        type: 'floating',
        text: '+2 Jade (Zenith)',
        x: OBSERVATORY_POS.x,
        y: OBSERVATORY_POS.y - 40,
        color: '#f2c14e',
      });
      this.emit({ type: 'sfx', sfx: 'harvest' });
    }
    this.lastZenith = this.calendar.isZenith;

    if (this.calendar.droughtSeverity !== this.lastDrought) {
      if (this.calendar.droughtSeverity === 'severe') {
        this.emit({
          type: 'toast',
          text: '🔥 SEVERE DROUGHT! Riverbeds dry up—enable Water Rationing & rely on Chultunes!',
        });
        this.emit({ type: 'sfx', sfx: 'drought' });
      } else if (this.calendar.droughtSeverity === 'mild') {
        this.emit({
          type: 'toast',
          text: '⚠️ Dry Spell settles over the rainforest. Watch reservoir levels carefully.',
        });
        this.emit({ type: 'sfx', sfx: 'drought' });
      } else if (this.lastDrought !== 'none') {
        this.emit({
          type: 'toast',
          text: '🌿 The rains return! Drought pressure eases across the basin.',
        });
        this.emit({ type: 'sfx', sfx: 'rain' });
      }
      this.lastDrought = this.calendar.droughtSeverity;
    }

    // 1. Hydrology: Rain inflow, evaporation, siltation, and population consumption
    let rainInflow = 0;
    if (this.calendar.season === 'early_rain') rainInflow = 8.5;
    else if (this.calendar.season === 'monsoon') rainInflow = 15.0;
    else if (this.calendar.season === 'late_rain') rainInflow = 6.0;
    else rainInflow = 0.6;

    if (this.calendar.droughtSeverity === 'mild') rainInflow *= 0.45;
    else if (this.calendar.droughtSeverity === 'severe') rainInflow *= 0.14;

    // Distribute rain between surface reservoir and underground chultunes
    if (this.divertRunoff) {
      const toChultun = rainInflow * 0.52;
      const toReservoir = rainInflow * 0.48;
      this.chultunWater = Math.min(this.chultunCapacity, this.chultunWater + toChultun);
      this.reservoirWater = Math.min(this.reservoirCapacity, this.reservoirWater + toReservoir);
    } else {
      const toChultun = rainInflow * 0.12;
      const toReservoir = rainInflow * 0.88;
      this.chultunWater = Math.min(this.chultunCapacity, this.chultunWater + toChultun);
      this.reservoirWater = Math.min(this.reservoirCapacity, this.reservoirWater + toReservoir);
    }

    // Surface evaporation (chultunes are underground & sealed — zero evaporation!)
    let evap = this.calendar.season === 'dry' ? 2.4 : 1.0;
    if (this.calendar.droughtSeverity === 'mild') evap += 1.6;
    if (this.calendar.droughtSeverity === 'severe') evap += 3.6;
    this.reservoirWater = Math.max(0, this.reservoirWater - evap);

    // Gentle monsoon siltation reduces un-dredged reservoir capacity down to floor 420
    if (this.calendar.season === 'monsoon' && this.reservoirCapacity > 420) {
      this.reservoirCapacity = Math.max(420, this.reservoirCapacity - 0.25);
      this.reservoirWater = Math.min(this.reservoirWater, this.reservoirCapacity);
    }

    // Water consumption by population
    const rationMult = this.waterRationing ? 0.62 : 1.0;
    let waterNeed = (this.population * 0.022) * rationMult;

    // Draw from surface reservoir first, then sealed chultunes
    if (this.reservoirWater >= waterNeed) {
      this.reservoirWater -= waterNeed;
      waterNeed = 0;
    } else {
      waterNeed -= this.reservoirWater;
      this.reservoirWater = 0;
      if (this.chultunWater >= waterNeed) {
        this.chultunWater -= waterNeed;
        waterNeed = 0;
      } else {
        waterNeed -= this.chultunWater;
        this.chultunWater = 0;
      }
    }
    const waterShortage = waterNeed > 0.05;

    // 2. Milpa Plot Ecology & Growth
    const isRainy = this.calendar.season !== 'dry';
    for (const plot of this.plots) {
      if (plot.state === 'growing') {
        // Determine hydration from rain or light reservoir irrigation
        let hyd = isRainy ? 92 : 48;
        if (this.calendar.droughtSeverity === 'mild') hyd -= 22;
        if (this.calendar.droughtSeverity === 'severe') hyd -= 44;

        // If reservoir has water, canals supplement dry crops slightly
        if (hyd < 65 && this.reservoirWater > 10) {
          const canalDraw = 0.35;
          this.reservoirWater = Math.max(0, this.reservoirWater - canalDraw);
          hyd += 22;
        }
        plot.hydration = Math.max(15, Math.min(100, hyd));

        const fertFactor = 0.45 + (plot.soilFertility / 100) * 0.75;
        const hydFactor = 0.35 + (plot.hydration / 100) * 0.85;
        const dailyGrowth = 1.45 * fertFactor * hydFactor;
        plot.growth = Math.min(100, plot.growth + dailyGrowth);

        // Crops gently draw nutrients while growing
        plot.soilFertility = Math.max(10, plot.soilFertility - 0.09);

        if (plot.growth >= 100) {
          plot.state = 'harvestable';
          this.emit({
            type: 'floating',
            text: 'Harvest Ready!',
            x: plot.x,
            y: plot.y - 24,
            color: '#f2c14e',
          });
        }
      } else if (plot.state === 'fallow') {
        // Fallow regeneration restores soil & forest canopy
        const regRate = isRainy ? 0.65 : 0.38;
        plot.soilFertility = Math.min(100, plot.soilFertility + regRate);
        plot.fallowProgress = Math.min(100, plot.fallowProgress + (isRainy ? 0.95 : 0.55));
        plot.consecutiveCrops = 0;

        if (plot.fallowProgress >= 100 && plot.soilFertility >= 88) {
          plot.state = 'forest';
          plot.fallowProgress = 0;
        }
      } else if (plot.state === 'forest') {
        plot.soilFertility = Math.min(100, plot.soilFertility + 0.15);
        plot.consecutiveCrops = 0;
      }
    }

    // 3. Neighboring Polities & Trade Caravans
    for (const polity of this.polities) {
      // Gentle diplomatic drift
      const drift = this.calendar.droughtSeverity === 'severe' ? 0.11 : 0.06;
      polity.trust = Math.max(0, polity.trust - drift);

      if (polity.trust < 30 && !polity.brokenWarningSent) {
        polity.brokenWarningSent = true;
        this.emit({
          type: 'toast',
          text: `⚠️ Alliance with ${polity.name} broke down! Imports have halted.`,
        });
        this.emit({ type: 'sfx', sfx: 'drought' });
      } else if (polity.trust >= 40) {
        polity.brokenWarningSent = false;
      }

      polity.importDaysLeft -= 1;
      if (polity.importDaysLeft <= 0) {
        polity.importDaysLeft = 30;
        if (polity.trust >= 65) {
          // Strong alliance delivers food & drought aid!
          const droughtBonus = this.calendar.droughtSeverity !== 'none' ? 1.3 : 1.0;
          const foodGain = Math.round(polity.foodPerImport * droughtBonus);
          const waterGain = Math.round(polity.waterBonusPerImport * droughtBonus);
          this.food += foodGain;
          if (waterGain > 0) {
            this.chultunWater = Math.min(this.chultunCapacity, this.chultunWater + waterGain);
          }
          this.emit({
            type: 'toast',
            text: `🤝 ${polity.name} caravan arrived: +${foodGain} Food${waterGain > 0 ? `, +${waterGain} Water` : ''}!`,
          });
          this.emit({
            type: 'floating',
            text: `+${foodGain} Food`,
            x: OBSERVATORY_POS.x + 40,
            y: OBSERVATORY_POS.y - 25,
            color: '#38c99a',
          });
          this.emit({ type: 'sfx', sfx: 'trade' });
        } else if (polity.trust >= 35) {
          // Modest friendly trade
          const foodGain = Math.round(polity.foodPerImport * 0.45);
          this.food += foodGain;
        }
      }
    }

    // 4. Food Consumption & Population Dynamics
    const foodNeed = this.population * 0.0115;
    let foodShortage = false;
    if (this.food >= foodNeed) {
      this.food -= foodNeed;
    } else {
      this.food = 0;
      foodShortage = true;
    }

    const totalWater = this.reservoirWater + this.chultunWater;
    const totalWaterCap = this.reservoirCapacity + this.chultunCapacity;
    const waterRatio = totalWater / Math.max(1, totalWaterCap);

    if (waterShortage || foodShortage) {
      // Rapid urban depopulation when water or food runs out!
      let loss = 0;
      if (waterShortage) loss += 1.6;
      if (foodShortage) loss += 1.1;
      this.population = Math.max(0, this.population - loss);
    } else if (!this.waterRationing && this.food > 70 && waterRatio > 0.28) {
      // Steady growth when well-provisioned
      this.population = Math.min(420, this.population + 0.14);
      if (this.population > this.maxPopulationReached) {
        this.maxPopulationReached = Math.floor(this.population);
      }
    }

    // 5. Win / Loss Checks
    if (this.population < 25) {
      this.screen = 'gameover';
      this.endReason = waterShortage
        ? 'The limestone reservoirs and chultunes ran dry during the drought, forcing citizens to abandon the city-state.'
        : 'Granaries emptied and over-farmed milpas could not sustain the city, leading to urban depopulation.';
      this.emit({ type: 'sfx', sfx: 'drought' });
      this.emit({ type: 'end', outcome: 'gameover' });
      return;
    }

    if (this.totalDay >= TOTAL_GOAL_DAYS) {
      if (this.population >= 80) {
        this.screen = 'victory';
        this.endReason =
          'Across 5 Haab\' years and the Great Multi-Year Drought, your astronomical timing, milpa rotations, and water stewardship sustained a thriving Maya city-state!';
        this.emit({ type: 'sfx', sfx: 'harvest' });
        this.emit({ type: 'end', outcome: 'victory' });
      } else {
        this.screen = 'gameover';
        this.endReason =
          'The 5-year cycle ended, but fewer than 80 citizens remained in the weakened city-state.';
        this.emit({ type: 'sfx', sfx: 'drought' });
        this.emit({ type: 'end', outcome: 'gameover' });
      }
    }
  }

  // --- Player Actions ---

  public clearPlot(plotId: number): boolean {
    const plot = this.plots[plotId];
    if (!plot || (plot.state !== 'forest' && plot.state !== 'fallow')) return false;
    const wasForest = plot.state === 'forest';
    plot.state = 'cleared';
    plot.growth = 0;
    plot.fallowProgress = 0;
    if (wasForest) {
      // Ash-fertilization bonus from clearing mature rainforest canopy!
      plot.soilFertility = Math.min(100, plot.soilFertility + 14);
      plot.consecutiveCrops = 0;
    }
    this.emit({
      type: 'floating',
      text: wasForest ? 'Ash-Fertilized!' : 'Cleared',
      x: plot.x,
      y: plot.y - 20,
      color: '#e5d8b8',
    });
    this.emit({ type: 'sfx', sfx: 'plant' });
    return true;
  }

  public plantPlot(plotId: number): boolean {
    const plot = this.plots[plotId];
    if (!plot || plot.state !== 'cleared') return false;
    const seedCost = 12;
    if (this.food < seedCost) {
      this.emit({ type: 'toast', text: 'Need 12 Food for maize, bean & squash seed!' });
      return false;
    }
    this.food -= seedCost;
    plot.state = 'growing';
    plot.growth = 4;
    plot.consecutiveCrops += 1;
    plot.zenithBlessed = this.calendar.isZenith;

    // Over-farming penalty if replanted without resting fallow
    if (plot.consecutiveCrops >= 2) {
      const penalty = plot.consecutiveCrops === 2 ? 20 : 28;
      plot.soilFertility = Math.max(12, plot.soilFertility - penalty);
      this.emit({
        type: 'toast',
        text: `⚠️ ${plot.name} is over-farmed! Soil fertility dropped to ${Math.round(plot.soilFertility)}%.`,
      });
    }

    this.emit({
      type: 'floating',
      text: plot.zenithBlessed ? 'Zenith Planted! (+20%)' : 'Planted Milpa',
      x: plot.x,
      y: plot.y - 20,
      color: plot.zenithBlessed ? '#f2c14e' : '#38c99a',
    });
    this.emit({ type: 'sfx', sfx: 'plant' });
    return true;
  }

  public harvestPlot(plotId: number): boolean {
    const plot = this.plots[plotId];
    if (!plot || plot.state !== 'harvestable') return false;

    const baseYield = 68;
    const fertilityMult = 0.35 + (plot.soilFertility / 100) * 0.85;
    const zenithMult = plot.zenithBlessed ? 1.2 : 1.0;
    const yieldAmount = Math.round(baseYield * fertilityMult * zenithMult);

    this.food += yieldAmount;
    this.totalHarvests += 1;
    plot.state = 'cleared';
    plot.growth = 0;
    plot.zenithBlessed = false;
    // Harvesting consumes some soil fertility
    plot.soilFertility = Math.max(10, plot.soilFertility - 14);

    this.emit({
      type: 'floating',
      text: `+${yieldAmount} Maize`,
      x: plot.x,
      y: plot.y - 22,
      color: '#f2c14e',
    });
    this.emit({ type: 'sfx', sfx: 'harvest' });
    return true;
  }

  public leavePlotFallow(plotId: number): boolean {
    const plot = this.plots[plotId];
    if (!plot || plot.state !== 'cleared') return false;
    plot.state = 'fallow';
    plot.fallowProgress = 0;
    plot.consecutiveCrops = 0;
    this.emit({
      type: 'floating',
      text: 'Resting Fallow',
      x: plot.x,
      y: plot.y - 20,
      color: '#7ee081',
    });
    this.emit({ type: 'sfx', sfx: 'plant' });
    return true;
  }

  public dredgeReservoir(): boolean {
    if (this.dredgeCooldownDays > 0) {
      this.emit({ type: 'toast', text: `Dredging crew resting (${this.dredgeCooldownDays}d left).` });
      return false;
    }
    const cost = 18;
    if (this.food < cost) {
      this.emit({ type: 'toast', text: 'Need 18 Food to feed dredging crews!' });
      return false;
    }
    if (this.reservoirCapacity >= 1000) {
      this.emit({ type: 'toast', text: 'Limestone Reservoir is already at maximum capacity (1,000)!' });
      return false;
    }
    this.food -= cost;
    const gain = this.calendar.season === 'dry' || this.calendar.season === 'early_rain' ? 140 : 100;
    this.reservoirCapacity = Math.min(1000, this.reservoirCapacity + gain);
    this.dredgeCooldownDays = 25;

    this.emit({
      type: 'floating',
      text: `+${gain} Water Cap`,
      x: RESERVOIR_POS.x,
      y: RESERVOIR_POS.y - 32,
      color: '#48b8d0',
    });
    this.emit({ type: 'sfx', sfx: 'dredge' });
    return true;
  }

  public toggleDivertRunoff(): void {
    this.divertRunoff = !this.divertRunoff;
    this.emit({
      type: 'toast',
      text: this.divertRunoff
        ? '💧 Plaza runoff diverted into sealed underground Chultunes.'
        : '💧 Plaza runoff flows directly into the main Reservoir.',
    });
    this.emit({ type: 'sfx', sfx: 'dredge' });
  }

  public toggleWaterRationing(): void {
    this.waterRationing = !this.waterRationing;
    this.emit({
      type: 'toast',
      text: this.waterRationing
        ? '⚖️ Water Rationing ON (-38% water use; population growth paused).'
        : '⚖️ Water Rationing OFF (normal water use & growth resumed).',
    });
    this.emit({ type: 'sfx', sfx: 'click' });
  }

  public tradeMaizeWithPolity(polityId: string): boolean {
    const polity = this.polities.find((p) => p.id === polityId);
    if (!polity) return false;
    const cost = 35;
    if (this.food < cost) {
      this.emit({ type: 'toast', text: 'Need 35 Food to send a Maize trade caravan!' });
      return false;
    }
    this.food -= cost;
    polity.trust = Math.min(100, polity.trust + 18);
    polity.brokenWarningSent = false;
    this.emit({
      type: 'toast',
      text: `🌽 Traded 35 Maize with ${polity.name} (+18 Alliance Trust).`,
    });
    this.emit({ type: 'sfx', sfx: 'trade' });
    return true;
  }

  public sendJadeGift(polityId: string): boolean {
    const polity = this.polities.find((p) => p.id === polityId);
    if (!polity) return false;
    if (this.jadePrestige < 1) {
      this.emit({ type: 'toast', text: 'No Jade Prestige available—wait for the next Zenith Alignment!' });
      return false;
    }
    this.jadePrestige -= 1;
    polity.trust = Math.min(100, polity.trust + 28);
    polity.brokenWarningSent = false;
    this.emit({
      type: 'toast',
      text: `🟢 Sent Jade tribute to ${polity.name} (+28 Alliance Trust).`,
    });
    this.emit({ type: 'sfx', sfx: 'trade' });
    return true;
  }

  public getAverageSoilHealth(): number {
    if (this.plots.length === 0) return 100;
    const sum = this.plots.reduce((acc, p) => acc + p.soilFertility, 0);
    return Math.round(sum / this.plots.length);
  }

  public getScore(): number {
    const alliedCount = this.polities.filter((p) => p.trust >= 65).length;
    return Math.round(
      this.population * 10 +
      this.totalHarvests * 35 +
      this.getAverageSoilHealth() * 4 +
      alliedCount * 150 +
      Math.floor(this.totalDay / 5)
    );
  }

  public getSnapshot(): SimSnapshot {
    return {
      screen: this.screen,
      paused: this.paused,
      speed: this.speed,
      population: Math.floor(this.population),
      maxPopulationReached: this.maxPopulationReached,
      food: Math.floor(this.food),
      reservoirWater: Math.floor(this.reservoirWater),
      reservoirCapacity: Math.floor(this.reservoirCapacity),
      chultunWater: Math.floor(this.chultunWater),
      chultunCapacity: Math.floor(this.chultunCapacity),
      divertRunoff: this.divertRunoff,
      waterRationing: this.waterRationing,
      jadePrestige: this.jadePrestige,
      avgSoilHealth: this.getAverageSoilHealth(),
      score: this.getScore(),
      dredgeCooldownDays: this.dredgeCooldownDays,
      totalHarvests: this.totalHarvests,
      calendar: this.calendar,
      plots: this.plots,
      polities: this.polities,
      selection: this.selection,
      endReason: this.endReason,
    };
  }
}
