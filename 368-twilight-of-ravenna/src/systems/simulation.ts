import EventEmitter from 'eventemitter3';
import { CRISIS_EVENTS } from '../data/events';
import { PROVINCE_CONFIGS, PROVINCE_ORDER } from '../data/provinces';
import type {
  EconomicState,
  ImperialState,
  MapToastEvent,
  ProvinceId,
  ProvinceState,
  SeasonName,
  TaxLevel,
} from '../types';
import type { SoundKey } from './audio';

const SEASONS: SeasonName[] = ['Spring', 'Summer', 'Autumn', 'Winter'];
const MAX_SEASONS = 16;

const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));

export interface SimEvents {
  stateChanged: (state: ImperialState) => void;
  mapToast: (toast: MapToastEvent) => void;
  sound: (key: SoundKey) => void;
  cameraShake: (intensity: number) => void;
}

export class ImperialSimulation extends EventEmitter<SimEvents> {
  public state: ImperialState;

  constructor() {
    super();
    this.state = this.createInitialState('title');
  }

  private createInitialState(screen: ImperialState['screen']): ImperialState {
    const provinces = {} as Record<ProvinceId, ProvinceState>;
    for (const id of PROVINCE_ORDER) {
      const cfg = PROVINCE_CONFIGS[id];
      provinces[id] = {
        id,
        name: cfg.name,
        subtitle: cfg.subtitle,
        taxLevel: 'normal',
        loyalty: cfg.initialLoyalty,
        threat: cfg.initialThreat,
        seceded: false,
        rebelStrength: 0,
        economicState: 'coinage',
        reinforcedThisSeason: false,
        bribedThisSeason: false,
        subversionProgress: 0,
      };
    }

    return {
      screen,
      seasonIndex: 0,
      maxSeasons: MAX_SEASONS,
      year: 395,
      seasonName: 'Spring',
      treasury: 220,
      silverContent: 75,
      inflation: 22,
      stability: 78,
      mercenaryReliance: 15,
      debasedThisSeason: false,
      mercenariesThisSeason: false,
      selectedProvince: 'italia',
      provinces,
      activeCrisis: null,
      usedEventIds: [],
      lastMessage:
        'Spring 395 AD: Inspect any Western province to set taxes, reinforce garrisons, or answer frontier threats.',
      lastMessageAlert: false,
      victory: false,
      endReason: '',
      score: 0,
    };
  }

  public startGame(): void {
    this.state = this.createInitialState('playing');
    this.recomputeEconomicStates();
    this.updateScore();
    this.emit('sound', 'parchment');
    this.emit('stateChanged', this.state);
  }

  public restart(): void {
    this.startGame();
  }

  public selectProvince(id: ProvinceId): void {
    if (this.state.selectedProvince === id) return;
    this.state.selectedProvince = id;
    this.emit('sound', 'wax_click');
    this.emit('stateChanged', this.state);
  }

  public getProvinceTaxYield(p: ProvinceState): number {
    if (p.seceded) return 0;
    const cfg = PROVINCE_CONFIGS[p.id];
    const taxMult = p.taxLevel === 'low' ? 0.65 : p.taxLevel === 'high' ? 1.4 : 1.0;
    const econMult =
      p.economicState === 'coinage' ? 1.0 : p.economicState === 'strained' ? 0.72 : 0.35;
    const threatPenalty = Math.max(0.5, 1 - p.threat * 0.004);
    return Math.round(cfg.baseTax * taxMult * econMult * threatPenalty);
  }

  public getProjectedNetIncome(): { income: number; upkeep: number; net: number } {
    let income = 0;
    let upkeep = 0;
    for (const id of PROVINCE_ORDER) {
      const p = this.state.provinces[id];
      const cfg = PROVINCE_CONFIGS[id];
      if (!p.seceded) {
        income += this.getProvinceTaxYield(p);
        upkeep += cfg.baseUpkeep;
      }
    }
    const mercUpkeep = Math.round(this.state.mercenaryReliance * 0.35);
    upkeep += mercUpkeep;
    return { income, upkeep, net: income - upkeep };
  }

  public setTaxLevel(id: ProvinceId, level: TaxLevel): void {
    if (this.state.screen !== 'playing' || this.state.activeCrisis) return;
    const p = this.state.provinces[id];
    if (p.seceded || p.taxLevel === level) return;
    p.taxLevel = level;
    this.recomputeEconomicStates();
    this.setMessage(`${p.name} tax burden set to ${level.toUpperCase()}.`, false);
    this.emit('sound', 'wax_click');
    this.emit('stateChanged', this.state);
  }

  public reinforceGarrison(id: ProvinceId): void {
    if (this.state.screen !== 'playing' || this.state.activeCrisis) return;
    const p = this.state.provinces[id];
    if (p.seceded || p.reinforcedThisSeason) return;
    const cost = 45;
    if (this.state.treasury < cost) {
      this.setMessage('Insufficient Solidi in the Ravenna treasury.', true);
      this.emit('sound', 'wax_click');
      this.emit('stateChanged', this.state);
      return;
    }
    this.state.treasury -= cost;
    p.reinforcedThisSeason = true;
    p.loyalty = clamp(p.loyalty + 18, 0, 100);
    p.threat = clamp(p.threat - 14, 0, 100);
    this.setMessage(
      `Paid and reinforced ${p.name} garrison (+18 Loyalty, -14 Frontier Threat).`,
      false
    );
    this.emit('sound', 'coin_clink');
    this.emit('mapToast', { provinceId: id, text: '+18 Loyalty', color: '#8CE8B7' });
    this.emit('stateChanged', this.state);
  }

  public bribeFrontier(id: ProvinceId): void {
    if (this.state.screen !== 'playing' || this.state.activeCrisis) return;
    const p = this.state.provinces[id];
    if (p.seceded || p.bribedThisSeason) return;
    const cost = 55;
    if (this.state.treasury < cost) {
      this.setMessage('Insufficient Solidi to bribe frontier confederations.', true);
      this.emit('sound', 'wax_click');
      this.emit('stateChanged', this.state);
      return;
    }
    this.state.treasury -= cost;
    p.bribedThisSeason = true;
    p.threat = clamp(p.threat - 28, 0, 100);
    this.setMessage(
      `Diplomatic gold pacifies migrating tribes near ${p.name} (-28 Threat).`,
      false
    );
    this.emit('sound', 'coin_clink');
    this.emit('mapToast', { provinceId: id, text: '-28 Threat', color: '#D4AF37' });
    this.emit('stateChanged', this.state);
  }

  public reconquerProvince(id: ProvinceId): void {
    if (this.state.screen !== 'playing' || this.state.activeCrisis) return;
    const p = this.state.provinces[id];
    if (!p.seceded) return;
    const cost = 85;
    if (this.state.treasury < cost) {
      this.setMessage('Need 85 Solidi to fund a military reconquest campaign.', true);
      this.emit('stateChanged', this.state);
      return;
    }
    this.state.treasury -= cost;
    this.state.stability = clamp(this.state.stability - 4, 0, 100);
    p.seceded = false;
    p.rebelStrength = 0;
    p.subversionProgress = 0;
    p.loyalty = 45;
    p.threat = clamp(p.threat - 10, 0, 100);
    this.setMessage(
      `Imperial legions reconquer ${p.name}! Civil war bloodshed costs -4% Stability.`,
      false
    );
    this.emit('sound', 'rebel_drum');
    this.emit('cameraShake', 0.008);
    this.emit('mapToast', { provinceId: id, text: 'RECONQUERED!', color: '#D4AF37' });
    this.checkEndConditions();
    this.emit('stateChanged', this.state);
  }

  public bribeRebels(id: ProvinceId): void {
    if (this.state.screen !== 'playing' || this.state.activeCrisis) return;
    const p = this.state.provinces[id];
    if (!p.seceded) return;
    const cost = 70;
    if (this.state.treasury < cost) {
      this.setMessage('Need 70 Solidi to bribe rebel commanders.', true);
      this.emit('stateChanged', this.state);
      return;
    }
    this.state.treasury -= cost;
    this.state.inflation = clamp(this.state.inflation + 4, 5, 100);
    p.seceded = false;
    p.rebelStrength = 0;
    p.subversionProgress = 0;
    p.loyalty = 56;
    this.recomputeEconomicStates();
    this.setMessage(
      `Diplomatic bribery returns ${p.name} to Imperial rule without bloodshed.`,
      false
    );
    this.emit('sound', 'coin_clink');
    this.emit('mapToast', { provinceId: id, text: 'RESTORED!', color: '#8CE8B7' });
    this.emit('stateChanged', this.state);
  }

  public subvertGarrison(id: ProvinceId): void {
    if (this.state.screen !== 'playing' || this.state.activeCrisis) return;
    const p = this.state.provinces[id];
    if (!p.seceded) return;
    const cost = 40;
    if (this.state.treasury < cost) {
      this.setMessage('Need 40 Solidi to fund covert garrison subversion.', true);
      this.emit('stateChanged', this.state);
      return;
    }
    this.state.treasury -= cost;
    p.subversionProgress += 55;
    if (p.subversionProgress >= 100) {
      p.seceded = false;
      p.rebelStrength = 0;
      p.subversionProgress = 0;
      p.loyalty = 42;
      this.setMessage(
        `Subverted centurions open the gates of ${p.name} to Ravenna!`,
        false
      );
      this.emit('sound', 'parchment');
      this.emit('mapToast', { provinceId: id, text: 'SUBVERTED!', color: '#8CE8B7' });
    } else {
      this.setMessage(
        `Imperial agents weaken rebel hold in ${p.name} (${p.subversionProgress}% subversion). One more mission will flip it.`,
        false
      );
      this.emit('sound', 'wax_click');
      this.emit('mapToast', { provinceId: id, text: 'Subversion 55%', color: '#D4AF37' });
    }
    this.emit('stateChanged', this.state);
  }

  public debaseCoinage(): void {
    if (this.state.screen !== 'playing' || this.state.activeCrisis) return;
    if (this.state.debasedThisSeason || this.state.silverContent <= 15) return;
    this.state.debasedThisSeason = true;
    this.state.treasury += 130;
    this.state.silverContent = clamp(this.state.silverContent - 12, 10, 100);
    this.state.inflation = clamp(this.state.inflation + 16, 5, 100);
    this.state.stability = clamp(this.state.stability - 3, 0, 100);
    this.recomputeEconomicStates();
    this.setMessage(
      'Silver coinage debased (+130 Solidi)! Silver drops -12%, Inflation spikes +16%—cities turn toward barter.',
      true
    );
    this.emit('sound', 'debase_forge');
    this.emit('cameraShake', 0.006);
    this.emit('mapToast', { provinceId: 'italia', text: '+130 Sol. / Inflation +16%', color: '#FFA2A3' });
    this.checkEndConditions();
    this.emit('stateChanged', this.state);
  }

  public recruitMercenaries(): void {
    if (this.state.screen !== 'playing' || this.state.activeCrisis) return;
    if (this.state.mercenariesThisSeason) return;
    const cost = 25;
    if (this.state.treasury < cost) {
      this.setMessage('Need 25 Solidi to hire frontier mercenaries.', true);
      this.emit('stateChanged', this.state);
      return;
    }
    this.state.treasury -= cost;
    this.state.mercenariesThisSeason = true;
    this.state.mercenaryReliance = clamp(this.state.mercenaryReliance + 15, 0, 100);

    // Pick top 2 threatened loyal provinces to bolster
    const targets = PROVINCE_ORDER.map((id) => this.state.provinces[id])
      .filter((p) => !p.seceded)
      .sort((a, b) => b.threat - a.threat)
      .slice(0, 2);

    for (const p of targets) {
      p.threat = clamp(p.threat - 20, 0, 100);
      this.emit('mapToast', { provinceId: p.id, text: 'Mercenaries -20 Threat', color: '#D4AF37' });
    }

    // Regular Roman border garrisons resent mercenary favoritism
    for (const id of PROVINCE_ORDER) {
      const p = this.state.provinces[id];
      if (!p.seceded && PROVINCE_CONFIGS[id].isFrontier) {
        p.loyalty = clamp(p.loyalty - 9, 0, 100);
      }
    }

    this.setMessage(
      `Frontier mercenaries ease threats in ${targets.map((t) => t.name).join(' & ')}, but Roman border garrisons lose -9 Loyalty.`,
      true
    );
    this.emit('sound', 'crisis_horn');
    this.emit('stateChanged', this.state);
  }

  public chooseCrisis(choiceIndex: number): void {
    const crisis = this.state.activeCrisis;
    if (!crisis || choiceIndex < 0 || choiceIndex >= crisis.choices.length) return;
    const summary = crisis.choices[choiceIndex].apply(this.state);
    this.state.activeCrisis = null;
    this.recomputeEconomicStates();
    this.checkSecessions();
    this.setMessage(summary, false);
    this.emit('sound', 'parchment');
    this.checkEndConditions();
    this.updateScore();
    this.emit('stateChanged', this.state);
  }

  public advanceSeason(): void {
    if (this.state.screen !== 'playing' || this.state.activeCrisis) return;

    // 1. Collect taxes & pay upkeep
    const { net } = this.getProjectedNetIncome();
    this.state.treasury += net;

    let unpaidPenalty = false;
    if (this.state.treasury < 0) {
      unpaidPenalty = true;
      this.state.treasury = 0;
      this.state.stability = clamp(this.state.stability - 10, 0, 100);
      for (const id of PROVINCE_ORDER) {
        const p = this.state.provinces[id];
        if (!p.seceded) {
          p.loyalty = clamp(p.loyalty - 16, 0, 100);
        }
      }
    }

    // 2. Natural inflation drift toward silver-determined baseline
    const targetInflation = clamp(Math.round((100 - this.state.silverContent) * 0.92), 8, 96);
    if (this.state.inflation > targetInflation) {
      this.state.inflation = Math.max(targetInflation, this.state.inflation - 3);
    } else if (this.state.inflation < targetInflation) {
      this.state.inflation = Math.min(targetInflation, this.state.inflation + 4);
    }
    this.recomputeEconomicStates();

    // 3. Per-province seasonal updates (taxes, threat growth, rebel spillover)
    let barterCount = 0;
    let highThreatRaids = 0;
    const seasonFactor = 1 + this.state.seasonIndex * 0.04;

    for (const id of PROVINCE_ORDER) {
      const p = this.state.provinces[id];
      const cfg = PROVINCE_CONFIGS[id];
      p.reinforcedThisSeason = false;
      p.bribedThisSeason = false;

      if (p.seceded) {
        p.rebelStrength = clamp(p.rebelStrength + 6, 0, 100);
        // Seceded province spreads unrest to loyal neighbors
        for (const nid of cfg.neighbors) {
          const nb = this.state.provinces[nid];
          if (!nb.seceded) {
            nb.loyalty = clamp(nb.loyalty - 6, 0, 100);
          }
        }
        continue;
      }

      if (p.economicState === 'barter') barterCount++;

      // Tax burden effect on loyalty
      if (p.taxLevel === 'low') p.loyalty = clamp(p.loyalty + 6, 0, 100);
      else if (p.taxLevel === 'high') p.loyalty = clamp(p.loyalty - 8, 0, 100);

      // Frontier pressure rises naturally, faster on border provinces
      const threatDelta = Math.round((cfg.isFrontier ? 9 : 4) * seasonFactor);
      p.threat = clamp(p.threat + threatDelta, 0, 100);

      // High frontier threat erodes loyalty & stability
      if (p.threat >= 65) {
        highThreatRaids++;
        p.loyalty = clamp(p.loyalty - 7, 0, 100);
      }

      // High mercenary reliance erodes garrison loyalty
      if (this.state.mercenaryReliance >= 50 && cfg.isFrontier) {
        p.loyalty = clamp(p.loyalty - 4, 0, 100);
      }
    }

    // 4. Check for new secessions
    const newSecessions = this.checkSecessions();

    // 5. Update Imperial Stability
    const secededCount = PROVINCE_ORDER.filter((id) => this.state.provinces[id].seceded).length;
    let stabilityDelta = 0;
    stabilityDelta -= secededCount * 6;
    stabilityDelta -= barterCount * 2;
    stabilityDelta -= highThreatRaids * 2;
    if (secededCount === 0 && !unpaidPenalty && highThreatRaids === 0 && barterCount <= 1) {
      stabilityDelta += 3;
    }
    this.state.stability = clamp(this.state.stability + stabilityDelta, 0, 100);

    // 6. Advance calendar
    this.state.seasonIndex += 1;
    this.state.debasedThisSeason = false;
    this.state.mercenariesThisSeason = false;
    this.state.year = 395 + Math.floor(this.state.seasonIndex / 4);
    this.state.seasonName = SEASONS[this.state.seasonIndex % 4];

    // 7. Build summary ticker message
    if (newSecessions.length > 0) {
      this.setMessage(
        `REBELLION! ${newSecessions.join(', ')} seceded from the Empire! Tax revenue cut off.`,
        true
      );
      this.emit('sound', 'rebel_drum');
      this.emit('cameraShake', 0.012);
    } else if (unpaidPenalty) {
      this.setMessage(
        'Treasury exhausted! Unpaid legions mutiny across the West (-16 Loyalty, -10% Stability).',
        true
      );
      this.emit('sound', 'crisis_horn');
      this.emit('cameraShake', 0.009);
    } else {
      const sign = net >= 0 ? '+' : '';
      this.setMessage(
        `${this.state.seasonName} ${this.state.year} AD: Net treasury ${sign}${net} Solidi. ${
          barterCount > 0 ? `${barterCount} province(s) slipping into barter.` : 'Coinage circulates cleanly.'
        }`,
        barterCount >= 2 || highThreatRaids > 0
      );
      this.emit('sound', 'season_advance');
    }

    this.updateScore();

    // 8. Check win / loss before rolling a crisis event
    if (this.checkEndConditions()) {
      this.emit('stateChanged', this.state);
      return;
    }

    // 9. Trigger a seasonal wax-tablet crisis event
    this.triggerSeasonalCrisis();
    this.emit('stateChanged', this.state);
  }

  private recomputeEconomicStates(): void {
    const inf = this.state.inflation;
    for (const id of PROVINCE_ORDER) {
      const p = this.state.provinces[id];
      const localStress = inf + (p.taxLevel === 'high' ? 12 : p.taxLevel === 'low' ? -6 : 0);
      if (localStress >= 62) {
        p.economicState = 'barter';
      } else if (localStress >= 40) {
        p.economicState = 'strained';
      } else {
        p.economicState = 'coinage';
      }
    }
  }

  private checkSecessions(): string[] {
    const newlySeceded: string[] = [];
    for (const id of PROVINCE_ORDER) {
      const p = this.state.provinces[id];
      if (!p.seceded && p.loyalty <= 0) {
        p.seceded = true;
        p.loyalty = 0;
        p.rebelStrength = 55;
        p.subversionProgress = 0;
        newlySeceded.push(p.name);
        this.emit('mapToast', { provinceId: id, text: 'SECEDED!', color: '#FF6B6D' });
      }
    }
    return newlySeceded;
  }

  private triggerSeasonalCrisis(): void {
    let pool = CRISIS_EVENTS.filter((e) => !this.state.usedEventIds.includes(e.id));
    if (pool.length === 0) {
      this.state.usedEventIds = [];
      pool = CRISIS_EVENTS;
    }
    // Deterministic-friendly selection seeded by seasonIndex & treasury
    const idx = (this.state.seasonIndex * 5 + Math.abs(this.state.treasury)) % pool.length;
    const picked = pool[idx];
    this.state.usedEventIds.push(picked.id);
    this.state.activeCrisis = picked;
    this.emit('sound', 'crisis_horn');
  }

  private checkEndConditions(): boolean {
    if (this.state.screen !== 'playing') return true;

    if (this.state.stability <= 0) {
      this.state.screen = 'gameover';
      this.state.victory = false;
      this.state.endReason =
        'Imperial legitimacy collapsed across the West. Rival warlords divide the provinces as Ravenna falls silent.';
      this.emit('sound', 'rebel_drum');
      return true;
    }

    if (this.state.provinces.italia.seceded) {
      this.state.screen = 'gameover';
      this.state.victory = false;
      this.state.endReason =
        'The garrisons of Italia itself have raised a usurper in Ravenna. The Western throne is lost.';
      this.emit('sound', 'rebel_drum');
      return true;
    }

    if (this.state.seasonIndex >= this.state.maxSeasons) {
      this.state.screen = 'gameover';
      this.state.victory = true;
      const held = PROVINCE_ORDER.filter((id) => !this.state.provinces[id].seceded).length;
      this.state.endReason =
        held >= 5
          ? 'Against invasion, debasement, and civil strife, your steady counsel preserved the Western Empire into a new century!'
          : 'Through grim compromise and iron will, Ravenna endures—though lost provinces linger beyond the eagles.';
      this.emit('sound', 'victory_fanfare');
      return true;
    }

    return false;
  }

  private updateScore(): void {
    const held = PROVINCE_ORDER.filter((id) => !this.state.provinces[id].seceded).length;
    this.state.score = Math.max(
      0,
      Math.round(
        this.state.seasonIndex * 100 +
          held * 120 +
          this.state.stability * 5 +
          this.state.silverContent * 4 +
          Math.min(300, this.state.treasury)
      )
    );
  }

  private setMessage(msg: string, alert: boolean): void {
    this.state.lastMessage = msg;
    this.state.lastMessageAlert = alert;
  }
}
