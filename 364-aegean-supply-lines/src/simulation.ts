import {
  ATHENS_COORD,
  createInitialHexes,
  createInitialUnits,
  getNeighborCoords,
  GRAIN_LANE_COORDS,
  HELLESPONT_COORD,
  hexDistance,
  hexId,
  SPARTA_COORD,
} from './mapData';
import {
  CampaignState,
  HexCell,
  LogEntry,
  SeasonalEvent,
  SeasonName,
  TributeLevel,
  UnitToken,
} from './types';

const SEASONS: SeasonName[] = ['Spring', 'Summer', 'Autumn', 'Winter'];

export interface ActionResult {
  ok: boolean;
  message: string;
  sound?: 'click' | 'oar' | 'coin' | 'horn' | 'season';
  combatHex?: { col: number; row: number };
  raidAthens?: boolean;
  tremor?: boolean;
}

export class CampaignSimulation {
  public state: CampaignState;
  private nextFleetSeq = 3;
  private nextRaiderSeq = 2;

  constructor() {
    this.state = this.createFreshState('title');
  }

  public createFreshState(screen: CampaignState['screen'] = 'playing'): CampaignState {
    this.nextFleetSeq = 3;
    this.nextRaiderSeq = 2;
    const hexes = createInitialHexes();
    const units = createInitialUnits();
    const s: CampaignState = {
      screen,
      seasonIndex: 1,
      year: 1,
      season: 'Spring',
      silver: 90,
      grain: 85,
      manpower: 100,
      walls: 100,
      hegemony: 40,
      targetHegemony: 180,
      maxSeasons: 12,
      grainRouteOpen: true,
      blockedLaneIds: [],
      activeEvent: {
        id: 'calm_opening',
        title: 'Opening Campaign',
        description: 'Black Sea grain convoys sail smoothly. Watch Attica for Sparta\'s Spring harvest raid.',
        windModifier: 0,
        isTremor: false,
      },
      selectedHexId: hexId(ATHENS_COORD.col, ATHENS_COORD.row),
      selectedUnitId: null,
      victory: false,
      endReason: '',
      logs: [
        { text: 'Year 1 Spring: Delian League fleet assembled at Piraeus.', tone: 'good' },
        { text: 'Keep the golden Black Sea grain lane clear of Spartan raiders.', tone: 'info' },
      ],
      hexes,
      units,
      score: 40,
      lives: 100,
      player: {
        fleets: 3,
        loyalIslands: 5,
        walls: 100,
      },
    };
    this.recomputeDerived(s);
    return s;
  }

  public startNewCampaign(): void {
    this.state = this.createFreshState('playing');
  }

  public getHex(col: number, row: number): HexCell | undefined {
    return this.state.hexes.find((h) => h.col === col && h.row === row);
  }

  public getHexById(id: string | null): HexCell | undefined {
    if (!id) return undefined;
    return this.state.hexes.find((h) => h.id === id);
  }

  public getUnitsAt(col: number, row: number): UnitToken[] {
    return this.state.units.filter((u) => u.col === col && u.row === row);
  }

  public getUnitById(id: string | null): UnitToken | undefined {
    if (!id) return undefined;
    return this.state.units.find((u) => u.id === id);
  }

  public isNavigableForAthenianShip(hex: HexCell): boolean {
    return (
      hex.terrain === 'sea' ||
      hex.terrain === 'athens' ||
      hex.terrain === 'island' ||
      hex.terrain === 'grain_port'
    );
  }

  public isOverextendedCoord(col: number, row: number, hexes: HexCell[] = this.state.hexes): boolean {
    const distAthens = hexDistance(col, row, ATHENS_COORD.col, ATHENS_COORD.row);
    if (distAthens <= 3) return false;
    // Check if adjacent to or on a loyal Delian island
    for (const h of hexes) {
      if (h.terrain === 'island' && (h.status === 'loyal' || h.status === 'unrest')) {
        if (hexDistance(col, row, h.col, h.row) <= 1) return false;
      }
    }
    return true;
  }

  /** BFS reachable sea/port hexes for a selected Athenian unit */
  public getReachableHexIds(unit: UnitToken): Set<string> {
    const reachable = new Set<string>();
    if (unit.faction !== 'athens' || unit.movesLeft <= 0) return reachable;

    const visited = new Map<string, number>();
    const startId = hexId(unit.col, unit.row);
    visited.set(startId, 0);
    const queue: Array<{ col: number; row: number; dist: number }> = [
      { col: unit.col, row: unit.row, dist: 0 },
    ];

    while (queue.length > 0) {
      const cur = queue.shift()!;
      if (cur.dist >= unit.movesLeft) continue;

      for (const n of getNeighborCoords(cur.col, cur.row)) {
        const cell = this.getHex(n.col, n.row);
        if (!cell || !this.isNavigableForAthenianShip(cell)) continue;
        const nid = cell.id;
        const nextDist = cur.dist + 1;
        const prevDist = visited.get(nid);
        if (prevDist !== undefined && prevDist <= nextDist) continue;

        // Friendly ship stacking cap: allow passing through, stop on enemy or empty
        visited.set(nid, nextDist);
        const enemiesHere = this.getUnitsAt(n.col, n.row).some((u) => u.faction === 'sparta');
        const friendlyHere = this.getUnitsAt(n.col, n.row).some(
          (u) => u.faction === 'athens' && u.id !== unit.id
        );

        // Supply ships cannot attack raiders
        if (unit.kind === 'supply' && enemiesHere) continue;

        if (!friendlyHere) {
          reachable.add(nid);
        }
        // Entering a hex with enemies stops further movement
        if (!enemiesHere) {
          queue.push({ col: n.col, row: n.row, dist: nextDist });
        }
      }
    }
    return reachable;
  }

  public selectHex(col: number, row: number): ActionResult {
    const cell = this.getHex(col, row);
    if (!cell) return { ok: false, message: '' };

    // If an Athenian unit is currently selected and this hex is reachable, move/engage!
    const selectedUnit = this.getUnitById(this.state.selectedUnitId);
    if (selectedUnit && selectedUnit.faction === 'athens') {
      const reachable = this.getReachableHexIds(selectedUnit);
      if (reachable.has(cell.id)) {
        return this.moveUnitTo(selectedUnit, cell.col, cell.row);
      }
    }

    this.state.selectedHexId = cell.id;
    const athenianHere = this.getUnitsAt(col, row).find((u) => u.faction === 'athens');
    this.state.selectedUnitId = athenianHere ? athenianHere.id : null;
    return { ok: true, message: `Selected ${cell.name}`, sound: 'click' };
  }

  public moveUnitTo(unit: UnitToken, targetCol: number, targetRow: number): ActionResult {
    const targetHex = this.getHex(targetCol, targetRow);
    if (!targetHex) return { ok: false, message: 'Invalid hex.' };

    const dist = Math.max(1, hexDistance(unit.col, unit.row, targetCol, targetRow));
    unit.col = targetCol;
    unit.row = targetRow;
    unit.movesLeft = Math.max(0, unit.movesLeft - dist);
    unit.isOverextended = this.isOverextendedCoord(targetCol, targetRow);

    this.state.selectedHexId = targetHex.id;
    this.state.selectedUnitId = unit.id;

    // Check for enemy raider engagement
    const enemies = this.getUnitsAt(targetCol, targetRow).filter((u) => u.faction === 'sparta');
    if (enemies.length > 0 && unit.kind === 'trireme') {
      const enemy = enemies[0];
      const idx = this.state.units.indexOf(enemy);
      if (idx >= 0) this.state.units.splice(idx, 1);

      const dmg = Math.min(24, Math.max(10, Math.round(enemy.strength * 0.25)));
      unit.strength = Math.max(20, unit.strength - dmg);
      this.state.manpower = Math.max(0, this.state.manpower - 6);
      this.state.silver += 10;
      this.state.hegemony += 12;
      unit.movesLeft = 0;

      const msg = `${unit.name} sank ${enemy.name}! (+10 Silver, +12 Hegemony, -6 Manpower)`;
      this.pushLog(msg, 'good');
      this.recomputeDerived(this.state);
      this.checkWinLoss();
      return { ok: true, message: msg, sound: 'horn', combatHex: { col: targetCol, row: targetRow } };
    }

    // Check if arriving at a revolting/defected island with a trireme to quell automatically if desired, or notify
    let msg = `${unit.name} sailed to ${targetHex.name}.`;
    if (unit.isOverextended) {
      msg += ' (Overextended: extra Silver & Manpower upkeep at season end.)';
    }
    this.recomputeDerived(this.state);
    return { ok: true, message: msg, sound: 'oar' };
  }

  public setIslandTribute(hexIdStr: string, level: TributeLevel): ActionResult {
    const cell = this.getHexById(hexIdStr);
    if (!cell || cell.terrain !== 'island') return { ok: false, message: 'Not a Delian island.' };
    if (cell.status === 'revolt' || cell.status === 'defected') {
      return { ok: false, message: `${cell.name} is in open defiance; quell the revolt first.` };
    }
    cell.tribute = level;
    const msg = `Set ${cell.name} tribute to ${level.toUpperCase()}.`;
    this.pushLog(msg, 'info');
    return { ok: true, message: msg, sound: 'click' };
  }

  public sendIslandAid(hexIdStr: string): ActionResult {
    const cell = this.getHexById(hexIdStr);
    if (!cell || cell.terrain !== 'island') return { ok: false, message: 'Not a Delian island.' };
    if (cell.status === 'defected') {
      return { ok: false, message: `${cell.name} defected to Sparta. Send a Trireme to reclaim it.` };
    }
    if (this.state.silver < 14 || this.state.grain < 8) {
      return { ok: false, message: 'Need 14 Silver and 8 Grain to dispatch diplomatic aid.' };
    }
    this.state.silver -= 14;
    this.state.grain -= 8;
    cell.loyalty = Math.min(100, (cell.loyalty ?? 50) + 22);
    if (cell.status === 'revolt' && cell.loyalty >= 30) {
      cell.status = 'unrest';
    } else if (cell.loyalty >= 45) {
      cell.status = 'loyal';
    }
    this.state.hegemony += 5;
    const msg = `Dispatched grain & silver aid to ${cell.name} (+22 Loyalty, +5 Hegemony).`;
    this.pushLog(msg, 'good');
    this.recomputeDerived(this.state);
    this.checkWinLoss();
    return { ok: true, message: msg, sound: 'coin' };
  }

  public quellIslandRevolt(hexIdStr: string): ActionResult {
    const cell = this.getHexById(hexIdStr);
    if (!cell || cell.terrain !== 'island') return { ok: false, message: 'Not an island.' };
    if (cell.status !== 'revolt' && cell.status !== 'defected') {
      return { ok: false, message: `${cell.name} is not in revolt.` };
    }
    const triremeNear = this.state.units.find(
      (u) =>
        u.faction === 'athens' &&
        u.kind === 'trireme' &&
        hexDistance(u.col, u.row, cell.col, cell.row) <= 1
    );
    if (!triremeNear) {
      return { ok: false, message: 'Move an Athenian Trireme adjacent to or onto the island to quell revolt.' };
    }
    if (this.state.manpower < 10) {
      return { ok: false, message: 'Need at least 10 Manpower to land marines.' };
    }
    this.state.manpower -= 10;
    triremeNear.movesLeft = 0;
    triremeNear.strength = Math.max(25, triremeNear.strength - 12);
    cell.loyalty = 48;
    cell.status = 'loyal';
    cell.tribute = 'light';
    this.state.hegemony += 14;

    const msg = `${triremeNear.name} restored Athenian authority on ${cell.name}! (+14 Hegemony)`;
    this.pushLog(msg, 'good');
    this.recomputeDerived(this.state);
    this.checkWinLoss();
    return { ok: true, message: msg, sound: 'horn', combatHex: { col: cell.col, row: cell.row } };
  }

  public reinforceLongWalls(): ActionResult {
    if (this.state.walls >= 100) {
      return { ok: false, message: 'Long Walls are already at full strength (100).' };
    }
    if (this.state.silver < 20 || this.state.manpower < 10) {
      return { ok: false, message: 'Need 20 Silver and 10 Manpower to reinforce the Long Walls.' };
    }
    this.state.silver -= 20;
    this.state.manpower -= 10;
    this.state.walls = Math.min(100, this.state.walls + 20);
    const msg = `Reinforced the Long Walls (+20 Defense, now ${this.state.walls}/100).`;
    this.pushLog(msg, 'good');
    this.recomputeDerived(this.state);
    return { ok: true, message: msg, sound: 'coin' };
  }

  public commissionTrireme(): ActionResult {
    const athenianTriremes = this.state.units.filter(
      (u) => u.faction === 'athens' && u.kind === 'trireme'
    );
    if (athenianTriremes.length >= 4) {
      return { ok: false, message: 'Maximum of 4 Athenian Trireme Squadrons reached.' };
    }
    if (this.state.silver < 32 || this.state.manpower < 16) {
      return { ok: false, message: 'Need 32 Silver and 16 Manpower to commission a Trireme.' };
    }
    // Find Athens or adjacent sea hex for spawn
    const candidates = [
      ATHENS_COORD,
      ...getNeighborCoords(ATHENS_COORD.col, ATHENS_COORD.row),
    ];
    const openHex = candidates.find((c) => {
      const cell = this.getHex(c.col, c.row);
      return (
        cell &&
        this.isNavigableForAthenianShip(cell) &&
        this.getUnitsAt(c.col, c.row).length === 0
      );
    });
    if (!openHex) {
      return { ok: false, message: 'Clear a sea hex adjacent to Athens to launch a new Trireme.' };
    }

    this.state.silver -= 32;
    this.state.manpower -= 16;
    const seq = this.nextFleetSeq++;
    const newUnit: UnitToken = {
      id: `fleet_${seq}`,
      name: `${seq}th Trireme Squadron`,
      faction: 'athens',
      kind: 'trireme',
      col: openHex.col,
      row: openHex.row,
      strength: 100,
      maxMoves: 3,
      movesLeft: 2,
      isOverextended: false,
    };
    this.state.units.push(newUnit);
    this.state.selectedHexId = hexId(openHex.col, openHex.row);
    this.state.selectedUnitId = newUnit.id;
    const msg = `Launched ${newUnit.name} from Piraeus!`;
    this.pushLog(msg, 'good');
    this.recomputeDerived(this.state);
    return { ok: true, message: msg, sound: 'oar' };
  }

  public repairFleet(unitId: string): ActionResult {
    const unit = this.getUnitById(unitId);
    if (!unit || unit.faction !== 'athens') return { ok: false, message: 'Invalid fleet.' };
    if (unit.strength >= 100) return { ok: false, message: `${unit.name} is already at full strength.` };
    if (this.state.silver < 14 || this.state.manpower < 8) {
      return { ok: false, message: 'Need 14 Silver and 8 Manpower to refit squadron.' };
    }
    this.state.silver -= 14;
    this.state.manpower -= 8;
    unit.strength = Math.min(100, unit.strength + 35);
    const msg = `Refitted ${unit.name} (Strength ${unit.strength}%).`;
    this.pushLog(msg, 'good');
    return { ok: true, message: msg, sound: 'coin' };
  }

  /** Advance one season: resolve tribute, grain route, upkeep, mutiny/desertion, Spartan AI, events */
  public endSeason(): ActionResult {
    if (this.state.screen !== 'playing') {
      return { ok: false, message: 'Campaign is not active.' };
    }

    let raidAthens = false;
    let tremor = false;

    // 1. Collect Delian League tribute & update island loyalty
    let tributeSilver = 12; // Athens domestic commerce & Laurion silver mines
    let loyalCount = 0;
    const defectedIslands: HexCell[] = [];

    for (const h of this.state.hexes) {
      if (h.terrain !== 'island') continue;
      if (h.status === 'defected') {
        defectedIslands.push(h);
        continue;
      }
      if (h.status === 'revolt') {
        h.loyalty = Math.max(0, (h.loyalty ?? 10) - 10);
        if (h.loyalty <= 0) {
          h.status = 'defected';
          defectedIslands.push(h);
          this.pushLog(`${h.name} DEFECTED to the Peloponnesian League! Raiders launched!`, 'warn');
          this.spawnSpartanRaiderNear(h.col, h.row, `${h.name} Defector Galley`);
        } else {
          this.pushLog(`${h.name} remains in revolt — no tribute paid.`, 'warn');
        }
        continue;
      }

      const base = h.baseSilver ?? 12;
      let silverGain = base;
      let loyaltyDelta = -2;
      if (h.tribute === 'light') {
        silverGain = Math.round(base * 0.55);
        loyaltyDelta = +7;
      } else if (h.tribute === 'heavy') {
        silverGain = Math.round(base * 1.55);
        loyaltyDelta = -15;
      }
      tributeSilver += silverGain;
      h.loyalty = Math.max(0, Math.min(100, (h.loyalty ?? 70) + loyaltyDelta));

      if (h.loyalty <= 15) {
        h.status = 'revolt';
        this.pushLog(`REVOLT on ${h.name}! Over-taxation sparked rebellion.`, 'warn');
      } else if (h.loyalty < 40) {
        h.status = 'unrest';
      } else {
        h.status = 'loyal';
        loyalCount++;
      }
    }

    // 2. Black Sea Grain Supply Line check
    this.recomputeDerived(this.state);
    const hasSupplyShip = this.state.units.some((u) => u.faction === 'athens' && u.kind === 'supply');
    let grainIncome = 8; // Local Attic farms
    if (this.state.grainRouteOpen) {
      grainIncome += hasSupplyShip ? 28 : 20;
    } else {
      grainIncome += 6;
      this.pushLog('Black Sea grain route is BLOCKADED by Spartan raiders! Grain supply slashed.', 'warn');
    }

    // 3. Fleet upkeep & Overextension penalties
    let fleetSilverUpkeep = 0;
    let overextManpower = 0;
    let overextCount = 0;
    for (const u of this.state.units) {
      if (u.faction !== 'athens') continue;
      fleetSilverUpkeep += u.kind === 'trireme' ? 8 : 4;
      u.isOverextended = this.isOverextendedCoord(u.col, u.row);
      if (u.isOverextended) {
        fleetSilverUpkeep += 7;
        overextManpower += 5;
        overextCount++;
      }
    }
    if (overextCount > 0) {
      this.pushLog(
        `Overextended fleet penalty: -${overextCount * 7} extra Silver, -${overextManpower} Manpower.`,
        'warn'
      );
    }

    const grainConsumption = 22;
    this.state.silver = Math.max(0, this.state.silver + tributeSilver - fleetSilverUpkeep);
    this.state.grain = Math.max(0, this.state.grain + grainIncome - grainConsumption);
    this.state.manpower = Math.max(
      0,
      Math.min(120, this.state.manpower + (this.state.grain > 20 ? 9 : 2) - overextManpower)
    );

    // 4. Mutiny (Silver == 0) & Garrison Desertion (Grain == 0)
    if (this.state.silver === 0) {
      this.pushLog('MUTINY! Silver reserves ran dry — crews abandon Athenian triremes!', 'warn');
      for (let i = this.state.units.length - 1; i >= 0; i--) {
        const u = this.state.units[i];
        if (u.faction === 'athens') {
          u.strength -= 26;
          if (u.strength <= 0) {
            this.pushLog(`${u.name} disbanded in mutiny!`, 'warn');
            this.state.units.splice(i, 1);
          }
        }
      }
    }

    if (this.state.grain === 0) {
      this.state.walls = Math.max(0, this.state.walls - 18);
      this.state.manpower = Math.max(0, this.state.manpower - 10);
      this.pushLog('GARRISON DESERTION! Starving soldiers leave the Long Walls (-18 Defense).', 'warn');
    }

    // 5. Advance Season & Year
    this.state.seasonIndex += 1;
    const seasonIdx = (this.state.seasonIndex - 1) % 4;
    this.state.season = SEASONS[seasonIdx];
    this.state.year = Math.floor((this.state.seasonIndex - 1) / 4) + 1;

    // 6. Spartan Harvest Raids (Spring & Summer) + Peloponnesian Raider AI
    if (this.state.season === 'Spring' || this.state.season === 'Summer') {
      raidAthens = true;
      // Check if an Athenian trireme is guarding Piraeus/Saronic Gulf to counter-raid Peloponnese
      const coastalGuard = this.state.units.some(
        (u) =>
          u.faction === 'athens' &&
          u.kind === 'trireme' &&
          hexDistance(u.col, u.row, SPARTA_COORD.col, SPARTA_COORD.row) <= 3
      );
      const wallDamage = coastalGuard ? 9 : 15;
      const grainPlunder = coastalGuard ? 6 : 11;
      this.state.walls = Math.max(0, this.state.walls - wallDamage);
      this.state.grain = Math.max(0, this.state.grain - grainPlunder);
      this.pushLog(
        `Spartan ${this.state.season} Harvest Raid on Attica! Long Walls -${wallDamage}, Grain -${grainPlunder}${coastalGuard ? ' (blunted by coastal fleet)' : ''}.`,
        'warn'
      );
    }

    // Move existing Spartan raiders toward the Black Sea Grain Lane
    this.stepSpartanRaiders();

    // Periodically spawn a Peloponnesian raider from Sparta/Corinth
    const currentRaiders = this.state.units.filter((u) => u.faction === 'sparta' && u.kind === 'raider');
    if (currentRaiders.length < 2 && (this.state.seasonIndex % 2 === 0 || defectedIslands.length > 0)) {
      this.spawnSpartanRaiderNear(2, 5, `Peloponnesian Raider #${this.nextRaiderSeq++}`);
    }

    // 7. Seasonal Event (Etesian Winds, Volcanic Ash Tremors, Harvests, Festivals)
    const ev = this.rollSeasonalEvent(this.state.seasonIndex, this.state.season);
    this.state.activeEvent = ev;
    if (ev.isTremor) {
      tremor = true;
      this.state.grain = Math.max(0, this.state.grain - 8);
      for (const h of this.state.hexes) {
        if (h.terrain === 'island' && h.status !== 'defected') {
          h.loyalty = Math.max(5, (h.loyalty ?? 50) - 8);
        }
      }
      this.pushLog(`EVENT: ${ev.title} — ${ev.description}`, 'warn');
    } else if (ev.id === 'bumper_grain' && this.state.grainRouteOpen) {
      this.state.grain += 14;
      this.pushLog(`EVENT: ${ev.title} — +14 Grain arrived from the Black Sea!`, 'good');
    } else if (ev.id === 'panathenaic') {
      for (const h of this.state.hexes) {
        if (h.terrain === 'island' && h.status === 'loyal') {
          h.loyalty = Math.min(100, (h.loyalty ?? 60) + 10);
        }
      }
      this.state.hegemony += 10;
      this.pushLog(`EVENT: ${ev.title} — +10 Loyalty & +10 Hegemony.`, 'good');
    } else {
      this.pushLog(`EVENT: ${ev.title} — ${ev.description}`, 'info');
    }

    // 8. Refresh Athenian fleet movement (applying Etesian wind modifier)
    for (const u of this.state.units) {
      if (u.faction === 'athens') {
        u.movesLeft = Math.max(1, u.maxMoves + ev.windModifier);
      }
    }

    // 9. Hegemony progression
    const hegemonyGain = loyalCount * 3 + (this.state.grainRouteOpen ? 6 : 0) - defectedIslands.length * 5;
    this.state.hegemony = Math.max(0, this.state.hegemony + hegemonyGain);

    this.recomputeDerived(this.state);
    this.checkWinLoss();

    return {
      ok: true,
      message: `Year ${this.state.year} ${this.state.season} begins. ${ev.title}.`,
      sound: raidAthens || tremor ? 'horn' : 'season',
      raidAthens,
      tremor,
    };
  }

  private stepSpartanRaiders(): void {
    const targetLane = [
      { col: 5, row: 1 },
      { col: 6, row: 1 },
      { col: 7, row: 1 },
      { col: 4, row: 2 },
    ];
    for (const u of this.state.units) {
      if (u.faction !== 'sparta' || u.kind !== 'raider') continue;
      // Pick closest grain lane hex
      let bestTarget = targetLane[0];
      let bestD = 999;
      for (const t of targetLane) {
        const d = hexDistance(u.col, u.row, t.col, t.row);
        if (d < bestD) {
          bestD = d;
          bestTarget = t;
        }
      }
      if (bestD === 0) continue; // Already blockading the lane!

      // Step 1 hex closer avoiding land and Athenian triremes (unless attacking supply ship)
      const neighbors = getNeighborCoords(u.col, u.row);
      let chosen: { col: number; row: number } | null = null;
      let chosenDist = bestD;
      for (const n of neighbors) {
        const cell = this.getHex(n.col, n.row);
        if (!cell || cell.terrain !== 'sea') continue;
        const occ = this.getUnitsAt(n.col, n.row);
        if (occ.some((o) => o.faction === 'sparta' || o.kind === 'trireme')) continue;
        const d = hexDistance(n.col, n.row, bestTarget.col, bestTarget.row);
        if (d < chosenDist) {
          chosenDist = d;
          chosen = n;
        }
      }
      if (chosen) {
        u.col = chosen.col;
        u.row = chosen.row;
      }
    }
  }

  private spawnSpartanRaiderNear(col: number, row: number, name: string): void {
    const candidates = [{ col, row }, ...getNeighborCoords(col, row)];
    const open = candidates.find((c) => {
      const cell = this.getHex(c.col, c.row);
      return cell && cell.terrain === 'sea' && this.getUnitsAt(c.col, c.row).length === 0;
    });
    if (!open) return;
    this.state.units.push({
      id: `raider_${this.nextRaiderSeq++}`,
      name,
      faction: 'sparta',
      kind: 'raider',
      col: open.col,
      row: open.row,
      strength: 75,
      maxMoves: 2,
      movesLeft: 2,
    });
    this.pushLog(`${name} spotted entering the Aegean Sea!`, 'warn');
  }

  private rollSeasonalEvent(seasonIndex: number, season: SeasonName): SeasonalEvent {
    if (season === 'Summer') {
      return {
        id: 'etesian_winds',
        title: 'Etesian North Winds',
        description: 'Fierce summer Meltemi gusts slow Aegean maneuvering (-1 naval movement this season).',
        windModifier: -1,
        isTremor: false,
      };
    }
    if (seasonIndex === 5 || seasonIndex === 10) {
      return {
        id: 'volcanic_tremor',
        title: 'Volcanic Ash Tremors (Thera)',
        description: 'Aegean seismic tremors and ash plumes shake morale (-8 Island Loyalty, -8 Grain).',
        windModifier: 0,
        isTremor: true,
      };
    }
    if (season === 'Autumn') {
      return {
        id: 'bumper_grain',
        title: 'Black Sea Harvest Convoy',
        description: 'Favorable Pontic trade winds boost grain shipments (+14 Grain if lane is open).',
        windModifier: +1,
        isTremor: false,
      };
    }
    if (season === 'Winter') {
      return {
        id: 'winter_lull',
        title: 'Winter Seas & Diplomacy',
        description: 'Spartan hoplites withdraw to the Peloponnese. Ideal time to repair walls and soothe allies.',
        windModifier: 0,
        isTremor: false,
      };
    }
    return {
      id: 'panathenaic',
      title: 'Panathenaic Assembly',
      description: 'Spring tribute ceremony strengthens loyal Delian League bonds (+10 Loyalty, +10 Hegemony).',
      windModifier: 0,
      isTremor: false,
    };
  }

  private checkWinLoss(): void {
    if (this.state.screen !== 'playing') return;

    if (this.state.walls <= 0) {
      this.state.screen = 'gameover';
      this.state.victory = false;
      this.state.endReason =
        'Athens\' Long Walls have fallen to Spartan hoplites and desertion. Peloponnesian land supremacy prevails.';
      return;
    }

    const loyalIslands = this.state.hexes.filter(
      (h) => h.terrain === 'island' && (h.status === 'loyal' || h.status === 'unrest')
    ).length;

    if (loyalIslands === 0 && this.state.silver === 0) {
      this.state.screen = 'gameover';
      this.state.victory = false;
      this.state.endReason =
        'The Delian League has fractured and Athens\' treasury is empty. Maritime hegemony collapses.';
      return;
    }

    if (this.state.hegemony >= this.state.targetHegemony) {
      this.state.screen = 'gameover';
      this.state.victory = true;
      this.state.endReason = `Athenian Hegemony reached ${this.state.hegemony}! With the Black Sea grain lanes secure and the Long Walls intact, Sparta agrees to a favorable peace.`;
      return;
    }

    if (this.state.seasonIndex > this.state.maxSeasons) {
      this.state.screen = 'gameover';
      this.state.victory = loyalIslands >= 3 && this.state.walls > 0;
      this.state.endReason = this.state.victory
        ? `You endured all 3 Years (12 Seasons) with Long Walls at ${this.state.walls}% and ${loyalIslands}/5 Delian allies loyal! Athens' maritime strategy triumphed.`
        : `Three years have passed, but too many Delian islands broke away (${loyalIslands}/5 loyal). Athens' empire falters.`;
    }
  }

  private recomputeDerived(s: CampaignState): void {
    const blocked: string[] = [];
    for (const c of GRAIN_LANE_COORDS) {
      const id = hexId(c.col, c.row);
      const hasRaider = s.units.some(
        (u) => u.faction === 'sparta' && u.col === c.col && u.row === c.row
      );
      if (hasRaider) blocked.push(id);
    }
    s.blockedLaneIds = blocked;
    s.grainRouteOpen = blocked.length === 0;

    // Also mark Hellespont distance overextension
    for (const u of s.units) {
      if (u.faction === 'athens') {
        u.isOverextended = this.isOverextendedCoord(u.col, u.row, s.hexes);
      }
    }

    const loyalIslands = s.hexes.filter(
      (h) => h.terrain === 'island' && (h.status === 'loyal' || h.status === 'unrest')
    ).length;
    const fleets = s.units.filter((u) => u.faction === 'athens').length;

    s.score = s.hegemony;
    s.lives = s.walls;
    s.player = {
      fleets,
      loyalIslands,
      walls: s.walls,
    };
  }

  private pushLog(text: string, tone: LogEntry['tone']): void {
    this.state.logs.unshift({ text, tone });
    if (this.state.logs.length > 12) {
      this.state.logs.length = 12;
    }
  }
}

export { HELLESPONT_COORD };
