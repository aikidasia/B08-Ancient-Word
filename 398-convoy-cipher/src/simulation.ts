import EventEmitter from 'eventemitter3';
import {
  buildRouteWaypoints,
  formatCampaignDate,
  INTERCEPT_SNIPPETS,
  LANE_WAYPOINTS,
  PORTS,
  QUOTA_TEMPLATES,
  RATION_EFFECTS,
  SECONDS_PER_MONTH,
  TOTAL_CAMPAIGN_MONTHS,
  WAR_PHASES,
  WOLFPACK_NAMES,
} from './data';
import {
  CargoType,
  Convoy,
  FormationType,
  GameStateSnapshot,
  IndustrialAllocation,
  Intercept,
  LaneId,
  OpsLogEntry,
  RationLevel,
  ReconFlight,
  ScreenState,
  SimEvent,
  Storm,
  TheaterId,
  TheaterQuota,
  Vec2,
  Wolfpack,
} from './types';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function dist(a: Vec2, b: Vec2): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

export class GameSimulation extends EventEmitter<{
  event: (ev: SimEvent) => void;
  stateChanged: () => void;
}> {
  private nextId = 1;
  private rngSeed = 194105;

  public screen: ScreenState = 'title';
  public victory = false;
  public gameOverReason = '';
  public score = 0;
  public lives = 3; // Remaining critical quota failures allowed before starvation

  public campaignTime = 0; // seconds
  public monthIndex = 0;
  public phaseIndex = 0;
  public paused = false;
  public speed = 1;

  public morale = 80;
  public suspicion = 8;
  public cipherBlackoutTimer = 0;

  public supplies = 130;
  public merchantShips = 8;
  public escorts = 4;
  public landingCraft = 3;

  public tabulatorLevel = 1;
  public intelProgress = 0;
  public shipProgress = 0;
  public escortProgress = 0;
  public escortFuelRange = 0.62; // 0.62 -> 1.0 closes Mid-Atlantic Gap
  public reconCooldown = 0;

  public rationLevel: RationLevel = 'STANDARD';
  public allocation: IndustrialAllocation = {
    munitions: 40,
    ships: 25,
    escorts: 20,
    intel: 15,
  };

  public convoys: Convoy[] = [];
  public wolfpacks: Wolfpack[] = [];
  public storms: Storm[] = [];
  public intercepts: Intercept[] = [];
  public reconFlights: ReconFlight[] = [];
  public quotas: TheaterQuota[] = [];
  public logs: OpsLogEntry[] = [];

  public stats = {
    convoysArrived: 0,
    convoysLost: 0,
    quotasCompleted: 0,
    quotasFailed: 0,
    interceptsDecrypted: 0,
    reconFlightsSent: 0,
  };

  private wolfpackTimer = 6;
  private stormTimer = 9;
  private quotaTimer = 14;
  private convoySerial = 101;
  private logId = 1;

  constructor() {
    super();
    this.reset('title');
  }

  private rand(): number {
    // Deterministic LCG for reproducible simulation tests
    this.rngSeed = (this.rngSeed * 1664525 + 1013904223) >>> 0;
    return this.rngSeed / 4294967296;
  }

  public reset(initialScreen: ScreenState = 'playing'): void {
    this.nextId = 1;
    this.rngSeed = 194105;
    this.screen = initialScreen;
    this.victory = false;
    this.gameOverReason = '';
    this.score = 0;
    this.lives = 3;

    this.campaignTime = 0;
    this.monthIndex = 0;
    this.phaseIndex = 0;
    this.paused = false;
    this.speed = 1;

    this.morale = 80;
    this.suspicion = 8;
    this.cipherBlackoutTimer = 0;

    this.supplies = 130;
    this.merchantShips = 8;
    this.escorts = 4;
    this.landingCraft = 3;

    this.tabulatorLevel = 1;
    this.intelProgress = 0;
    this.shipProgress = 0;
    this.escortProgress = 0;
    this.escortFuelRange = 0.62;
    this.reconCooldown = 0;

    this.rationLevel = 'STANDARD';
    this.allocation = { munitions: 40, ships: 25, escorts: 20, intel: 15 };

    this.convoys = [];
    this.wolfpacks = [];
    this.storms = [];
    this.intercepts = [];
    this.reconFlights = [];
    this.quotas = [];
    this.logs = [];

    this.stats = {
      convoysArrived: 0,
      convoysLost: 0,
      quotasCompleted: 0,
      quotasFailed: 0,
      interceptsDecrypted: 0,
      reconFlightsSent: 0,
    };

    this.wolfpackTimer = 10;
    this.stormTimer = 12;
    this.quotaTimer = 16;
    this.convoySerial = 101;

    // Seed initial live board state so the plotting table is immediately alive
    this.spawnStorm({ x: 0.45, y: 0.34 });
    this.spawnWolfpack('CENTER', { x: 0.52, y: 0.48 }, true);
    this.spawnQuotaFromTemplate(QUOTA_TEMPLATES[0]);
    this.spawnQuotaFromTemplate(QUOTA_TEMPLATES[1]);

    // Launch one initial convoy in transit for immediate visual motion
    this.dispatchConvoy('UK', 'NORTH', 'SUPPLIES', 1, 'TIGHT', true);
    this.addLog('Plotting table active. Decrypt Enigma intercepts & route convoys safely.', 'info');
    this.emit('stateChanged');
  }

  public startGame(): void {
    if (this.screen === 'title') {
      this.screen = 'playing';
      this.paused = false;
      this.addLog('MAY 1941 — Allied Atlantic Operations commenced.', 'good');
      this.emit('stateChanged');
    } else if (this.screen === 'gameover') {
      this.reset('playing');
    }
  }

  public addLog(text: string, tone: OpsLogEntry['tone'] = 'info'): void {
    this.logs.unshift({ id: this.logId++, text, tone });
    if (this.logs.length > 4) {
      this.logs.length = 4;
    }
  }

  public setSpeed(speed: number): void {
    this.speed = clamp(speed, 1, 2);
    this.paused = false;
    this.emit('stateChanged');
  }

  public setPaused(paused: boolean): void {
    this.paused = paused;
    this.emit('stateChanged');
  }

  public setRationLevel(level: RationLevel): void {
    this.rationLevel = level;
    this.addLog(`Civilian rationing set to ${level.replace('_', ' ')}.`, 'info');
    this.emit('stateChanged');
  }

  public setAllocation(key: keyof IndustrialAllocation, rawValue: number): void {
    const target = clamp(Math.round(rawValue / 5) * 5, 0, 100);
    const others = (['munitions', 'ships', 'escorts', 'intel'] as const).filter((k) => k !== key);
    const remaining = 100 - target;
    const currentOtherSum = others.reduce((acc, k) => acc + this.allocation[k], 0);

    this.allocation[key] = target;
    if (currentOtherSum <= 0) {
      const share = Math.floor(remaining / others.length);
      let rem = remaining - share * others.length;
      for (const k of others) {
        this.allocation[k] = share + (rem > 0 ? 1 : 0);
        rem = Math.max(0, rem - 1);
      }
    } else {
      let distributed = 0;
      for (let i = 0; i < others.length; i++) {
        const k = others[i];
        if (i === others.length - 1) {
          this.allocation[k] = Math.max(0, remaining - distributed);
        } else {
          const val = Math.round((this.allocation[k] / currentOtherSum) * remaining);
          this.allocation[k] = val;
          distributed += val;
        }
      }
    }
    this.emit('stateChanged');
  }

  public canDispatch(cargo: CargoType, escorts: number): { ok: boolean; reason?: string } {
    if (this.screen !== 'playing') return { ok: false, reason: 'Campaign not active' };
    const supplyCost = cargo === 'SUPPLIES' ? 40 : 25;
    if (this.supplies < supplyCost) return { ok: false, reason: `Need ${supplyCost} Supplies` };
    if (cargo === 'SUPPLIES' && this.merchantShips < 1) {
      return { ok: false, reason: 'No Merchant Ships available' };
    }
    if (cargo === 'LANDING' && this.landingCraft < 1) {
      return { ok: false, reason: 'No Landing Craft (LST) available' };
    }
    if (this.escorts < escorts) {
      return { ok: false, reason: `Need ${escorts} Escort(s)` };
    }
    return { ok: true };
  }

  public dispatchConvoy(
    theater: TheaterId,
    lane: LaneId,
    cargo: CargoType,
    escortCount: number,
    formation: FormationType,
    freeInitial = false
  ): Convoy | null {
    const effectiveLane: LaneId = theater === 'PAC' ? 'PACIFIC' : lane;
    if (!freeInitial) {
      const check = this.canDispatch(cargo, escortCount);
      if (!check.ok) {
        this.addLog(check.reason ?? 'Cannot dispatch convoy.', 'warn');
        return null;
      }
      this.supplies -= cargo === 'SUPPLIES' ? 40 : 25;
      if (cargo === 'SUPPLIES') this.merchantShips -= 1;
      else this.landingCraft -= 1;
      this.escorts -= escortCount;
    }

    const waypoints = buildRouteWaypoints(theater, effectiveLane);
    const start = waypoints[0];
    const next = waypoints[1] ?? start;
    const convoy: Convoy = {
      id: this.nextId++,
      codeName: `HX-${this.convoySerial++}`,
      theater,
      lane: effectiveLane,
      cargo,
      cargoAmount: cargo === 'SUPPLIES' ? 40 : 1,
      escorts: escortCount,
      formation,
      waypoints,
      waypointIndex: 1,
      pos: { ...start },
      angle: Math.atan2(next.y - start.y, next.x - start.x),
      progress: 0,
      inStorm: false,
      underAttack: false,
      hp: 100,
      escortInRange: true,
      avoidedCheckedPacks: [],
    };
    this.convoys.push(convoy);

    // Codebreak Secrecy Check on Dispatch:
    // If player deliberately avoids a decrypted-only wolfpack on the direct lane (CENTER) by choosing NORTH/SOUTH without Recon cover
    if (!freeInitial && theater !== 'PAC' && effectiveLane !== 'CENTER') {
      const uncoveredCenterPack = this.wolfpacks.find(
        (w) => w.laneHint === 'CENTER' && w.revealedByCipher && !w.coveredByRecon
      );
      if (uncoveredCenterPack) {
        convoy.avoidedCheckedPacks.push(uncoveredCenterPack.id);
        this.raiseSuspicion(
          14,
          `Suspicion +14% — ${convoy.codeName} bypassed decrypted Pack ${uncoveredCenterPack.codeName} without Recon cover!`
        );
      }
    }

    if (!freeInitial) {
      this.addLog(
        `Dispatched ${convoy.codeName} (${cargo === 'SUPPLIES' ? '40 SUP' : '1 LST'}) via ${effectiveLane} to ${PORTS[theater].shortLabel}.`,
        'info'
      );
      this.emit('event', { type: 'convoy_dispatched', pos: { ...start } });
    }
    this.emit('stateChanged');
    return convoy;
  }

  public rerouteConvoy(convoyId: number, waypoint: Vec2): boolean {
    const convoy = this.convoys.find((c) => c.id === convoyId);
    if (!convoy) return false;
    const dest = convoy.waypoints[convoy.waypoints.length - 1];
    convoy.waypoints = [{ ...convoy.pos }, { ...waypoint }, { ...dest }];
    convoy.waypointIndex = 1;

    // Check if rerouting directly dodges an uncovered cipher-revealed wolfpack
    for (const wp of this.wolfpacks) {
      if (wp.revealedByCipher && !wp.coveredByRecon && !convoy.avoidedCheckedPacks.includes(wp.id)) {
        if (dist(convoy.pos, wp.pos) < 0.24 && dist(waypoint, wp.pos) > wp.radius + 0.08) {
          convoy.avoidedCheckedPacks.push(wp.id);
          this.raiseSuspicion(
            16,
            `Suspicion +16% — ${convoy.codeName} swerved around decrypted Pack ${wp.codeName} without Recon!`
          );
        }
      }
    }

    this.addLog(`Rerouted ${convoy.codeName} to new Atlantic waypoint.`, 'info');
    this.emit('event', { type: 'convoy_dispatched', pos: { ...waypoint } });
    this.emit('stateChanged');
    return true;
  }

  public startDecrypting(interceptId: number): boolean {
    if (this.cipherBlackoutTimer > 0) {
      this.addLog('CIPHER BLACKOUT active — tabulators re-syncing!', 'danger');
      return false;
    }
    const item = this.intercepts.find((i) => i.id === interceptId && !i.decrypted);
    if (!item) return false;
    if (!item.decrypting) {
      item.decrypting = true;
      item.progress = Math.min(100, item.progress + 18);
    } else {
      // Manual rotor alignment tap boost!
      item.progress = Math.min(100, item.progress + 16 + this.tabulatorLevel * 4);
    }
    if (item.progress >= 100) {
      this.completeIntercept(item);
    }
    this.emit('stateChanged');
    return true;
  }

  private completeIntercept(item: Intercept): void {
    item.decrypted = true;
    item.decrypting = false;
    item.progress = 100;
    this.stats.interceptsDecrypted += 1;
    this.score += 35;

    const wp = this.wolfpacks.find((w) => w.id === item.targetWolfpackId);
    if (wp) {
      wp.revealedByCipher = true;
      this.addLog(
        `DECRYPTED: Pack ${wp.codeName} located in ${wp.laneHint} lane! Send Recon before dodging.`,
        'good'
      );
      this.emit('event', { type: 'intercept_decrypted', pos: { ...wp.pos } });
    }
  }

  public dispatchReconFlight(target: Vec2): boolean {
    if (this.screen !== 'playing') return false;
    if (this.reconCooldown > 0) {
      this.addLog(`Recon patrol refueling (${Math.ceil(this.reconCooldown)}s).`, 'warn');
      return false;
    }
    // Launch from nearest Allied airbase (Halifax or Britain)
    const start: Vec2 =
      target.x < 0.5 ? { ...PORTS.HAL.pos } : { ...PORTS.UK.pos };
    const flight: ReconFlight = {
      id: this.nextId++,
      start,
      target: { x: clamp(target.x, 0.08, 0.92), y: clamp(target.y, 0.12, 0.92) },
      pos: { ...start },
      angle: Math.atan2(target.y - start.y, target.x - start.x),
      progress: 0,
      pinged: false,
    };
    this.reconFlights.push(flight);
    this.reconCooldown = Math.max(6, 13 - this.tabulatorLevel * 2);
    this.stats.reconFlightsSent += 1;
    this.addLog('Catalina Recon Flight airborne — establishing plausible visual cover.', 'info');
    this.emit('event', { type: 'recon_ping', pos: { ...start } });
    this.emit('stateChanged');
    return true;
  }

  private raiseSuspicion(amount: number, reason: string): void {
    this.suspicion = clamp(this.suspicion + amount, 0, 100);
    this.addLog(reason, 'warn');
    this.emit('event', { type: 'suspicion_spike', message: reason });

    if (this.suspicion >= 100 && this.cipherBlackoutTimer <= 0) {
      this.cipherBlackoutTimer = 22;
      this.suspicion = 35;
      // Enemy changes cipher wheels: hide all cipher-only wolfpacks!
      for (const wp of this.wolfpacks) {
        if (!wp.coveredByRecon) {
          wp.revealedByCipher = false;
        }
      }
      this.addLog(
        'CIPHER BLACKOUT! Enemy suspects codebreak and changed Enigma rotors (22s).',
        'danger'
      );
      this.emit('event', { type: 'cipher_blackout' });
    }
  }

  private spawnWolfpack(forcedLane?: LaneId, forcedPos?: Vec2, immediateIntercept = false): void {
    const lanes: LaneId[] = ['NORTH', 'CENTER', 'SOUTH', 'PACIFIC'];
    const lane =
      forcedLane ??
      (this.rand() < 0.42
        ? 'CENTER'
        : this.rand() < 0.72
          ? 'NORTH'
          : this.rand() < 0.9
            ? 'SOUTH'
            : 'PACIFIC');

    let pos: Vec2;
    if (forcedPos) {
      pos = { ...forcedPos };
    } else {
      const pts = LANE_WAYPOINTS[lane];
      const pick = pts[Math.min(pts.length - 1, 1 + Math.floor(this.rand() * (pts.length - 1)))];
      pos = {
        x: clamp(pick.x + (this.rand() - 0.5) * 0.08, 0.14, 0.76),
        y: clamp(pick.y + (this.rand() - 0.5) * 0.08, 0.2, 0.86),
      };
    }

    const name = WOLFPACK_NAMES[Math.floor(this.rand() * WOLFPACK_NAMES.length)];
    const wp: Wolfpack = {
      id: this.nextId++,
      codeName: name,
      pos,
      radius: 0.068,
      laneHint: lane,
      strength: 1 + Math.floor(this.rand() * Math.min(3, this.phaseIndex + 2)),
      revealedByCipher: false,
      coveredByRecon: false,
      ttl: 44 + this.rand() * 20,
      attackCooldown: 0,
    };
    this.wolfpacks.push(wp);

    // Queue an encrypted intercept for this wolfpack
    const snippets = INTERCEPT_SNIPPETS[lane];
    const codeText = snippets[Math.floor(this.rand() * snippets.length)];
    const intercept: Intercept = {
      id: this.nextId++,
      codeText,
      source: lane === 'PACIFIC' ? 'MAGIC' : 'ENIGMA',
      targetWolfpackId: wp.id,
      progress: 0,
      decrypting: false,
      decrypted: false,
      ttl: wp.ttl - 2,
    };
    this.intercepts.push(intercept);
    if (!immediateIntercept) {
      this.emit('event', { type: 'intercept_arrived' });
    }
  }

  private spawnStorm(forcedPos?: Vec2): void {
    const pos = forcedPos ?? {
      x: 0.28 + this.rand() * 0.42,
      y: 0.24 + this.rand() * 0.48,
    };
    this.storms.push({
      id: this.nextId++,
      pos,
      radius: 0.082,
      vel: { x: 0.004 + this.rand() * 0.004, y: (this.rand() - 0.5) * 0.004 },
      rotation: this.rand() * Math.PI * 2,
      ttl: 34 + this.rand() * 18,
    });
  }

  private spawnQuotaFromTemplate(tpl: (typeof QUOTA_TEMPLATES)[number]): void {
    this.quotas.push({
      id: this.nextId++,
      theater: tpl.theater,
      operationName: tpl.operationName,
      requiredSupplies: tpl.supplies,
      deliveredSupplies: 0,
      requiredLanding: tpl.landing,
      deliveredLanding: 0,
      timeRemaining: tpl.durationSec,
      totalTime: tpl.durationSec,
      completed: false,
      failed: false,
    });
  }

  private spawnNextQuota(): void {
    const activeTheaters = new Set(
      this.quotas.filter((q) => !q.completed && !q.failed).map((q) => q.theater)
    );
    const eligible = QUOTA_TEMPLATES.filter(
      (t) => t.minPhase <= this.phaseIndex && !activeTheaters.has(t.theater)
    );
    const pool = eligible.length > 0 ? eligible : QUOTA_TEMPLATES.filter((t) => t.minPhase <= this.phaseIndex);
    const pick = pool[Math.floor(this.rand() * pool.length)];
    this.spawnQuotaFromTemplate(pick);
    this.addLog(`New Theater Quota: ${pick.operationName} (${pick.supplies} SUP${pick.landing ? ` + ${pick.landing} LST` : ''}).`, 'info');
    this.emit('event', { type: 'intercept_arrived' });
  }

  public step(rawDt: number): void {
    if (this.screen !== 'playing' || this.paused) return;
    const dt = clamp(rawDt, 0, 0.25) * this.speed;
    if (dt <= 0) return;

    // 1. Campaign clock & War Phases (May 1941 -> May 1945)
    this.campaignTime += dt;
    this.monthIndex = this.campaignTime / SECONDS_PER_MONTH;

    const currentPhase =
      [...WAR_PHASES].reverse().find((p) => this.monthIndex >= p.startMonth) ?? WAR_PHASES[0];
    if (currentPhase.index !== this.phaseIndex) {
      this.phaseIndex = currentPhase.index;
      this.addLog(`HISTORICAL PHASE: ${currentPhase.name}`, 'good');
      this.emit('event', { type: 'phase_changed', message: currentPhase.name });
    }

    if (this.monthIndex >= TOTAL_CAMPAIGN_MONTHS) {
      this.endGame(
        true,
        'MAY 1945 — Your supply convoys, decrypted intelligence, and balanced home-front industry sustained Allied victory across every theater!'
      );
      return;
    }

    // 2. Timers, Morale & Suspicion decay
    if (this.reconCooldown > 0) this.reconCooldown = Math.max(0, this.reconCooldown - dt);
    if (this.cipherBlackoutTimer > 0) {
      this.cipherBlackoutTimer = Math.max(0, this.cipherBlackoutTimer - dt);
      if (this.cipherBlackoutTimer === 0) {
        this.addLog('Tabulators synced! Enigma/Magic decryption back online.', 'good');
      }
    }
    this.suspicion = Math.max(0, this.suspicion - dt * 0.45);

    const ration = RATION_EFFECTS[this.rationLevel];
    this.morale = clamp(this.morale + ration.moralePerSec * dt, 0, 100);
    if (this.morale <= 0) {
      this.endGame(
        false,
        'Home-Front Morale collapsed under prolonged severe rationing and convoy losses.'
      );
      return;
    }

    // 3. Industrial Output
    const outputMult = ration.outputMult * (0.65 + (this.morale / 100) * 0.55);
    this.supplies = Math.min(
      400,
      this.supplies + (this.allocation.munitions / 100) * 9.5 * outputMult * dt
    );

    this.shipProgress += (this.allocation.ships / 100) * 14 * outputMult * dt;
    if (this.shipProgress >= 100) {
      this.shipProgress -= 100;
      if (this.landingCraft < 4 && this.merchantShips >= 5) {
        this.landingCraft = Math.min(8, this.landingCraft + 1);
      } else {
        this.merchantShips = Math.min(14, this.merchantShips + 1);
        if (this.rand() < 0.45) this.landingCraft = Math.min(8, this.landingCraft + 1);
      }
    }

    this.escortProgress += (this.allocation.escorts / 100) * 11 * outputMult * dt;
    if (this.escortProgress >= 100) {
      this.escortProgress -= 100;
      this.escorts = Math.min(10, this.escorts + 1);
      this.escortFuelRange = Math.min(1.0, this.escortFuelRange + 0.06);
    }

    this.intelProgress += (this.allocation.intel / 100) * 9 * outputMult * dt;
    if (this.intelProgress >= 100) {
      this.intelProgress -= 100;
      if (this.tabulatorLevel < 3) {
        this.tabulatorLevel += 1;
        this.addLog(`Tabulator upgraded to Mk.${this.tabulatorLevel}! Faster Enigma decryption.`, 'good');
      } else {
        this.escortFuelRange = Math.min(1.0, this.escortFuelRange + 0.08);
      }
    }

    // 4. Intercept decryption progress
    if (this.cipherBlackoutTimer <= 0) {
      const decryptRate = (14 + this.tabulatorLevel * 7) * (0.8 + this.allocation.intel / 100);
      for (const item of this.intercepts) {
        item.ttl -= dt;
        if (item.decrypting && !item.decrypted) {
          item.progress = Math.min(100, item.progress + decryptRate * dt);
          if (item.progress >= 100) {
            this.completeIntercept(item);
          }
        }
      }
    }
    this.intercepts = this.intercepts.filter(
      (i) => i.ttl > 0 && (!i.decrypted || i.ttl > 28)
    );

    // 5. Storms update & spawn
    this.stormTimer -= dt;
    if (this.stormTimer <= 0 && this.storms.length < 2) {
      this.spawnStorm();
      this.stormTimer = 22 + this.rand() * 14;
    }
    for (const s of this.storms) {
      s.pos.x += s.vel.x * dt;
      s.pos.y += s.vel.y * dt;
      s.rotation += dt * 0.7;
      s.ttl -= dt;
    }
    this.storms = this.storms.filter((s) => s.ttl > 0 && s.pos.x < 0.85);

    // 6. Wolfpacks update & spawn
    this.wolfpackTimer -= dt;
    if (this.wolfpackTimer <= 0 && this.wolfpacks.length < currentPhase.wolfpackCap) {
      this.spawnWolfpack();
      this.wolfpackTimer = currentPhase.wolfpackSpawnSec;
    }
    for (const wp of this.wolfpacks) {
      wp.ttl -= dt;
      if (wp.attackCooldown > 0) wp.attackCooldown = Math.max(0, wp.attackCooldown - dt);
    }
    this.wolfpacks = this.wolfpacks.filter((wp) => wp.ttl > 0);

    // 7. Recon flights update
    for (const rf of this.reconFlights) {
      rf.progress = Math.min(1, rf.progress + dt * 0.34);
      rf.pos.x = rf.start.x + (rf.target.x - rf.start.x) * rf.progress;
      rf.pos.y = rf.start.y + (rf.target.y - rf.start.y) * rf.progress;
      if (rf.progress >= 1 && !rf.pinged) {
        rf.pinged = true;
        let spotted = 0;
        for (const wp of this.wolfpacks) {
          if (dist(wp.pos, rf.target) <= 0.14) {
            wp.coveredByRecon = true;
            wp.revealedByCipher = true;
            spotted += 1;
          }
        }
        if (spotted > 0) {
          this.suspicion = Math.max(0, this.suspicion - 10);
          this.score += 25;
          this.addLog(
            `Recon visually spotted ${spotted} U-boat pack(s)! Safe to reroute (Suspicion -10%).`,
            'good'
          );
        } else {
          this.addLog('Recon patrol swept sector — ocean clear.', 'info');
        }
        this.emit('event', { type: 'recon_ping', pos: { ...rf.target } });
      }
    }
    this.reconFlights = this.reconFlights.filter((rf) => rf.progress < 1);

    // 8. Convoys movement, weather, escort fuel range & wolfpack combat
    const arrivedConvoys: Convoy[] = [];
    const sunkConvoys: Convoy[] = [];

    for (const c of this.convoys) {
      c.inStorm = this.storms.some((s) => dist(c.pos, s.pos) < s.radius);
      // Escort fuel range covers western & eastern coasts; Mid-Atlantic Gap is x around 0.50
      const distFromCoast = Math.min(Math.abs(c.pos.x - 0.18), Math.abs(0.82 - c.pos.x));
      const maxReach = 0.12 + this.escortFuelRange * 0.25 + (c.escorts >= 2 ? 0.05 : 0);
      c.escortInRange = c.escorts > 0 && distFromCoast <= maxReach;

      const baseSpeed = c.formation === 'TIGHT' ? 0.044 : 0.038;
      const stormMult = c.inStorm ? (c.formation === 'SCATTERED' ? 0.78 : 0.52) : 1.0;
      const moveStep = baseSpeed * stormMult * dt;

      const target = c.waypoints[c.waypointIndex];
      if (target) {
        const dx = target.x - c.pos.x;
        const dy = target.y - c.pos.y;
        const d = Math.hypot(dx, dy);
        if (d <= moveStep) {
          c.pos.x = target.x;
          c.pos.y = target.y;
          c.waypointIndex += 1;
        } else {
          c.pos.x += (dx / d) * moveStep;
          c.pos.y += (dy / d) * moveStep;
          c.angle = Math.atan2(dy, dx);
        }
      }
      c.progress = clamp(c.waypointIndex / Math.max(1, c.waypoints.length), 0, 1);

      // Wolfpack engagement
      c.underAttack = false;
      for (const wp of this.wolfpacks) {
        if (dist(c.pos, wp.pos) < wp.radius) {
          c.underAttack = true;
          if (wp.attackCooldown <= 0) {
            wp.attackCooldown = 2.6;
            const escortDefense = c.escortInRange ? c.escorts * 16 : c.escorts * 5;
            const scatterBonus = c.formation === 'SCATTERED' ? 7 : 0;
            const dmg = Math.max(8, wp.strength * 22 - escortDefense - scatterBonus);
            c.hp -= dmg;
            wp.coveredByRecon = true; // Combat reveals them
            this.emit('event', { type: 'convoy_attacked', pos: { ...c.pos } });
            this.addLog(
              `ALERT: ${c.codeName} attacked by Pack ${wp.codeName}!${!c.escortInRange && c.escorts > 0 ? ' (Escorts out of fuel!)' : ''}`,
              'danger'
            );
            if (c.hp <= 0) {
              sunkConvoys.push(c);
            }
          }
        }
      }

      if (c.hp > 0 && c.waypointIndex >= c.waypoints.length) {
        arrivedConvoys.push(c);
      }
    }

    for (const c of arrivedConvoys) {
      this.handleConvoyArrival(c);
    }
    for (const c of sunkConvoys) {
      this.handleConvoyLoss(c);
    }
    const deadIds = new Set([...arrivedConvoys, ...sunkConvoys].map((c) => c.id));
    if (deadIds.size > 0) {
      this.convoys = this.convoys.filter((c) => !deadIds.has(c.id));
    }

    // 9. Theater Quotas countdown
    for (const q of this.quotas) {
      if (q.completed || q.failed) continue;
      q.timeRemaining -= dt;
      if (q.timeRemaining <= 0) {
        q.failed = true;
        this.stats.quotasFailed += 1;
        this.lives = Math.max(0, this.lives - 1);
        this.morale = Math.max(0, this.morale - 14);
        this.addLog(`QUOTA FAILED: ${q.operationName} — Allied morale -14%!`, 'danger');
        this.emit('event', { type: 'quota_failed' });
        if (this.lives <= 0) {
          this.endGame(
            false,
            'Allied theater supply starvation: too many critical operational quotas went unfulfilled.'
          );
          return;
        }
      }
    }
    this.quotas = this.quotas.filter((q) => !q.completed && !q.failed);

    this.quotaTimer -= dt;
    if ((this.quotas.length < 2 && this.quotaTimer <= 8) || (this.quotas.length < 3 && this.quotaTimer <= 0)) {
      this.spawnNextQuota();
      this.quotaTimer = 24;
    }

    this.emit('stateChanged');
  }

  private handleConvoyArrival(c: Convoy): void {
    this.stats.convoysArrived += 1;
    // Return merchant ship / escorts to Atlantic pool
    if (c.cargo === 'SUPPLIES') this.merchantShips = Math.min(14, this.merchantShips + 1);
    this.escorts = Math.min(10, this.escorts + c.escorts);
    this.score += c.cargo === 'SUPPLIES' ? 60 : 85;
    this.morale = Math.min(100, this.morale + 2.5);

    // Apply cargo to matching theater quota
    const quota = this.quotas.find((q) => q.theater === c.theater && !q.completed && !q.failed);
    if (quota) {
      if (c.cargo === 'SUPPLIES') {
        quota.deliveredSupplies = Math.min(
          quota.requiredSupplies,
          quota.deliveredSupplies + c.cargoAmount
        );
      } else {
        quota.deliveredLanding = Math.min(
          quota.requiredLanding,
          quota.deliveredLanding + 1
        );
      }
      if (
        quota.deliveredSupplies >= quota.requiredSupplies &&
        quota.deliveredLanding >= quota.requiredLanding
      ) {
        quota.completed = true;
        this.stats.quotasCompleted += 1;
        this.score += 180;
        this.morale = Math.min(100, this.morale + 8);
        this.addLog(`QUOTA MET: ${quota.operationName}! (+180 pts, +8% Morale)`, 'good');
        this.emit('event', { type: 'quota_completed', pos: { ...c.pos } });
      }
    }

    this.addLog(`${c.codeName} arrived safely at ${PORTS[c.theater].shortLabel}.`, 'good');
    this.emit('event', { type: 'convoy_arrived', pos: { ...c.pos } });
  }

  private handleConvoyLoss(c: Convoy): void {
    this.stats.convoysLost += 1;
    // Surviving escorts limp home
    if (c.escorts > 0) this.escorts = Math.min(10, this.escorts + Math.max(0, c.escorts - 1));
    this.morale = Math.max(0, this.morale - 7);
    this.addLog(`${c.codeName} SUNK in the Atlantic! Morale -7%.`, 'danger');
    this.emit('event', { type: 'convoy_sunk', pos: { ...c.pos } });
  }

  private endGame(victory: boolean, reason: string): void {
    this.screen = 'gameover';
    this.victory = victory;
    this.gameOverReason = reason;
    if (victory) {
      this.score += Math.round(this.morale * 5 + this.stats.quotasCompleted * 100);
    }
    this.emit('event', { type: 'gameover', message: reason });
    this.emit('stateChanged');
  }

  public getSnapshot(): GameStateSnapshot {
    const phase = WAR_PHASES[this.phaseIndex] ?? WAR_PHASES[0];
    const leadConvoy = this.convoys[0];
    return {
      screen: this.screen,
      victory: this.victory,
      gameOverReason: this.gameOverReason,
      score: Math.round(this.score),
      lives: this.lives,
      player: leadConvoy ? { x: leadConvoy.pos.x, y: leadConvoy.pos.y } : { x: 0.22, y: 0.56 },
      monthIndex: Number(this.monthIndex.toFixed(2)),
      dateLabel: formatCampaignDate(this.monthIndex),
      phaseIndex: this.phaseIndex,
      phaseName: phase.name,
      paused: this.paused,
      speed: this.speed,
      morale: Math.round(this.morale),
      suspicion: Math.round(this.suspicion),
      cipherBlackoutTimer: Math.ceil(this.cipherBlackoutTimer),
      supplies: Math.floor(this.supplies),
      merchantShips: this.merchantShips,
      escorts: this.escorts,
      landingCraft: this.landingCraft,
      tabulatorLevel: this.tabulatorLevel,
      escortFuelRange: Math.round(this.escortFuelRange * 100),
      reconCooldown: Math.ceil(this.reconCooldown),
      rationLevel: this.rationLevel,
      allocation: { ...this.allocation },
      convoys: this.convoys,
      wolfpacks: this.wolfpacks,
      storms: this.storms,
      intercepts: this.intercepts,
      reconFlights: this.reconFlights,
      quotas: this.quotas,
      logs: this.logs,
      stats: { ...this.stats },
    };
  }
}
