import EventEmitter from 'eventemitter3';
import {
  BUILD_BASE_COSTS,
  END_YEAR,
  HISTORICAL_EVENTS,
  MISSION_MAP,
  PREFECTURES,
  PREFECTURE_MAP,
  RAIL_LINKS,
  SAMURAI_POLICIES,
  START_YEAR,
  TAX_CONFIG,
  YEARS_PER_TURN,
} from './data';
import type { SfxKey } from './audio';
import type {
  BuildType,
  GameEvent,
  GameState,
  MapEffectEvent,
  MissionId,
  PrefectureId,
  PrefectureState,
  SamuraiPolicyId,
  TaxLevel,
  TurnDelta,
} from './types';

export interface SimEvents {
  stateChange: (state: GameState) => void;
  toast: (message: string) => void;
  mapEffect: (effect: MapEffectEvent) => void;
  sfx: (key: SfxKey) => void;
}

export class MeijiSimulation extends EventEmitter<SimEvents> {
  public state: GameState;

  constructor() {
    super();
    this.state = this.createInitialState();
    this.recomputeDerived();
  }

  public createInitialState(): GameState {
    const prefectures = {} as Record<PrefectureId, PrefectureState>;
    for (const p of PREFECTURES) {
      prefectures[p.id] = {
        id: p.id,
        rail: p.id === 'tokyo' ? 1 : 0,
        school: p.id === 'tokyo' ? 1 : 0,
        industry: p.id === 'kansai' ? 1 : 0,
      };
    }

    return {
      screen: 'title',
      year: START_YEAR,
      turn: 1,
      treasury: 680,
      debt: 0,
      debtCapacity: 800,
      debtRatio: 0,
      stability: 64,
      samuraiIntegrated: 15,
      education: 12,
      industry: 10,
      sovereignty: 16,
      taxLevel: 'balanced',
      samuraiPolicies: {
        pensions: true,
        police: false,
        vocational: false,
      },
      prefectures,
      selectedPrefecture: 'tokyo',
      activeMission: null,
      completedMissions: [],
      triggeredEvents: [],
      pendingEventId: null,
      peakDebtRatio: 0,
      totalProjectsBuilt: 0,
      victory: false,
      endReason: '',
      score: 0,
      lastDelta: {
        netIncome: 0,
        taxIncome: 0,
        exportIncome: 0,
        policyUpkeep: 0,
        debtInterest: 0,
        stabilityChange: 0,
      },
    };
  }

  public hydrateState(saved: Partial<GameState> | null): boolean {
    if (!saved || typeof saved !== 'object' || saved.screen !== 'playing') {
      return false;
    }
    const base = this.createInitialState();
    const mergedPrefectures = { ...base.prefectures };
    if (saved.prefectures && typeof saved.prefectures === 'object') {
      for (const p of PREFECTURES) {
        const sp = saved.prefectures[p.id];
        if (sp) {
          mergedPrefectures[p.id] = {
            id: p.id,
            rail: this.clampInt(sp.rail, 0, 3, base.prefectures[p.id].rail),
            school: this.clampInt(sp.school, 0, 3, base.prefectures[p.id].school),
            industry: this.clampInt(
              sp.industry,
              0,
              3,
              base.prefectures[p.id].industry
            ),
          };
        }
      }
    }

    this.state = {
      ...base,
      ...saved,
      screen: 'playing',
      year: this.clampInt(saved.year, START_YEAR, END_YEAR, START_YEAR),
      turn: this.clampInt(saved.turn, 1, 50, 1),
      treasury: Number.isFinite(saved.treasury) ? Math.max(0, Math.round(saved.treasury!)) : base.treasury,
      debt: Number.isFinite(saved.debt) ? Math.max(0, Math.round(saved.debt!)) : 0,
      stability: this.clampInt(saved.stability, 0, 100, base.stability),
      samuraiIntegrated: this.clampInt(saved.samuraiIntegrated, 0, 100, base.samuraiIntegrated),
      prefectures: mergedPrefectures,
      samuraiPolicies: {
        ...base.samuraiPolicies,
        ...(saved.samuraiPolicies || {}),
      },
      completedMissions: Array.isArray(saved.completedMissions)
        ? saved.completedMissions.filter((m) => Boolean(MISSION_MAP[m]))
        : [],
      triggeredEvents: Array.isArray(saved.triggeredEvents)
        ? saved.triggeredEvents
        : [],
      selectedPrefecture:
        saved.selectedPrefecture && PREFECTURE_MAP[saved.selectedPrefecture]
          ? saved.selectedPrefecture
          : 'tokyo',
      pendingEventId: saved.pendingEventId || null,
    };
    this.recomputeDerived();
    this.emit('stateChange', this.state);
    return true;
  }

  public startNewGame(): void {
    this.state = this.createInitialState();
    this.state.screen = 'playing';
    this.recomputeDerived();
    this.emit('sfx', 'stamp');
    this.emit('stateChange', this.state);
    this.emit('toast', 'Meiji Year 1 (1868): The Reform Cabinet convenes in Tokyo.');
  }

  public selectPrefecture(id: PrefectureId): void {
    if (!PREFECTURE_MAP[id]) return;
    this.state.selectedPrefecture = id;
    this.emit('sfx', 'stamp');
    this.emit('stateChange', this.state);
  }

  public getUpgradeCost(prefId: PrefectureId, type: BuildType): number {
    const pref = this.state.prefectures[prefId];
    const cfg = PREFECTURE_MAP[prefId];
    const currentLv = pref[type];
    if (currentLv >= 3) return 0;

    let cost = BUILD_BASE_COSTS[type][currentLv];
    if (type === 'rail') {
      cost *= cfg.railCostMult;
      if (this.state.completedMissions.includes('british_shipyards')) {
        cost *= 0.75;
      }
    } else if (type === 'school') {
      cost *= cfg.schoolCostMult;
      if (this.state.completedMissions.includes('iwakura')) {
        cost *= 0.8;
      }
    } else if (type === 'industry') {
      cost *= cfg.industryCostMult;
      if (this.state.completedMissions.includes('british_shipyards')) {
        cost *= 0.75;
      }
    }
    return Math.round(cost / 5) * 5;
  }

  public upgradePrefecture(prefId: PrefectureId, type: BuildType): boolean {
    if (this.state.screen !== 'playing' || this.state.pendingEventId) return false;
    const pref = this.state.prefectures[prefId];
    if (!pref || pref[type] >= 3) return false;

    const cost = this.getUpgradeCost(prefId, type);
    if (this.state.treasury < cost) {
      this.emit('sfx', 'alert');
      this.emit('toast', `Insufficient Treasury (need ¥${cost}).`);
      return false;
    }

    this.state.treasury -= cost;
    pref[type] += 1;
    this.state.totalProjectsBuilt += 1;

    if (type === 'school') {
      this.state.stability = Math.min(100, this.state.stability + 2);
    }

    this.recomputeDerived();

    const sfxKey: SfxKey =
      type === 'rail' ? 'rail' : type === 'school' ? 'school' : 'industry';
    this.emit('sfx', sfxKey);

    const label =
      type === 'rail'
        ? `Rail Lv${pref.rail}`
        : type === 'school'
        ? `Schools Lv${pref.school}`
        : `${PREFECTURE_MAP[prefId].industryKind === 'shipyard' ? 'Shipyard' : 'Silk Mill'} Lv${pref.industry}`;

    this.emit('mapEffect', {
      prefectureId: prefId,
      text: `+${label}`,
      color: type === 'rail' ? '#C83E37' : type === 'school' ? '#4A7C59' : '#D4A843',
    });

    this.checkEndConditions();
    this.emit('stateChange', this.state);
    return true;
  }

  public setTaxLevel(level: TaxLevel): void {
    if (this.state.screen !== 'playing') return;
    this.state.taxLevel = level;
    this.recomputeDerived();
    this.emit('sfx', 'stamp');
    this.emit('stateChange', this.state);
  }

  public toggleSamuraiPolicy(id: SamuraiPolicyId): void {
    if (this.state.screen !== 'playing') return;
    this.state.samuraiPolicies[id] = !this.state.samuraiPolicies[id];
    this.recomputeDerived();
    this.emit('sfx', 'stamp');
    this.emit('stateChange', this.state);
  }

  public borrowForeignLoan(): void {
    if (this.state.screen !== 'playing' || this.state.pendingEventId) return;
    const amount = 400;
    this.state.treasury += amount;
    this.state.debt += amount;
    this.recomputeDerived();
    this.emit('sfx', this.state.debtRatio >= 75 ? 'alert' : 'stamp');
    this.emit(
      'toast',
      this.state.debtRatio >= 75
        ? `Warning: Foreign debt at ${this.state.debtRatio}% — customs seizure imminent!`
        : `Borrowed ¥${amount} from London syndicate.`
    );
    this.checkEndConditions();
    this.emit('stateChange', this.state);
  }

  public repayForeignLoan(): void {
    if (this.state.screen !== 'playing' || this.state.pendingEventId) return;
    if (this.state.debt <= 0) return;
    const repay = Math.min(250, this.state.debt, this.state.treasury);
    if (repay <= 0) {
      this.emit('sfx', 'alert');
      this.emit('toast', 'Treasury too low to repay debt.');
      return;
    }
    this.state.treasury -= repay;
    this.state.debt -= repay;
    this.recomputeDerived();
    this.emit('sfx', 'stamp');
    this.emit('toast', `Repaid ¥${repay} of foreign debt.`);
    this.emit('stateChange', this.state);
  }

  public canStartMission(id: MissionId): { ok: boolean; reason?: string } {
    const m = MISSION_MAP[id];
    if (!m) return { ok: false, reason: 'Unknown mission' };
    if (this.state.completedMissions.includes(id)) {
      return { ok: false, reason: 'Completed' };
    }
    if (this.state.activeMission) {
      return { ok: false, reason: 'Another mission is underway' };
    }
    if (m.requiresMission && !this.state.completedMissions.includes(m.requiresMission)) {
      return { ok: false, reason: `Requires ${MISSION_MAP[m.requiresMission].name}` };
    }
    if (m.requiresEducation && this.state.education < m.requiresEducation) {
      return { ok: false, reason: `Requires Education ${m.requiresEducation}+` };
    }
    if (m.requiresStability && this.state.stability < m.requiresStability) {
      return { ok: false, reason: `Requires Stability ${m.requiresStability}%+` };
    }
    if (this.state.treasury < m.cost) {
      return { ok: false, reason: `Needs ¥${m.cost}` };
    }
    return { ok: true };
  }

  public startMission(id: MissionId): boolean {
    if (this.state.screen !== 'playing' || this.state.pendingEventId) return false;
    const check = this.canStartMission(id);
    if (!check.ok) {
      this.emit('sfx', 'alert');
      if (check.reason) this.emit('toast', check.reason);
      return false;
    }
    const m = MISSION_MAP[id];
    this.state.treasury -= m.cost;
    this.state.activeMission = { id, turnsRemaining: m.turns };
    this.recomputeDerived();
    this.emit('sfx', 'stamp');
    this.emit('toast', `Dispatched: ${m.name} (${m.turns * YEARS_PER_TURN} yrs).`);
    this.emit('stateChange', this.state);
    return true;
  }

  public resolveEventChoice(choiceIdx: number): void {
    if (!this.state.pendingEventId) return;
    const ev = HISTORICAL_EVENTS.find((e) => e.id === this.state.pendingEventId);
    if (!ev || !ev.choices[choiceIdx]) {
      this.state.pendingEventId = null;
      this.emit('stateChange', this.state);
      return;
    }

    const msg = ev.choices[choiceIdx].apply(this.state);
    this.state.pendingEventId = null;
    this.recomputeDerived();
    this.emit('sfx', 'stamp');
    this.emit('toast', msg);
    this.checkEndConditions();
    this.emit('stateChange', this.state);
  }

  public getPendingEvent(): GameEvent | null {
    if (!this.state.pendingEventId) return null;
    return HISTORICAL_EVENTS.find((e) => e.id === this.state.pendingEventId) || null;
  }

  public getActiveRailCount(): number {
    let active = 0;
    for (const link of RAIL_LINKS) {
      const a = this.state.prefectures[link.from];
      const b = this.state.prefectures[link.to];
      if (a.rail >= 1 && b.rail >= 1) active += 1;
    }
    return active;
  }

  public calculateProjectedDelta(): TurnDelta {
    const s = this.state;
    let totalRail = 0;
    let totalSchool = 0;
    let exportIncome = 0;

    for (const cfg of PREFECTURES) {
      const p = s.prefectures[cfg.id];
      totalRail += p.rail;
      totalSchool += p.school;
      const connected = this.isPrefectureRailConnected(cfg.id);
      const railBonus = connected ? 1.25 : 1.0;
      exportIncome += p.industry * 58 * cfg.exportMult * railBonus;
    }

    if (s.completedMissions.includes('british_shipyards')) {
      exportIncome *= 1.15;
    }

    const activeLinks = this.getActiveRailCount();
    const baseTax = 155 + totalRail * 14 + totalSchool * 10 + activeLinks * 18;
    const integrationBonus = 1 + (s.samuraiIntegrated / 100) * 0.25;
    const taxIncome = Math.round(
      baseTax * TAX_CONFIG[s.taxLevel].mult * integrationBonus
    );
    const roundedExport = Math.round(exportIncome);

    let policyUpkeep = 0;
    let policyStability = 0;
    for (const key of Object.keys(SAMURAI_POLICIES) as SamuraiPolicyId[]) {
      if (s.samuraiPolicies[key]) {
        policyUpkeep += SAMURAI_POLICIES[key].upkeep;
        policyStability += SAMURAI_POLICIES[key].stabilityBonus;
      }
    }

    const interestRate = s.completedMissions.includes('prussian_banking')
      ? 0.05
      : 0.08;
    const debtInterest = Math.round(s.debt * interestRate);

    // Unrest pressure fades as samurai integrate and schools expand
    const unrestDrag = Math.max(
      0,
      Math.round((100 - s.samuraiIntegrated) * 0.06 - totalSchool * 0.35)
    );
    const stabilityChange =
      TAX_CONFIG[s.taxLevel].stabilityDelta + policyStability - unrestDrag;

    const netIncome = taxIncome + roundedExport - policyUpkeep - debtInterest;

    return {
      netIncome,
      taxIncome,
      exportIncome: roundedExport,
      policyUpkeep,
      debtInterest,
      stabilityChange,
    };
  }

  public isPrefectureRailConnected(id: PrefectureId): boolean {
    for (const link of RAIL_LINKS) {
      if (link.from === id || link.to === id) {
        const a = this.state.prefectures[link.from];
        const b = this.state.prefectures[link.to];
        if (a.rail >= 1 && b.rail >= 1) return true;
      }
    }
    return false;
  }

  public advanceTurn(): void {
    if (this.state.screen !== 'playing' || this.state.pendingEventId) return;

    const delta = this.calculateProjectedDelta();
    this.state.lastDelta = delta;

    this.state.year = Math.min(END_YEAR, this.state.year + YEARS_PER_TURN);
    this.state.turn += 1;

    // Apply finances (if treasury would go negative, deficit becomes emergency foreign debt)
    this.state.treasury += delta.netIncome;
    if (this.state.treasury < 0) {
      const shortfall = Math.abs(this.state.treasury);
      this.state.debt += shortfall;
      this.state.treasury = 0;
      this.emit(
        'toast',
        `Budget deficit! ¥${shortfall} added to Foreign Debt automatically.`
      );
    }

    // Apply stability and samurai integration
    this.state.stability = this.clampInt(
      this.state.stability + delta.stabilityChange,
      0,
      100,
      this.state.stability
    );

    let integrationGain = 1;
    for (const key of Object.keys(SAMURAI_POLICIES) as SamuraiPolicyId[]) {
      if (this.state.samuraiPolicies[key]) {
        integrationGain += SAMURAI_POLICIES[key].integrationRate;
      }
    }
    this.state.samuraiIntegrated = Math.min(
      100,
      this.state.samuraiIntegrated + integrationGain
    );

    // Advance overseas study mission
    if (this.state.activeMission) {
      this.state.activeMission.turnsRemaining -= 1;
      if (this.state.activeMission.turnsRemaining <= 0) {
        const doneId = this.state.activeMission.id;
        this.state.activeMission = null;
        if (!this.state.completedMissions.includes(doneId)) {
          this.state.completedMissions.push(doneId);
          if (doneId === 'constitution') {
            this.state.stability = Math.min(100, this.state.stability + 10);
          }
          this.emit('sfx', 'victory');
          this.emit(
            'toast',
            `Completed: ${MISSION_MAP[doneId].name}! Permanent reforms enacted.`
          );
        }
      }
    }

    this.recomputeDerived();

    this.emit('sfx', 'turn');
    this.emit('mapEffect', {
      prefectureId: 'tokyo',
      text: delta.netIncome >= 0 ? `+¥${delta.netIncome}` : `-¥${Math.abs(delta.netIncome)}`,
      color: delta.netIncome >= 0 ? '#4A7C59' : '#C83E37',
    });

    if (this.state.debtRatio >= 75 && this.state.debtRatio < 100) {
      this.emit('sfx', 'alert');
      this.emit('toast', `Tariff Warning: Foreign Debt at ${this.state.debtRatio}%!`);
    } else if (this.state.stability <= 25 && this.state.stability > 0) {
      this.emit('sfx', 'alert');
      this.emit('toast', `Samurai Unrest Critical: Stability at ${this.state.stability}%!`);
    }

    if (this.checkEndConditions()) {
      this.emit('stateChange', this.state);
      return;
    }

    // Trigger at most one historical dispatch every ~2 turns
    if (this.state.turn % 2 === 1) {
      const candidate = HISTORICAL_EVENTS.find(
        (ev) =>
          !this.state.triggeredEvents.includes(ev.id) &&
          this.state.year >= ev.minYear &&
          this.state.year <= ev.maxYear &&
          (!ev.condition || ev.condition(this.state))
      );
      if (candidate) {
        this.state.triggeredEvents.push(candidate.id);
        this.state.pendingEventId = candidate.id;
      }
    }

    this.emit('stateChange', this.state);
  }

  public recomputeDerived(): void {
    const s = this.state;
    let totalRail = 0;
    let totalSchool = 0;
    let totalIndustry = 0;

    for (const p of PREFECTURES) {
      const ps = s.prefectures[p.id];
      totalRail += ps.rail;
      totalSchool += ps.school;
      totalIndustry += ps.industry;
    }

    const activeLinks = this.getActiveRailCount();

    // Education (0..100)
    const iwakuraEdu = s.completedMissions.includes('iwakura') ? 8 : 0;
    s.education = Math.min(100, Math.round(6 + totalSchool * 5.2 + iwakuraEdu));

    // Industry (0..100)
    const shipBonus = s.completedMissions.includes('british_shipyards') ? 6 : 0;
    s.industry = Math.min(
      100,
      Math.round(5 + totalIndustry * 4.8 + activeLinks * 2.5 + shipBonus)
    );

    // Debt capacity grows with industry and central banking
    const bankingBonus = s.completedMissions.includes('prussian_banking') ? 350 : 0;
    s.debtCapacity = Math.round(800 + totalIndustry * 65 + bankingBonus);
    s.debtRatio = Math.round((s.debt / Math.max(1, s.debtCapacity)) * 100);
    s.peakDebtRatio = Math.max(s.peakDebtRatio, s.debtRatio);

    // Sovereignty / Modernization Index (0..100)
    const railScore = (totalRail / 18) * 24 + (activeLinks / RAIL_LINKS.length) * 10;
    const eduScore = (s.education / 100) * 20;
    const indScore = (s.industry / 100) * 20;
    const samScore = (s.samuraiIntegrated / 100) * 10;
    let missionScore = 0;
    if (s.completedMissions.includes('iwakura')) missionScore += 10;
    if (s.completedMissions.includes('british_shipyards')) missionScore += 8;
    if (s.completedMissions.includes('prussian_banking')) missionScore += 8;
    if (s.completedMissions.includes('constitution')) missionScore += 20;

    const debtPenalty = s.debtRatio > 60 ? Math.round((s.debtRatio - 60) * 0.45) : 0;
    s.sovereignty = this.clampInt(
      Math.round(6 + railScore + eduScore + indScore + samScore + missionScore - debtPenalty),
      0,
      100,
      16
    );

    s.lastDelta = this.calculateProjectedDelta();
    s.score = Math.round(
      s.sovereignty * 10 +
        s.education * 3 +
        s.industry * 3 +
        s.stability * 2 -
        s.debtRatio * 2
    );
  }

  private checkEndConditions(): boolean {
    const s = this.state;
    if (s.screen !== 'playing') return false;

    // Defeat 1: Customs Seizure
    if (s.debtRatio >= 100) {
      s.screen = 'gameover';
      s.victory = false;
      s.endReason =
        'Foreign bondholders seized Japan’s treaty-port customs houses after debt exceeded safe capacity. Tariff autonomy was lost.';
      this.emit('sfx', 'alert');
      return true;
    }

    // Defeat 2: Samurai Rebellion
    if (s.stability <= 0) {
      s.screen = 'gameover';
      s.victory = false;
      s.endReason =
        'Widespread samurai and agrarian rebellions fractured the Meiji Cabinet before modernization could be completed.';
      this.emit('sfx', 'alert');
      return true;
    }

    // Early Victory: Sovereignty >= 85 AND Constitution enacted
    if (
      s.sovereignty >= 85 &&
      s.completedMissions.includes('constitution') &&
      s.debtRatio < 75
    ) {
      s.screen = 'gameover';
      s.victory = true;
      s.endReason = `In ${s.year}, Japan promulgated its Constitution, linked the archipelago by rail and telegraph, and ended the unequal treaties as a sovereign industrial state!`;
      this.emit('sfx', 'victory');
      return true;
    }

    // End of Meiji Era (1912)
    if (s.year >= END_YEAR) {
      s.screen = 'gameover';
      if (s.sovereignty >= 80 && s.debtRatio < 75) {
        s.victory = true;
        s.endReason =
          'By 1912, the Meiji Blueprint succeeded: Japan achieved universal schooling, industrial exports, and full tariff sovereignty.';
        this.emit('sfx', 'victory');
      } else {
        s.victory = false;
        s.endReason =
          'By 1912, modernization remained incomplete. Unequal treaty pressures persisted as the Meiji era closed.';
        this.emit('sfx', 'alert');
      }
      return true;
    }

    return false;
  }

  private clampInt(val: unknown, min: number, max: number, fallback: number): number {
    if (typeof val !== 'number' || !Number.isFinite(val)) return fallback;
    return Math.max(min, Math.min(max, Math.round(val)));
  }
}
