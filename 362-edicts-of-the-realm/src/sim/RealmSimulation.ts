import EventEmitter from 'eventemitter3';
import {
  ERA_INFO,
  HISTORICAL_DISPATCHES,
  INVESTMENTS,
  MONSOON_GAMBLE_COST,
  PROVINCE_BY_ID,
  PROVINCES,
  ROAD_EDGES,
  SEASONS,
  VICTORY_ACADEMIES_REQUIRED,
  VICTORY_MIN_STABILITY,
} from '../data/realmData';
import {
  EraId,
  GameScreen,
  InvestmentKey,
  MonsoonOutcome,
  ProvinceId,
  ProvinceState,
  SavePayload,
  Season,
} from '../types';

export interface SimEvents {
  stateChanged: [];
  provinceSelected: [id: ProvinceId | null];
  invested: [payload: { provinceId: ProvinceId; key: InvestmentKey; level: number; cost: number }];
  seasonAdvanced: [payload: { season: Season; year: number; tributeCollected: number }];
  monsoonPrompt: [oddsPercent: number];
  monsoonResolved: [outcome: MonsoonOutcome];
  eraUnlocked: [era: EraId];
  chronicle: [text: string];
  gameEnded: [result: 'victory' | 'gameover'];
}

export class RealmSimulation extends EventEmitter<SimEvents> {
  public screen: GameScreen = 'title';
  public turn = 1;
  public year = 1;
  public seasonIndex = 0; // 0: Spring, 1: Monsoon, 2: Harvest, 3: Winter
  public revenue = 135;
  public totalTribute = 0;
  public era: EraId = 1;
  public provinces: Record<ProvinceId, ProvinceState>;
  public selectedProvince: ProvinceId | null = null;
  public monsoonPending = false;
  public lastChronicle =
    'Emperor Ashoka sends you forth along the Grand Trunk Road. Select Kalinga or any province to begin welfare works.';
  public emissaryProvince: ProvinceId = 'magadha';

  private rngState = 1337;

  constructor() {
    super();
    this.provinces = this.createInitialProvinces();
  }

  private createInitialProvinces(): Record<ProvinceId, ProvinceState> {
    const map = {} as Record<ProvinceId, ProvinceState>;
    for (const cfg of PROVINCES) {
      map[cfg.id] = {
        id: cfg.id,
        stability: cfg.initialStability,
        levels: { ...cfg.initialLevels },
      };
    }
    return map;
  }

  private nextRandom(): number {
    // Deterministic LCG mixed with turn & revenue for fair variety
    this.rngState = (this.rngState * 1664525 + 1013904223) >>> 0;
    return this.rngState / 0xffffffff;
  }

  public startNewGame(): void {
    this.screen = 'playing';
    this.turn = 1;
    this.year = 1;
    this.seasonIndex = 0;
    this.revenue = 135;
    this.totalTribute = 0;
    this.era = 1;
    this.provinces = this.createInitialProvinces();
    this.selectedProvince = 'kalinga';
    this.emissaryProvince = 'kalinga';
    this.monsoonPending = false;
    this.rngState = (Date.now() & 0xffffff) || 4242;
    this.lastChronicle =
      'Post-Kalinga Pivot: Kalinga suffers from war’s aftermath. Build Clinics & carve Sandstone Pillar Edicts to heal the realm.';
    this.emit('provinceSelected', this.selectedProvince);
    this.emit('chronicle', this.lastChronicle);
    this.emit('stateChanged');
  }

  public hydrateFromSave(raw: SavePayload): void {
    const fresh = this.createInitialProvinces();
    for (const cfg of PROVINCES) {
      const savedProv = raw.provinces?.[cfg.id];
      if (savedProv && typeof savedProv === 'object') {
        fresh[cfg.id] = {
          id: cfg.id,
          stability: Number.isFinite(savedProv.stability)
            ? Math.max(0, Math.min(100, Math.round(savedProv.stability)))
            : cfg.initialStability,
          levels: {
            roads: Number.isFinite(savedProv.levels?.roads) ? Math.max(0, Math.min(3, savedProv.levels.roads)) : cfg.initialLevels.roads,
            clinics: Number.isFinite(savedProv.levels?.clinics) ? Math.max(0, Math.min(3, savedProv.levels.clinics)) : cfg.initialLevels.clinics,
            edicts: Number.isFinite(savedProv.levels?.edicts) ? Math.max(0, Math.min(3, savedProv.levels.edicts)) : cfg.initialLevels.edicts,
            academy: Number.isFinite(savedProv.levels?.academy) ? Math.max(0, Math.min(2, savedProv.levels.academy)) : cfg.initialLevels.academy,
          },
        };
      }
    }
    this.provinces = fresh;
    this.turn = Number.isFinite(raw.turn) && raw.turn >= 1 ? raw.turn : 1;
    this.year = Number.isFinite(raw.year) && raw.year >= 1 ? raw.year : 1;
    this.seasonIndex = Number.isFinite(raw.seasonIndex) ? ((raw.seasonIndex % 4) + 4) % 4 : 0;
    this.revenue = Number.isFinite(raw.revenue) ? Math.max(0, Math.round(raw.revenue)) : 135;
    this.totalTribute = Number.isFinite(raw.totalTribute) ? Math.max(0, Math.round(raw.totalTribute)) : 0;
    this.era = raw.era === 1 || raw.era === 2 || raw.era === 3 ? raw.era : 1;
    this.selectedProvince = raw.selectedProvince && PROVINCE_BY_ID[raw.selectedProvince] ? raw.selectedProvince : 'magadha';
    this.emissaryProvince = this.selectedProvince;
    this.monsoonPending = Boolean(raw.monsoonPending);
    this.lastChronicle = typeof raw.lastChronicle === 'string' && raw.lastChronicle.length > 0
      ? raw.lastChronicle
      : 'Your emissary resumes governance along the Grand Trunk Road.';
    this.screen = 'playing';
    this.emit('provinceSelected', this.selectedProvince);
    this.emit('chronicle', this.lastChronicle);
    this.emit('stateChanged');
    if (this.monsoonPending) {
      this.emit('monsoonPrompt', this.getMonsoonSuccessOddsPercent());
    }
  }

  public toSavePayload(): SavePayload {
    const provCopy = {} as Record<ProvinceId, ProvinceState>;
    for (const cfg of PROVINCES) {
      const p = this.provinces[cfg.id];
      provCopy[cfg.id] = {
        id: p.id,
        stability: p.stability,
        levels: { ...p.levels },
      };
    }
    return {
      schemaVersion: 1,
      turn: this.turn,
      year: this.year,
      seasonIndex: this.seasonIndex,
      revenue: this.revenue,
      totalTribute: this.totalTribute,
      era: this.era,
      provinces: provCopy,
      selectedProvince: this.selectedProvince,
      monsoonPending: this.monsoonPending,
      lastChronicle: this.lastChronicle,
    };
  }

  public getSeason(): Season {
    return SEASONS[this.seasonIndex];
  }

  public getAverageStability(): number {
    let sum = 0;
    for (const cfg of PROVINCES) {
      sum += this.provinces[cfg.id].stability;
    }
    return Math.round(sum / PROVINCES.length);
  }

  public getTotalLevel(key: InvestmentKey): number {
    let total = 0;
    for (const cfg of PROVINCES) {
      total += this.provinces[cfg.id].levels[key];
    }
    return total;
  }

  public getStableProvinceCount(): number {
    let count = 0;
    for (const cfg of PROVINCES) {
      if (this.provinces[cfg.id].stability >= VICTORY_MIN_STABILITY) {
        count++;
      }
    }
    return count;
  }

  public getScore(): number {
    const avgStab = this.getAverageStability();
    const academies = this.getTotalLevel('academy');
    const edicts = this.getTotalLevel('edicts');
    const roads = this.getTotalLevel('roads');
    const clinics = this.getTotalLevel('clinics');
    return Math.round(
      this.totalTribute + avgStab * 8 + academies * 250 + edicts * 90 + (roads + clinics) * 55,
    );
  }

  public getProvinceTribute(id: ProvinceId): number {
    const cfg = PROVINCE_BY_ID[id];
    const p = this.provinces[id];
    let raw = cfg.baseTribute;
    for (const key of ['roads', 'clinics', 'edicts', 'academy'] as InvestmentKey[]) {
      const lvl = p.levels[key];
      if (lvl > 0) {
        raw += INVESTMENTS[key].tributeBonus[lvl - 1];
      }
    }
    // Road network bonus from connected neighbors that also have roads
    let connectedRoadBonus = 0;
    for (const edge of ROAD_EDGES) {
      if (edge.from === id || edge.to === id) {
        const otherId = edge.from === id ? edge.to : edge.from;
        const otherRoads = this.provinces[otherId].levels.roads;
        if (p.levels.roads > 0 && otherRoads > 0) {
          connectedRoadBonus += 4;
        }
      }
    }
    raw += connectedRoadBonus;
    // Stability multiplier: prosperous voluntary trade scales from 0.45x (unrest) to 1.30x (harmony)
    const mult = 0.45 + (p.stability / 100) * 0.85;
    return Math.max(4, Math.round(raw * mult));
  }

  public getProjectedSeasonalIncome(): number {
    let sum = 0;
    for (const cfg of PROVINCES) {
      sum += this.getProvinceTribute(cfg.id);
    }
    return sum;
  }

  public getProvinceStabilityDelta(id: ProvinceId): number {
    const cfg = PROVINCE_BY_ID[id];
    const p = this.provinces[id];
    const totalEdicts = this.getTotalLevel('edicts');
    const clinicMitigation = p.levels.clinics * 2.5;
    const localEdictAura = p.levels.edicts * 2;
    const realmEdictHarmony = Math.floor(totalEdicts * 0.8);
    const academyCalm = p.levels.academy * 2;
    const rawDelta = -cfg.baseDecay + clinicMitigation + localEdictAura + realmEdictHarmony + academyCalm;
    return Math.round(rawDelta);
  }

  public getMonsoonSuccessOddsPercent(): number {
    const roads = this.getTotalLevel('roads');
    const clinics = this.getTotalLevel('clinics');
    const odds = Math.min(88, 60 + roads * 3 + clinics * 3);
    return odds;
  }

  public isAcademyUnlocked(): boolean {
    return this.era >= 3;
  }

  public getNextCost(id: ProvinceId, key: InvestmentKey): number | null {
    const def = INVESTMENTS[key];
    const current = this.provinces[id].levels[key];
    if (current >= def.maxLevel) return null;
    return def.costs[current];
  }

  public canInvest(id: ProvinceId, key: InvestmentKey): { ok: boolean; reason?: string; cost?: number } {
    if (this.screen !== 'playing') return { ok: false, reason: 'Not playing' };
    if (this.monsoonPending) return { ok: false, reason: 'Decide Monsoon Council first' };
    const def = INVESTMENTS[key];
    const p = this.provinces[id];
    if (p.levels[key] >= def.maxLevel) {
      return { ok: false, reason: 'Max Level' };
    }
    if (key === 'academy' && !this.isAcademyUnlocked()) {
      return { ok: false, reason: 'Unlocks in Era III (68% Stab & 4 Edicts)' };
    }
    const cost = def.costs[p.levels[key]];
    if (this.revenue < cost) {
      return { ok: false, reason: `Need ${cost} Gold`, cost };
    }
    return { ok: true, cost };
  }

  public selectProvince(id: ProvinceId | null): void {
    this.selectedProvince = id;
    if (id) {
      this.emissaryProvince = id;
    }
    this.emit('provinceSelected', id);
    this.emit('stateChanged');
  }

  public invest(id: ProvinceId, key: InvestmentKey): boolean {
    const check = this.canInvest(id, key);
    if (!check.ok || check.cost === undefined) return false;

    const p = this.provinces[id];
    const def = INVESTMENTS[key];
    const nextLevel = p.levels[key] + 1;

    this.revenue -= check.cost;
    p.levels[key] = nextLevel;
    this.emissaryProvince = id;

    // Instant stability boost
    const stabGain = def.stabilityInstant[nextLevel - 1];
    p.stability = Math.min(100, p.stability + stabGain);

    // Multilingual Pillar Edicts radiate religious-tolerance harmony to all distant provinces!
    if (key === 'edicts') {
      for (const other of PROVINCES) {
        if (other.id !== id) {
          this.provinces[other.id].stability = Math.min(100, this.provinces[other.id].stability + 6);
        }
      }
      this.lastChronicle = `Sandstone Pillar Edict carved in ${PROVINCE_BY_ID[id].shortName}! Religious tolerance radiates +6% harmony across distant provinces.`;
    } else if (key === 'roads') {
      this.lastChronicle = `Shaded banyan road & stepwells built in ${PROVINCE_BY_ID[id].shortName}. Voluntary caravan tribute increases!`;
    } else if (key === 'clinics') {
      this.lastChronicle = `Veterinary & human clinic opened in ${PROVINCE_BY_ID[id].shortName}, lifting stability and flood resilience.`;
    } else {
      this.lastChronicle = `Gupta Astronomy & Zero-Math Academy founded in ${PROVINCE_BY_ID[id].shortName}! Scholars chart the heavens and the numeral Zero.`;
    }

    this.checkEraProgression();
    this.emit('invested', { provinceId: id, key, level: nextLevel, cost: check.cost });
    this.emit('chronicle', this.lastChronicle);
    this.checkWinOrLoss();
    this.emit('stateChanged');
    return true;
  }

  public nextSeason(): void {
    if (this.screen !== 'playing' || this.monsoonPending) return;

    // 1. Collect voluntary trade tribute
    const income = this.getProjectedSeasonalIncome();
    this.revenue += income;
    this.totalTribute += income;

    // 2. Apply seasonal stability drift across all provinces
    for (const cfg of PROVINCES) {
      const p = this.provinces[cfg.id];
      const delta = this.getProvinceStabilityDelta(cfg.id);
      p.stability = Math.max(0, Math.min(100, p.stability + delta));
    }

    // 3. Advance calendar
    this.turn += 1;
    this.seasonIndex = (this.seasonIndex + 1) % SEASONS.length;
    if (this.seasonIndex === 0) {
      this.year += 1;
    }

    const season = this.getSeason();
    const dispatch = HISTORICAL_DISPATCHES[(this.turn - 1) % HISTORICAL_DISPATCHES.length];
    this.lastChronicle = `${season}, Year ${this.year}: Collected +${income} Gold voluntary trade tribute. ${dispatch}`;

    this.checkEraProgression();
    this.emit('seasonAdvanced', { season, year: this.year, tributeCollected: income });
    this.emit('chronicle', this.lastChronicle);

    // Check loss/win before triggering monsoon prompt
    if (this.checkWinOrLoss()) {
      this.emit('stateChanged');
      return;
    }

    // 4. Monsoon Harvest Gamble triggers every Monsoon season
    if (season === 'Monsoon') {
      this.monsoonPending = true;
      this.emit('monsoonPrompt', this.getMonsoonSuccessOddsPercent());
    }

    this.emit('stateChanged');
  }

  public resolveMonsoon(gamble: boolean): MonsoonOutcome | null {
    if (!this.monsoonPending || this.screen !== 'playing') return null;

    this.monsoonPending = false;
    let outcome: MonsoonOutcome;

    if (!gamble || this.revenue < MONSOON_GAMBLE_COST) {
      // Safe granary choice
      const minorDip = this.getTotalLevel('clinics') >= 3 ? 0 : -2;
      if (minorDip < 0) {
        for (const cfg of PROVINCES) {
          const p = this.provinces[cfg.id];
          if (p.levels.clinics === 0) {
            p.stability = Math.max(0, p.stability + minorDip);
          }
        }
      }
      outcome = {
        gambled: false,
        succeeded: true,
        goldDelta: 0,
        stabilityDelta: minorDip,
        message:
          minorDip === 0
            ? 'Granaries held steady through the monsoon rains. Provincial clinics kept every highway safe.'
            : 'Granaries weathered the monsoon safely, with only slight road wear in provinces lacking clinics.',
      };
    } else {
      this.revenue -= MONSOON_GAMBLE_COST;
      const odds = this.getMonsoonSuccessOddsPercent() / 100;
      const roll = this.nextRandom();
      const succeeded = roll <= odds;

      if (succeeded) {
        const bonusGold = 105 + this.getTotalLevel('roads') * 8;
        this.revenue += bonusGold;
        this.totalTribute += bonusGold;
        for (const cfg of PROVINCES) {
          this.provinces[cfg.id].stability = Math.min(100, this.provinces[cfg.id].stability + 8);
        }
        outcome = {
          gambled: true,
          succeeded: true,
          goldDelta: bonusGold - MONSOON_GAMBLE_COST,
          stabilityDelta: 8,
          message: `Bountiful Monsoon! Irrigated plains yield a bumper harvest (+${bonusGold} Gold & +8% Stability across the realm)!`,
        };
      } else {
        const reliefLoss = Math.min(this.revenue, 20);
        this.revenue -= reliefLoss;
        for (const cfg of PROVINCES) {
          const p = this.provinces[cfg.id];
          const penalty = p.levels.clinics >= 2 ? -2 : p.levels.clinics === 1 ? -5 : -10;
          p.stability = Math.max(0, p.stability + penalty);
        }
        outcome = {
          gambled: true,
          succeeded: false,
          goldDelta: -(MONSOON_GAMBLE_COST + reliefLoss),
          stabilityDelta: -8,
          message: `Harsh Monsoon Floods! Temporary supply shortage (-${reliefLoss} Gold relief). Provinces with Clinics were shielded from severe unrest.`,
        };
      }
    }

    this.lastChronicle = outcome.message;
    this.checkEraProgression();
    this.emit('monsoonResolved', outcome);
    this.emit('chronicle', outcome.message);
    this.checkWinOrLoss();
    this.emit('stateChanged');
    return outcome;
  }

  private checkEraProgression(): void {
    const avg = this.getAverageStability();
    const edicts = this.getTotalLevel('edicts');
    if (this.era === 1 && avg >= 62 && edicts >= 3) {
      this.era = 2;
      this.lastChronicle = `${ERA_INFO[2].title} begins! Welfare roads and tolerance decrees unite the subcontinent.`;
      this.emit('eraUnlocked', 2);
      this.emit('chronicle', this.lastChronicle);
    }
    if (this.era === 2 && avg >= 68 && edicts >= 4) {
      this.era = 3;
      this.lastChronicle = `${ERA_INFO[3].title} unlocked! You may now found Gupta Astronomy & Zero-Math Academies!`;
      this.emit('eraUnlocked', 3);
      this.emit('chronicle', this.lastChronicle);
    }
  }

  private checkWinOrLoss(): boolean {
    if (this.screen !== 'playing') return false;

    const avg = this.getAverageStability();
    if (avg <= 0) {
      this.screen = 'gameover';
      this.lastChronicle = 'Realm stability collapsed to 0%. The empire fractures into rival kingdoms.';
      this.emit('gameEnded', 'gameover');
      return true;
    }

    const academies = this.getTotalLevel('academy');
    const stableAll = this.getStableProvinceCount() === PROVINCES.length;
    if (stableAll && academies >= VICTORY_ACADEMIES_REQUIRED) {
      this.screen = 'victory';
      this.lastChronicle =
        'Golden Age of Welfare & Science achieved! Shaded highways, Pillar Edicts, and Gupta Academies illuminate the subcontinent.';
      this.emit('gameEnded', 'victory');
      return true;
    }

    return false;
  }
}
