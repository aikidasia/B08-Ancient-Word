import {
  ActiveEvent,
  AltepetlTown,
  CROP_CONFIGS,
  CropType,
  EventId,
  SimActionResult,
  SimEventPopup,
  TileData,
  TOOL_COSTS,
  ToolType,
  TributeStance,
} from './types';

// Note: remove unused import if needed — let's keep imports clean!
export const GRID_COLS = 22;
export const GRID_ROWS = 16;
export const TILE_SIZE = 64;
export const WORLD_WIDTH = GRID_COLS * TILE_SIZE;
export const WORLD_HEIGHT = GRID_ROWS * TILE_SIZE;
export const DAY_DURATION_SEC = 26;
export const INTERACT_RANGE_PX = 148;

const EVENT_POOL: Array<Omit<ActiveEvent, 'daysRemaining'>> = [
  {
    id: 'bonus_harvest',
    title: 'Bonus Harvest',
    shortLabel: 'Bonus Harvest',
    description: 'Fertile silt washes into the canals! +2 Rare Herb seeds, +1 Craft Good, and crops grow 40% faster.',
    tone: 'festival',
  },
  {
    id: 'drought_stress',
    title: 'Drought Stress',
    shortLabel: 'Drought!',
    description: 'Dry mountain winds shrink freshwater spring reach! Use dikes and sluice gates to protect thirsty chinampas.',
    tone: 'drought',
  },
  {
    id: 'maize_feast',
    title: 'Maize Feast',
    shortLabel: 'Maize Feast',
    description: 'Citizens celebrate the harvest! Maize sells for +60% Cacao and harvesting Maize yields bonus Marigold seeds.',
    tone: 'festival',
  },
  {
    id: 'codex_equinox',
    title: 'Codex Equinox',
    shortLabel: 'Codex Equinox',
    description: 'Traveling scholars & priests gather at Tlatelolco! Rare Herbs & Craft Goods sell for 2× Cacao.',
    tone: 'festival',
  },
  {
    id: 'tribute_jubilee',
    title: 'Tribute Jubilee',
    shortLabel: 'Tribute Jubilee',
    description: 'Altepetl envoys arrive bearing jade and feathers! +25 Cacao, +1 Craft Good, and +8 relations with all towns.',
    tone: 'festival',
  },
];

export class LakeSimulation {
  public tiles: TileData[][] = [];
  public cacao = 80;
  public score = 0;
  public stability = 100;
  public day = 1;
  public dayTimer = 0;
  public craftGoods = 1;

  public crops: Record<CropType, number> = {
    maize: 2,
    marigold: 1,
    herbs: 0,
  };

  public seeds: Record<CropType, number> = {
    maize: 5,
    marigold: 2,
    herbs: 1,
  };

  public altepetls: AltepetlTown[] = [];
  public activeEvent: ActiveEvent = {
    id: 'calm',
    title: 'Spring Flow',
    shortLabel: 'Spring Flow',
    description: 'Clear mountain springs feed Tenochtitlan canals.',
    tone: 'normal',
    daysRemaining: 1,
  };

  public selectedTool: ToolType = 'harvest';
  public selectedSeed: CropType = 'maize';
  public victoryTriggered = false;
  public endlessMode = false;
  public gameOver = false;
  public gameOverReason = '';

  private eventCursor = 0;
  public pendingPopups: SimEventPopup[] = [];
  public waterDirty = true;

  constructor() {
    this.reset();
  }

  public reset(): void {
    this.cacao = 80;
    this.score = 0;
    this.stability = 100;
    this.day = 1;
    this.dayTimer = 0;
    this.craftGoods = 1;
    this.crops = { maize: 2, marigold: 1, herbs: 0 };
    this.seeds = { maize: 5, marigold: 2, herbs: 1 };
    this.selectedTool = 'harvest';
    this.selectedSeed = 'maize';
    this.victoryTriggered = false;
    this.endlessMode = false;
    this.gameOver = false;
    this.gameOverReason = '';
    this.eventCursor = 0;
    this.pendingPopups = [];

    this.activeEvent = {
      id: 'calm',
      title: 'Spring Flow',
      shortLabel: 'Spring Flow',
      description: 'Clear mountain springs feed Tenochtitlan canals.',
      tone: 'normal',
      daysRemaining: 1,
    };

    this.altepetls = [
      {
        id: 'texcoco',
        name: 'Texcoco',
        specialty: 'Scholars & Stone Dikes',
        relation: 62,
        stance: 'balanced',
        status: 'neutral',
      },
      {
        id: 'tlacopan',
        name: 'Tlacopan',
        specialty: 'Causeway Timber & Trade',
        relation: 58,
        stance: 'balanced',
        status: 'neutral',
      },
      {
        id: 'xochimilco',
        name: 'Xochimilco',
        specialty: 'Willow & Flower Chinampas',
        relation: 68,
        stance: 'fair',
        status: 'neutral',
      },
    ];

    this.initGrid();
    this.recomputeWater();
  }

  private initGrid(): void {
    this.tiles = [];
    for (let gy = 0; gy < GRID_ROWS; gy++) {
      const row: TileData[] = [];
      for (let gx = 0; gx < GRID_COLS; gx++) {
        row.push({
          gx,
          gy,
          kind: 'water',
          water: 'brackish',
          freshDist: Infinity,
          brackishDist: Infinity,
          crop: null,
          growth: 0,
          health: 100,
          hydration: 'healthy',
        });
      }
      this.tiles.push(row);
    }

    // 3x3 Tenochtitlan Temple Island at center (gx 9..11, gy 6..8)
    for (let gy = 6; gy <= 8; gy++) {
      for (let gx = 9; gx <= 11; gx++) {
        this.tiles[gy][gx].kind = 'temple';
      }
    }

    // 3 Freshwater Spring sources bordering the temple island
    const springs: Array<[number, number]> = [
      [8, 7],
      [12, 7],
      [10, 5],
    ];
    for (const [sx, sy] of springs) {
      this.tiles[sy][sx].kind = 'spring';
    }

    // Starter Chinampas so the opening state is alive and immediately playable
    this.setStarterChinampa(8, 6, 'maize', 1.0); // Ready to harvest!
    this.setStarterChinampa(12, 6, 'marigold', 0.65);
    this.setStarterChinampa(10, 9, null, 0); // Empty plot ready to plant

    // Starter dike segments hinting at freshwater vs brackish engineering
    this.tiles[7][4].kind = 'dike';
    this.tiles[8][4].kind = 'dike';
    this.tiles[7][17].kind = 'dike';
    this.tiles[8][17].kind = 'dike';
  }

  private setStarterChinampa(gx: number, gy: number, crop: CropType | null, growth: number): void {
    const t = this.tiles[gy][gx];
    t.kind = 'chinampa';
    t.crop = crop;
    t.growth = growth;
    t.health = 100;
  }

  public getTile(gx: number, gy: number): TileData | null {
    if (gx < 0 || gy < 0 || gx >= GRID_COLS || gy >= GRID_ROWS) return null;
    return this.tiles[gy][gx];
  }

  public isNavigable(gx: number, gy: number): boolean {
    const t = this.getTile(gx, gy);
    if (!t) return false;
    return t.kind === 'water' || t.kind === 'sluice_open';
  }

  public recomputeWater(): void {
    const freshRange = this.activeEvent.id === 'drought_stress' ? 4 : 6;
    const rivalSurge = this.getRivalCount() > 0 ? 1 : 0;

    for (let gy = 0; gy < GRID_ROWS; gy++) {
      for (let gx = 0; gx < GRID_COLS; gx++) {
        const t = this.tiles[gy][gx];
        t.freshDist = Infinity;
        t.brackishDist = Infinity;
      }
    }

    // 1. BFS Freshwater from springs
    const freshQ: Array<[number, number]> = [];
    for (let gy = 0; gy < GRID_ROWS; gy++) {
      for (let gx = 0; gx < GRID_COLS; gx++) {
        if (this.tiles[gy][gx].kind === 'spring') {
          this.tiles[gy][gx].freshDist = 0;
          freshQ.push([gx, gy]);
        }
      }
    }

    const dirs: Array<[number, number]> = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];

    let head = 0;
    while (head < freshQ.length) {
      const [cx, cy] = freshQ[head++];
      const curDist = this.tiles[cy][cx].freshDist;
      if (curDist >= freshRange) continue;
      for (const [dx, dy] of dirs) {
        const nx = cx + dx;
        const ny = cy + dy;
        const nt = this.getTile(nx, ny);
        if (!nt) continue;
        if (nt.kind !== 'water' && nt.kind !== 'sluice_open') continue;
        if (nt.freshDist > curDist + 1) {
          nt.freshDist = curDist + 1;
          freshQ.push([nx, ny]);
        }
      }
    }

    // 2. BFS Brackish water from outer lake perimeter
    const brackQ: Array<[number, number]> = [];
    for (let gy = 0; gy < GRID_ROWS; gy++) {
      for (let gx = 0; gx < GRID_COLS; gx++) {
        const onEdge = gx <= 1 || gx >= GRID_COLS - 2 || gy <= 1 || gy >= GRID_ROWS - 2;
        if (onEdge && this.tiles[gy][gx].kind === 'water') {
          this.tiles[gy][gx].brackishDist = 0;
          brackQ.push([gx, gy]);
        }
      }
    }

    head = 0;
    while (head < brackQ.length) {
      const [cx, cy] = brackQ[head++];
      const curDist = this.tiles[cy][cx].brackishDist;
      for (const [dx, dy] of dirs) {
        const nx = cx + dx;
        const ny = cy + dy;
        const nt = this.getTile(nx, ny);
        if (!nt) continue;
        if (nt.kind !== 'water' && nt.kind !== 'sluice_open') continue;
        if (nt.brackishDist > curDist + 1) {
          nt.brackishDist = curDist + 1;
          brackQ.push([nx, ny]);
        }
      }
    }

    // 3. Resolve water state per tile
    const freshAdvantage = (this.activeEvent.id === 'drought_stress' ? -1 : 1) - rivalSurge;
    for (let gy = 0; gy < GRID_ROWS; gy++) {
      for (let gx = 0; gx < GRID_COLS; gx++) {
        const t = this.tiles[gy][gx];
        if (t.kind === 'spring') {
          t.water = 'fresh';
        } else if (t.kind === 'water' || t.kind === 'sluice_open') {
          if (t.freshDist <= freshRange && (t.brackishDist === Infinity || t.freshDist <= t.brackishDist + freshAdvantage)) {
            t.water = 'fresh';
          } else if (t.brackishDist < Infinity) {
            t.water = 'brackish';
          } else {
            t.water = 'dry';
          }
        } else {
          t.water = 'fresh';
        }
      }
    }

    // 4. Update chinampa hydration status
    for (let gy = 0; gy < GRID_ROWS; gy++) {
      for (let gx = 0; gx < GRID_COLS; gx++) {
        const t = this.tiles[gy][gx];
        if (t.kind !== 'chinampa') continue;
        let adjFresh = 0;
        let adjBrackish = 0;
        for (const [dx, dy] of dirs) {
          const nt = this.getTile(gx + dx, gy + dy);
          if (!nt) continue;
          if (nt.kind === 'spring' || ((nt.kind === 'water' || nt.kind === 'sluice_open') && nt.water === 'fresh')) {
            adjFresh++;
          } else if ((nt.kind === 'water' || nt.kind === 'sluice_open') && nt.water === 'brackish') {
            adjBrackish++;
          }
        }
        if (t.health <= 0) {
          t.hydration = 'withered';
        } else if (adjBrackish > 0 && adjFresh === 0) {
          t.hydration = 'stressed';
        } else if (adjFresh >= 2) {
          t.hydration = 'thriving';
        } else if (adjFresh === 1) {
          t.hydration = 'healthy';
        } else {
          t.hydration = 'stressed';
        }
      }
    }

    this.waterDirty = false;
  }

  public step(dtSeconds: number): void {
    if (this.gameOver) return;
    if (this.waterDirty) this.recomputeWater();

    const growthMult = this.activeEvent.id === 'bonus_harvest' ? 1.4 : 1.0;

    // Update crops on chinampas
    for (let gy = 0; gy < GRID_ROWS; gy++) {
      for (let gx = 0; gx < GRID_COLS; gx++) {
        const t = this.tiles[gy][gx];
        if (t.kind !== 'chinampa') continue;

        if (t.hydration === 'thriving') {
          t.health = Math.min(100, t.health + dtSeconds * 8);
          if (t.crop && t.growth < 1) {
            const cfg = CROP_CONFIGS[t.crop];
            t.growth = Math.min(1, t.growth + (dtSeconds / cfg.growSeconds) * 1.3 * growthMult);
          }
        } else if (t.hydration === 'healthy') {
          t.health = Math.min(100, t.health + dtSeconds * 4);
          if (t.crop && t.growth < 1) {
            const cfg = CROP_CONFIGS[t.crop];
            t.growth = Math.min(1, t.growth + (dtSeconds / cfg.growSeconds) * growthMult);
          }
        } else if (t.hydration === 'stressed') {
          const decay = this.activeEvent.id === 'drought_stress' ? 6.5 : 4.2;
          t.health = Math.max(0, t.health - dtSeconds * decay);
          if (t.health <= 0) {
            t.hydration = 'withered';
            t.crop = null;
            t.growth = 0;
          }
        }
      }
    }

    // Advance day timer
    this.dayTimer += dtSeconds;
    if (this.dayTimer >= DAY_DURATION_SEC) {
      this.dayTimer -= DAY_DURATION_SEC;
      this.advanceDay();
    }
  }

  private advanceDay(): void {
    this.day += 1;
    let dailyCacao = 0;
    let stabilityDelta = 0;

    for (const town of this.altepetls) {
      if (town.stance === 'fair') {
        town.relation = Math.min(100, town.relation + 10);
        dailyCacao += 6;
      } else if (town.stance === 'balanced') {
        dailyCacao += 14;
      } else {
        town.relation = Math.max(0, town.relation - 16);
        dailyCacao += 26;
      }

      this.refreshTownStatus(town);

      if (town.status === 'allied') {
        dailyCacao += 14;
        stabilityDelta += 2;
      } else if (town.status === 'rival') {
        stabilityDelta -= 12;
      }
    }

    this.cacao += dailyCacao;
    this.score += this.getAlliedCount() * 20 + this.getChinampaCount() * 5;
    this.stability = Math.max(0, Math.min(100, this.stability + stabilityDelta));

    // Check game over
    if (this.stability <= 0) {
      this.gameOver = true;
      this.gameOverReason = 'Rival Altepetl coalitions overwhelmed Tenochtitlan! Balance tribute fairly to keep the valley united.';
      return;
    }

    // Check victory milestone
    if (!this.victoryTriggered && !this.endlessMode && this.score >= 1200 && this.getAlliedCount() >= 3) {
      this.victoryTriggered = true;
      this.gameOver = true;
      this.gameOverReason = 'All three Altepetl stand united in alliance and Tenochtitlan blooms across Lake Texcoco!';
      return;
    }

    // Update or trigger periodic events
    this.activeEvent.daysRemaining -= 1;
    if (this.activeEvent.daysRemaining <= 0) {
      this.triggerNextEvent();
    }

    this.waterDirty = true;
    this.recomputeWater();
  }

  private triggerNextEvent(): void {
    if (this.getRivalCount() > 0 && this.day % 2 === 0) {
      this.activeEvent = {
        id: 'rival_coalition',
        title: 'Rival Altepetl Coalition',
        shortLabel: 'Rival Surge!',
        description: 'Angered by heavy tribute, rival towns disrupt market prices (-25%) and push brackish surges! Send gifts or switch to Fair Pact.',
        tone: 'drought',
        daysRemaining: 2,
      };
      this.pendingPopups.push({
        title: this.activeEvent.title,
        description: this.activeEvent.description,
        tone: 'drought',
      });
      return;
    }

    const next = EVENT_POOL[this.eventCursor % EVENT_POOL.length];
    this.eventCursor += 1;
    this.activeEvent = { ...next, daysRemaining: 2 };

    // Immediate event bonuses
    if (next.id === 'bonus_harvest') {
      this.seeds.herbs += 2;
      this.craftGoods += 1;
    } else if (next.id === 'tribute_jubilee') {
      this.cacao += 25;
      this.craftGoods += 1;
      for (const town of this.altepetls) {
        town.relation = Math.min(100, town.relation + 8);
        this.refreshTownStatus(town);
      }
    }

    this.pendingPopups.push({
      title: next.title,
      description: next.description,
      tone: next.tone,
    });
  }

  private refreshTownStatus(town: AltepetlTown): void {
    if (town.relation >= 75) town.status = 'allied';
    else if (town.relation <= 25) town.status = 'rival';
    else town.status = 'neutral';
  }

  public useToolOnTile(gx: number, gy: number): SimActionResult {
    const t = this.getTile(gx, gy);
    if (!t) return { ok: false, message: 'Out of Lake Texcoco bounds.', sfx: 'error' };

    const tool = this.selectedTool;

    if (tool === 'harvest') {
      if (t.kind === 'sluice_open' || t.kind === 'sluice_closed') {
        t.kind = t.kind === 'sluice_open' ? 'sluice_closed' : 'sluice_open';
        this.waterDirty = true;
        this.recomputeWater();
        const label = t.kind === 'sluice_open' ? 'Sluice Opened' : 'Sluice Closed';
        return { ok: true, message: label, sfx: 'sluice', floatingText: label, floatingColor: '#34d1cf', gx, gy };
      }

      if (t.kind === 'chinampa') {
        if (t.hydration === 'withered') {
          t.health = 65;
          t.hydration = 'healthy';
          this.waterDirty = true;
          this.recomputeWater();
          return { ok: true, message: 'Cleared withered reeds from chinampa.', sfx: 'plant', floatingText: 'Cleared!', floatingColor: '#f5c242', gx, gy };
        }
        if (t.crop && t.growth >= 1) {
          const cfg = CROP_CONFIGS[t.crop];
          this.crops[t.crop] += 1;
          this.score += cfg.scoreValue;
          let bonusText = `+1 ${cfg.name}`;
          if (this.activeEvent.id === 'maize_feast' && t.crop === 'maize') {
            this.seeds.marigold += 1;
            bonusText += ' +1 Marigold Seed';
          }
          t.crop = null;
          t.growth = 0;
          return { ok: true, message: `Harvested ${cfg.name}!`, sfx: 'harvest', floatingText: bonusText, floatingColor: '#f5c242', gx, gy };
        }
        return { ok: false, message: this.describeTile(t), sfx: 'click' };
      }

      return { ok: false, message: this.describeTile(t), sfx: 'click' };
    }

    if (tool === 'chinampa') {
      const cost = TOOL_COSTS.chinampa;
      if (t.kind !== 'water') {
        return { ok: false, message: 'Anchor chinampas on open water tiles.', sfx: 'error' };
      }
      if (this.cacao < cost) {
        return { ok: false, message: `Need ${cost} Cacao to anchor a chinampa.`, sfx: 'error' };
      }
      this.cacao -= cost;
      t.kind = 'chinampa';
      t.crop = null;
      t.growth = 0;
      t.health = 100;
      this.score += 15;
      this.waterDirty = true;
      this.recomputeWater();
      return { ok: true, message: 'Anchored willow chinampa!', sfx: 'chinampa', floatingText: 'Chinampa Anchored', floatingColor: '#5ce195', gx, gy };
    }

    if (tool === 'plant') {
      if (t.kind !== 'chinampa') {
        return { ok: false, message: 'Select a chinampa plot to plant seeds.', sfx: 'error' };
      }
      if (t.hydration === 'withered') {
        return { ok: false, message: 'Restore freshwater or clear this withered plot first (Key 1).', sfx: 'error' };
      }
      if (t.crop) {
        return { ok: false, message: 'A crop is already growing on this plot.', sfx: 'error' };
      }
      const seed = this.selectedSeed;
      if (this.seeds[seed] <= 0) {
        return { ok: false, message: `No ${CROP_CONFIGS[seed].name} seeds! Buy more at Tlatelolco Market [M].`, sfx: 'error' };
      }
      this.seeds[seed] -= 1;
      t.crop = seed;
      t.growth = 0.05;
      return {
        ok: true,
        message: `Planted ${CROP_CONFIGS[seed].name}.`,
        sfx: 'plant',
        floatingText: `Planted ${CROP_CONFIGS[seed].name}`,
        floatingColor: '#8ef5a8',
        gx,
        gy,
      };
    }

    if (tool === 'dike') {
      const cost = TOOL_COSTS.dike;
      if (t.kind !== 'water') {
        return { ok: false, message: 'Build causeway dikes on water tiles.', sfx: 'error' };
      }
      if (this.cacao < cost) {
        return { ok: false, message: `Need ${cost} Cacao to build a causeway dike.`, sfx: 'error' };
      }
      this.cacao -= cost;
      t.kind = 'dike';
      this.score += 12;
      this.waterDirty = true;
      this.recomputeWater();
      return { ok: true, message: 'Causeway dike built! Blocks brackish water.', sfx: 'dike', floatingText: 'Dike Built', floatingColor: '#f5ead4', gx, gy };
    }

    if (tool === 'sluice') {
      const cost = TOOL_COSTS.sluice;
      if (t.kind === 'sluice_open' || t.kind === 'sluice_closed') {
        t.kind = t.kind === 'sluice_open' ? 'sluice_closed' : 'sluice_open';
        this.waterDirty = true;
        this.recomputeWater();
        const label = t.kind === 'sluice_open' ? 'Sluice Opened' : 'Sluice Closed';
        return { ok: true, message: label, sfx: 'sluice', floatingText: label, floatingColor: '#34d1cf', gx, gy };
      }
      if (t.kind !== 'water' && t.kind !== 'dike') {
        return { ok: false, message: 'Build sluice gates on water or convert a dike.', sfx: 'error' };
      }
      if (this.cacao < cost) {
        return { ok: false, message: `Need ${cost} Cacao to build a sluice gate.`, sfx: 'error' };
      }
      this.cacao -= cost;
      t.kind = 'sluice_open';
      this.score += 18;
      this.waterDirty = true;
      this.recomputeWater();
      return { ok: true, message: 'Sluice gate built! Click with Harvest or Sluice to open/close.', sfx: 'sluice', floatingText: 'Sluice Gate Built', floatingColor: '#34d1cf', gx, gy };
    }

    return { ok: false, message: 'Select a tool.' };
  }

  public getSellPrice(item: CropType | 'craft'): number {
    const rivalPenalty = this.getRivalCount() > 0 ? 0.75 : 1.0;
    let base = item === 'craft' ? 45 : CROP_CONFIGS[item].baseSellPrice;
    if (this.activeEvent.id === 'maize_feast' && item === 'maize') base = Math.round(base * 1.6);
    if (this.activeEvent.id === 'codex_equinox' && (item === 'herbs' || item === 'craft')) base = Math.round(base * 2.0);
    return Math.max(4, Math.round(base * rivalPenalty));
  }

  public sellItem(item: CropType | 'craft'): SimActionResult {
    if (item === 'craft') {
      if (this.craftGoods <= 0) return { ok: false, message: 'No Craft Goods to sell.', sfx: 'error' };
      const price = this.getSellPrice('craft');
      this.craftGoods -= 1;
      this.cacao += price;
      this.score += 30;
      return { ok: true, message: `Sold Craft Good for +${price} Cacao!`, sfx: 'coin' };
    }
    if (this.crops[item] <= 0) return { ok: false, message: `No ${CROP_CONFIGS[item].name} to sell.`, sfx: 'error' };
    const price = this.getSellPrice(item);
    this.crops[item] -= 1;
    this.cacao += price;
    this.score += 10;
    return { ok: true, message: `Sold ${CROP_CONFIGS[item].name} for +${price} Cacao!`, sfx: 'coin' };
  }

  public buySeeds(crop: CropType, qty = 3): SimActionResult {
    const cost = CROP_CONFIGS[crop].seedCost * qty;
    if (this.cacao < cost) return { ok: false, message: `Need ${cost} Cacao.`, sfx: 'error' };
    this.cacao -= cost;
    this.seeds[crop] += qty;
    return { ok: true, message: `Bought ${qty} ${CROP_CONFIGS[crop].name} seeds!`, sfx: 'coin' };
  }

  public setAltepetlStance(townId: string, stance: TributeStance): SimActionResult {
    const town = this.altepetls.find((a) => a.id === townId);
    if (!town) return { ok: false, message: 'Town not found.' };
    town.stance = stance;
    return { ok: true, message: `${town.name} set to ${stance.toUpperCase()} tribute.`, sfx: 'click' };
  }

  public giftAltepetl(townId: string): SimActionResult {
    const town = this.altepetls.find((a) => a.id === townId);
    if (!town) return { ok: false, message: 'Town not found.' };
    if (this.crops.marigold >= 1) {
      this.crops.marigold -= 1;
    } else if (this.crops.maize >= 2) {
      this.crops.maize -= 2;
    } else {
      return { ok: false, message: 'Need 1 Marigold or 2 Maize to send a diplomatic gift.', sfx: 'error' };
    }
    town.relation = Math.min(100, town.relation + 18);
    this.refreshTownStatus(town);
    this.score += 35;
    this.waterDirty = true;
    this.recomputeWater();
    return { ok: true, message: `Gift sent to ${town.name}! Relations +18.`, sfx: 'harvest' };
  }

  public describeTile(t: TileData): string {
    if (t.kind === 'temple') return 'Templo Mayor Plaza — Sacred heart of Tenochtitlan.';
    if (t.kind === 'spring') return 'Freshwater Spring — Channels pure turquoise water into canals.';
    if (t.kind === 'dike') return 'Causeway Dike — Blocks salty brackish water from entering canals.';
    if (t.kind === 'sluice_open') return 'Sluice Gate (OPEN) — Lets freshwater & canoe pass. Click with Key 1 or 5 to close.';
    if (t.kind === 'sluice_closed') return 'Sluice Gate (CLOSED) — Seals off brackish water. Click with Key 1 or 5 to open.';
    if (t.kind === 'chinampa') {
      const hyd =
        t.hydration === 'thriving'
          ? 'Thriving (Freshwater)'
          : t.hydration === 'healthy'
            ? 'Healthy (Freshwater)'
            : t.hydration === 'withered'
              ? 'Withered! Clear with Key 1'
              : 'Stressed! Needs Freshwater Canal';
      if (!t.crop) return `Chinampa Plot • ${hyd} • Plant seeds with Key 3.`;
      const cfg = CROP_CONFIGS[t.crop];
      const pct = Math.round(t.growth * 100);
      if (pct >= 100) return `Chinampa (${cfg.name} RIPE!) • Click with Key 1 to harvest!`;
      return `Chinampa (${cfg.name} ${pct}%) • ${hyd}`;
    }
    if (t.water === 'fresh') return 'Freshwater Canal — Ideal for anchoring chinampas (Key 2).';
    if (t.water === 'brackish') return 'Brackish Lake Water — Build a Causeway Dike (Key 4) to block salt intrusion.';
    return 'Low Shallow Basin — Open a Sluice Gate to bring spring freshwater here.';
  }

  public getChinampaCount(): number {
    let n = 0;
    for (let gy = 0; gy < GRID_ROWS; gy++) {
      for (let gx = 0; gx < GRID_COLS; gx++) {
        if (this.tiles[gy][gx].kind === 'chinampa') n++;
      }
    }
    return n;
  }

  public getDikeCount(): number {
    let n = 0;
    for (let gy = 0; gy < GRID_ROWS; gy++) {
      for (let gx = 0; gx < GRID_COLS; gx++) {
        const k = this.tiles[gy][gx].kind;
        if (k === 'dike' || k === 'sluice_open' || k === 'sluice_closed') n++;
      }
    }
    return n;
  }

  public getAlliedCount(): number {
    return this.altepetls.filter((a) => a.status === 'allied').length;
  }

  public getRivalCount(): number {
    return this.altepetls.filter((a) => a.status === 'rival').length;
  }

  public getDailyAllianceBonus(): number {
    return this.getAlliedCount() * 14;
  }
}
