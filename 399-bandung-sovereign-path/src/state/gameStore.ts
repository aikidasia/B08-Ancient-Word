import EventEmitter from 'eventemitter3';
import {
  createInitialPartners,
  HISTORICAL_EVENTS,
  PILLAR_CONFIG,
} from '../data/content';
import { gameAudio } from '../audio/sfx';
import type {
  EventChoice,
  GameState,
  MapEffectPayload,
  NationPartner,
  PillarKey,
} from '../types';

interface StoreEvents {
  change: (state: GameState) => void;
  effect: (payload: MapEffectPayload) => void;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export class GameStore extends EventEmitter<StoreEvents> {
  public state: GameState;

  constructor() {
    super();
    this.state = this.buildInitialState('title');
  }

  private buildInitialState(screen: GameState['screen']): GameState {
    const base: GameState = {
      screen,
      year: 1947,
      startYear: 1947,
      targetYear: 1965,
      sovereignty: 72,
      civicTrust: 64,
      treasury: 48,
      tradeResilience: 20,
      schools: 1,
      clinics: 1,
      industry: 1,
      actionsLeft: 2,
      maxActions: 2,
      nonAlignedPoints: 0,
      offersDeclined: 0,
      offersAccepted: 0,
      crisesResolved: 0,
      partners: createInitialPartners(),
      selectedPartnerId: null,
      activeEvent: null,
      victory: false,
      endReason: '',
      lastTicker:
        '1947: Independence declared. Tap a nation on the Bandung Table or invest in domestic pillars.',
      score: 0,
    };
    base.score = this.computeScore(base);
    return base;
  }

  public computeScore(s: GameState = this.state): number {
    const pactPoints = s.partners.reduce((acc, p) => acc + p.tier * 60, 0);
    const pillarPoints = (s.schools + s.clinics + s.industry - 3) * 35;
    const progressPoints = (s.year - s.startYear) * 25;
    return Math.max(
      0,
      Math.round(
        s.sovereignty * 5 +
          s.civicTrust * 5 +
          s.tradeResilience * 3 +
          pactPoints +
          pillarPoints +
          s.nonAlignedPoints * 40 +
          progressPoints,
      ),
    );
  }

  public getPillarCost(pillar: PillarKey): number {
    const cfg = PILLAR_CONFIG[pillar];
    const lvl = this.state[pillar];
    return cfg.baseCost + (lvl - 1) * cfg.costStep;
  }

  public getYearlyIncome(): number {
    const pactIncome = this.state.partners.reduce(
      (sum, p) => sum + (p.tier === 1 ? 4 : p.tier === 2 ? 10 : 0),
      0,
    );
    const tradeDividend = Math.floor(this.state.tradeResilience / 15) * 2;
    const baseTax = 10 + this.state.industry * 7 + pactIncome + tradeDividend;
    const upkeep = 4;
    return Math.max(6, baseTax - upkeep);
  }

  public getActivePactCount(): number {
    return this.state.partners.filter((p) => p.tier >= 1).length;
  }

  public getEffectiveChoiceCost(choice: EventChoice): number {
    let cost = choice.costTreasury ?? 0;
    if (cost > 0 && choice.synergyPillar) {
      const lvl = this.state[choice.synergyPillar];
      const discount = Math.min(6, (lvl - 1) * 2);
      cost = Math.max(4, cost - discount);
    }
    return cost;
  }

  public startGame(): void {
    gameAudio.unlockAndStartBgm();
    gameAudio.play('seal');
    this.state = this.buildInitialState('playing');
    this.emit('effect', { kind: 'year', label: '1947 · SOVEREIGNTY' });
    this.emit('change', this.state);
  }

  public selectPartner(partnerId: string | null): void {
    if (this.state.screen !== 'playing' || this.state.activeEvent) return;
    if (this.state.selectedPartnerId === partnerId) {
      this.state.selectedPartnerId = null;
    } else {
      this.state.selectedPartnerId = partnerId;
      if (partnerId) gameAudio.play('stamp');
    }
    this.emit('change', this.state);
  }

  public investPillar(pillar: PillarKey): boolean {
    if (this.state.screen !== 'playing' || this.state.activeEvent) return false;
    if (this.state.actionsLeft <= 0) return false;
    const cfg = PILLAR_CONFIG[pillar];
    if (this.state[pillar] >= cfg.maxLevel) return false;
    const cost = this.getPillarCost(pillar);
    if (this.state.treasury < cost) return false;

    this.state.treasury -= cost;
    this.state.actionsLeft -= 1;
    this.state[pillar] += 1;

    let label = '';
    if (pillar === 'schools') {
      this.state.civicTrust = clamp(this.state.civicTrust + 6, 0, 100);
      this.state.sovereignty = clamp(this.state.sovereignty + 2, 0, 100);
      label = '+6 Trust · Schools Lv.' + this.state.schools;
      this.state.lastTicker = `Expanded ${cfg.name} to Lv.${this.state.schools}: rising literacy strengthens civic trust.`;
    } else if (pillar === 'clinics') {
      this.state.civicTrust = clamp(this.state.civicTrust + 7, 0, 100);
      this.state.sovereignty = clamp(this.state.sovereignty + 2, 0, 100);
      label = '+7 Trust · Clinics Lv.' + this.state.clinics;
      this.state.lastTicker = `Expanded ${cfg.name} to Lv.${this.state.clinics}: rural communities gain crisis resilience.`;
    } else {
      this.state.tradeResilience = clamp(this.state.tradeResilience + 5, 0, 100);
      this.state.sovereignty = clamp(this.state.sovereignty + 2, 0, 100);
      label = '+8/yr · Industry Lv.' + this.state.industry;
      this.state.lastTicker = `Expanded ${cfg.name} to Lv.${this.state.industry}: domestic manufacturing boosts self-reliance.`;
    }

    this.state.score = this.computeScore();
    gameAudio.play('build');
    this.emit('effect', { kind: 'build', label, color: '#1A5E63' });
    this.emit('change', this.state);
    return true;
  }

  public forgePact(partnerId: string): boolean {
    if (this.state.screen !== 'playing' || this.state.activeEvent) return false;
    if (this.state.actionsLeft <= 0) return false;
    const partner = this.state.partners.find((p) => p.id === partnerId);
    if (!partner || partner.tier >= 2) return false;

    const cost = partner.tier === 0 ? partner.tier1Cost : partner.tier2Cost;
    if (this.state.treasury < cost) return false;

    this.state.treasury -= cost;
    this.state.actionsLeft -= 1;

    if (partner.tier === 0) {
      partner.tier = 1;
      this.state.tradeResilience = clamp(this.state.tradeResilience + 10, 0, 100);
      this.state.civicTrust = clamp(this.state.civicTrust + 5, 0, 100);
      this.state.sovereignty = clamp(this.state.sovereignty + 3, 0, 100);
      this.state.nonAlignedPoints += 1;
      this.state.lastTicker = `Trade Accord sealed with ${partner.name}! (+10 Trade Resilience, +3% Sovereignty)`;
      this.emit('effect', {
        kind: 'pact',
        partnerId: partner.id,
        label: '+10 Trade · Accord Sealed',
        color: '#E2A83B',
      });
    } else {
      partner.tier = 2;
      this.state.tradeResilience = clamp(this.state.tradeResilience + 14, 0, 100);
      this.state.civicTrust = clamp(this.state.civicTrust + 7, 0, 100);
      this.state.sovereignty = clamp(this.state.sovereignty + 5, 0, 100);
      this.state.nonAlignedPoints += 2;
      this.state.lastTicker = `Bandung Solidarity Pact ratified with ${partner.name}! (+14 Trade, +5% Sovereignty)`;
      this.emit('effect', {
        kind: 'pact',
        partnerId: partner.id,
        label: '+14 Trade · Solidarity Pact',
        color: '#1A5E63',
      });
    }

    this.state.score = this.computeScore();
    gameAudio.play('pact');
    this.emit('change', this.state);
    return true;
  }

  public advanceYear(): void {
    if (this.state.screen !== 'playing' || this.state.activeEvent) return;

    this.state.selectedPartnerId = null;

    // Collect annual income and apply passive domestic & Cold War drift
    const income = this.getYearlyIncome();
    this.state.treasury += income;

    // Passive civic trust from Schools
    const schoolTrust = Math.max(0, (this.state.schools - 1) * 2);
    if (schoolTrust > 0) {
      this.state.civicTrust = clamp(this.state.civicTrust + schoolTrust, 0, 100);
    }

    // Subtle Cold War diplomatic pressure (mitigated by strong regional Trade Resilience / pacts)
    const pactCount = this.getActivePactCount();
    const pressure = this.state.tradeResilience >= 55 || pactCount >= 3 ? 1 : 3;
    this.state.sovereignty = clamp(this.state.sovereignty - pressure, 0, 100);

    this.state.year += 1;
    this.state.actionsLeft = this.state.maxActions;

    // Check immediate defeat from drift
    if (this.checkEndConditions()) {
      return;
    }

    // Check Victory at 1965
    if (this.state.year >= this.state.targetYear) {
      this.state.victory = true;
      this.state.screen = 'gameover';
      this.state.endReason =
        'Your republic reached 1965 with its independence intact, anchoring the Non-Aligned Movement across Asia and Africa.';
      this.state.score = this.computeScore();
      gameAudio.play('victory');
      this.emit('effect', { kind: 'seal', label: '1965 · SOVEREIGN PATH COMPLETE' });
      this.emit('change', this.state);
      return;
    }

    // Trigger curated historical event for the new year if present
    const ev = HISTORICAL_EVENTS[this.state.year] ?? null;
    if (ev) {
      this.state.activeEvent = ev;
      this.state.lastTicker = `${this.state.year}: ${ev.title} — diplomatic decision required.`;
      gameAudio.play(ev.kind === 'summit' ? 'seal' : 'crisis');
      this.emit('effect', {
        kind: ev.kind === 'summit' ? 'seal' : 'crisis',
        label: `${this.state.year} · ${ev.title}`,
      });
    } else {
      gameAudio.play('turn');
      this.state.lastTicker = `${this.state.year}: +${income} Treasury collected. Cold War pressure -${pressure}% Sovereignty.`;
      this.emit('effect', { kind: 'year', label: `${this.state.year} · +${income} Treasury` });
    }

    this.state.score = this.computeScore();
    this.emit('change', this.state);
  }

  public resolveEventChoice(choiceId: string): boolean {
    const ev = this.state.activeEvent;
    if (!ev || this.state.screen !== 'playing') return false;
    const choice = ev.choices.find((c) => c.id === choiceId);
    if (!choice) return false;

    const cost = this.getEffectiveChoiceCost(choice);
    if (cost > this.state.treasury) return false;
    if (choice.minPacts && this.getActivePactCount() < choice.minPacts) return false;

    this.state.treasury -= cost;

    // Clinics soften negative civic trust penalties during crises
    const clinicMitigation = Math.min(4, Math.max(0, this.state.clinics - 1));
    const d = choice.delta;

    let trustDelta = d.civicTrust ?? 0;
    if (trustDelta < 0 && ev.kind === 'crisis') {
      trustDelta = Math.min(-2, trustDelta + clinicMitigation);
    }

    this.state.sovereignty = clamp(this.state.sovereignty + (d.sovereignty ?? 0), 0, 100);
    this.state.civicTrust = clamp(this.state.civicTrust + trustDelta, 0, 100);
    this.state.treasury = Math.max(0, this.state.treasury + (d.treasury ?? 0));
    this.state.tradeResilience = clamp(
      this.state.tradeResilience + (d.tradeResilience ?? 0),
      0,
      100,
    );
    if (d.schools) {
      this.state.schools = Math.min(PILLAR_CONFIG.schools.maxLevel, this.state.schools + d.schools);
    }
    if (d.clinics) {
      this.state.clinics = Math.min(PILLAR_CONFIG.clinics.maxLevel, this.state.clinics + d.clinics);
    }
    if (d.industry) {
      this.state.industry = Math.min(
        PILLAR_CONFIG.industry.maxLevel,
        this.state.industry + d.industry,
      );
    }
    if (d.nonAlignedPoints) {
      this.state.nonAlignedPoints += d.nonAlignedPoints;
    }

    if (ev.kind === 'superpower') {
      if (choice.id === 'decline') this.state.offersDeclined += 1;
      if (choice.id === 'accept') this.state.offersAccepted += 1;
    } else if (ev.kind === 'crisis') {
      this.state.crisesResolved += 1;
    }

    this.state.activeEvent = null;
    this.state.lastTicker = `${ev.year}: ${choice.label} — dossier stamped and filed.`;
    this.state.score = this.computeScore();

    gameAudio.play(choice.sfx);
    this.emit('effect', {
      kind: choice.sfx === 'pact' ? 'pact' : 'seal',
      label: choice.label,
    });

    if (this.checkEndConditions()) {
      return true;
    }

    this.emit('change', this.state);
    return true;
  }

  private checkEndConditions(): boolean {
    if (this.state.sovereignty <= 0) {
      this.state.sovereignty = 0;
      this.state.victory = false;
      this.state.screen = 'gameover';
      this.state.activeEvent = null;
      this.state.endReason =
        'Conditional Cold War treaties eroded your nation’s independence until foreign blocs dictated domestic and foreign policy.';
      this.state.score = this.computeScore();
      gameAudio.play('gameover');
      this.emit('change', this.state);
      return true;
    }

    if (this.state.civicTrust <= 0) {
      this.state.civicTrust = 0;
      this.state.victory = false;
      this.state.screen = 'gameover';
      this.state.activeEvent = null;
      this.state.endReason =
        'Unresolved domestic crises and underfunded public services fractured the post-independence constitutional coalition.';
      this.state.score = this.computeScore();
      gameAudio.play('gameover');
      this.emit('change', this.state);
      return true;
    }

    return false;
  }

  public getPartner(id: string | null): NationPartner | null {
    if (!id) return null;
    return this.state.partners.find((p) => p.id === id) ?? null;
  }
}

export const gameStore = new GameStore();
