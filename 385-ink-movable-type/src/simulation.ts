import EventEmitter from 'eventemitter3';
import {
  createInitialState,
  DOOR_X,
  STATIONS,
  SUPPLY_OFFERS,
  UPGRADE_COSTS,
  WORLD_WIDTH,
} from './config';
import { EditionType, StationId, SupplyType, WorkshopState } from './types';

export interface FloatingTextEvent {
  x: number;
  y: number;
  text: string;
  color: string;
}

export class WorkshopSim extends EventEmitter {
  public state: WorkshopState;
  private nextWaveId = 1;
  private moveInput = 0; // -1, 0, 1
  private paused = false;

  constructor() {
    super();
    this.state = createInitialState();
  }

  public reset(startImmediately = false): void {
    this.state = createInitialState();
    this.nextWaveId = 1;
    this.moveInput = 0;
    this.paused = false;
    if (startImmediately) {
      this.state.screen = 'playing';
    }
    this.emit('screenChange', this.state.screen);
    this.emit('stateChange', this.state);
  }

  public startGame(): void {
    if (this.state.screen === 'playing') return;
    this.state.screen = 'playing';
    this.paused = false;
    this.emit('screenChange', this.state.screen);
    this.emit('stateChange', this.state);
  }

  public setPaused(p: boolean): void {
    this.paused = p;
  }

  public setMoveInput(dir: number): void {
    this.moveInput = Math.max(-1, Math.min(1, dir));
    if (dir !== 0) {
      this.state.player.targetX = null;
    }
  }

  public walkToStation(stationId: StationId): void {
    const st = STATIONS.find((s) => s.id === stationId);
    if (!st) return;
    this.state.player.targetX = st.worldX;
    this.emit('sfx', 'click');
  }

  public walkToX(worldX: number): void {
    this.state.player.targetX = Math.max(150, Math.min(WORLD_WIDTH - 120, worldX));
  }

  public toggleMap(force?: boolean): void {
    const next = force !== undefined ? force : !this.state.mapOpen;
    this.state.mapOpen = next;
    if (next && this.state.tutorialStep === 3) {
      this.state.tutorialStep = 4;
    }
    this.emit('sfx', 'parchment');
    this.emit('stateChange', this.state);
  }

  public setEdition(edition: EditionType): void {
    this.state.selectedEdition = edition;
    this.emit('sfx', 'click');
    this.emit('stateChange', this.state);
  }

  public castSorts(): boolean {
    const s = this.state;
    if (s.screen !== 'playing') return false;
    if (s.metal < 8) {
      this.emitFloat(STATIONS[0].worldX, 370, 'Need 8 Metal! Send Apprentice.', '#b6322a');
      return false;
    }
    s.metal -= 8;
    const gained = 12 + s.upgrades.castingMold * 4;
    s.sorts += gained;
    s.efficiency = Number((s.efficiency + 0.14 + s.upgrades.castingMold * 0.05).toFixed(2));
    this.recalcBookCost();
    s.player.workTimer = 0.6;
    if (s.tutorialStep === 0) s.tutorialStep = 1;
    this.emit('sfx', 'sizzle');
    this.emitFloat(STATIONS[0].worldX, 365, `+${gained} Lead Sorts`, '#e9b244');
    this.emit('vfx', { type: 'foundry', x: STATIONS[0].worldX });
    this.emit('stateChange', s);
    return true;
  }

  public lockFrame(edition?: EditionType): boolean {
    const s = this.state;
    if (s.screen !== 'playing') return false;
    const ed = edition ?? s.selectedEdition;
    s.selectedEdition = ed;

    if (ed === 'vernacular' && s.hiddenBlocks) {
      if (s.inspector.active) {
        this.emitFloat(STATIONS[1].worldX, 365, 'Blocks hidden from Inspector!', '#b6322a');
        return false;
      }
      s.hiddenBlocks = false;
    }
    if (s.sorts < 10) {
      this.emitFloat(STATIONS[1].worldX, 365, 'Need 10 Sorts! Cast at Foundry.', '#b6322a');
      return false;
    }
    s.sorts -= 10;
    s.lockedFrame = ed;
    s.frameDurability = 4 + s.upgrades.oakScrew * 2;
    s.player.workTimer = 0.55;
    if (s.tutorialStep === 1) s.tutorialStep = 2;
    this.emit('sfx', 'clink');
    this.emitFloat(
      STATIONS[1].worldX,
      365,
      ed === 'latin' ? 'Locked Latin Folio Frame' : 'Locked Vernacular Frame',
      ed === 'latin' ? '#d4a346' : '#58b86a'
    );
    this.emit('stateChange', s);
    return true;
  }

  public startPressPull(): void {
    const s = this.state;
    if (s.screen !== 'playing') return;
    if (s.pressPull.cooldown > 0) return;
    if (!s.lockedFrame || s.frameDurability <= 0) {
      this.emitFloat(STATIONS[2].worldX, 340, 'Lock a Type Frame first!', '#b6322a');
      return;
    }
    const paperCost = 4;
    const inkCost = Math.max(1, 3 - Math.floor(s.upgrades.oilInk / 2));
    if (s.paper < paperCost || s.ink < inkCost) {
      this.emitFloat(STATIONS[2].worldX, 340, 'Low Paper/Ink! Send Apprentice.', '#b6322a');
      return;
    }
    s.pressPull.holding = true;
    s.pressPull.charge = 0;
    this.emit('stateChange', s);
  }

  public releasePressPull(forceSweetSpot = false): boolean {
    const s = this.state;
    if (!s.pressPull.holding && !forceSweetSpot) return false;
    const charge = forceSweetSpot ? 0.78 : s.pressPull.charge;
    s.pressPull.holding = false;
    s.pressPull.charge = 0;

    if (!s.lockedFrame || s.frameDurability <= 0) return false;
    const paperCost = 4;
    const inkCost = Math.max(1, 3 - Math.floor(s.upgrades.oilInk / 2));
    if (s.paper < paperCost || s.ink < inkCost) return false;

    s.paper -= paperCost;
    s.ink -= inkCost;
    s.frameDurability -= 1;
    s.pressPull.cooldown = 0.45;
    s.player.workTimer = 0.6;

    let mult = 1.0;
    let qualityLabel = 'Stamped!';
    if (charge >= 0.65 && charge <= 0.89) {
      mult = 1.5;
      s.pressPull.lastQuality = 'perfect';
      qualityLabel = 'Crisp Master Pull!';
    } else if (charge > 0.89) {
      mult = 0.85;
      s.pressPull.lastQuality = 'over';
      qualityLabel = 'Heavy Ink Blot';
    } else {
      mult = 1.0;
      s.pressPull.lastQuality = 'good';
      qualityLabel = 'Clean Impression';
    }

    const baseBooks = 6 + s.upgrades.oakScrew * 3 + s.upgrades.oilInk * 2;
    const produced = Math.max(4, Math.round(baseBooks * mult));
    s.booksPrinted += produced;

    const edition = s.lockedFrame;
    if (edition === 'latin') {
      s.latinPrinted += produced;
      const coinGain = Math.round((40 + s.efficiency * 4.5) * mult);
      s.florins += coinGain;
      s.suspicion = Math.max(0, s.suspicion - 6);
      this.emitFloat(STATIONS[2].worldX, 325, `${qualityLabel} +${produced} Latin (+${coinGain} fl.)`, '#f2c85b');
      this.emit('sfx', 'coin');
    } else {
      s.vernacularPrinted += produced;
      const coinGain = Math.round((16 + s.efficiency * 2.5) * mult);
      s.florins += coinGain;
      s.suspicion = Math.min(100, s.suspicion + 14);
      this.emitFloat(STATIONS[2].worldX, 325, `${qualityLabel} +${produced} Vernacular (+${coinGain} fl.)`, '#7ce08f');
    }

    s.efficiency = Number((s.efficiency + 0.12).toFixed(2));
    this.recalcBookCost();

    // Launch literacy & idea waves outward from Mainz
    const wavePower = edition === 'vernacular'
      ? (6.5 + s.efficiency * 0.9) * mult
      : (2.6 + s.efficiency * 0.35) * mult;
    this.spawnWavesFrom('mainz', edition, wavePower, 0);

    // Mainz itself gains immediate local literacy
    const mainz = s.cities.find((c) => c.id === 'mainz');
    if (mainz) {
      mainz.literacy = Math.min(100, mainz.literacy + wavePower * 0.65);
    }
    this.recalcEuropeLiteracy();

    if (s.frameDurability <= 0) {
      s.lockedFrame = null;
    }

    if (s.tutorialStep === 2) s.tutorialStep = 3;

    this.emit('sfx', 'press');
    this.emit('vfx', { type: 'press', x: STATIONS[2].worldX });
    this.emit('stateChange', s);
    return true;
  }

  public buyUpgrade(key: keyof typeof UPGRADE_COSTS): boolean {
    const s = this.state;
    const level = s.upgrades[key];
    const costs = UPGRADE_COSTS[key];
    if (level >= costs.length) return false;
    const cost = costs[level];
    if (s.florins < cost) {
      this.emitFloat(s.player.x, 360, `Need ${cost} Florins`, '#b6322a');
      return false;
    }
    s.florins -= cost;
    s.upgrades[key] = level + 1;
    s.efficiency = Number((s.efficiency + 0.85).toFixed(2));
    this.recalcBookCost();
    this.emit('sfx', 'coin');
    const names = {
      castingMold: 'Precision Hand-Mold',
      oilInk: 'Linseed Oil Ink',
      oakScrew: 'Reinforced Oak Screw',
    };
    this.emitFloat(s.player.x, 345, `Upgraded ${names[key]} Lv.${level + 1}!`, '#f2c85b');
    this.emit('stateChange', s);
    return true;
  }

  public dispatchApprentice(supply: SupplyType): boolean {
    const s = this.state;
    if (s.screen !== 'playing') return false;
    if (s.apprentice.status !== 'idle') {
      this.emitFloat(STATIONS[3].worldX, 375, 'Apprentice is on an errand!', '#d4a346');
      return false;
    }
    const offer = SUPPLY_OFFERS[supply];
    if (s.florins < offer.cost) {
      this.emitFloat(STATIONS[3].worldX, 375, `Need ${offer.cost} Florins!`, '#b6322a');
      return false;
    }
    s.florins -= offer.cost;
    s.apprentice.status = 'departing';
    s.apprentice.order = supply;
    s.apprentice.timer = 0;
    s.apprentice.facing = -1;
    this.emit('sfx', 'coin');
    this.emitFloat(STATIONS[3].worldX, 370, `Sent for ${offer.label}`, '#f3e4c3');
    this.emit('stateChange', s);
    return true;
  }

  public mixInLatin(): boolean {
    const s = this.state;
    if (s.screen !== 'playing') return false;
    if (s.suspicion <= 0) {
      this.emitFloat(STATIONS[4].worldX, 365, 'Suspicion is already 0%!', '#7ce08f');
      return false;
    }
    const freeWithLatin = s.latinPrinted >= 6;
    if (!freeWithLatin && s.florins < 10) {
      this.emitFloat(STATIONS[4].worldX, 365, 'Need 10 fl. or Latin folios!', '#b6322a');
      return false;
    }
    if (!freeWithLatin) s.florins -= 10;
    s.suspicion = Math.max(0, s.suspicion - 38);
    s.player.workTimer = 0.5;
    this.emit('sfx', 'parchment');
    this.emitFloat(STATIONS[4].worldX, 360, 'Mixed tracts into Latin stacks! (-38% Suspicion)', '#7ce08f');
    this.emit('stateChange', s);
    return true;
  }

  public toggleHideBlocks(): boolean {
    const s = this.state;
    if (s.screen !== 'playing') return false;
    s.hiddenBlocks = !s.hiddenBlocks;
    s.player.workTimer = 0.45;
    if (s.hiddenBlocks) {
      s.suspicion = Math.max(0, s.suspicion - 48);
      if (s.lockedFrame === 'vernacular') {
        s.lockedFrame = null;
        s.frameDurability = 0;
      }
      this.emit('sfx', 'clink');
      this.emitFloat(STATIONS[4].worldX, 360, 'Type blocks hidden in drawer! (-48%)', '#7ce08f');
    } else {
      this.emit('sfx', 'clink');
      this.emitFloat(STATIONS[4].worldX, 360, 'Type blocks restored to desk', '#e9b244');
    }
    this.emit('stateChange', s);
    return true;
  }

  public step(dt: number): void {
    if (this.paused || this.state.screen !== 'playing') return;
    const s = this.state;
    const clampedDt = Math.min(dt, 0.1);

    // Calendar weeks advance (1 week per 8 seconds — weeks instead of decades!)
    s.weekTimer += clampedDt;
    if (s.weekTimer >= 8) {
      s.weekTimer -= 8;
      s.week += 1;
      // Passive decay of suspicion slightly each week if quiet
      if (s.suspicion > 0 && !s.inspector.active) {
        s.suspicion = Math.max(0, s.suspicion - 2);
      }
    }

    // Player movement
    const speed = 290;
    if (s.player.workTimer > 0) {
      s.player.workTimer = Math.max(0, s.player.workTimer - clampedDt);
    }

    let moved = false;
    if (this.moveInput !== 0) {
      s.player.x = Math.max(150, Math.min(WORLD_WIDTH - 120, s.player.x + this.moveInput * speed * clampedDt));
      s.player.facing = this.moveInput > 0 ? 1 : -1;
      moved = true;
    } else if (s.player.targetX !== null) {
      const dx = s.player.targetX - s.player.x;
      if (Math.abs(dx) <= 10) {
        s.player.x = s.player.targetX;
        s.player.targetX = null;
      } else {
        const dir = dx > 0 ? 1 : -1;
        s.player.x += dir * speed * clampedDt;
        s.player.facing = dir;
        moved = true;
      }
    }
    s.player.moving = moved;

    // Determine active station (closest station)
    let closest = STATIONS[0];
    let bestDist = Infinity;
    for (const st of STATIONS) {
      const d = Math.abs(s.player.x - st.worldX);
      if (d < bestDist) {
        bestDist = d;
        closest = st;
      }
    }
    if (s.player.activeStation !== closest.id) {
      s.player.activeStation = closest.id;
    }

    // Press pull gauge
    if (s.pressPull.cooldown > 0) {
      s.pressPull.cooldown = Math.max(0, s.pressPull.cooldown - clampedDt);
    }
    if (s.pressPull.holding) {
      s.pressPull.charge = Math.min(1, s.pressPull.charge + clampedDt * 0.92);
      if (s.pressPull.charge >= 1) {
        this.releasePressPull(false);
      }
    }

    // Apprentice errand state machine
    this.updateApprentice(clampedDt);

    // Church Inspector state machine
    this.updateInspector(clampedDt);

    // European Diffusion Waves
    this.updateWaves(clampedDt);

    this.emit('stateChange', s);
  }

  private updateApprentice(dt: number): void {
    const a = this.state.apprentice;
    const benchX = STATIONS[3].worldX - 75;
    const walkSpeed = 240;

    if (a.status === 'departing') {
      a.facing = -1;
      a.x -= walkSpeed * dt;
      if (a.x <= DOOR_X) {
        a.x = DOOR_X;
        a.status = 'away';
        a.timer = a.duration;
      }
    } else if (a.status === 'away') {
      a.timer -= dt;
      if (a.timer <= 0) {
        a.status = 'returning';
        a.facing = 1;
      }
    } else if (a.status === 'returning') {
      a.facing = 1;
      a.x += walkSpeed * dt;
      if (a.x >= benchX) {
        a.x = benchX;
        a.status = 'idle';
        if (a.order) {
          const offer = SUPPLY_OFFERS[a.order];
          this.state[a.order] += offer.amount;
          this.emit('sfx', 'parchment');
          this.emitFloat(STATIONS[3].worldX, 365, `+${offer.amount} ${offer.label} delivered!`, '#7ce08f');
          a.order = null;
        }
      }
    }
  }

  private updateInspector(dt: number): void {
    const s = this.state;
    const insp = s.inspector;
    const inspectX = STATIONS[1].worldX + 95;
    const walkSpeed = 145;

    if (!insp.active) {
      // Only trigger after the player has printed at least once
      if (s.booksPrinted > 0) {
        const rate = 1 + (s.suspicion / 60);
        insp.cooldown -= dt * rate;
        if (insp.cooldown <= 0) {
          insp.active = true;
          insp.phase = 'entering';
          insp.x = DOOR_X;
          insp.facing = 1;
          insp.fineApplied = false;
          this.emit('sfx', 'bell');
          this.emit('inspectorEvent', {
            type: 'arriving',
            message: 'Church Inspector approaching! Hide vernacular type or mix stacks at Book Stacks!',
          });
        }
      }
      return;
    }

    if (insp.phase === 'entering') {
      insp.x += walkSpeed * dt;
      if (insp.x >= inspectX) {
        insp.x = inspectX;
        insp.phase = 'inspecting';
        insp.timer = 11.5;
      }
    } else if (insp.phase === 'inspecting') {
      insp.timer -= dt;
      if (insp.timer <= 0) {
        // Resolve inspection
        if (!insp.fineApplied) {
          insp.fineApplied = true;
          if (s.suspicion >= 45 && !s.hiddenBlocks) {
            const fine = Math.min(s.florins, 30);
            s.florins -= fine;
            s.suspicion = Math.max(10, s.suspicion - 35);
            if (s.lockedFrame === 'vernacular') {
              s.lockedFrame = null;
              s.frameDurability = 0;
            }
            this.emit('sfx', 'bell');
            this.emit('inspectorEvent', {
              type: 'fined',
              message: `Inspector fined you ${fine} Florins for unlicensed vernacular pamphlets!`,
            });
            this.emitFloat(inspectX, 340, `Fined -${fine} fl.!`, '#e05248');
          } else {
            const bonus = s.lockedFrame === 'latin' ? 20 : 0;
            if (bonus > 0) {
              s.florins += bonus;
              this.emit('sfx', 'coin');
            }
            this.emit('inspectorEvent', {
              type: 'cleared',
              message: bonus > 0
                ? 'Inspector praised your Latin liturgy folios! (+20 fl. Abbey Patronage)'
                : 'Inspector found nothing amiss and departed peacefully.',
            });
            this.emitFloat(inspectX, 340, bonus > 0 ? '+20 fl. Patronage!' : 'Inspection Passed!', '#7ce08f');
          }
        }
        insp.phase = 'leaving';
        insp.facing = -1;
      }
    } else if (insp.phase === 'leaving') {
      insp.x -= walkSpeed * dt;
      if (insp.x <= DOOR_X - 20) {
        insp.active = false;
        insp.phase = 'absent';
        insp.cooldown = 36;
        this.emit('inspectorEvent', { type: 'gone', message: '' });
      }
    }
  }

  private spawnWavesFrom(fromId: string, edition: EditionType, power: number, hop: number): void {
    const origin = this.state.cities.find((c) => c.id === fromId);
    if (!origin) return;
    for (const neighborId of origin.neighbors) {
      this.state.waves.push({
        id: this.nextWaveId++,
        fromId,
        toId: neighborId,
        edition,
        progress: 0,
        speed: 0.28 + Math.min(0.25, this.state.efficiency * 0.03),
        power,
        hop,
      });
    }
  }

  private updateWaves(dt: number): void {
    const s = this.state;
    const remaining: typeof s.waves = [];
    for (const w of s.waves) {
      w.progress += w.speed * dt;
      if (w.progress >= 1) {
        const dest = s.cities.find((c) => c.id === w.toId);
        if (dest) {
          const prevLit = dest.literacy;
          dest.literacy = Math.min(100, dest.literacy + w.power);
          if (prevLit < 50 && dest.literacy >= 50) {
            this.emit('waveArrived', `${dest.name} reached 50% literacy — printing guilds booming!`);
            this.emit('sfx', 'wave');
          } else if (w.hop === 0) {
            this.emit('waveArrived', `Ideas reached ${dest.name}! (${Math.round(dest.literacy)}% literacy)`);
          }
          // Cascade onward if hop < 2
          if (w.hop < 2 && dest.neighbors.length > 0) {
            this.spawnWavesFrom(dest.id, w.edition, w.power * 0.72, w.hop + 1);
          }
        }
        this.recalcEuropeLiteracy();
      } else {
        remaining.push(w);
      }
    }
    s.waves = remaining;
  }

  private recalcBookCost(): void {
    const s = this.state;
    // Monastic manuscript baseline: 120 Florins -> plummets as movable type efficiency rises
    const divisor = 1 + (s.efficiency - 1) * 1.55 + s.booksPrinted / 55;
    const newCost = Math.max(4, Math.round(120 / divisor));
    if (newCost !== s.bookCost) {
      s.bookCost = newCost;
      s.costHistory.push(newCost);
      if (s.costHistory.length > 24) s.costHistory.shift();
    }
  }

  private recalcEuropeLiteracy(): void {
    const s = this.state;
    const avg = s.cities.reduce((sum, c) => sum + c.literacy, 0) / s.cities.length;
    s.europeLiteracy = Math.round(avg);
    s.score = Math.round(s.booksPrinted * 5 + s.europeLiteracy * 25 + (120 - s.bookCost) * 4);

    if (s.europeLiteracy >= 75 && !s.victoryShown) {
      s.victoryShown = true;
      s.screen = 'victory';
      this.emit('sfx', 'wave');
      this.emit('screenChange', s.screen);
    }
  }

  private emitFloat(x: number, y: number, text: string, color: string): void {
    this.emit('floatingText', { x, y, text, color } satisfies FloatingTextEvent);
  }
}
