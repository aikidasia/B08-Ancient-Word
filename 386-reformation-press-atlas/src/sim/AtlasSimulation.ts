import EventEmitter from 'eventemitter3';
import {
  ActionFeedback,
  AtlasSnapshot,
  CityId,
  CityState,
  HistoricalEvent,
  LogEntry,
  PamphletPacket,
  RouteState,
  ScreenMode,
  SimulationContext,
  ToolId,
} from '../types';
import {
  createHistoricalEvents,
  createInitialCities,
  createInitialRoutes,
  END_YEAR,
  START_YEAR,
  TARGET_PRESSES,
  TARGET_TREATIES,
  TOOLS,
} from '../data/atlasData';

export interface SimEvents {
  stateChanged: () => void;
  feedback: (fb: ActionFeedback) => void;
  eventTriggered: (ev: HistoricalEvent) => void;
  embargoTriggered: (label: string) => void;
  packetArrived: (cityId: CityId, creed: 'catholic' | 'reformed') => void;
}

export class AtlasSimulation extends EventEmitter<SimEvents> {
  public screen: ScreenMode = 'title';
  public year = START_YEAR;
  public paused = false;
  public speed: 1 | 2 = 1;

  public ink = 42;
  public ducats = 100;
  public influence = 38;
  public treatyDiscount = 0;

  public cities: Record<CityId, CityState> = createInitialCities();
  public routes: RouteState[] = createInitialRoutes();
  public packets: PamphletPacket[] = [];
  public logs: LogEntry[] = [];

  public selectedCity: CityId = 'wittenberg';
  public selectedTool: ToolId = 'press';

  public activeEvent: HistoricalEvent | null = null;
  public victory = false;
  public endReason = '';

  private eventsQueue: HistoricalEvent[] = [];
  private firedEventIds = new Set<string>();
  private nextPacketId = 1;
  private packetEmitTimer = 0;
  private economyTimer = 0;
  private embargoCycleTimer = 14;
  private ambientTitleTimer = 0;
  private rngState = 151701;

  constructor() {
    super();
    this.reset('title');
  }

  private nextRand(): number {
    this.rngState = (this.rngState * 1664525 + 1013904223) >>> 0;
    return this.rngState / 0xffffffff;
  }

  public reset(targetScreen: ScreenMode = 'playing'): void {
    this.screen = targetScreen;
    this.year = START_YEAR;
    this.paused = false;
    this.speed = 1;
    this.ink = 42;
    this.ducats = 100;
    this.influence = 38;
    this.treatyDiscount = 0;
    this.cities = createInitialCities();
    this.routes = createInitialRoutes();
    this.packets = [];
    this.logs = [
      {
        year: 1517,
        text: 'Presses in Wittenberg and Mainz hum as vernacular broadsheets enter Central Europe.',
        kind: 'info',
      },
    ];
    this.selectedCity = 'wittenberg';
    this.selectedTool = 'press';
    this.activeEvent = null;
    this.victory = false;
    this.endReason = '';
    this.eventsQueue = createHistoricalEvents();
    this.firedEventIds.clear();
    this.packetEmitTimer = 0.6;
    this.economyTimer = 0;
    this.embargoCycleTimer = 15;
    this.ambientTitleTimer = 0;
    this.rngState = 151701;

    // Spawn 2 initial pamphlets so the live atlas immediately looks alive
    this.spawnPacket('wittenberg', 'nuremberg', 'reformed', 4, false);
    this.spawnPacket('mainz', 'strasbourg', 'catholic', 3, false);

    this.emit('stateChanged');
  }

  public startGame(): void {
    if (this.screen !== 'playing') {
      this.reset('playing');
    }
  }

  public setPaused(p: boolean): void {
    this.paused = p;
    this.emit('stateChanged');
  }

  public setSpeed(s: 1 | 2): void {
    this.speed = s;
    this.paused = false;
    this.emit('stateChanged');
  }

  public selectCity(cityId: CityId): void {
    if (!this.cities[cityId]) return;
    this.selectedCity = cityId;
    this.emit('stateChanged');
  }

  public selectTool(tool: ToolId): void {
    this.selectedTool = tool;
    this.emit('stateChanged');
  }

  public getEffectiveCost(tool: ToolId): { ink: number; ducats: number; influence: number } {
    const def = TOOLS.find((t) => t.id === tool);
    if (!def) return { ink: 0, ducats: 0, influence: 0 };
    const influence =
      tool === 'treaty' ? Math.max(8, def.cost.influence - this.treatyDiscount) : def.cost.influence;
    return { ink: def.cost.ink, ducats: def.cost.ducats, influence };
  }

  public canAfford(tool: ToolId): boolean {
    const cost = this.getEffectiveCost(tool);
    return this.ink >= cost.ink && this.ducats >= cost.ducats && this.influence >= cost.influence;
  }

  public addLog(text: string, kind: 'info' | 'alert' | 'treaty' = 'info'): void {
    this.logs.unshift({ year: Math.floor(this.year), text, kind });
    if (this.logs.length > 18) this.logs.pop();
  }

  public applyTool(tool: ToolId, cityId: CityId): boolean {
    if (this.screen !== 'playing' || this.activeEvent) return false;
    const city = this.cities[cityId];
    if (!city) return false;
    this.selectedCity = cityId;

    if (tool === 'select') {
      this.emit('stateChanged');
      return true;
    }

    const cost = this.getEffectiveCost(tool);
    if (!this.canAfford(tool)) {
      this.emit('feedback', {
        cityId,
        text: 'Need more resources',
        color: '#9e2a2b',
        sfx: 'ui_click',
      });
      this.emit('stateChanged');
      return false;
    }

    if (tool === 'press') {
      if (city.hasPress) {
        this.emit('feedback', { cityId, text: 'Press already active', color: '#7d5a38', sfx: 'ui_click' });
        return false;
      }
      this.spend(cost);
      city.hasPress = true;
      city.literacy = Math.min(100, city.literacy + 10);
      this.addLog(`Printing Press established in ${city.name}.`, 'info');
      this.emit('feedback', { cityId, text: '+Printing Press', color: '#1f5c6b', sfx: 'press_thump' });
      this.emitPamphletsFrom(city, false);
    } else if (tool === 'translation') {
      if (city.translationLevel >= 2) {
        this.emit('feedback', { cityId, text: 'Max translation tier', color: '#7d5a38', sfx: 'ui_click' });
        return false;
      }
      this.spend(cost);
      city.translationLevel += 1;
      city.literacy = Math.min(100, city.literacy + 20);
      if (!city.treatySigned) {
        city.reformedPct = Math.min(96, city.reformedPct + 12);
      }
      this.addLog(`Vernacular translation funded in ${city.name} (Literacy ${Math.round(city.literacy)}%).`, 'info');
      this.emit('feedback', { cityId, text: '+Vernacular Edition', color: '#2b7b8e', sfx: 'paper_rustle' });
      this.emitPamphletsFrom(city, false);
    } else if (tool === 'disputation') {
      if (city.disputationCooldown > 0) {
        this.emit('feedback', { cityId, text: 'Debate cooling down', color: '#7d5a38', sfx: 'ui_click' });
        return false;
      }
      this.spend(cost);
      city.hasUniversity = true;
      city.disputationCooldown = 7;
      city.literacy = Math.min(100, city.literacy + 8);
      this.influence += 22;
      if (!city.treatySigned) {
        // Disputation reinforces the stronger local scholarly current
        const delta = city.reformedPct >= 45 ? 10 : -8;
        city.reformedPct = Math.max(5, Math.min(95, city.reformedPct + delta));
      }
      this.addLog(`University Disputation in ${city.name} earns +22 Influence.`, 'info');
      this.emit('feedback', { cityId, text: '+22 Influence', color: '#2c6e49', sfx: 'debate_chime' });
    } else if (tool === 'underground') {
      const affectedRoutes = this.routes.filter((r) => (r.from === cityId || r.to === cityId) && r.embargoed);
      if (city.hasUnderground && !city.embargoed && affectedRoutes.length === 0) {
        this.emit('feedback', { cityId, text: 'Covert press already active', color: '#7d5a38', sfx: 'ui_click' });
        return false;
      }
      this.spend(cost);
      city.hasUnderground = true;
      const brokeEmbargo = city.embargoed || affectedRoutes.length > 0;
      city.embargoed = false;
      city.embargoTimer = 0;
      affectedRoutes.forEach((r) => {
        r.embargoed = false;
        r.embargoTimer = 0;
      });
      city.stability = Math.max(15, city.stability - 4);
      this.addLog(
        brokeEmbargo
          ? `Underground press in ${city.name} breaks the Royal Embargo!`
          : `Underground press & townspeople mobilized in ${city.name}.`,
        'info'
      );
      this.emit('feedback', {
        cityId,
        text: brokeEmbargo ? 'Embargo Broken!' : '+Underground Press',
        color: '#2b7b8e',
        sfx: 'ink_stamp',
      });
      this.emitPamphletsFrom(city, true);
    } else if (tool === 'college') {
      if (city.hasCollege && city.stability >= 95) {
        this.emit('feedback', { cityId, text: 'College already fortified', color: '#7d5a38', sfx: 'ui_click' });
        return false;
      }
      this.spend(cost);
      city.hasCollege = true;
      city.stability = Math.min(100, city.stability + 15);
      if (!city.treatySigned) {
        city.reformedPct = Math.max(6, city.reformedPct - 20);
      }
      this.addLog(`Counter-Reformation College & Edict stabilizes ${city.name}.`, 'treaty');
      this.emit('feedback', { cityId, text: '+College & Stability', color: '#9e2a2b', sfx: 'ink_stamp' });
    } else if (tool === 'treaty') {
      if (city.treatySigned) {
        this.emit('feedback', { cityId, text: 'Treaty already sealed', color: '#2c6e49', sfx: 'ui_click' });
        return false;
      }
      this.spend(cost);
      city.treatySigned = true;
      city.treatyCreed = city.reformedPct >= 50 ? 'reformed' : 'catholic';
      city.reformedPct = city.treatyCreed === 'reformed' ? Math.max(72, city.reformedPct) : Math.min(28, city.reformedPct);
      city.stability = Math.min(100, city.stability + 20);
      city.embargoed = false;
      city.embargoTimer = 0;
      this.routes.forEach((r) => {
        if (r.from === cityId || r.to === cityId) {
          r.embargoed = false;
          r.embargoTimer = 0;
        }
      });
      this.addLog(
        `Peace of Augsburg treaty sealed in ${city.name} (${city.treatyCreed === 'reformed' ? 'Reformed' : 'Catholic'} settlement).`,
        'treaty'
      );
      this.emit('feedback', { cityId, text: 'Treaty Sealed!', color: '#2c6e49', sfx: 'treaty_seal' });
    }

    this.checkEndConditions();
    this.emit('stateChanged');
    return true;
  }

  private spend(cost: { ink: number; ducats: number; influence: number }): void {
    this.ink = Math.max(0, this.ink - cost.ink);
    this.ducats = Math.max(0, this.ducats - cost.ducats);
    this.influence = Math.max(0, this.influence - cost.influence);
  }

  public chooseEvent(choiceIndex: number): void {
    if (!this.activeEvent) return;
    const choice = this.activeEvent.choices[choiceIndex];
    if (!choice) return;

    const ctx: SimulationContext = {
      cities: this.cities,
      routes: this.routes,
      ink: this.ink,
      ducats: this.ducats,
      influence: this.influence,
      addLog: (text, kind) => this.addLog(text, kind),
      imposeEmbargo: (preferredCity) => this.imposeEmbargo(preferredCity),
      clearAllEmbargoes: () => this.clearAllEmbargoes(),
      setTreatyDiscount: (amount) => {
        this.treatyDiscount = Math.max(this.treatyDiscount, amount);
      },
    };

    choice.apply(ctx);
    this.ink = ctx.ink;
    this.ducats = ctx.ducats;
    this.influence = ctx.influence;
    this.activeEvent = null;
    this.checkEndConditions();
    this.emit('stateChanged');
  }

  public step(dtSeconds: number): void {
    const clampedDt = Math.max(0, Math.min(dtSeconds, 0.25));

    // Keep subtle pamphlets drifting on the title screen so the live map feels alive
    if (this.screen === 'title') {
      this.updatePackets(clampedDt * 0.65, false);
      this.ambientTitleTimer += clampedDt;
      if (this.ambientTitleTimer >= 2.2) {
        this.ambientTitleTimer = 0;
        const route = this.routes[Math.floor(this.nextRand() * this.routes.length)];
        if (route) {
          const forward = this.nextRand() > 0.5;
          this.spawnPacket(
            forward ? route.from : route.to,
            forward ? route.to : route.from,
            this.nextRand() > 0.45 ? 'reformed' : 'catholic',
            0,
            false
          );
        }
      }
      return;
    }

    if (this.screen !== 'playing' || this.paused || this.activeEvent) return;

    const dt = clampedDt * this.speed;

    // Advance historical calendar: ~0.26 years per second at 1x (~146s for 1517->1555)
    this.year = Math.min(END_YEAR, this.year + dt * 0.26);

    // Cooldowns & embargo timers
    Object.values(this.cities).forEach((city) => {
      if (city.disputationCooldown > 0) {
        city.disputationCooldown = Math.max(0, city.disputationCooldown - dt);
      }
      if (city.embargoed) {
        city.embargoTimer -= dt;
        city.stability = Math.max(5, city.stability - dt * 0.7);
        if (city.embargoTimer <= 0) {
          city.embargoed = false;
        }
      }
      // Contested cities (32..68%) without a treaty experience gradual political friction
      if (!city.treatySigned && city.reformedPct >= 32 && city.reformedPct <= 68) {
        city.stability = Math.max(10, city.stability - dt * 0.32);
      } else if (city.treatySigned || city.hasCollege) {
        city.stability = Math.min(100, city.stability + dt * 0.25);
      }
    });

    this.routes.forEach((route) => {
      if (route.embargoed) {
        route.embargoTimer -= dt;
        if (route.embargoTimer <= 0) {
          route.embargoed = false;
        }
      }
    });

    // Resource income tick every 1.6s
    this.economyTimer += dt;
    if (this.economyTimer >= 1.6) {
      this.economyTimer -= 1.6;
      const cityList = Object.values(this.cities);
      const pressCount = cityList.filter((c) => c.hasPress && !c.embargoed).length;
      const covertCount = cityList.filter((c) => c.hasUnderground).length;
      const uniCount = cityList.filter((c) => c.hasUniversity).length;
      const collegeCount = cityList.filter((c) => c.hasCollege).length;
      const treatyCount = cityList.filter((c) => c.treatySigned).length;
      const openRoutes = this.routes.filter((r) => !r.embargoed).length;

      this.ink = Math.min(250, this.ink + 2 + pressCount * 2.5 + covertCount * 1.5);
      this.ducats = Math.min(400, this.ducats + 3 + Math.round(openRoutes * 0.55) + treatyCount * 1.2);
      this.influence = Math.min(200, this.influence + 1 + uniCount * 0.65 + collegeCount * 0.65 + treatyCount * 0.8);
    }

    // Pamphlet emission tick every 2.4s
    this.packetEmitTimer += dt;
    if (this.packetEmitTimer >= 2.4) {
      this.packetEmitTimer -= 2.4;
      Object.values(this.cities).forEach((city) => {
        if (city.hasPress && !city.embargoed) {
          this.emitPamphletsFrom(city, false);
        } else if (city.hasUnderground) {
          this.emitPamphletsFrom(city, true);
        }
      });
    }

    // Update traveling pamphlets
    this.updatePackets(dt, true);

    // Periodic rival Royal Embargoes
    this.embargoCycleTimer -= dt;
    if (this.embargoCycleTimer <= 0) {
      this.embargoCycleTimer = 17 + this.nextRand() * 7;
      this.imposeEmbargo();
    }

    // Trigger historical milestone decision events
    for (const ev of this.eventsQueue) {
      if (!this.firedEventIds.has(ev.id) && this.year >= ev.year) {
        this.firedEventIds.add(ev.id);
        this.activeEvent = ev;
        this.emit('eventTriggered', ev);
        this.emit('stateChanged');
        return;
      }
    }

    this.checkEndConditions();
    this.emit('stateChanged');
  }

  private emitPamphletsFrom(city: CityState, clandestine: boolean): void {
    const connected = this.routes.filter((r) => r.from === city.id || r.to === city.id);
    if (connected.length === 0) return;

    // Emit along 1-2 routes per pulse to keep map readable
    const open = connected.filter((r) => clandestine || !r.embargoed);
    if (open.length === 0) return;

    const chosen = open[Math.floor(this.nextRand() * open.length)];
    const targetId = chosen.from === city.id ? chosen.to : chosen.from;
    const creed: 'catholic' | 'reformed' = city.reformedPct >= 50 ? 'reformed' : 'catholic';
    const strength = 3.2 + city.translationLevel * 2.2 + city.literacy * 0.035;
    this.spawnPacket(city.id, targetId, creed, strength, clandestine);
  }

  private spawnPacket(
    from: CityId,
    to: CityId,
    creed: 'catholic' | 'reformed',
    strength: number,
    clandestine: boolean
  ): void {
    if (this.packets.length > 26) return;
    this.packets.push({
      id: this.nextPacketId++,
      from,
      to,
      progress: 0,
      speed: clandestine ? 0.34 : 0.28 + this.nextRand() * 0.08,
      creed,
      strength,
      clandestine,
    });
  }

  private updatePackets(dt: number, applyImpact: boolean): void {
    for (let i = this.packets.length - 1; i >= 0; i--) {
      const p = this.packets[i];
      p.progress += p.speed * dt;
      if (p.progress >= 1) {
        this.packets.splice(i, 1);
        if (applyImpact && p.strength > 0) {
          const target = this.cities[p.to];
          if (target && !target.treatySigned) {
            const resistance = target.hasCollege && p.creed === 'reformed' ? 0.5 : 1;
            const delta = p.strength * resistance * (p.creed === 'reformed' ? 1 : -1);
            target.reformedPct = Math.max(4, Math.min(96, target.reformedPct + delta));
            target.literacy = Math.min(100, target.literacy + 0.8);
            this.emit('packetArrived', target.id, p.creed);
          }
        }
      }
    }
  }

  public imposeEmbargo(preferredCity?: CityId): void {
    const activeEmbargoCount =
      Object.values(this.cities).filter((c) => c.embargoed).length +
      this.routes.filter((r) => r.embargoed).length;
    if (activeEmbargoCount >= 3) return;

    if (preferredCity && this.cities[preferredCity] && !this.cities[preferredCity].treatySigned) {
      const c = this.cities[preferredCity];
      c.embargoed = true;
      c.embargoTimer = 26;
      this.addLog(`Royal Embargo seals presses in ${c.name}! Use Underground Press or Treaty.`, 'alert');
      this.emit('embargoTriggered', c.name);
      return;
    }

    // Prefer embargoing an active press city without a treaty or a busy route
    const pressTargets = Object.values(this.cities).filter(
      (c) => c.hasPress && !c.treatySigned && !c.embargoed && !c.hasUnderground
    );
    if (pressTargets.length > 0 && this.nextRand() < 0.6) {
      const c = pressTargets[Math.floor(this.nextRand() * pressTargets.length)];
      c.embargoed = true;
      c.embargoTimer = 24;
      this.addLog(`Rival ruler imposes Royal Embargo on ${c.name}!`, 'alert');
      this.emit('embargoTriggered', c.name);
      return;
    }

    const openRoutes = this.routes.filter(
      (r) => !r.embargoed && !(this.cities[r.from].treatySigned && this.cities[r.to].treatySigned)
    );
    if (openRoutes.length > 0) {
      const route = openRoutes[Math.floor(this.nextRand() * openRoutes.length)];
      route.embargoed = true;
      route.embargoTimer = 24;
      this.addLog(`Royal Embargo blocks the ${route.name}!`, 'alert');
      this.emit('embargoTriggered', route.name);
    }
  }

  public clearAllEmbargoes(): void {
    Object.values(this.cities).forEach((c) => {
      c.embargoed = false;
      c.embargoTimer = 0;
    });
    this.routes.forEach((r) => {
      r.embargoed = false;
      r.embargoTimer = 0;
    });
  }

  private checkEndConditions(): void {
    if (this.screen !== 'playing') return;
    const snap = this.getSnapshot();

    if (snap.stability <= 0) {
      this.screen = 'gameover';
      this.victory = false;
      this.endReason =
        'Political stability collapsed into continental unrest before a lasting settlement could be negotiated.';
      this.emit('stateChanged');
      return;
    }

    // Early triumph if 7+ treaties sealed & 4+ presses active with healthy stability
    if (snap.treatiesSigned >= 7 && snap.activePresses >= TARGET_PRESSES && snap.stability >= 45) {
      this.screen = 'gameover';
      this.victory = true;
      this.endReason =
        'Your print network and diplomacy forged an early Peace of Augsburg across Central Europe, balancing confessional diversity with lasting order!';
      this.emit('stateChanged');
      return;
    }

    if (this.year >= END_YEAR) {
      this.screen = 'gameover';
      if (snap.treatiesSigned >= TARGET_TREATIES && snap.activePresses >= TARGET_PRESSES && snap.stability > 20) {
        this.victory = true;
        this.endReason =
          'By 1555, the Peace of Augsburg (Cuius regio, eius religio) stabilized Central Europe while your vernacular print network reshaped literacy and political borders.';
      } else {
        this.victory = false;
        this.endReason =
          'The year 1555 arrived before enough regional Peace Treaties (5+) and Print Hubs (4+) were secured to stabilize Central Europe.';
      }
      this.emit('stateChanged');
    }
  }

  public getSnapshot(): AtlasSnapshot {
    const list = Object.values(this.cities);
    const avgReformed = list.reduce((acc, c) => acc + c.reformedPct, 0) / list.length;
    const avgStability = list.reduce((acc, c) => acc + c.stability, 0) / list.length;
    const treatiesSigned = list.filter((c) => c.treatySigned).length;
    const activePresses = list.filter((c) => c.hasPress || c.hasUnderground).length;
    const reformedPct = Math.round(avgReformed);
    const catholicPct = 100 - reformedPct;
    const stability = Math.round(avgStability);
    const score = treatiesSigned * 250 + activePresses * 120 + stability * 5 + Math.round(this.year - START_YEAR) * 10;

    return {
      screen: this.screen,
      year: Math.floor(this.year),
      paused: this.paused,
      speed: this.speed,
      ink: Math.floor(this.ink),
      ducats: Math.floor(this.ducats),
      influence: Math.floor(this.influence),
      catholicPct,
      reformedPct,
      stability,
      treatiesSigned,
      targetTreaties: TARGET_TREATIES,
      activePresses,
      targetPresses: TARGET_PRESSES,
      selectedCity: this.selectedCity,
      selectedTool: this.selectedTool,
      activeEvent: this.activeEvent,
      victory: this.victory,
      endReason: this.endReason,
      score,
      lives: Math.max(0, Math.ceil(stability / 20)),
      player: { city: this.selectedCity, tool: this.selectedTool },
    };
  }
}
