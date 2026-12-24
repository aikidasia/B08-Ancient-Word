import EventEmitter from 'eventemitter3';
import {
  COURT_DEBATES,
  PORTS,
  PORT_ORDER,
  SUPPLY_PRICES,
  UPGRADES,
  getPortIndex,
} from './data';
import type { SfxKey } from './audio';
import type {
  ActiveEncounter,
  CourtDebateConfig,
  FleetState,
  PortId,
  TributeId,
  UpgradeId,
  VoyageSummaryData,
} from './types';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export class FleetController extends EventEmitter<{
  change: [FleetState];
  sfx: [SfxKey];
}> {
  public state: FleetState;
  private paused = false;
  private toastTimer = 0;

  constructor() {
    super();
    this.state = this.createInitialState();
  }

  private createInitialState(): FleetState {
    const startPort = PORTS.nanjing;
    return {
      screen: 'title',
      phase: 'title',
      voyage: 1,
      maxVoyages: 7,
      year: 1405,
      score: 0,
      silver: 220,
      favor: 65,
      maritimePrestige: 25,
      frontierDefense: 55,
      porcelain: 3,
      silk: 3,
      water: 70,
      maxWater: 100,
      hull: 100,
      upgrades: {
        compass: false,
        starboard: false,
        bulkheads: false,
      },
      monsoon: 'NE',
      currentPort: 'nanjing',
      visitedPortsThisVoyage: ['nanjing'],
      completedTradesThisVoyage: [],
      cargoTributes: { envoys: 0, giraffes: 0, aromatics: 0, gemstones: 0 },
      totalTributes: { envoys: 0, giraffes: 0, aromatics: 0, gemstones: 0 },
      sailing: null,
      encounter: null,
      lastSummary: null,
      toast: null,
      gameoverReason: null,
      muted: false,
      player: {
        x: startPort.nx,
        y: startPort.ny,
        port: 'nanjing',
      },
    };
  }

  public emitChange(): void {
    this.emit('change', this.state);
  }

  public setMuted(muted: boolean): void {
    this.state.muted = muted;
    this.emitChange();
  }

  public setPaused(paused: boolean): void {
    this.paused = paused;
  }

  public showToast(msg: string, duration = 3.2): void {
    this.state.toast = msg;
    this.toastTimer = duration;
    this.emitChange();
  }

  public getCurrentDebate(): CourtDebateConfig {
    const idx = clamp(this.state.voyage - 1, 0, COURT_DEBATES.length - 1);
    return COURT_DEBATES[idx];
  }

  public startNewCampaign(): void {
    const muted = this.state.muted;
    this.state = this.createInitialState();
    this.state.muted = muted;
    this.state.screen = 'playing';
    this.state.phase = 'court_debate';
    this.emit('sfx', 'gong');
    this.showToast('Voyage 1 (1405): Present your budget before the Imperial Court.');
  }

  public resolveCourtDebate(choice: 'silk' | 'favor' | 'concede'): void {
    if (this.state.phase !== 'court_debate') return;
    const debate = this.getCurrentDebate();

    if (choice === 'silk') {
      if (this.state.silk < debate.silkBribeCost) {
        this.showToast('Not enough Fine Silk to appease the ministers!');
        return;
      }
      this.state.silk -= debate.silkBribeCost;
      this.state.silver += debate.baseSilverGrant;
      this.state.favor = clamp(this.state.favor + 6, 0, 100);
      this.state.frontierDefense = clamp(this.state.frontierDefense - 4, 0, 100);
      this.emit('sfx', 'trade');
      this.showToast(`Fine silk gifts pacified the ministry! +${debate.baseSilverGrant} Silver, +6 Favor.`);
    } else if (choice === 'favor') {
      if (this.state.favor < debate.favorInvokeCost + 5) {
        this.showToast('Imperial Favor is too low to override the court!');
        return;
      }
      this.state.favor = clamp(this.state.favor - debate.favorInvokeCost, 0, 100);
      this.state.silver += debate.baseSilverGrant + 40;
      this.state.maritimePrestige = clamp(this.state.maritimePrestige + 6, 0, 100);
      this.state.frontierDefense = clamp(this.state.frontierDefense - 8, 0, 100);
      this.emit('sfx', 'gong');
      this.showToast(`Imperial decree invoked! +${debate.baseSilverGrant + 40} Silver, +6 Prestige.`);
    } else {
      const reducedGrant = Math.max(80, debate.baseSilverGrant - debate.frontierConcedeSilverLoss);
      this.state.silver += reducedGrant;
      this.state.frontierDefense = clamp(this.state.frontierDefense + 14, 0, 100);
      this.state.favor = clamp(this.state.favor + 4, 0, 100);
      this.emit('sfx', 'click');
      this.showToast(`Northern garrisons funded (+14 Frontier). Fleet receives +${reducedGrant} Silver.`);
    }

    if (!this.checkCourtCollapse()) {
      this.state.phase = 'outfitting';
      this.emitChange();
    }
  }

  public buySupply(item: 'porcelain' | 'silk' | 'water' | 'hull'): void {
    if (this.state.phase !== 'outfitting') return;
    const price =
      item === 'porcelain'
        ? SUPPLY_PRICES.porcelain
        : item === 'silk'
          ? SUPPLY_PRICES.silk
          : item === 'water'
            ? SUPPLY_PRICES.water
            : SUPPLY_PRICES.hullRepair;

    if (this.state.silver < price) {
      this.showToast('Insufficient Treasury Silver.');
      return;
    }

    if (item === 'water' && this.state.water >= this.state.maxWater) {
      this.showToast('Fresh-water ships are already at full capacity.');
      return;
    }
    if (item === 'hull' && this.state.hull >= 100) {
      this.showToast('Treasure junk hulls are already fully caulked.');
      return;
    }

    this.state.silver -= price;
    if (item === 'porcelain') {
      this.state.porcelain += 1;
    } else if (item === 'silk') {
      this.state.silk += 1;
    } else if (item === 'water') {
      this.state.water = clamp(this.state.water + 25, 0, this.state.maxWater);
    } else {
      this.state.hull = clamp(this.state.hull + 25, 0, 100);
    }
    this.emit('sfx', 'trade');
    this.emitChange();
  }

  public buyUpgrade(upgradeId: UpgradeId): void {
    if (this.state.phase !== 'outfitting') return;
    if (this.state.upgrades[upgradeId]) return;
    const cfg = UPGRADES[upgradeId];
    if (this.state.silver < cfg.cost) {
      this.showToast(`Need ${cfg.cost} Silver for ${cfg.name}.`);
      return;
    }
    this.state.silver -= cfg.cost;
    this.state.upgrades[upgradeId] = true;
    this.state.maritimePrestige = clamp(this.state.maritimePrestige + 5, 0, 100);
    this.emit('sfx', 'chime');
    this.showToast(`Equipped ${cfg.name}! (+5 Maritime Prestige)`);
    this.emitChange();
  }

  public departShipyard(): void {
    if (this.state.phase !== 'outfitting') return;
    this.state.phase = 'chart';
    this.emit('sfx', 'sail');
    this.showToast('Chart your course! Sail westward with the Northeast Monsoon.');
    this.emitChange();
  }

  public getReachablePorts(): PortId[] {
    const idx = getPortIndex(this.state.currentPort);
    const result: PortId[] = [];
    // Adjacent Westward port (if unlocked for this voyage)
    if (idx + 1 < PORT_ORDER.length) {
      const nextWest = PORT_ORDER[idx + 1];
      if (PORTS[nextWest].unlockVoyage <= this.state.voyage) {
        result.push(nextWest);
      }
    }
    // Adjacent Eastward port (return leg)
    if (idx - 1 >= 0) {
      result.push(PORT_ORDER[idx - 1]);
    }
    return result;
  }

  public computeLegStats(from: PortId, to: PortId): {
    sailingWest: boolean;
    favorableWind: boolean;
    waterCost: number;
    durationSec: number;
  } {
    const fromIdx = getPortIndex(from);
    const toIdx = getPortIndex(to);
    const sailingWest = toIdx > fromIdx;
    const favorableWind =
      (sailingWest && this.state.monsoon === 'NE') ||
      (!sailingWest && this.state.monsoon === 'SW');

    let waterCost = favorableWind ? 18 : 32;
    if (this.state.upgrades.compass) {
      waterCost = Math.round(waterCost * 0.8);
    }
    const durationSec = favorableWind ? 2.4 : 3.2;
    return { sailingWest, favorableWind, waterCost, durationSec };
  }

  public waitForMonsoonShift(): void {
    if (this.state.phase !== 'chart') return;
    this.state.monsoon = this.state.monsoon === 'NE' ? 'SW' : 'NE';
    this.state.water = clamp(this.state.water - 5, 0, this.state.maxWater);
    this.state.frontierDefense = clamp(this.state.frontierDefense - 2, 0, 100);
    this.emit('sfx', 'chime');
    const dirLabel =
      this.state.monsoon === 'NE'
        ? 'Northeast Monsoon (favors sailing West -> Africa)'
        : 'Southwest Monsoon (favors returning East -> Nanjing)';
    this.showToast(`Seasons turn: ${dirLabel}.`);
    this.checkCourtCollapse();
  }

  public sailToPort(targetPort: PortId): void {
    if (this.state.phase !== 'chart') return;
    const reachable = this.getReachablePorts();
    if (!reachable.includes(targetPort)) {
      this.showToast('Select an adjacent unlocked port along the maritime route.');
      return;
    }

    const fromPort = this.state.currentPort;
    const leg = this.computeLegStats(fromPort, targetPort);

    // Determine whether an at-sea hazard triggers on this leg
    const involvesMalaccaOrHormuz =
      fromPort === 'malacca' || toPortEquals(targetPort, 'malacca') ||
      fromPort === 'hormuz' || toPortEquals(targetPort, 'hormuz');

    let pendingEncounterKind: 'squall' | 'raiders' | null = null;
    if (!leg.favorableWind) {
      pendingEncounterKind = 'squall';
    } else if (involvesMalaccaOrHormuz && (this.state.voyage + getPortIndex(targetPort)) % 2 === 0) {
      pendingEncounterKind = 'raiders';
    } else if ((this.state.voyage + this.state.visitedPortsThisVoyage.length) % 2 === 1) {
      pendingEncounterKind = 'squall';
    }

    this.state.sailing = {
      fromPort,
      toPort: targetPort,
      progress: 0,
      durationSec: leg.durationSec,
      favorableWind: leg.favorableWind,
      waterCost: leg.waterCost,
      encounterTriggered: false,
      encounterPoint: 0.52,
      pendingEncounterKind,
    };
    this.state.phase = 'sailing';
    this.emit('sfx', 'sail');
    this.showToast(
      `Setting sail for ${PORTS[targetPort].name} (${leg.favorableWind ? 'Favorable Monsoon' : 'Headwind!'})`
    );
    this.emitChange();
  }

  public step(dtSeconds: number): void {
    if (this.paused) return;
    const dt = Math.min(Math.max(dtSeconds, 0), 0.1);

    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0) {
        this.toastTimer = 0;
        this.state.toast = null;
        this.emitChange();
      }
    }

    // Animate squall timing needle
    if (this.state.phase === 'encounter' && this.state.encounter && this.state.encounter.kind === 'squall' && !this.state.encounter.resolved) {
      const enc = this.state.encounter;
      const speed = this.state.upgrades.starboard ? 0.95 : 1.25;
      enc.needlePos += enc.needleDir * speed * dt;
      if (enc.needlePos >= 1) {
        enc.needlePos = 1;
        enc.needleDir = -1;
      } else if (enc.needlePos <= 0) {
        enc.needlePos = 0;
        enc.needleDir = 1;
      }
    }

    // Advance sailing leg
    if (this.state.phase === 'sailing' && this.state.sailing) {
      const s = this.state.sailing;
      s.progress += dt / s.durationSec;

      if (s.pendingEncounterKind && !s.encounterTriggered && s.progress >= s.encounterPoint) {
        s.encounterTriggered = true;
        this.triggerEncounter(s.pendingEncounterKind, s.fromPort, s.toPort);
        return;
      }

      if (s.progress >= 1) {
        s.progress = 1;
        this.arriveAtPort(s.toPort, s.waterCost, s.favorableWind);
      }
    }
  }

  private triggerEncounter(kind: 'squall' | 'raiders', fromPort: PortId, toPort: PortId): void {
    const sweetHalf = this.state.upgrades.starboard ? 0.18 : 0.12;
    const encounter: ActiveEncounter =
      kind === 'squall'
        ? {
            kind: 'squall',
            title: 'Fierce Monsoon Squall!',
            description:
              'Towering indigo swells and sudden gusts strain the main bamboo-batten sails! Trim the sails when the helm needle enters the celadon zone, or seal the watertight bulkheads.',
            fromPort,
            toPort,
            needlePos: 0.1,
            needleDir: 1,
            sweetMin: 0.5 - sweetHalf,
            sweetMax: 0.5 + sweetHalf,
            resolved: false,
          }
        : {
            kind: 'raiders',
            title: 'Hostile Coastal Raiders!',
            description:
              'Dark-sailed raider junks dart out from the strait reefs, eyeing your porcelain and silk holds! Choose your fleet maneuver.',
            fromPort,
            toPort,
            needlePos: 0.5,
            needleDir: 1,
            sweetMin: 0.4,
            sweetMax: 0.6,
            resolved: false,
          };

    this.state.encounter = encounter;
    this.state.phase = 'encounter';
    this.emit('sfx', 'hazard');
    this.emitChange();
  }

  public resolveSquallAction(mode: 'trim' | 'bulkheads'): void {
    const enc = this.state.encounter;
    if (this.state.phase !== 'encounter' || !enc || enc.kind !== 'squall' || enc.resolved) return;

    const bulkheadMult = this.state.upgrades.bulkheads ? 0.5 : 1.0;

    if (mode === 'trim') {
      const inSweet = enc.needlePos >= enc.sweetMin && enc.needlePos <= enc.sweetMax;
      if (inSweet) {
        enc.outcomeText = 'Masterful seamanship! Your crew reefed the ribbed sails cleanly. Zero hull damage and +4 Maritime Prestige!';
        this.state.maritimePrestige = clamp(this.state.maritimePrestige + 4, 0, 100);
        this.state.score += 60;
        this.emit('sfx', 'chime');
      } else {
        const dmg = Math.round(18 * bulkheadMult);
        this.state.hull = clamp(this.state.hull - dmg, 0, 100);
        enc.outcomeText = `A fierce gust snapped a spar! Hull took -${dmg} damage${this.state.upgrades.bulkheads ? ' (halved by Watertight Bulkheads)' : ''}.`;
        this.emit('sfx', 'hazard');
      }
    } else {
      const dmg = Math.round(10 * bulkheadMult);
      this.state.hull = clamp(this.state.hull - dmg, 0, 100);
      this.state.water = clamp(this.state.water - 4, 0, this.state.maxWater);
      enc.outcomeText = `Crew battened the hatches and rode out the storm. Hull -${dmg}, Water -4.`;
      this.emit('sfx', 'click');
    }

    enc.resolved = true;
    this.emitChange();
  }

  public resolveRaiderAction(choice: 'evade' | 'deter' | 'parley'): void {
    const enc = this.state.encounter;
    if (this.state.phase !== 'encounter' || !enc || enc.kind !== 'raiders' || enc.resolved) return;

    const bulkheadMult = this.state.upgrades.bulkheads ? 0.5 : 1.0;

    if (choice === 'evade') {
      if (this.state.upgrades.compass || this.state.upgrades.starboard) {
        enc.outcomeText = 'Using your Ming navigation instruments, the fleet slipped cleanly through the outer shoals! +5 Maritime Prestige.';
        this.state.maritimePrestige = clamp(this.state.maritimePrestige + 5, 0, 100);
        this.state.score += 75;
        this.emit('sfx', 'chime');
      } else {
        const dmg = Math.round(16 * bulkheadMult);
        this.state.hull = clamp(this.state.hull - dmg, 0, 100);
        enc.outcomeText = `Without a Luopan compass, raiders grazed your stern during escape. Hull -${dmg}.`;
        this.emit('sfx', 'hazard');
      }
    } else if (choice === 'deter') {
      if (this.state.maritimePrestige >= 35) {
        enc.outcomeText = 'Your towering imperial dragon banners and bronze gongs awed the raiders into retreat! +6 Maritime Prestige, +4 Favor.';
        this.state.maritimePrestige = clamp(this.state.maritimePrestige + 6, 0, 100);
        this.state.favor = clamp(this.state.favor + 4, 0, 100);
        this.state.score += 90;
        this.emit('sfx', 'gong');
      } else {
        const dmg = Math.round(20 * bulkheadMult);
        this.state.hull = clamp(this.state.hull - dmg, 0, 100);
        enc.outcomeText = `Fleet prestige was too modest to intimidate the corsairs! Hull -${dmg} in the skirmish.`;
        this.emit('sfx', 'hazard');
      }
    } else {
      if (this.state.silk >= 1) {
        this.state.silk -= 1;
        enc.outcomeText = 'You tossed a bolt of silk to buy safe passage through the narrow strait. (-1 Silk, Hull intact)';
        this.emit('sfx', 'trade');
      } else {
        const silverLost = Math.min(this.state.silver, 40);
        this.state.silver -= silverLost;
        enc.outcomeText = `With no silk to spare, you paid ${silverLost} Silver in ransom to avoid combat.`;
        this.emit('sfx', 'click');
      }
    }

    enc.resolved = true;
    this.emitChange();
  }

  public continueAfterEncounter(): void {
    if (this.state.phase !== 'encounter') return;
    this.state.encounter = null;
    if (this.checkCourtCollapse()) return;
    this.state.phase = 'sailing';
    this.emitChange();
  }

  private arriveAtPort(portId: PortId, waterCost: number, favorableWind: boolean): void {
    this.state.sailing = null;
    this.state.currentPort = portId;
    this.state.player = {
      x: PORTS[portId].nx,
      y: PORTS[portId].ny,
      port: portId,
    };

    if (!this.state.visitedPortsThisVoyage.includes(portId)) {
      this.state.visitedPortsThisVoyage.push(portId);
    }

    // Deduct fresh water
    if (this.state.water >= waterCost) {
      this.state.water -= waterCost;
    } else {
      const deficit = waterCost - this.state.water;
      this.state.water = 0;
      const thirstPenalty = Math.min(24, Math.ceil(deficit * 0.8));
      this.state.hull = clamp(this.state.hull - thirstPenalty, 0, 100);
      this.state.favor = clamp(this.state.favor - 8, 0, 100);
      this.showToast(`Fresh-water shortage! Crew morale & hull suffered (-${thirstPenalty} Hull, -8 Favor).`);
    }

    // Natural monsoon hint when reaching the farthest unlocked port
    const maxUnlockedIdx = PORT_ORDER.reduce((acc, pid, i) => (PORTS[pid].unlockVoyage <= this.state.voyage ? i : acc), 0);
    if (getPortIndex(portId) === maxUnlockedIdx && this.state.monsoon === 'NE') {
      this.state.monsoon = 'SW';
    }

    if (this.checkCourtCollapse()) return;

    if (portId === 'nanjing') {
      // Check if we actually sailed out to at least one foreign port
      if (this.state.visitedPortsThisVoyage.length > 1) {
        this.completeVoyageAtNanjing();
      } else {
        this.state.phase = 'outfitting';
        this.emit('sfx', 'chime');
        this.emitChange();
      }
    } else {
      this.state.phase = 'port';
      this.emit('sfx', 'chime');
      if (favorableWind) {
        this.showToast(`Arrived at ${PORTS[portId].name} with swift monsoon winds!`);
      } else {
        this.showToast(`Arrived at ${PORTS[portId].name} after battling headwinds.`);
      }
      this.emitChange();
    }
  }

  public executePortTrade(tradeId: string): void {
    if (this.state.phase !== 'port') return;
    const port = PORTS[this.state.currentPort];
    const offer = port.trades.find((t) => t.id === tradeId);
    if (!offer) return;
    if (this.state.completedTradesThisVoyage.includes(tradeId)) return;

    if (this.state.porcelain < offer.costPorcelain || this.state.silk < offer.costSilk) {
      this.showToast('Not enough Porcelain or Fine Silk for this diplomatic exchange.');
      return;
    }

    this.state.porcelain -= offer.costPorcelain;
    this.state.silk -= offer.costSilk;
    this.state.cargoTributes[offer.rewardType] += offer.rewardAmount;
    this.state.maritimePrestige = clamp(this.state.maritimePrestige + offer.prestigeBonus, 0, 100);
    this.state.score += offer.prestigeBonus * 15;
    this.state.completedTradesThisVoyage.push(tradeId);

    this.emit('sfx', offer.featured ? 'gong' : 'trade');
    this.showToast(`Secured ${offer.label}! (+${offer.prestigeBonus} Maritime Prestige)`);
    this.emitChange();
  }

  public refillWaterAtPort(): void {
    if (this.state.phase !== 'port') return;
    const port = PORTS[this.state.currentPort];
    if (this.state.water >= this.state.maxWater) {
      this.showToast('Fresh-water casks are already brimming.');
      return;
    }
    if (this.state.silver < port.waterRefillCost) {
      this.showToast(`Need ${port.waterRefillCost} Silver to replenish fresh water.`);
      return;
    }
    this.state.silver -= port.waterRefillCost;
    this.state.water = clamp(this.state.water + 40, 0, this.state.maxWater);
    this.emit('sfx', 'trade');
    this.showToast(`Replenished +40 Fresh Water at ${port.name}.`);
    this.emitChange();
  }

  public leavePortToChart(): void {
    if (this.state.phase !== 'port') return;
    this.state.phase = 'chart';
    this.emit('sfx', 'click');
    this.emitChange();
  }

  private completeVoyageAtNanjing(): void {
    const c = this.state.cargoTributes;
    const prestigeEarned =
      c.envoys * 10 + c.giraffes * 24 + c.aromatics * 4 + c.gemstones * 7;
    const favorEarned =
      c.envoys * 6 + c.giraffes * 16 + c.aromatics * 2 + c.gemstones * 4 - 4;
    const scoreEarned =
      200 + c.envoys * 180 + c.giraffes * 500 + c.aromatics * 80 + c.gemstones * 140;

    this.state.maritimePrestige = clamp(this.state.maritimePrestige + prestigeEarned, 0, 100);
    this.state.favor = clamp(this.state.favor + favorEarned, 0, 100);
    this.state.score += scoreEarned;

    // Accumulate lifetime totals
    (['envoys', 'giraffes', 'aromatics', 'gemstones'] as TributeId[]).forEach((k) => {
      this.state.totalTributes[k] += c[k];
    });

    const summaryNote =
      c.giraffes > 0
        ? 'The entire court marvels at the auspicious Giraffe (Qilin)! Imperial chroniclers hail your voyage as a heavenly triumph.'
        : c.envoys > 0
          ? 'Foreign tributary envoys bow before the Dragon Throne, silencing skeptical ministers for now.'
          : prestigeEarned > 0
            ? 'Exotic aromatics and gleaming gems enrich the imperial treasury, bolstering maritime ambitions.'
            : 'The fleet returned safely, though empty holds embolden conservative court officials.';

    const summary: VoyageSummaryData = {
      voyage: this.state.voyage,
      year: this.state.year,
      envoysReturned: c.envoys,
      giraffesReturned: c.giraffes,
      aromaticsReturned: c.aromatics,
      gemstonesReturned: c.gemstones,
      prestigeEarned,
      favorEarned,
      scoreEarned,
      summaryNote,
    };

    this.state.lastSummary = summary;
    this.state.cargoTributes = { envoys: 0, giraffes: 0, aromatics: 0, gemstones: 0 };
    this.emit('sfx', 'gong');

    if (this.state.voyage >= this.state.maxVoyages) {
      this.state.phase = 'victory';
      this.state.screen = 'gameover';
    } else {
      this.state.phase = 'voyage_summary';
    }
    this.emitChange();
  }

  public advanceToNextVoyage(): void {
    if (this.state.phase !== 'voyage_summary') return;
    this.state.voyage += 1;
    const debate = this.getCurrentDebate();
    this.state.year = debate.year;
    this.state.monsoon = 'NE';
    this.state.visitedPortsThisVoyage = ['nanjing'];
    this.state.completedTradesThisVoyage = [];
    // Slight hull upkeep between voyages
    this.state.hull = clamp(this.state.hull + 15, 0, 100);
    this.state.water = clamp(Math.max(this.state.water, 50), 0, this.state.maxWater);
    this.state.phase = 'court_debate';
    this.emit('sfx', 'gong');
    this.showToast(`Voyage ${this.state.voyage} (${this.state.year}): New ports & court debates await!`);
    this.emitChange();
  }

  private checkCourtCollapse(): boolean {
    if (this.state.hull <= 0) {
      this.state.phase = 'gameover';
      this.state.screen = 'gameover';
      this.state.gameoverReason = 'The flagship treasure junk foundered at sea. The Ming maritime expeditions have been halted.';
      this.emit('sfx', 'hazard');
      this.emitChange();
      return true;
    }
    if (this.state.favor <= 0) {
      this.state.phase = 'gameover';
      this.state.screen = 'gameover';
      this.state.gameoverReason = 'Imperial Favor collapsed! Skeptical court officials persuaded the throne to recall the fleet and burn the sailing logs.';
      this.emit('sfx', 'hazard');
      this.emitChange();
      return true;
    }
    if (this.state.frontierDefense <= 0) {
      this.state.phase = 'gameover';
      this.state.screen = 'gameover';
      this.state.gameoverReason = 'Northern Frontier Defense crumbled! Emergency war decrees diverted all shipyard timber and silver northward.';
      this.emit('sfx', 'hazard');
      this.emitChange();
      return true;
    }
    return false;
  }
}

function toPortEquals(a: PortId, b: PortId): boolean {
  return a === b;
}
