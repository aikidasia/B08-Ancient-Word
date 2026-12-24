import EventEmitter from 'eventemitter3';
import { ECONOMY, MANUSCRIPTS, TAX_CONFIG } from './config';
import type { SfxKey } from './audio';
import type {
  ActiveEvent,
  CaravanEntity,
  FloatingToast,
  GameStateSnapshot,
  NodeId,
  RouteId,
  ScreenState,
  TaxLevel,
} from './types';

export interface SimEvents {
  state: (snap: GameStateSnapshot) => void;
  toast: (toast: FloatingToast) => void;
  sfx: (key: SfxKey) => void;
  banner: (payload: { text: string; icon: string; tone: 'normal' | 'warning' | 'royal' } | null) => void;
}

export class CaravanSimulation extends EventEmitter<SimEvents> {
  public screen: ScreenState = 'title';
  public treasury = ECONOMY.startTreasury;
  public salt = ECONOMY.startSalt;
  public gold = ECONOMY.startGold;
  public prestige = ECONOMY.startPrestige;
  public cairoValue = ECONOMY.startCairoValue;
  public taxLevel: TaxLevel = 'fair';
  public elapsedSec = 0;
  public speedMultiplier: 1 | 2 = 1;
  public paused = false;

  public caravans: CaravanEntity[] = [];
  public commissionedIds: Set<string> = new Set();
  public activeEvent: ActiveEvent | null = null;
  public pilgrimageTriggered = false;
  public pilgrimageArrived = false;
  public caravansCompleted = 0;
  public lossReason: string | null = null;

  private nextCaravanId = 1;
  private nextToastId = 1;
  private transitTimer = 3.5;
  private eventCooldown = 14;
  private eventCycleIndex = 0;
  private inflationAlerted = false;
  private bannerTimer = 0;
  private currentBanner: { text: string; icon: string; tone: 'normal' | 'warning' | 'royal' } | null = null;

  constructor() {
    super();
    this.seedAmbientTitleCaravans();
  }

  private seedAmbientTitleCaravans(): void {
    this.caravans = [
      {
        id: this.nextCaravanId++,
        kind: 'transit_merchant',
        routeId: 'north',
        from: 'taghaza',
        to: 'timbuktu',
        progress: 0.35,
        returning: false,
        speed: 0.14,
        cargoAmount: 16,
        cargoIcon: 'salt',
        stormHit: false,
      },
      {
        id: this.nextCaravanId++,
        kind: 'transit_merchant',
        routeId: 'east',
        from: 'timbuktu',
        to: 'cairo',
        progress: 0.55,
        returning: false,
        speed: 0.11,
        cargoAmount: 14,
        cargoIcon: 'gold',
        stormHit: false,
      },
    ];
  }

  public startGame(): void {
    this.resetInternal('playing');
    this.showBanner('Welcome, Royal Minister! Dispatch caravans & fund Sankore University.', '🏛️', 'normal', 6);
    this.emitState();
  }

  public restart(): void {
    this.resetInternal('playing');
    this.showBanner('A new reign begins in Timbuktu. Balance gold, salt, and scholarship.', '🐪', 'normal', 5);
    this.emitState();
  }

  private resetInternal(screen: ScreenState): void {
    this.screen = screen;
    this.treasury = ECONOMY.startTreasury;
    this.salt = ECONOMY.startSalt;
    this.gold = ECONOMY.startGold;
    this.prestige = ECONOMY.startPrestige;
    this.cairoValue = ECONOMY.startCairoValue;
    this.taxLevel = 'fair';
    this.elapsedSec = 0;
    this.speedMultiplier = 1;
    this.paused = false;
    this.caravans = [];
    this.commissionedIds.clear();
    this.activeEvent = null;
    this.pilgrimageTriggered = false;
    this.pilgrimageArrived = false;
    this.caravansCompleted = 0;
    this.lossReason = null;
    this.transitTimer = 4.0;
    this.eventCooldown = 14;
    this.eventCycleIndex = 0;
    this.inflationAlerted = false;
    this.currentBanner = null;
    this.bannerTimer = 0;

    // Start with one friendly inbound salt transit caravan so the map is immediately alive
    this.caravans.push({
      id: this.nextCaravanId++,
      kind: 'transit_merchant',
      routeId: 'north',
      from: 'taghaza',
      to: 'timbuktu',
      progress: 0.25,
      returning: false,
      speed: 0.16,
      cargoAmount: 15,
      cargoIcon: 'salt',
      stormHit: false,
    });
  }

  public hasBonus(effectKey: string): boolean {
    for (const ms of MANUSCRIPTS) {
      if (ms.effectKey === effectKey && this.commissionedIds.has(ms.id)) {
        return true;
      }
    }
    return false;
  }

  public getSaltDispatchCost(): number {
    // Inflation spikes local expedition costs slightly
    const inflationPenalty = this.cairoValue < ECONOMY.cairoInflationThreshold ? 6 : 0;
    return ECONOMY.saltRunCost + inflationPenalty;
  }

  public getEstimatedCairoPayout(): number {
    return Math.round(
      ECONOMY.cairoGoldAmount * ECONOMY.cairoBasePricePerGold * (this.cairoValue / 100),
    );
  }

  public getActivePlayerCaravanCount(): number {
    return this.caravans.filter(
      (c) => c.kind === 'salt_run' || c.kind === 'silent_barter' || c.kind === 'cairo_export',
    ).length;
  }

  public setTax(level: TaxLevel): void {
    if (this.taxLevel === level) return;
    this.taxLevel = level;
    this.emit('sfx', 'click');
    const cfg = TAX_CONFIG[level];
    this.showBanner(`Transit Tax set to ${cfg.label}.`, '⚖️', level === 'high' ? 'warning' : 'normal', 3.5);
    this.emitState();
  }

  public toggleSpeed(): void {
    this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
    this.emit('sfx', 'click');
    this.emitState();
  }

  public setPaused(p: boolean): void {
    this.paused = p;
    this.emitState();
  }

  public dispatch(kind: 'salt_run' | 'silent_barter' | 'cairo_export'): boolean {
    if (this.screen !== 'playing') return false;
    if (this.getActivePlayerCaravanCount() >= ECONOMY.maxActivePlayerCaravans) {
      this.pushToast('timbuktu', 'Caravan limit reached (6)', '#ff9966');
      return false;
    }

    const speedBoost = this.hasBonus('caravan_speed') ? 1.22 : 1.0;

    if (kind === 'salt_run') {
      const cost = this.getSaltDispatchCost();
      if (this.treasury < cost) {
        this.pushToast('timbuktu', `Need ${cost}g`, '#ff6b57');
        return false;
      }
      this.treasury -= cost;
      this.caravans.push({
        id: this.nextCaravanId++,
        kind: 'salt_run',
        routeId: 'north',
        from: 'timbuktu',
        to: 'taghaza',
        progress: 0,
        returning: false,
        speed: 0.22 * speedBoost,
        cargoAmount: ECONOMY.saltRunYield,
        cargoIcon: 'mixed',
        stormHit: false,
      });
      this.emit('sfx', 'caravan_bell');
      this.pushToast('timbuktu', `-${cost}g Salt Caravan`, '#f6e7c8');
      this.emitState();
      return true;
    }

    if (kind === 'silent_barter') {
      if (this.salt < ECONOMY.barterSaltCost) {
        this.pushToast('timbuktu', `Need ${ECONOMY.barterSaltCost} Salt`, '#ff9966');
        return false;
      }
      this.salt -= ECONOMY.barterSaltCost;
      const yieldBonus = this.hasBonus('barter_yield') ? 1.25 : 1.0;
      this.caravans.push({
        id: this.nextCaravanId++,
        kind: 'silent_barter',
        routeId: 'south',
        from: 'timbuktu',
        to: 'goldfields',
        progress: 0,
        returning: false,
        speed: 0.23 * speedBoost,
        cargoAmount: Math.round(ECONOMY.barterGoldYield * yieldBonus),
        cargoIcon: 'salt',
        stormHit: false,
      });
      this.emit('sfx', 'caravan_bell');
      this.pushToast('timbuktu', `-${ECONOMY.barterSaltCost} Salt → Barter`, '#e8eff7');
      this.emitState();
      return true;
    }

    if (kind === 'cairo_export') {
      if (this.gold < ECONOMY.cairoGoldAmount) {
        this.pushToast('timbuktu', `Need ${ECONOMY.cairoGoldAmount} Gold`, '#ff9966');
        return false;
      }
      this.gold -= ECONOMY.cairoGoldAmount;
      this.caravans.push({
        id: this.nextCaravanId++,
        kind: 'cairo_export',
        routeId: 'east',
        from: 'timbuktu',
        to: 'cairo',
        progress: 0,
        returning: false,
        speed: 0.16 * speedBoost,
        cargoAmount: ECONOMY.cairoGoldAmount,
        cargoIcon: 'gold',
        stormHit: false,
      });
      this.emit('sfx', 'caravan_bell');
      this.pushToast('timbuktu', `-${ECONOMY.cairoGoldAmount} Gold → Cairo`, '#ffd95e');
      this.emitState();
      return true;
    }

    return false;
  }

  public commission(manuscriptId: string): boolean {
    if (this.screen !== 'playing') return false;
    const ms = MANUSCRIPTS.find((m) => m.id === manuscriptId);
    if (!ms || this.commissionedIds.has(ms.id)) return false;
    if (this.treasury < ms.cost) {
      this.pushToast('timbuktu', `Need ${ms.cost}g`, '#ff6b57');
      return false;
    }
    this.treasury -= ms.cost;
    this.commissionedIds.add(ms.id);
    this.prestige = Math.min(100, this.prestige + ms.prestigeGain);
    this.emit('sfx', 'manuscript');
    this.pushToast('timbuktu', `📜 +${ms.prestigeGain}% Prestige`, '#8cb8ff');
    this.showBanner(`Commissioned "${ms.title}" for Sankore Library!`, '📜', 'royal', 4.5);
    this.checkWinLoss();
    this.emitState();
    return true;
  }

  public endowScholars(): boolean {
    if (this.screen !== 'playing') return false;
    if (this.treasury < ECONOMY.endowCost) {
      this.pushToast('timbuktu', `Need ${ECONOMY.endowCost}g`, '#ff6b57');
      return false;
    }
    this.treasury -= ECONOMY.endowCost;
    this.prestige = Math.min(100, this.prestige + ECONOMY.endowPrestigeGain);
    this.emit('sfx', 'manuscript');
    this.pushToast('timbuktu', `🎓 +${ECONOMY.endowPrestigeGain}% Prestige`, '#8cb8ff');
    this.checkWinLoss();
    this.emitState();
    return true;
  }

  public step(rawDtSec: number): void {
    const dt = Math.min(0.1, Math.max(0, rawDtSec));
    if (dt <= 0) return;

    // On title screen, gently animate ambient caravans
    if (this.screen === 'title') {
      for (const c of this.caravans) {
        c.progress += c.speed * dt * 0.7;
        if (c.progress >= 1) {
          c.progress = 0;
          const tmp = c.from;
          c.from = c.to;
          c.to = tmp;
        }
      }
      return;
    }

    if (this.screen !== 'playing' || this.paused) return;

    const simDt = dt * this.speedMultiplier;
    this.elapsedSec += simDt;

    // Banner timer
    if (this.bannerTimer > 0) {
      this.bannerTimer -= simDt;
      if (this.bannerTimer <= 0 && !this.activeEvent) {
        this.currentBanner = null;
        this.emit('banner', null);
      }
    }

    // 1. Royal city upkeep & tax prestige drift
    this.treasury -= ECONOMY.cityUpkeepPerSec * simDt;
    const taxCfg = TAX_CONFIG[this.taxLevel];
    let prestigeRate = taxCfg.prestigePerMin / 60;
    if (this.hasBonus('tax_harmony') && this.taxLevel !== 'high') {
      prestigeRate += 0.035;
    }
    this.prestige = Math.max(0, Math.min(100, this.prestige + prestigeRate * simDt));

    // 2. Cairo gold market natural recovery
    const recoveryMult = this.hasBonus('inflation_recovery') ? 1.65 : 1.0;
    const targetBaseline = 100;
    if (this.cairoValue < targetBaseline) {
      this.cairoValue = Math.min(
        targetBaseline,
        this.cairoValue + ECONOMY.cairoBaseRecoveryPerSec * recoveryMult * simDt,
      );
    } else if (this.cairoValue > targetBaseline) {
      this.cairoValue = Math.max(targetBaseline, this.cairoValue - 0.8 * simDt);
    }
    if (this.cairoValue >= ECONOMY.cairoInflationThreshold + 5) {
      this.inflationAlerted = false;
    }

    // 3. Autonomous Transit Merchant Caravans
    this.transitTimer -= simDt;
    if (this.transitTimer <= 0) {
      this.transitTimer = taxCfg.transitSpawnSec;
      this.spawnTransitCaravan();
    }

    // 4. Landmark Event: Mansa Musa's 1324 Pilgrimage
    if (
      !this.pilgrimageTriggered &&
      (this.elapsedSec >= ECONOMY.pilgrimageTriggerSec || this.prestige >= 52)
    ) {
      this.triggerMansaMusaPilgrimage();
    }

    // 5. Dynamic Events (Sandstorm, Harmattan Haze, Rival Merchants)
    if (this.activeEvent) {
      this.activeEvent.remainingSec -= simDt;
      if (this.activeEvent.remainingSec <= 0) {
        const finishedKind = this.activeEvent.kind;
        this.activeEvent = null;
        if (finishedKind !== 'mansa_musa') {
          this.showBanner('Desert skies clear across the trade routes.', '☀️', 'normal', 3);
        }
      }
    } else {
      this.eventCooldown -= simDt;
      if (this.eventCooldown <= 0) {
        this.triggerDynamicEvent();
        this.eventCooldown = 19;
      }
    }

    // 6. Advance Caravans
    const isHaze = this.activeEvent?.kind === 'harmattan';
    const stormRoute =
      this.activeEvent?.kind === 'sandstorm' ? this.activeEvent.affectedRoute : undefined;

    for (let i = this.caravans.length - 1; i >= 0; i--) {
      const c = this.caravans[i];
      const hazeFactor = isHaze ? 0.62 : 1.0;
      c.progress += c.speed * hazeFactor * simDt;

      // Check sandstorm hit mid-route
      if (
        stormRoute &&
        c.routeId === stormRoute &&
        !c.stormHit &&
        c.kind !== 'royal_pilgrimage' &&
        c.progress > 0.3 &&
        c.progress < 0.72
      ) {
        c.stormHit = true;
        const lossRatio = this.hasBonus('storm_shield') ? 0.18 : 0.4;
        const lost = Math.max(2, Math.round(c.cargoAmount * lossRatio));
        c.cargoAmount = Math.max(2, c.cargoAmount - lost);
        this.pushToast('timbuktu', `🌪️ Sandstorm! -${lost} cargo`, '#f39c38');
      }

      if (c.progress >= 1) {
        this.handleCaravanArrival(c, i);
      }
    }

    this.checkWinLoss();
    this.emitState();
  }

  private spawnTransitCaravan(): void {
    const routes: Array<{ routeId: RouteId; from: NodeId; icon: 'salt' | 'gold' }> = [
      { routeId: 'north', from: 'taghaza', icon: 'salt' },
      { routeId: 'south', from: 'goldfields', icon: 'gold' },
      { routeId: 'east', from: 'cairo', icon: 'gold' },
    ];
    const pick = routes[(this.caravansCompleted + this.nextCaravanId) % routes.length];
    this.caravans.push({
      id: this.nextCaravanId++,
      kind: 'transit_merchant',
      routeId: pick.routeId,
      from: pick.from,
      to: 'timbuktu',
      progress: 0,
      returning: false,
      speed: 0.16,
      cargoAmount: 10,
      cargoIcon: pick.icon,
      stormHit: false,
    });
  }

  private handleCaravanArrival(c: CaravanEntity, index: number): void {
    // Autonomous transit merchant pays Timbuktu toll!
    if (c.kind === 'transit_merchant') {
      const taxCfg = TAX_CONFIG[this.taxLevel];
      const bonusMult = this.hasBonus('tax_harmony') ? 1.3 : 1.0;
      const toll = Math.round(taxCfg.goldPerTransit * bonusMult);
      this.treasury += toll;
      this.caravansCompleted++;
      this.emit('sfx', 'coin');
      this.pushToast('timbuktu', `+${toll}g Transit Tax`, '#f8d46b');
      this.caravans.splice(index, 1);
      return;
    }

    // Mansa Musa's Royal Pilgrimage arrives in Cairo -> Massive inflation shock!
    if (c.kind === 'royal_pilgrimage') {
      this.pilgrimageArrived = true;
      this.prestige = Math.min(100, this.prestige + 12);
      this.cairoValue = Math.max(ECONOMY.cairoMinValue, this.cairoValue - 48);
      this.inflationAlerted = true;
      this.emit('sfx', 'inflation');
      this.pushToast('cairo', '👑 Mansa Musa! -48% Coin Value', '#ff5b45');
      this.pushToast('timbuktu', '+12% Imperial Prestige!', '#f8d46b');
      this.showBanner(
        'Mansa Musa enters Cairo! Generous gold gifts crash Cairo coin value — hold gold until markets stabilize!',
        '👑',
        'warning',
        9,
      );
      this.caravans.splice(index, 1);
      return;
    }

    // Player 2-leg caravans (outbound -> return)
    if (!c.returning) {
      c.returning = true;
      c.progress = 0;
      const prevTo = c.to;
      c.to = c.from;
      c.from = prevTo;
      c.stormHit = false;

      if (c.kind === 'salt_run') {
        c.cargoIcon = 'salt';
        this.pushToast('taghaza', `Loaded ${c.cargoAmount} Salt`, '#e8eff7');
      } else if (c.kind === 'silent_barter') {
        c.cargoIcon = 'gold';
        this.pushToast('goldfields', `Silent Barter: ${c.cargoAmount} Gold`, '#ffd95e');
      } else if (c.kind === 'cairo_export') {
        // Sell gold at current Cairo Coin Value!
        const payout = Math.round(
          c.cargoAmount * ECONOMY.cairoBasePricePerGold * (this.cairoValue / 100),
        );
        c.cargoAmount = payout;
        c.cargoIcon = 'dinars';

        // Dumping gold drops Cairo coin value; extra penalty if already heated
        const extraShock = this.cairoValue < 75 ? 7 : 0;
        this.cairoValue = Math.max(
          ECONOMY.cairoMinValue,
          this.cairoValue - (ECONOMY.cairoInflationDropPerShipment + extraShock),
        );

        this.emit('sfx', 'coin');
        this.pushToast('cairo', `Sold for ${payout}g!`, '#ffd95e');

        if (this.cairoValue < ECONOMY.cairoInflationThreshold && !this.inflationAlerted) {
          this.inflationAlerted = true;
          this.emit('sfx', 'inflation');
          this.showBanner(
            'Currency Inflation in Cairo! Excess gold has devalued dinars — pause exports until the meter recovers.',
            '📉',
            'warning',
            6,
          );
        }
      }
      return;
    }

    // Returning to Timbuktu -> deliver cargo
    this.caravansCompleted++;
    if (c.kind === 'salt_run') {
      this.salt += c.cargoAmount;
      this.emit('sfx', 'caravan_bell');
      this.pushToast('timbuktu', `+${c.cargoAmount} Salt Slabs`, '#e8eff7');
    } else if (c.kind === 'silent_barter') {
      this.gold += c.cargoAmount;
      this.emit('sfx', 'coin');
      this.pushToast('timbuktu', `+${c.cargoAmount} Gold Ingots`, '#ffd95e');
    } else if (c.kind === 'cairo_export') {
      this.treasury += c.cargoAmount;
      this.emit('sfx', 'coin');
      this.pushToast('timbuktu', `+${c.cargoAmount}g Treasury`, '#7ef0a6');
    }

    this.caravans.splice(index, 1);
  }

  private triggerMansaMusaPilgrimage(): void {
    this.pilgrimageTriggered = true;
    this.activeEvent = {
      kind: 'mansa_musa',
      title: "Mansa Musa's 1324 Pilgrimage",
      description: 'The royal gold convoy marches toward Cairo — brace for a historic inflation shock!',
      remainingSec: 12,
      durationSec: 12,
      affectedRoute: 'east',
    };
    this.caravans.push({
      id: this.nextCaravanId++,
      kind: 'royal_pilgrimage',
      routeId: 'east',
      from: 'timbuktu',
      to: 'cairo',
      progress: 0,
      returning: false,
      speed: 0.088,
      cargoAmount: 100,
      cargoIcon: 'royal',
      stormHit: false,
    });
    this.emit('sfx', 'pilgrimage');
    this.showBanner(
      "Mansa Musa's Golden Pilgrimage departs for Cairo! Hold your gold exports before prices crash!",
      '👑',
      'royal',
      10,
    );
  }

  private triggerDynamicEvent(): void {
    const cycle: Array<'sandstorm' | 'harmattan' | 'rival_merchants'> = [
      'sandstorm',
      'harmattan',
      'rival_merchants',
    ];
    const kind = cycle[this.eventCycleIndex % cycle.length];
    this.eventCycleIndex++;

    if (kind === 'sandstorm') {
      const routeOptions: RouteId[] = ['north', 'east', 'south'];
      const route = routeOptions[this.eventCycleIndex % routeOptions.length];
      this.activeEvent = {
        kind: 'sandstorm',
        title: 'Saharan Sandstorm',
        description: `Fierce winds sweep the ${route === 'north' ? 'Taghaza' : route === 'east' ? 'Cairo' : 'Goldfields'} road!`,
        remainingSec: 10,
        durationSec: 10,
        affectedRoute: route,
      };
      this.emit('sfx', 'sandstorm');
      this.showBanner(`Sandstorm on the ${route === 'north' ? 'Taghaza' : route === 'east' ? 'Cairo' : 'Goldfields'} road — caravans risk cargo loss!`, '🌪️', 'warning', 10);
      return;
    }

    if (kind === 'harmattan') {
      this.activeEvent = {
        kind: 'harmattan',
        title: 'Harmattan Haze',
        description: 'Dry Saharan dust slows all caravans across the dunes.',
        remainingSec: 11,
        durationSec: 11,
      };
      this.emit('sfx', 'sandstorm');
      this.showBanner('Harmattan Haze blankets the Sahara — caravan travel slowed by 38%.', '🌫️', 'warning', 11);
      return;
    }

    // Rival merchants flood Cairo
    this.cairoValue = Math.max(ECONOMY.cairoMinValue, this.cairoValue - 20);
    this.activeEvent = {
      kind: 'rival_merchants',
      title: 'Rival Merchants Flood Cairo',
      description: 'Foreign syndicates dumped gold in Cairo, dropping coin value by 20%!',
      remainingSec: 8,
      durationSec: 8,
    };
    this.emit('sfx', 'inflation');
    this.pushToast('cairo', 'Rival Flood! -20% Coin Value', '#ff7e52');
    this.showBanner('Rival merchants flooded Cairo markets! Coin value fell by 20%.', '⚠️', 'warning', 8);
  }

  private checkWinLoss(): void {
    if (this.screen !== 'playing') return;
    if (this.prestige >= 100) {
      this.prestige = 100;
      this.screen = 'victory';
      this.emit('sfx', 'victory');
      return;
    }
    if (this.treasury < 0) {
      this.treasury = 0;
      this.screen = 'gameover';
      this.lossReason = 'The Royal Treasury of Timbuktu went bankrupt and could no longer sustain the caravans.';
      this.emit('sfx', 'inflation');
      return;
    }
    if (this.prestige <= 0) {
      this.prestige = 0;
      this.screen = 'gameover';
      this.lossReason = 'City Reputation collapsed after harsh taxation drove merchants away from Timbuktu.';
      this.emit('sfx', 'inflation');
    }
  }

  private pushToast(nodeId: NodeId, text: string, color: string): void {
    this.emit('toast', { id: this.nextToastId++, nodeId, text, color });
  }

  private showBanner(
    text: string,
    icon: string,
    tone: 'normal' | 'warning' | 'royal',
    durationSec: number,
  ): void {
    this.currentBanner = { text, icon, tone };
    this.bannerTimer = durationSec;
    this.emit('banner', this.currentBanner);
  }

  public getSnapshot(): GameStateSnapshot {
    const year = 1321 + Math.floor(this.elapsedSec / ECONOMY.secPerYear);
    return {
      screen: this.screen,
      score: Math.round(this.prestige * 10 + this.treasury),
      treasury: Math.round(this.treasury),
      salt: Math.round(this.salt),
      gold: Math.round(this.gold),
      prestige: Math.round(this.prestige),
      cairoValue: Math.round(this.cairoValue),
      inflationActive: this.cairoValue < ECONOMY.cairoInflationThreshold,
      taxLevel: this.taxLevel,
      year,
      elapsedSec: Number(this.elapsedSec.toFixed(2)),
      speedMultiplier: this.speedMultiplier,
      paused: this.paused,
      caravans: this.caravans.map((c) => ({ ...c })),
      commissionedIds: Array.from(this.commissionedIds),
      activeEvent: this.activeEvent ? { ...this.activeEvent } : null,
      pilgrimageTriggered: this.pilgrimageTriggered,
      pilgrimageArrived: this.pilgrimageArrived,
      caravansCompleted: this.caravansCompleted,
      lossReason: this.lossReason,
      lives: this.screen === 'gameover' ? 0 : 1,
      player: {
        x: 0.48,
        y: 0.53,
        activeCaravans: this.caravans.length,
      },
    };
  }

  public emitState(): void {
    this.emit('state', this.getSnapshot());
  }
}
