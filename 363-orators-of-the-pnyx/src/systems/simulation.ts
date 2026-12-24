import EventEmitter from 'eventemitter3';
import {
  ATHENS_VS_SPARTA_NOTES,
  ORATORY_TACTICS,
  POLICY_POOL,
  POWER_VACUUM_EVENTS,
} from '../data/policies';
import {
  FactionId,
  FactionState,
  GameScreen,
  GameStateSnapshot,
  PolicyCard,
  PolicyEffects,
  PowerVacuumEvent,
  SeasonName,
  TurnPhase,
  TurnResult,
} from '../types';

const SEASONS: SeasonName[] = ['Spring', 'Summer', 'Autumn', 'Winter'];
const MAX_SEASONS = 12;
const MAX_WATER = 3;

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, Math.round(v)));
}

function createInitialFactions(): Record<FactionId, FactionState> {
  return {
    merchants: {
      id: 'merchants',
      name: 'Merchants',
      leaderName: 'Milon of the Docks',
      roleDesc: 'Piraeus traders & metic commerce allies',
      colorHex: '#E4B45C',
      colorInt: 0xe4b45c,
      avatarPath: 'assets/sprites/leader_merchant.png',
      support: 56,
      exiledSeasons: 0,
    },
    sailors: {
      id: 'sailors',
      name: 'Sailors',
      leaderName: 'Ariston the Oarsman',
      roleDesc: 'Citizen trireme rowers (thetes)',
      colorHex: '#2E6F9E',
      colorInt: 0x2e6f9e,
      avatarPath: 'assets/sprites/leader_sailor.png',
      support: 58,
      exiledSeasons: 0,
    },
    farmers: {
      id: 'farmers',
      name: 'Farmers',
      leaderName: 'Damon of the Groves',
      roleDesc: 'Attic landholders & olive growers',
      colorHex: '#C85A32',
      colorInt: 0xc85a32,
      avatarPath: 'assets/sprites/leader_farmer.png',
      support: 55,
      exiledSeasons: 0,
    },
  };
}

export interface SimEvents {
  stateChanged: (snap: GameStateSnapshot) => void;
  tacticUsed: (payload: { tacticId: string; feedback: string; yesPct: number }) => void;
  voteResolved: (payload: {
    passed: boolean;
    yesPct: number;
    isNavalFail: boolean;
    isPopulistCrisis: boolean;
  }) => void;
  ostracismResolved: (payload: { banished: FactionId | null }) => void;
  spartanAlert: () => void;
  coinSpent: () => void;
}

export class AssemblySim extends EventEmitter<SimEvents> {
  private screen: GameScreen = 'title';
  private phase: TurnPhase = 'agenda';
  private seasonIndex = 1;
  private treasury = 60;
  private grain = 65;
  private fleet = 60;
  private sparta = 20;
  private policySurcharge = 0;
  private surchargeSeasons = 0;
  private waterMeasures = MAX_WATER;
  private tacticBonus = 0;
  private passedBills = 0;
  private ostracismsCount = 0;
  private victory = false;
  private endReason = '';
  private factions: Record<FactionId, FactionState> = createInitialFactions();
  private currentAgenda: PolicyCard[] = [];
  private selectedPolicy: PolicyCard | null = null;
  private usedTactics: string[] = [];
  private pendingVacuum: PowerVacuumEvent | null = null;
  private vacuumQueued = false;
  private lastResult: TurnResult | null = null;
  private usedPolicyIds = new Set<string>();
  private rngSeed = 1337;

  constructor() {
    super();
    this.dealAgenda();
  }

  private rand(): number {
    this.rngSeed = (this.rngSeed * 1664525 + 1013904223) >>> 0;
    return this.rngSeed / 4294967296;
  }

  startNewTerm(seed = Date.now() & 0xffff): void {
    this.rngSeed = seed || 1337;
    this.screen = 'playing';
    this.phase = 'agenda';
    this.seasonIndex = 1;
    this.treasury = 60;
    this.grain = 65;
    this.fleet = 60;
    this.sparta = 20;
    this.policySurcharge = 0;
    this.surchargeSeasons = 0;
    this.waterMeasures = MAX_WATER;
    this.tacticBonus = 0;
    this.passedBills = 0;
    this.ostracismsCount = 0;
    this.victory = false;
    this.endReason = '';
    this.factions = createInitialFactions();
    this.selectedPolicy = null;
    this.usedTactics = [];
    this.pendingVacuum = null;
    this.vacuumQueued = false;
    this.lastResult = null;
    this.usedPolicyIds.clear();
    this.dealAgenda();
    this.emitState();
  }

  getEffectivePolicyCost(policy: PolicyCard): number {
    if (policy.cost <= 0) return 0;
    return policy.cost + this.policySurcharge;
  }

  computeProjectedYesPct(policy: PolicyCard | null): number {
    if (!policy) return 50;
    const fList: FactionId[] = ['merchants', 'sailors', 'farmers'];
    let weighted = 0;
    let totalWeight = 0;

    for (const id of fList) {
      const f = this.factions[id];
      // Exiled faction has reduced cohesion on the Pnyx
      const weight = f.exiledSeasons > 0 ? 0.65 : 1.0;
      const factionVote = f.support + policy.factionBias[id];
      weighted += factionVote * weight;
      totalWeight += weight;
    }

    let pct = weighted / totalWeight + this.tacticBonus;

    // Grain shortage lowers mood unless policy fixes grain
    if (this.grain < 35 && policy.category !== 'grain') {
      pct -= 8;
    }
    // Costly bills face skepticism if treasury is low
    const effCost = this.getEffectivePolicyCost(policy);
    if (effCost > this.treasury) {
      pct -= 22;
    } else if (effCost > 0 && this.treasury < 25) {
      pct -= 8;
    }

    return clamp(pct, 8, 95);
  }

  private dealAgenda(): void {
    const pickFrom = (predicate: (p: PolicyCard) => boolean, exclude: Set<string>): PolicyCard => {
      let candidates = POLICY_POOL.filter(
        (p) => predicate(p) && !exclude.has(p.id) && !this.usedPolicyIds.has(p.id)
      );
      if (candidates.length === 0) {
        candidates = POLICY_POOL.filter((p) => predicate(p) && !exclude.has(p.id));
      }
      const idx = Math.floor(this.rand() * candidates.length);
      return candidates[idx] ?? POLICY_POOL[0];
    };

    const chosenIds = new Set<string>();
    const card1 = pickFrom((p) => p.category === 'naval' || p.category === 'sparta', chosenIds);
    chosenIds.add(card1.id);
    const card2 = pickFrom((p) => p.category === 'grain' || p.category === 'civic', chosenIds);
    chosenIds.add(card2.id);
    const card3 = pickFrom(
      (p) => p.category === 'festival' || p.category === 'civic' || p.category === 'naval',
      chosenIds
    );
    chosenIds.add(card3.id);

    this.currentAgenda = [card1, card2, card3];
  }

  selectPolicy(index: number): boolean {
    if (this.screen !== 'playing' || this.phase !== 'agenda') return false;
    const card = this.currentAgenda[index];
    if (!card) return false;
    this.selectedPolicy = card;
    this.phase = 'deliberation';
    this.waterMeasures = MAX_WATER;
    this.tacticBonus = 0;
    this.usedTactics = [];
    this.emitState();
    return true;
  }

  backToAgenda(): void {
    if (this.screen !== 'playing' || this.phase !== 'deliberation') return;
    if (this.usedTactics.length > 0) return; // Already committed speaking time
    this.selectedPolicy = null;
    this.phase = 'agenda';
    this.emitState();
  }

  useTactic(tacticId: string): boolean {
    if (this.screen !== 'playing' || this.phase !== 'deliberation' || !this.selectedPolicy) {
      return false;
    }
    const tactic = ORATORY_TACTICS.find((t) => t.id === tacticId);
    if (!tactic) return false;
    if (this.usedTactics.includes(tactic.id)) return false;
    if (this.waterMeasures < tactic.waterCost) return false;
    if (tactic.cost > 0 && this.treasury < tactic.cost) return false;

    this.waterMeasures -= tactic.waterCost;
    if (tactic.cost > 0) {
      this.treasury = clamp(this.treasury - tactic.cost, 0, 100);
      this.emit('coinSpent');
    }

    const res = tactic.apply(this.selectedPolicy);
    this.tacticBonus += res.yesBonus;
    if (res.spartaDelta) {
      this.sparta = clamp(this.sparta + res.spartaDelta, 0, 100);
    }
    if (res.favoredFaction) {
      this.factions[res.favoredFaction].support = clamp(
        this.factions[res.favoredFaction].support + 3,
        0,
        100
      );
    }
    this.usedTactics.push(tactic.id);

    const yesPct = this.computeProjectedYesPct(this.selectedPolicy);
    this.emit('tacticUsed', { tacticId: tactic.id, feedback: res.feedback, yesPct });
    this.emitState();
    return true;
  }

  callVote(): boolean {
    if (this.screen !== 'playing' || this.phase !== 'deliberation' || !this.selectedPolicy) {
      return false;
    }
    const policy = this.selectedPolicy;
    const yesPct = this.computeProjectedYesPct(policy);
    // Slight realistic assembly swing (-3..+3%)
    const swing = Math.round((this.rand() - 0.5) * 6);
    const finalYes = clamp(yesPct + swing, 5, 96);
    const passed = finalYes >= 50;

    let isNavalFail = false;
    let isPopulistCrisis = false;
    let headline = '';
    let details = '';

    this.usedPolicyIds.add(policy.id);
    if (this.usedPolicyIds.size > 11) {
      this.usedPolicyIds.clear();
    }

    if (passed) {
      this.passedBills++;
      const effCost = this.getEffectivePolicyCost(policy);
      this.treasury = clamp(this.treasury - effCost, 0, 100);
      this.applyEffects(policy.onPass);

      headline = `Decree Passed (${finalYes}% YES): ${policy.title}`;
      details = effCost > 0 ? `Spent ${effCost} Drachmae. ` : 'No Treasury outlay. ';

      // Short-term populist spending without grain security collapses treasury!
      if (policy.isPopulist && this.grain < 40) {
        isPopulistCrisis = true;
        this.treasury = clamp(this.treasury - 18, 0, 100);
        details +=
          'CRISIS: Populist festival spending during low Grain Security triggered emergency food bailouts (-18 extra Drachmae)!';
      } else {
        details += policy.summary;
      }
    } else {
      headline = `Decree Rejected (${finalYes}% YES): ${policy.title}`;
      if (policy.isNavalExpedition) {
        isNavalFail = true;
        this.applyEffects(
          policy.onFail ?? { fleet: -14, grain: -14, sparta: 15, merchants: -8, sailors: -8 }
        );
        details =
          'SPARTAN ADVANCE: With the naval expedition voted down, maritime trade is blocked and Sparta seizes key land grain routes (-14 Fleet, -14 Grain, +15 Spartan Threat)!';
        this.emit('spartanAlert');
      } else {
        // Mild frustration when a bill fails
        this.sparta = clamp(this.sparta + 4, 0, 100);
        details =
          'The Assembly declined the proposal; rival blocs murmur while Sparta watches Athens debate (+4 Spartan Threat).';
      }
    }

    // Seasonal baseline upkeep (grain consumption + modest port taxes)
    const portTax = Math.round(this.fleet * 0.12);
    this.treasury = clamp(this.treasury + portTax, 0, 100);
    this.grain = clamp(this.grain - 6, 0, 100);

    // Spartan pressure rises gently if fleet is weak
    if (this.fleet < 40) {
      this.sparta = clamp(this.sparta + 5, 0, 100);
    }

    this.lastResult = {
      badgeText: passed ? 'Passed by the Demos' : 'Voted Down',
      badgeType: passed ? 'pass' : 'fail',
      headline,
      details,
      civicNote: policy.historicalNote,
      yesPct: finalYes,
    };

    this.phase = 'result';
    this.emit('voteResolved', { passed, yesPct: finalYes, isNavalFail, isPopulistCrisis });

    this.checkEndConditions();
    this.emitState();
    return true;
  }

  resolveOstracism(target: FactionId | 'defend'): boolean {
    if (this.screen !== 'playing' || this.phase !== 'ostracism') return false;

    let banished: FactionId | null = null;
    if (target !== 'defend') {
      banished = target;
    } else {
      // Defending costs 6 Drachmae to calm the crowd; if a faction is extremely polarized (<35), it may still be ostracized
      this.treasury = clamp(this.treasury - 6, 0, 100);
      this.emit('coinSpent');
    }

    if (banished) {
      this.ostracismsCount++;
      const f = this.factions[banished];
      f.exiledSeasons = 2;
      f.support = clamp(f.support - 14, 10, 100);

      // Rival factions gain influence
      (['merchants', 'sailors', 'farmers'] as FactionId[]).forEach((id) => {
        if (id !== banished) {
          this.factions[id].support = clamp(this.factions[id].support + 10, 0, 100);
        }
      });

      // Policy costs temporarily increase
      this.policySurcharge = 6;
      this.surchargeSeasons = 2;
      // Power vacuum creates unexpected leadership demand next season
      this.vacuumQueued = true;

      this.lastResult = {
        badgeText: 'Ostracism Enacted',
        badgeType: 'ostracism',
        headline: `${f.leaderName} (${f.name}) Banished for 10 Years!`,
        details:
          'Rival factions gain +10 influence, policy costs rise by +6 Drachmae for 2 seasons, and a power vacuum looms next season.',
        civicNote:
          'Athenian Ostracism exiled overly dominant leaders by pottery shard (ostrakon) vote—protecting democracy, yet risking sudden instability.',
      };
    } else {
      (['merchants', 'sailors', 'farmers'] as FactionId[]).forEach((id) => {
        this.factions[id].support = clamp(this.factions[id].support + 4, 0, 100);
      });
      this.lastResult = {
        badgeText: 'Ostracism Averted',
        badgeType: 'pass',
        headline: 'No Citizen Banished This Year',
        details:
          'Your 6 Drachmae civic conciliation pacified the Assembly. All factions gain +4 support and policy costs remain steady.',
        civicNote:
          'Unlike Sparta’s secretive Ephors, Athens required 6,000 citizen ostraka shards before banishing any statesman.',
      };
    }

    this.phase = 'result';
    this.emit('ostracismResolved', { banished });
    this.checkEndConditions();
    this.emitState();
    return true;
  }

  resolveWageDemand(payExtra: boolean): boolean {
    if (this.screen !== 'playing' || this.phase !== 'wage_demand') return false;
    if (payExtra) {
      this.treasury = clamp(this.treasury - 8, 0, 100);
      this.factions.sailors.support = clamp(this.factions.sailors.support + 6, 0, 100);
      this.emit('coinSpent');
      this.lastResult = {
        badgeText: 'Wages Granted',
        badgeType: 'pass',
        headline: 'Sailor Oarsmen Paid Higher Rations (-8 Drachmae)',
        details: 'The trireme crews stay at their oars despite the grain shortage (+6 Sailors).',
        civicNote:
          'Poorer Athenian citizens (thetes) rowed the fleet; during grain shortages their leverage at the Pnyx surged.',
      };
    } else {
      this.fleet = clamp(this.fleet - 14, 0, 100);
      this.factions.sailors.support = clamp(this.factions.sailors.support - 12, 0, 100);
      this.sparta = clamp(this.sparta + 6, 0, 100);
      this.emit('spartanAlert');
      this.lastResult = {
        badgeText: 'Fleet Unrest',
        badgeType: 'fail',
        headline: 'Sailors Strike Over Grain Shortage!',
        details:
          'Refusing higher wages leaves triremes undermanned (-14 Fleet, -12 Sailors, +6 Spartan Threat).',
        civicNote:
          'Without loyal citizen rowers, Athens’ naval edge over Sparta quickly erodes.',
      };
    }

    this.phase = 'agenda';
    this.checkEndConditions();
    this.emitState();
    return true;
  }

  resolvePowerVacuum(choiceIndex: 0 | 1): boolean {
    if (this.screen !== 'playing' || this.phase !== 'power_vacuum' || !this.pendingVacuum) {
      return false;
    }
    const choice = this.pendingVacuum.choices[choiceIndex];
    this.applyEffects(choice.effects);
    this.lastResult = {
      badgeText: 'Power Vacuum Answered',
      badgeType: 'ostracism',
      headline: this.pendingVacuum.title,
      details: choice.resultText,
      civicNote:
        'Banishing a faction leader cleared one threat, but direct democracy constantly had to manage ambitious newcomers.',
    };
    this.pendingVacuum = null;
    this.phase = 'agenda';
    this.checkEndConditions();
    this.emitState();
    return true;
  }

  nextTurn(): boolean {
    if (this.screen !== 'playing' || this.phase !== 'result') return false;

    if (this.seasonIndex >= MAX_SEASONS) {
      this.finishGame(
        true,
        'Three full years complete! Athens’ Direct Democracy endured through open debate, civic balance, and maritime vigilance.'
      );
      this.emitState();
      return true;
    }

    this.seasonIndex++;
    this.selectedPolicy = null;
    this.usedTactics = [];
    this.tacticBonus = 0;
    this.waterMeasures = MAX_WATER;

    // Tick down exile timers and policy cost surcharge
    (['merchants', 'sailors', 'farmers'] as FactionId[]).forEach((id) => {
      if (this.factions[id].exiledSeasons > 0) {
        this.factions[id].exiledSeasons--;
      }
    });
    if (this.surchargeSeasons > 0) {
      this.surchargeSeasons--;
      if (this.surchargeSeasons === 0) {
        this.policySurcharge = 0;
      }
    }

    // Annual Ostracism every 4th season (Seasons 4, 8, 12)
    if (this.seasonIndex % 4 === 0) {
      this.phase = 'ostracism';
      this.emitState();
      return true;
    }

    this.dealAgenda();

    // Check Power Vacuum first if an ostracism just occurred
    if (this.vacuumQueued) {
      this.vacuumQueued = false;
      const idx = Math.floor(this.rand() * POWER_VACUUM_EVENTS.length);
      this.pendingVacuum = POWER_VACUUM_EVENTS[idx] ?? POWER_VACUUM_EVENTS[0];
      this.phase = 'power_vacuum';
      this.emitState();
      return true;
    }

    // Check Grain Shortage Sailor Wage Demand
    if (this.grain < 35) {
      this.phase = 'wage_demand';
      this.emitState();
      return true;
    }

    this.phase = 'agenda';
    this.emitState();
    return true;
  }

  private applyEffects(e: PolicyEffects): void {
    if (e.treasury) this.treasury = clamp(this.treasury + e.treasury, 0, 100);
    if (e.grain) this.grain = clamp(this.grain + e.grain, 0, 100);
    if (e.fleet) this.fleet = clamp(this.fleet + e.fleet, 0, 100);
    if (e.sparta) this.sparta = clamp(this.sparta + e.sparta, 0, 100);
    if (e.merchants) {
      this.factions.merchants.support = clamp(this.factions.merchants.support + e.merchants, 0, 100);
    }
    if (e.sailors) {
      this.factions.sailors.support = clamp(this.factions.sailors.support + e.sailors, 0, 100);
    }
    if (e.farmers) {
      this.factions.farmers.support = clamp(this.factions.farmers.support + e.farmers, 0, 100);
    }
  }

  private checkEndConditions(): void {
    if (this.treasury <= 0) {
      this.finishGame(
        false,
        'Treasury Collapse! Without silver drachmae to pay rowers or import grain, the Athenian Assembly falls into crisis.'
      );
    } else if (this.grain <= 0) {
      this.finishGame(
        false,
        'Famine in Attica! Empty granaries force Athens to sue for harsh terms from Sparta’s oligarchy.'
      );
    } else if (this.fleet <= 0) {
      this.finishGame(
        false,
        'Maritime Collapse! With the trireme fleet crippled, Sparta blocks Piraeus and chokes Athenian trade.'
      );
    } else if (this.sparta >= 100) {
      this.finishGame(
        false,
        'Spartan Oligarchy Prevails! Spartan hoplites occupy Attica and replace the Pnyx Assembly with an oligarchic council.'
      );
    }
  }

  private finishGame(victory: boolean, reason: string): void {
    this.screen = 'gameover';
    this.victory = victory;
    this.endReason = reason;
  }

  computeScore(): number {
    const avgFaction =
      (this.factions.merchants.support +
        this.factions.sailors.support +
        this.factions.farmers.support) /
      3;
    const base =
      this.seasonIndex * 45 +
      this.treasury * 3 +
      this.grain * 3 +
      this.fleet * 3 +
      (100 - this.sparta) * 2 +
      Math.round(avgFaction * 2) +
      this.passedBills * 25;
    return Math.max(0, Math.round(this.victory ? base + 300 : base));
  }

  getActiveAlerts(): { text: string; crisis: boolean }[] {
    const alerts: { text: string; crisis: boolean }[] = [];
    if (this.grain < 35) {
      alerts.push({
        text: 'Grain Shortage (<35): Sailors demand +8 Drachmae wages; populist festivals will drain the Treasury!',
        crisis: true,
      });
    }
    if (this.policySurcharge > 0) {
      alerts.push({
        text: `Post-Ostracism Disruption: Policy costs +${this.policySurcharge} Drachmae (${this.surchargeSeasons} seasons left).`,
        crisis: true,
      });
    }
    if (this.sparta >= 70) {
      alerts.push({
        text: 'Spartan Threat High: Pass naval or diplomatic decrees before Sparta overwhelms Attica!',
        crisis: true,
      });
    }
    if (alerts.length === 0) {
      const note = ATHENS_VS_SPARTA_NOTES[(this.seasonIndex - 1) % ATHENS_VS_SPARTA_NOTES.length];
      alerts.push({ text: note, crisis: false });
    }
    return alerts;
  }

  getSnapshot(): GameStateSnapshot {
    const year = Math.floor((this.seasonIndex - 1) / 4) + 1;
    const seasonName = SEASONS[(this.seasonIndex - 1) % 4];
    const lives =
      (this.treasury > 0 ? 1 : 0) +
      (this.grain > 0 ? 1 : 0) +
      (this.fleet > 0 ? 1 : 0) +
      (this.sparta < 100 ? 1 : 0);

    return {
      screen: this.screen,
      phase: this.phase,
      seasonIndex: this.seasonIndex,
      maxSeasons: MAX_SEASONS,
      year,
      seasonName,
      treasury: this.treasury,
      grain: this.grain,
      fleet: this.fleet,
      sparta: this.sparta,
      score: this.computeScore(),
      lives,
      policySurcharge: this.policySurcharge,
      surchargeSeasons: this.surchargeSeasons,
      waterMeasures: this.waterMeasures,
      maxWaterMeasures: MAX_WATER,
      projectedYesPct: this.computeProjectedYesPct(this.selectedPolicy),
      passedBills: this.passedBills,
      ostracismsCount: this.ostracismsCount,
      victory: this.victory,
      endReason: this.endReason,
      factions: {
        merchants: { ...this.factions.merchants },
        sailors: { ...this.factions.sailors },
        farmers: { ...this.factions.farmers },
      },
      currentAgenda: [...this.currentAgenda],
      selectedPolicy: this.selectedPolicy,
      usedTactics: [...this.usedTactics],
      pendingVacuum: this.pendingVacuum,
      lastResult: this.lastResult,
      activeAlerts: this.getActiveAlerts(),
      player: { x: 240, y: 420 },
    };
  }

  private emitState(): void {
    this.emit('stateChanged', this.getSnapshot());
  }
}
