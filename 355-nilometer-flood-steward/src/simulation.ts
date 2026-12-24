import EventEmitter from 'eventemitter3';
import type {
  ActiveEvent,
  AkhetPreview,
  BasinId,
  BasinState,
  FloodBand,
  GameState,
  PeretPreview,
  PublicWorkId,
  RationLevel,
  SeasonId,
  ShemuPreview,
} from './types';

export const BASIN_IDS: BasinId[] = ['north', 'central', 'south'];
export const PUBLIC_WORK_IDS: PublicWorkId[] = ['dikes', 'canals', 'granary', 'temple'];

export const PUBLIC_WORK_META: Record<
  PublicWorkId,
  { name: string; desc: string }
> = {
  dikes: {
    name: 'Dike Reinforcement',
    desc: '+10% Dike Integrity per farmer',
  },
  canals: {
    name: 'Canal Dredging',
    desc: '+14% silt flow in open basins',
  },
  granary: {
    name: 'Granary Expansion',
    desc: '+45 max Grain storage capacity',
  },
  temple: {
    name: 'Temple & Obelisk Works',
    desc: '+5 Royal Favor & +3 Loyalty',
  },
};

export const RATION_CONFIG: Record<
  RationLevel,
  { label: string; grain: number; loyaltyDelta: number }
> = {
  scant: { label: 'Scant', grain: 35, loyaltyDelta: -14 },
  standard: { label: 'Standard', grain: 65, loyaltyDelta: 3 },
  generous: { label: 'Generous', grain: 95, loyaltyDelta: 13 },
};

export const BANQUET_COST = 35;

// Curated 7-year Nile flood cycle (cubits) teaching real seasonal hydrology:
// Y1: Ideal, Y2: High Deluge (teaches spillway), Y3: Abundant, Y4: Lean Warning,
// Y5-Y6: Seven-Year Drought Lean Years, Y7: Grand Renewal!
const BASE_FLOOD_CURVE = [16.5, 20.5, 17.5, 13.0, 11.5, 12.5, 18.0];

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function round1(v: number): number {
  return Math.round(v * 10) / 10;
}

export function getFloodBand(cubits: number): FloodBand {
  if (cubits < 14) return 'drought';
  if (cubits > 19) return 'deluge';
  return 'ideal';
}

export interface SimulationEvents {
  change: (state: GameState) => void;
  sfx: (key: 'water_rush' | 'stone_click' | 'harvest_chime' | 'season_gong' | 'warning_drum') => void;
  toast: (message: string) => void;
  visualPulse: (kind: 'sluice' | 'spillway' | 'harvest' | 'locusts' | 'caravan' | 'season') => void;
}

export class NileSimulation extends EventEmitter<SimulationEvents> {
  public state: GameState;
  private rngSeed = 1337;

  constructor(highScore = 0) {
    super();
    this.state = this.createInitialState(highScore, 'title');
  }

  private nextRand(): number {
    // Deterministic LCG for reproducible simulation
    this.rngSeed = (this.rngSeed * 1664525 + 1013904223) >>> 0;
    return this.rngSeed / 4294967296;
  }

  private createBasins(): Record<BasinId, BasinState> {
    return {
      north: {
        id: 'north',
        name: 'North Basin',
        subtitle: 'Delta Edge',
        sluiceOpen: true,
        silt: 65,
        waterLevel: 65,
        farmers: 2,
        lastHarvest: 0,
        damaged: false,
      },
      central: {
        id: 'central',
        name: 'Central Basin',
        subtitle: 'Royal Fields',
        sluiceOpen: true,
        silt: 75,
        waterLevel: 70,
        farmers: 2,
        lastHarvest: 0,
        damaged: false,
      },
      south: {
        id: 'south',
        name: 'South Basin',
        subtitle: 'Upper Terrace',
        sluiceOpen: true,
        silt: 60,
        waterLevel: 60,
        farmers: 2,
        lastHarvest: 0,
        damaged: false,
      },
    };
  }

  private createInitialState(highScore: number, screen: GameState['screen']): GameState {
    return {
      screen,
      year: 1,
      targetYears: 7,
      endless: false,
      season: 'akhet',
      cubits: BASE_FLOOD_CURVE[0],
      grain: 145,
      maxGrain: 260,
      loyalty: 78,
      dikes: 86,
      favor: 76,
      score: 0,
      highScore,
      totalFarmers: 6,
      spillwayOpen: false,
      basins: this.createBasins(),
      publicWorks: { dikes: 2, canals: 2, granary: 1, temple: 1 },
      rationLevel: 'standard',
      hostBanquet: false,
      harvestedThisYear: 0,
      lastChronicle: 'Year 1 Akhet begins. The Nile rises to 16.5 cubits — a promising flood.',
      activeEvent: null,
      gameOverReason: '',
      monumentsBuilt: 0,
      droughtsSurvived: 0,
      banquetsHosted: 0,
    };
  }

  public startNewGame(): void {
    this.rngSeed = 1337 + Math.floor(Date.now() % 997);
    this.state = this.createInitialState(this.state.highScore, 'playing');
    this.syncBasinWaterPreview();
    this.emit('sfx', 'season_gong');
    this.emit('visualPulse', 'season');
    this.emit('toast', this.state.lastChronicle);
    this.emit('change', this.state);
  }

  public continueEndless(): void {
    if (this.state.screen !== 'victory') return;
    this.state.endless = true;
    this.state.screen = 'playing';
    this.beginNextYear();
    this.emit('sfx', 'season_gong');
    this.emit('change', this.state);
  }

  public setHighScore(score: number): void {
    if (score > this.state.highScore) {
      this.state.highScore = score;
      this.emit('change', this.state);
    }
  }

  public getAssignedWorkers(): number {
    if (this.state.season === 'akhet') {
      return PUBLIC_WORK_IDS.reduce((sum, id) => sum + this.state.publicWorks[id], 0);
    }
    if (this.state.season === 'peret') {
      return BASIN_IDS.reduce((sum, id) => sum + this.state.basins[id].farmers, 0);
    }
    return this.state.totalFarmers;
  }

  public getIdleWorkers(): number {
    return Math.max(0, this.state.totalFarmers - this.getAssignedWorkers());
  }

  public toggleSluice(basinId: BasinId): void {
    if (this.state.screen !== 'playing' || this.state.season !== 'akhet' || this.state.activeEvent) {
      return;
    }
    const basin = this.state.basins[basinId];
    basin.sluiceOpen = !basin.sluiceOpen;
    this.syncBasinWaterPreview();
    this.emit('sfx', 'water_rush');
    this.emit('visualPulse', 'sluice');
    this.emit('change', this.state);
  }

  public toggleSpillway(): void {
    if (this.state.screen !== 'playing' || this.state.season !== 'akhet' || this.state.activeEvent) {
      return;
    }
    this.state.spillwayOpen = !this.state.spillwayOpen;
    this.syncBasinWaterPreview();
    this.emit('sfx', 'water_rush');
    this.emit('visualPulse', 'spillway');
    this.emit('change', this.state);
  }

  public adjustPublicWork(workId: PublicWorkId, delta: number): void {
    if (this.state.screen !== 'playing' || this.state.season !== 'akhet' || this.state.activeEvent) {
      return;
    }
    const current = this.state.publicWorks[workId];
    if (delta > 0 && this.getIdleWorkers() <= 0) return;
    if (delta < 0 && current <= 0) return;
    this.state.publicWorks[workId] = clamp(current + delta, 0, this.state.totalFarmers);
    this.syncBasinWaterPreview();
    this.emit('sfx', 'stone_click');
    this.emit('change', this.state);
  }

  public adjustBasinFarmers(basinId: BasinId, delta: number): void {
    if (this.state.screen !== 'playing' || this.state.season !== 'peret' || this.state.activeEvent) {
      return;
    }
    const basin = this.state.basins[basinId];
    if (delta > 0 && this.getIdleWorkers() <= 0) return;
    if (delta < 0 && basin.farmers <= 0) return;
    basin.farmers = clamp(basin.farmers + delta, 0, this.state.totalFarmers);
    this.emit('sfx', 'stone_click');
    this.emit('change', this.state);
  }

  public setRationLevel(level: RationLevel): void {
    if (this.state.screen !== 'playing' || this.state.season !== 'shemu' || this.state.activeEvent) {
      return;
    }
    this.state.rationLevel = level;
    this.emit('sfx', 'stone_click');
    this.emit('change', this.state);
  }

  public toggleBanquet(): void {
    if (this.state.screen !== 'playing' || this.state.season !== 'shemu' || this.state.activeEvent) {
      return;
    }
    this.state.hostBanquet = !this.state.hostBanquet;
    this.emit('sfx', this.state.hostBanquet ? 'harvest_chime' : 'stone_click');
    this.emit('change', this.state);
  }

  public computeAkhetPreview(): AkhetPreview {
    const s = this.state;
    const effectiveCubits = s.spillwayOpen ? round1(s.cubits - 3.5) : s.cubits;
    const openCount = BASIN_IDS.filter((id) => s.basins[id].sluiceOpen).length;
    const canalBonus = 1 + s.publicWorks.canals * 0.14;
    const dikeRepair = s.publicWorks.dikes * 10;

    // Pressure on dikes: >18.5 effective cubits strains dikes heavily!
    let floodDamage = 0;
    if (effectiveCubits > 18.5) {
      floodDamage = Math.round((effectiveCubits - 18.2) * 11.5);
      // Closing all sluices traps surge in the main river channel -> extra pressure
      if (openCount === 0) floodDamage += 10;
    } else if (effectiveCubits > 17.5) {
      floodDamage = 4;
    } else {
      floodDamage = 2; // normal seasonal wear
    }

    const projectedDikeDelta = dikeRepair - floodDamage;
    const dikeRiskWarning = effectiveCubits > 18.8 && !s.spillwayOpen;

    // Silt per open basin:
    // In drought (<14 cubits), spreading water across 3 basins dilutes silt;
    // focusing on 1-2 basins concentrates water + canal dredging boosts capture!
    const basinProjectedSilt: Record<BasinId, number> = { north: 0, central: 0, south: 0 };
    const elevationMod: Record<BasinId, number> = {
      central: 1.08, // lowest, richest royal floodplain
      north: 0.98,   // delta edge
      south: 0.94,   // slightly higher terrace
    };

    for (const id of BASIN_IDS) {
      const b = s.basins[id];
      if (!b.sluiceOpen) {
        basinProjectedSilt[id] = 12; // parched residual soil
        continue;
      }

      let baseSilt = 0;
      if (effectiveCubits < 14) {
        // Low flood: sharing among fewer basins concentrates precious water
        const focusBonus = openCount === 1 ? 1.42 : openCount === 2 ? 1.18 : 0.86;
        baseSilt = ((effectiveCubits - 8.5) / 5.5) * 62 * focusBonus;
      } else if (effectiveCubits <= 18.5) {
        // Ideal Kemet inundation
        baseSilt = 72 + ((effectiveCubits - 14) / 4.5) * 26;
      } else {
        // Over-flooding erodes topsoil if dikes are overwhelmed
        const erosion = (effectiveCubits - 18.5) * 11;
        baseSilt = Math.max(38, 94 - erosion);
      }

      // Spillway safely vents excess water at a small silt cost
      if (s.spillwayOpen && s.cubits <= 19) {
        baseSilt *= 0.82;
      } else if (s.spillwayOpen) {
        baseSilt *= 0.92;
      }

      basinProjectedSilt[id] = Math.round(clamp(baseSilt * canalBonus * elevationMod[id], 10, 100));
    }

    const avgOpenSilt =
      openCount > 0
        ? BASIN_IDS.filter((id) => s.basins[id].sluiceOpen).reduce(
            (sum, id) => sum + basinProjectedSilt[id],
            0
          ) / openCount
        : 0;

    return {
      effectiveCubits,
      floodBand: getFloodBand(s.cubits),
      basinProjectedSilt,
      projectedDikeDelta,
      dikeRiskWarning,
      siltWarning: openCount === 0 || avgOpenSilt < 48,
    };
  }

  public computePeretPreview(): PeretPreview {
    const basinProjectedYield: Record<BasinId, number> = { north: 0, central: 0, south: 0 };
    let totalProjectedYield = 0;
    const loyaltyFactor = 0.78 + (this.state.loyalty / 100) * 0.34; // 0.78x .. 1.12x

    for (const id of BASIN_IDS) {
      const b = this.state.basins[id];
      if (b.farmers <= 0) {
        basinProjectedYield[id] = 0;
        continue;
      }
      // Diminishing returns above 3 farmers per basin
      const effectiveLabor = b.farmers <= 3 ? b.farmers : 3 + (b.farmers - 3) * 0.65;
      const rawYield = effectiveLabor * (b.silt * 0.36 + 5) * loyaltyFactor;
      const damagePenalty = b.damaged ? 0.78 : 1.0;
      const y = Math.round(rawYield * damagePenalty);
      basinProjectedYield[id] = y;
      totalProjectedYield += y;
    }

    return { basinProjectedYield, totalProjectedYield };
  }

  public computeShemuPreview(): ShemuPreview {
    const s = this.state;
    const baseTribute = 28 + Math.min(s.year - 1, 6) * 5;
    const favorDiscount = s.favor >= 80 ? 5 : 0;
    const tributeDue = Math.max(20, baseTribute - favorDiscount);
    const ration = RATION_CONFIG[s.rationLevel];
    const banquetCost = s.hostBanquet ? BANQUET_COST : 0;
    const netGrainDelta = -(tributeDue + ration.grain + banquetCost);
    const projectedGrain = clamp(s.grain + netGrainDelta, 0, s.maxGrain);

    return {
      harvestedThisSeason: s.harvestedThisYear,
      tributeDue,
      rationCost: ration.grain,
      rationLoyaltyDelta: ration.loyaltyDelta,
      banquetCost,
      netGrainDelta,
      projectedGrain,
    };
  }

  private syncBasinWaterPreview(): void {
    if (this.state.season !== 'akhet') return;
    const preview = this.computeAkhetPreview();
    for (const id of BASIN_IDS) {
      const b = this.state.basins[id];
      b.waterLevel = b.sluiceOpen
        ? clamp(Math.round((preview.effectiveCubits - 9) * 8.5), 18, 100)
        : 6;
    }
  }

  public getVizierTip(): string {
    const s = this.state;
    if (s.season === 'akhet') {
      if (s.cubits > 19 && !s.spillwayOpen) {
        return 'Deluge alert! Open the Emergency Spillway to save our dikes from washout.';
      }
      if (s.cubits < 14) {
        return 'Low Nile! Focus sluices on 2 basins and assign farmers to Canal Dredging.';
      }
      if (this.getIdleWorkers() > 0) {
        return `Assign ${this.getIdleWorkers()} idle farmer(s) to Public Works while fields flood.`;
      }
      return 'Ideal Kemet flood! Sluices and public works look steady — advance to Peret.';
    }
    if (s.season === 'peret') {
      if (this.getIdleWorkers() > 0) {
        return `Place ${this.getIdleWorkers()} idle farmer(s) onto your richest black-silt basins.`;
      }
      return 'Farmers are sowing barley and emmer wheat. Advance to Shemu for harvest!';
    }
    // Shemu
    if (s.loyalty < 45 && !s.hostBanquet && s.grain >= BANQUET_COST + 60) {
      return 'Worker spirits are low. Host the Banquet of Hathor to restore loyalty!';
    }
    if (s.grain < 95) {
      return 'Granaries are lean — ration carefully to survive upcoming drought years.';
    }
    return 'Harvest is stored! Set rations and pay Royal Tribute to complete the year.';
  }

  public advanceSeason(): void {
    if (this.state.screen !== 'playing' || this.state.activeEvent) return;

    if (this.state.season === 'akhet') {
      this.resolveAkhet();
    } else if (this.state.season === 'peret') {
      this.resolvePeret();
    } else {
      this.resolveShemu();
    }
  }

  private resolveAkhet(): void {
    const s = this.state;
    const preview = this.computeAkhetPreview();

    // Apply silt & damage to each basin
    let washedOut = false;
    for (const id of BASIN_IDS) {
      const b = s.basins[id];
      b.silt = preview.basinProjectedSilt[id];
      b.waterLevel = 0; // waters recede in Peret
      b.damaged = preview.effectiveCubits > 19.5 && b.sluiceOpen && !s.spillwayOpen;
      if (b.damaged) washedOut = true;
    }

    // Apply public works outcomes
    s.dikes = clamp(s.dikes + preview.projectedDikeDelta, 0, 100);
    if (s.publicWorks.granary > 0) {
      s.maxGrain = Math.min(600, s.maxGrain + s.publicWorks.granary * 45);
    }
    if (s.publicWorks.temple > 0) {
      s.favor = clamp(s.favor + s.publicWorks.temple * 5, 0, 100);
      s.loyalty = clamp(s.loyalty + s.publicWorks.temple * 3, 0, 100);
      s.monumentsBuilt += s.publicWorks.temple;
      s.score += s.publicWorks.temple * 25;
    }

    // Check catastrophic dike collapse
    if (s.dikes <= 0) {
      this.triggerGameOver(
        'Catastrophic Flood Washout! The Nile breached the outer dikes and swept away the royal valley.'
      );
      return;
    }

    // Transition to Peret and auto-distribute farmers smartly to silt-rich basins
    s.season = 'peret';
    this.autoSuggestPeretFarmers();

    const summary = washedOut
      ? `Waters receded, but heavy surges eroded flooded dikes (Dikes ${s.dikes}%). Plant carefully!`
      : `Akhet recedes, leaving rich Kemet silt. Assign farmers across the basins to sow crops.`;
    s.lastChronicle = summary;

    // Trigger Peret seasonal event (Locusts or Nomadic Caravan)
    this.maybeTriggerEvent('peret');

    this.emit('sfx', washedOut ? 'warning_drum' : 'season_gong');
    this.emit('visualPulse', 'season');
    this.emit('toast', summary);
    this.emit('change', s);
  }

  private autoSuggestPeretFarmers(): void {
    const s = this.state;
    const sorted = [...BASIN_IDS].sort((a, b) => s.basins[b].silt - s.basins[a].silt);
    for (const id of BASIN_IDS) s.basins[id].farmers = 0;
    let remaining = s.totalFarmers;
    // Distribute roughly proportional to top silt basins
    const weights = [3, 2, 1];
    for (let i = 0; i < sorted.length && remaining > 0; i++) {
      const give = Math.min(remaining, weights[i]);
      s.basins[sorted[i]].farmers += give;
      remaining -= give;
    }
    if (remaining > 0) {
      s.basins[sorted[0]].farmers += remaining;
    }
  }

  private resolvePeret(): void {
    const s = this.state;
    const preview = this.computePeretPreview();

    let totalHarvest = 0;
    for (const id of BASIN_IDS) {
      const y = preview.basinProjectedYield[id];
      s.basins[id].lastHarvest = y;
      totalHarvest += y;
    }

    s.harvestedThisYear = totalHarvest;
    s.grain = clamp(s.grain + totalHarvest, 0, s.maxGrain);
    s.score += totalHarvest * 2;
    s.season = 'shemu';
    s.hostBanquet = false;

    const summary = `Shemu Harvest! ${totalHarvest} measures of golden grain filled the Royal Granary.`;
    s.lastChronicle = summary;

    // Trigger Shemu seasonal event (Royal Audit or Caravan)
    this.maybeTriggerEvent('shemu');

    this.emit('sfx', 'harvest_chime');
    this.emit('visualPulse', 'harvest');
    this.emit('toast', summary);
    this.emit('change', s);
  }

  private resolveShemu(): void {
    const s = this.state;
    const preview = this.computeShemuPreview();

    // Pay Tribute
    let tributeShortfall = false;
    if (s.grain >= preview.tributeDue) {
      s.grain -= preview.tributeDue;
      s.favor = clamp(s.favor + 4, 0, 100);
    } else {
      s.grain = 0;
      s.favor = clamp(s.favor - 22, 0, 100);
      tributeShortfall = true;
    }

    // Pay Rations
    let famineOccurred = false;
    if (s.grain >= preview.rationCost) {
      s.grain -= preview.rationCost;
      s.loyalty = clamp(s.loyalty + preview.rationLoyaltyDelta, 0, 100);
    } else {
      s.grain = 0;
      s.loyalty = clamp(s.loyalty - 28, 0, 100);
      famineOccurred = true;
    }

    // Optional Banquet of Hathor
    if (s.hostBanquet) {
      if (s.grain >= BANQUET_COST) {
        s.grain -= BANQUET_COST;
        s.loyalty = clamp(s.loyalty + 18, 0, 100);
        s.favor = clamp(s.favor + 6, 0, 100);
        s.score += 80;
        s.banquetsHosted += 1;
      }
      s.hostBanquet = false;
    }

    // Track surviving lean/drought years
    if (s.cubits < 14 && !famineOccurred) {
      s.droughtsSurvived += 1;
      s.score += 150;
    }

    // Yearly stewardship bonus
    s.score += Math.round(s.loyalty + s.favor + s.dikes);
    if (s.score > s.highScore) {
      s.highScore = s.score;
    }

    // Check lose conditions
    if (s.loyalty <= 0 || (famineOccurred && s.loyalty < 20)) {
      this.triggerGameOver(
        'Famine and Peasant Unrest! Empty granaries sparked riots across the Nile nomes.'
      );
      return;
    }
    if (s.favor <= 0) {
      this.triggerGameOver(
        'Dismissed by Pharaoh! Failed tributes and royal audits cost you the Vizier’s seal.'
      );
      return;
    }

    // Check Year 7 Victory Milestone!
    if (!s.endless && s.year >= s.targetYears) {
      s.screen = 'victory';
      s.lastChronicle =
        'Seven-Year Cycle Complete! You guided Egypt safely through deluge and drought.';
      this.emit('sfx', 'harvest_chime');
      this.emit('change', s);
      return;
    }

    // Advance to next Year's Akhet
    this.beginNextYear(tributeShortfall, famineOccurred);
    this.emit('sfx', s.cubits < 14 || s.cubits > 19 ? 'warning_drum' : 'season_gong');
    this.emit('visualPulse', 'season');
    this.emit('change', s);
  }

  private beginNextYear(tributeShortfall = false, famineOccurred = false): void {
    const s = this.state;
    s.year += 1;
    s.season = 'akhet';
    s.spillwayOpen = false;
    s.harvestedThisYear = 0;

    // Grow workforce slowly on prosperous years (up to 8)
    if (s.loyalty >= 75 && s.totalFarmers < 8 && s.year % 2 === 1) {
      s.totalFarmers += 1;
      s.publicWorks.canals += 1;
    }

    // Determine next Nile cubit height
    if (s.year <= BASE_FLOOD_CURVE.length) {
      const base = BASE_FLOOD_CURVE[s.year - 1];
      const jitter = round1((this.nextRand() - 0.5) * 0.8);
      s.cubits = clamp(round1(base + jitter), 10.2, 21.8);
    } else {
      // Endless mode cycles wildly between drought, ideal, and deluge
      const r = this.nextRand();
      if (r < 0.32) s.cubits = round1(10.8 + this.nextRand() * 2.8);
      else if (r < 0.7) s.cubits = round1(14.5 + this.nextRand() * 3.8);
      else s.cubits = round1(19.2 + this.nextRand() * 2.6);
    }

    for (const id of BASIN_IDS) {
      s.basins[id].damaged = false;
      s.basins[id].lastHarvest = 0;
    }

    this.syncBasinWaterPreview();

    const band = getFloodBand(s.cubits);
    let note = `Year ${s.year} Akhet: Nilometer reads ${s.cubits.toFixed(1)} cubits — `;
    if (band === 'drought') note += 'Lean Drought Flood! Focus sluices & dredge canals.';
    else if (band === 'deluge') note += 'High Deluge Surge! Open the Emergency Spillway!';
    else note += 'Ideal Kemet Inundation!';

    if (famineOccurred) note = `Granaries ran dry! ` + note;
    else if (tributeShortfall) note = `Tribute fell short (-Favor). ` + note;

    s.lastChronicle = note;
    this.emit('toast', note);
  }

  private maybeTriggerEvent(season: SeasonId): void {
    const s = this.state;
    // Scheduled & varied seasonal events so students experience all 3 event types cleanly!
    if (season === 'peret') {
      if (s.year === 2 || s.year === 5 || (s.year > 7 && this.nextRand() < 0.45)) {
        this.spawnLocustEvent();
      } else if (s.year === 3 || s.year === 6 || (s.year > 7 && this.nextRand() < 0.75)) {
        this.spawnCaravanEvent();
      }
    } else if (season === 'shemu') {
      if (s.year === 3 || s.year === 5 || s.year === 7 || (s.year > 7 && s.year % 2 === 0)) {
        this.spawnAuditEvent();
      } else if (s.year === 4) {
        this.spawnCaravanEvent();
      }
    }
  }

  private spawnLocustEvent(): void {
    const s = this.state;
    s.activeEvent = {
      id: `locusts_${s.year}`,
      kind: 'locusts',
      kicker: 'Pestilence Alert',
      title: 'Desert Locust Swarm!',
      description:
        'A dark cloud of locusts sweeps in from the Western Desert toward your emerging Peret crops. How will you defend the harvest?',
      choices: [
        {
          id: 'smoke_fires',
          label: 'Burn Reed Smoke Fires',
          effectText: 'Spend 25 Grain to drive off the swarm cleanly (+5 Loyalty)',
          canAfford: s.grain >= 25,
        },
        {
          id: 'rally_farmers',
          label: 'Rally Farmers to Beat Drums',
          effectText: 'Saves crops, but exhausts workers (-8 Loyalty)',
          canAfford: true,
        },
        {
          id: 'endure',
          label: 'Shelter in Villages',
          effectText: 'Locusts devour 22% of silt crop fertility across all basins',
          canAfford: true,
        },
      ],
    };
    this.emit('sfx', 'warning_drum');
    this.emit('visualPulse', 'locusts');
  }

  private spawnCaravanEvent(): void {
    const s = this.state;
    s.activeEvent = {
      id: `caravan_${s.year}`,
      kind: 'caravan',
      kicker: 'Desert Trade Route',
      title: 'Nomadic Trade Caravan',
      description:
        'Merchants from Nubia and Punt arrive along the sandstone ridge with quarry stone, timber, and emergency barley.',
      choices: [
        {
          id: 'trade_stone',
          label: 'Trade Grain for Dike Timber & Stone',
          effectText: '-30 Grain → +18% Dike Integrity & +40 Score',
          canAfford: s.grain >= 30,
        },
        {
          id: 'trade_gold',
          label: 'Trade Grain for Temple Incense',
          effectText: '-35 Grain → +14 Royal Favor & +60 Score',
          canAfford: s.grain >= 35,
        },
        {
          id: 'buy_grain',
          label: 'Purchase Emergency Barley',
          effectText: '-8 Royal Favor → +45 Grain Reserves',
          canAfford: s.favor >= 15,
        },
        {
          id: 'decline',
          label: 'Offer Safe Passage Only',
          effectText: 'No trade; keep current reserves',
          canAfford: true,
        },
      ],
    };
    this.emit('visualPulse', 'caravan');
  }

  private spawnAuditEvent(): void {
    const s = this.state;
    const wellStocked = s.grain >= 110 && s.loyalty >= 60;
    s.activeEvent = {
      id: `audit_${s.year}`,
      kind: 'audit',
      kicker: 'Royal Envoy',
      title: 'Pharaoh’s Royal Audit',
      description: wellStocked
        ? 'The Royal Scribe inspects your full granaries and orderly canals. He invites a ceremonial offering to commemorate your stewardship.'
        : 'The Royal Scribe notes lean granaries and asks how you will reassure the court in Memphis.',
      choices: [
        {
          id: 'ceremonial_gift',
          label: 'Present Ceremonial Grain Offering',
          effectText: '-25 Grain → +14 Royal Favor & +80 Score',
          canAfford: s.grain >= 25,
        },
        {
          id: 'open_ledgers',
          label: 'Open the Papyrus Ledgers Honestly',
          effectText: wellStocked
            ? 'Granaries impress the Envoy! (+8 Royal Favor, +50 Score)'
            : 'Envoy warns of lean reserves (-8 Royal Favor)',
          canAfford: true,
        },
      ],
    };
    this.emit('sfx', 'season_gong');
  }

  public resolveEventChoice(choiceId: string): void {
    const s = this.state;
    const ev = s.activeEvent;
    if (!ev) return;

    let msg = '';
    if (ev.kind === 'locusts') {
      if (choiceId === 'smoke_fires' && s.grain >= 25) {
        s.grain -= 25;
        s.loyalty = clamp(s.loyalty + 5, 0, 100);
        s.score += 50;
        msg = 'Reed smoke drove the locust swarm back into the desert!';
      } else if (choiceId === 'rally_farmers') {
        s.loyalty = clamp(s.loyalty - 8, 0, 100);
        msg = 'Farmers drove away the locusts with drums, though they are weary.';
      } else {
        for (const id of BASIN_IDS) {
          s.basins[id].silt = Math.max(10, Math.round(s.basins[id].silt * 0.78));
        }
        msg = 'The locust swarm chewed through emerging sprouts (-22% fertility).';
      }
    } else if (ev.kind === 'caravan') {
      if (choiceId === 'trade_stone' && s.grain >= 30) {
        s.grain -= 30;
        s.dikes = clamp(s.dikes + 18, 0, 100);
        s.score += 40;
        msg = 'Quarry stone and cedar beams reinforced the Nile dikes (+18% Dikes).';
      } else if (choiceId === 'trade_gold' && s.grain >= 35) {
        s.grain -= 35;
        s.favor = clamp(s.favor + 14, 0, 100);
        s.score += 60;
        msg = 'Incense and lapis offerings delighted the royal court (+14 Favor).';
      } else if (choiceId === 'buy_grain' && s.favor >= 15) {
        s.favor = clamp(s.favor - 8, 0, 100);
        s.grain = clamp(s.grain + 45, 0, s.maxGrain);
        msg = 'Emergency barley sacks bolstered the Royal Granary (+45 Grain).';
      } else {
        msg = 'The caravan departed peacefully along the desert cliffs.';
      }
    } else if (ev.kind === 'audit') {
      const wellStocked = s.grain >= 110 && s.loyalty >= 60;
      if (choiceId === 'ceremonial_gift' && s.grain >= 25) {
        s.grain -= 25;
        s.favor = clamp(s.favor + 14, 0, 100);
        s.score += 80;
        msg = 'Pharaoh’s Envoy praised your generous tribute (+14 Favor).';
      } else if (wellStocked) {
        s.favor = clamp(s.favor + 8, 0, 100);
        s.score += 50;
        msg = 'Your tidy papyrus ledgers earned Royal Favor (+8 Favor).';
      } else {
        s.favor = clamp(s.favor - 8, 0, 100);
        msg = 'The Royal Envoy expressed concern over lean granaries (-8 Favor).';
      }
    }

    if (s.score > s.highScore) s.highScore = s.score;
    s.activeEvent = null;
    s.lastChronicle = msg;
    this.emit('sfx', 'stone_click');
    this.emit('toast', msg);
    this.emit('change', s);
  }

  private triggerGameOver(reason: string): void {
    this.state.screen = 'gameover';
    this.state.gameOverReason = reason;
    this.state.lastChronicle = reason;
    if (this.state.score > this.state.highScore) {
      this.state.highScore = this.state.score;
    }
    this.emit('sfx', 'warning_drum');
    this.emit('change', this.state);
  }
}
