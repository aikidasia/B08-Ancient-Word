import Phaser from 'phaser';
import { AegeanAudio } from '../audio';
import {
  ATHENS_COORD,
  GRAIN_LANE_COORDS,
  hexId,
  MAP_COLS,
  MAP_ROWS,
  SPARTA_COORD,
} from '../mapData';
import { ActionResult, CampaignSimulation } from '../simulation';
import { HexCell, UnitToken } from '../types';
import { GameUI } from '../ui';

interface UnitSpriteBundle {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  badgeBg: Phaser.GameObjects.Arc;
  badgeText: Phaser.GameObjects.Text;
  overextRing: Phaser.GameObjects.Arc;
}

export class MapScene extends Phaser.Scene {
  public sim!: CampaignSimulation;
  public audio!: AegeanAudio;
  public ui!: GameUI;

  private bgImage!: Phaser.GameObjects.Image;
  private landGfx!: Phaser.GameObjects.Graphics;
  private gridGfx!: Phaser.GameObjects.Graphics;
  private laneGfx!: Phaser.GameObjects.Graphics;
  private highlightGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;

  private landmarkContainer!: Phaser.GameObjects.Container;
  private unitContainer!: Phaser.GameObjects.Container;
  private unitBundles = new Map<string, UnitSpriteBundle>();

  private hexRadius = 42;
  private originX = 120;
  private originY = 120;
  private animTime = 0;
  private tremorTime = 0;
  private raidFlashTime = 0;
  private combatBursts: Array<{ col: number; row: number; t: number }> = [];

  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;
  private gamepadCooldown = 0;

  constructor() {
    super('MapScene');
  }

  public init(data?: { sim?: CampaignSimulation; audio?: AegeanAudio; ui?: GameUI }): void {
    if (data?.sim) this.sim = data.sim;
    if (data?.audio) this.audio = data.audio;
    if (data?.ui) this.ui = data.ui;
    this.unitBundles.clear();
    this.combatBursts = [];
    this.animTime = 0;
    this.tremorTime = 0;
    this.raidFlashTime = 0;
  }

  public preload(): void {
    if (!this.textures.exists('aegean_sea')) {
      this.load.image('aegean_sea', 'assets/backgrounds/aegean_sea.png');
    }
    if (!this.textures.exists('trireme_athens')) {
      this.load.image('trireme_athens', 'assets/sprites/trireme_athens.png');
    }
    if (!this.textures.exists('supply_ship')) {
      this.load.image('supply_ship', 'assets/sprites/supply_ship.png');
    }
    if (!this.textures.exists('trireme_sparta')) {
      this.load.image('trireme_sparta', 'assets/sprites/trireme_sparta.png');
    }
    if (!this.textures.exists('hoplite_sparta')) {
      this.load.image('hoplite_sparta', 'assets/sprites/hoplite_sparta.png');
    }
    if (!this.textures.exists('athens_city')) {
      this.load.image('athens_city', 'assets/sprites/athens_city.png');
    }
    if (!this.textures.exists('island_polis')) {
      this.load.image('island_polis', 'assets/sprites/island_polis.png');
    }
    if (!this.textures.exists('sparta_city')) {
      this.load.image('sparta_city', 'assets/sprites/sparta_city.png');
    }
  }

  public create(): void {
    this.bgImage = this.add.image(0, 0, 'aegean_sea').setOrigin(0.5, 0.5).setDepth(0);
    this.landGfx = this.add.graphics().setDepth(2);
    this.gridGfx = this.add.graphics().setDepth(3);
    this.laneGfx = this.add.graphics().setDepth(4);
    this.highlightGfx = this.add.graphics().setDepth(5);
    this.landmarkContainer = this.add.container(0, 0).setDepth(6);
    this.unitContainer = this.add.container(0, 0).setDepth(8);
    this.fxGfx = this.add.graphics().setDepth(10);

    // Pointer interaction on hex map
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.sim.state.screen !== 'playing') return;
      this.audio.unlockAndStartBgm();
      const hit = this.pixelToNearestHex(pointer.x, pointer.y);
      if (hit) {
        const res = this.sim.selectHex(hit.col, hit.row);
        this.applyActionFeedback(res);
      }
    });

    // Keyboard shortcuts
    this.input.keyboard?.on('keydown', (ev: KeyboardEvent) => {
      if (this.sim.state.screen !== 'playing') return;
      if (ev.code === 'Escape') {
        this.sim.state.selectedUnitId = null;
        this.refreshAll();
      } else if (ev.code === 'KeyE') {
        const res = this.sim.endSeason();
        this.applyActionFeedback(res);
      } else if (ev.code === 'KeyH') {
        this.ui.openHelp();
      }
    });

    // Responsive layout
    this.computeLayout(this.scale.width, this.scale.height);
    this.refreshAll();

    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.computeLayout(gameSize.width, gameSize.height);
      this.refreshAll();
    };
    this.scale.on('resize', this.resizeHandler);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
        this.resizeHandler = undefined;
      }
    });
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.animTime += dt;

    // Gentle wave bob on naval units
    for (const [id, bundle] of this.unitBundles) {
      const unit = this.sim.getUnitById(id);
      if (!unit) continue;
      if (unit.kind !== 'hoplite') {
        const phase = id.length * 1.3 + unit.col * 0.7;
        bundle.sprite.y = Math.sin(this.animTime * 2.2 + phase) * 2.2;
        bundle.sprite.angle = Math.sin(this.animTime * 1.5 + phase) * 2.5;
      }
    }

    // Animated grain supply arrows & seasonal VFX
    this.drawSupplyLines();
    this.drawDynamicFx(dt);

    // Hardware gamepad polling (optional cursor nudge)
    this.pollGamepad(dt);
  }

  public applyActionFeedback(res: ActionResult): void {
    if (res.sound === 'click') this.audio.playClick();
    else if (res.sound === 'oar') this.audio.playOarSplash();
    else if (res.sound === 'coin') this.audio.playCoinClink();
    else if (res.sound === 'horn') this.audio.playWarHorn();
    else if (res.sound === 'season') this.audio.playSeasonChime();

    if (res.combatHex) {
      this.combatBursts.push({ col: res.combatHex.col, row: res.combatHex.row, t: 0 });
    }
    if (res.raidAthens) {
      this.raidFlashTime = 1.6;
      this.cameras.main.shake(260, 0.005);
    }
    if (res.tremor) {
      this.tremorTime = 2.2;
      this.cameras.main.shake(420, 0.008);
    }

    this.refreshAll();
    if (!res.ok && res.message) {
      this.ui.setBanner(res.message);
    }
  }

  public refreshAll(): void {
    if (!this.landGfx || !this.sim) return;
    this.drawTerrainAndGrid();
    this.rebuildLandmarks();
    this.syncUnitTokens();
    this.drawHighlights();
    this.drawSupplyLines();
    this.ui.render(this.sim);
  }

  private computeLayout(viewW: number, viewH: number): void {
    if (this.bgImage) {
      const scaleX = viewW / this.bgImage.width;
      const scaleY = viewH / this.bgImage.height;
      const cover = Math.max(scaleX, scaleY);
      this.bgImage.setPosition(viewW / 2, viewH / 2).setScale(cover);
    }

    // Reserve safe space for top HUD bar and bottom inspector/controls
    const topSafe = viewH < 460 ? 66 : 112;
    const bottomSafe = viewH < 460 ? 74 : 104;
    const sideSafe = viewW < 900 ? 24 : 52;

    const availW = Math.max(260, viewW - sideSafe * 2);
    const availH = Math.max(180, viewH - topSafe - bottomSafe);

    // Odd-r hex grid total width = sqrt(3) * (MAP_COLS + 0.5) * R
    // Total height = (1.5 * (MAP_ROWS - 1) + 2) * R
    const radiusByW = availW / (Math.sqrt(3) * (MAP_COLS + 0.5));
    const radiusByH = availH / (1.5 * (MAP_ROWS - 1) + 2);
    this.hexRadius = Math.max(22, Math.min(56, Math.min(radiusByW, radiusByH)));

    const totalW = Math.sqrt(3) * (MAP_COLS + 0.5) * this.hexRadius;
    const totalH = (1.5 * (MAP_ROWS - 1) + 2) * this.hexRadius;

    this.originX = (viewW - totalW) / 2 + (Math.sqrt(3) / 2) * this.hexRadius;
    this.originY = topSafe + (availH - totalH) / 2 + this.hexRadius;
  }

  private hexToPixel(col: number, row: number): { x: number; y: number } {
    const x = this.originX + this.hexRadius * Math.sqrt(3) * (col + (row & 1 ? 0.5 : 0));
    const y = this.originY + this.hexRadius * 1.5 * row;
    return { x, y };
  }

  private pixelToNearestHex(px: number, py: number): HexCell | null {
    let best: HexCell | null = null;
    let bestDistSq = this.hexRadius * this.hexRadius * 1.05;
    for (const h of this.sim.state.hexes) {
      const p = this.hexToPixel(h.col, h.row);
      const dx = px - p.x;
      const dy = py - p.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < bestDistSq) {
        bestDistSq = d2;
        best = h;
      }
    }
    return best;
  }

  private hexCorners(cx: number, cy: number, r: number): Phaser.Math.Vector2[] {
    const pts: Phaser.Math.Vector2[] = [];
    for (let i = 0; i < 6; i++) {
      const angle = Phaser.Math.DegToRad(60 * i - 30);
      pts.push(new Phaser.Math.Vector2(cx + r * Math.cos(angle), cy + r * Math.sin(angle)));
    }
    return pts;
  }

  private drawTerrainAndGrid(): void {
    this.landGfx.clear();
    this.gridGfx.clear();

    const r = this.hexRadius;

    for (const h of this.sim.state.hexes) {
      const { x, y } = this.hexToPixel(h.col, h.row);
      const pts = this.hexCorners(x, y, r - 1);

      if (h.terrain === 'land' || h.terrain === 'peloponnese' || h.terrain === 'sparta' || h.terrain === 'athens') {
        // Coastal shallow water halo
        const outer = this.hexCorners(x, y, r + 2.5);
        this.landGfx.fillStyle(0x9ec4c9, 0.35);
        this.landGfx.fillPoints(outer, true);

        // Marble / Parchment landmass fill
        let fillColor = 0xe8dcc0;
        if (h.terrain === 'peloponnese' || h.terrain === 'sparta') fillColor = 0xdec8b0;
        if (h.terrain === 'athens') fillColor = 0xefe5cf;

        this.landGfx.fillStyle(fillColor, 0.94);
        this.landGfx.fillPoints(pts, true);

        // Cartographic inner contour line
        const inner = this.hexCorners(x, y, r * 0.78);
        this.landGfx.lineStyle(1, 0x9b7f56, 0.4);
        this.landGfx.strokePoints(inner, true);

        // Crisp bronze coastline
        this.landGfx.lineStyle(2, 0x5c4327, 0.85);
        this.landGfx.strokePoints(pts, true);
      } else if (h.terrain === 'island') {
        // Marble circular/organic island contour inside sea hex
        this.landGfx.fillStyle(0xb5d6d6, 0.45);
        this.landGfx.fillCircle(x, y, r * 0.76);

        let rimColor = 0x4c9a5e; // Loyal green
        if (h.status === 'unrest') rimColor = 0xd9a441;
        else if (h.status === 'revolt' || h.status === 'defected') rimColor = 0xc0392b;

        this.landGfx.fillStyle(0xf1e7cf, 0.95);
        this.landGfx.fillCircle(x, y, r * 0.62);
        this.landGfx.lineStyle(2.5, rimColor, 0.95);
        this.landGfx.strokeCircle(x, y, r * 0.64);
      } else if (h.terrain === 'grain_port') {
        this.landGfx.fillStyle(0xd9a441, 0.32);
        this.landGfx.fillPoints(pts, true);
        this.landGfx.lineStyle(2, 0xe7c882, 0.9);
        this.landGfx.strokePoints(pts, true);
      }

      // Subtle bronze hex grid outline over all cells
      this.gridGfx.lineStyle(1, 0x5a4026, h.terrain === 'sea' ? 0.28 : 0.18);
      this.gridGfx.strokePoints(pts, true);
    }
  }

  private rebuildLandmarks(): void {
    this.landmarkContainer.removeAll(true);
    const r = this.hexRadius;
    const fontSize = Math.max(10, Math.round(r * 0.25));

    for (const h of this.sim.state.hexes) {
      const { x, y } = this.hexToPixel(h.col, h.row);

      if (h.terrain === 'athens') {
        const icon = this.add.image(x, y - r * 0.08, 'athens_city').setScale((r * 1.35) / 256);
        const label = this.makeMapLabel(x, y + r * 0.62, 'ATHENS', fontSize + 1, '#f4ead3', '#1d3c5c');
        this.landmarkContainer.add([icon, label]);
      } else if (h.terrain === 'sparta') {
        const icon = this.add.image(x, y - r * 0.08, 'sparta_city').setScale((r * 1.32) / 256);
        const label = this.makeMapLabel(x, y + r * 0.62, 'SPARTA', fontSize + 1, '#f4ead3', '#6b1f18');
        this.landmarkContainer.add([icon, label]);
      } else if (h.terrain === 'island') {
        const icon = this.add.image(x, y - r * 0.06, 'island_polis').setScale((r * 1.02) / 256);
        let bg = '#2c3d2e';
        if (h.status === 'unrest') bg = '#6b4c14';
        else if (h.status === 'revolt' || h.status === 'defected') bg = '#781d16';
        const tagText =
          h.status === 'defected'
            ? `${h.name} [SPARTA]`
            : h.status === 'revolt'
            ? `${h.name} [REVOLT]`
            : `${h.name} ${h.loyalty ?? 0}%`;
        const label = this.makeMapLabel(x, y + r * 0.6, tagText, fontSize, '#f8eed8', bg);
        this.landmarkContainer.add([icon, label]);
      } else if (h.terrain === 'grain_port') {
        const label = this.makeMapLabel(x, y, 'BLACK SEA\nGRAIN', fontSize, '#1f150a', '#e6bd67');
        this.landmarkContainer.add(label);
      }
    }
  }

  private makeMapLabel(
    x: number,
    y: number,
    text: string,
    fontSize: number,
    color: string,
    bgColor: string
  ): Phaser.GameObjects.Text {
    return this.add
      .text(x, y, text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: `${fontSize}px`,
        fontStyle: 'bold',
        color,
        backgroundColor: bgColor,
        padding: { x: 5, y: 2 },
        align: 'center',
      })
      .setOrigin(0.5, 0.5);
  }

  private syncUnitTokens(): void {
    const r = this.hexRadius;
    const activeIds = new Set(this.sim.state.units.map((u) => u.id));

    // Remove destroyed/disbanded units
    for (const [id, bundle] of this.unitBundles) {
      if (!activeIds.has(id)) {
        bundle.container.destroy();
        this.unitBundles.delete(id);
      }
    }

    // Create or update unit sprites
    for (const u of this.sim.state.units) {
      const { x, y } = this.hexToPixel(u.col, u.row);
      const texKey =
        u.kind === 'trireme'
          ? 'trireme_athens'
          : u.kind === 'supply'
          ? 'supply_ship'
          : u.kind === 'raider'
          ? 'trireme_sparta'
          : 'hoplite_sparta';
      const spriteScale = (r * 1.25) / 256;

      let bundle = this.unitBundles.get(u.id);
      if (!bundle) {
        const overextRing = this.add.circle(0, 0, r * 0.58, 0xd9a441, 0).setStrokeStyle(2.5, 0xf39c12, 0.9);
        const sprite = this.add.image(0, 0, texKey).setScale(spriteScale);
        const badgeColor = u.faction === 'athens' ? 0x245b8f : 0x99261d;
        const badgeBg = this.add.circle(r * 0.36, -r * 0.34, Math.max(9, r * 0.24), badgeColor, 0.95)
          .setStrokeStyle(1.5, 0xf4ead3, 0.9);
        const badgeText = this.add
          .text(r * 0.36, -r * 0.34, '', {
            fontFamily: 'Spectral, Georgia, serif',
            fontSize: `${Math.max(10, Math.round(r * 0.25))}px`,
            fontStyle: 'bold',
            color: '#ffffff',
          })
          .setOrigin(0.5, 0.5);

        const container = this.add.container(x, y, [overextRing, sprite, badgeBg, badgeText]);
        this.unitContainer.add(container);
        bundle = { container, sprite, badgeBg, badgeText, overextRing };
        this.unitBundles.set(u.id, bundle);
      } else {
        bundle.sprite.setScale(spriteScale);
        bundle.badgeBg.setPosition(r * 0.36, -r * 0.34).setRadius(Math.max(9, r * 0.24));
        bundle.badgeText.setPosition(r * 0.36, -r * 0.34);
        bundle.overextRing.setRadius(r * 0.58);

        // Smooth glide to new hex
        if (Math.hypot(bundle.container.x - x, bundle.container.y - y) > 4) {
          this.tweens.add({
            targets: bundle.container,
            x,
            y,
            duration: 240,
            ease: 'Sine.easeOut',
          });
        } else {
          bundle.container.setPosition(x, y);
        }
      }

      // Badge shows moves left for Athenian fleets, or strength% for Spartan forces
      if (u.faction === 'athens') {
        bundle.badgeText.setText(String(u.movesLeft));
        bundle.badgeBg.setFillStyle(u.movesLeft > 0 ? 0x245b8f : 0x55524a, 0.95);
        bundle.overextRing.setVisible(Boolean(u.isOverextended));
      } else {
        bundle.badgeText.setText(u.kind === 'hoplite' ? 'Λ' : '!');
        bundle.overextRing.setVisible(false);
      }
    }
  }

  private drawHighlights(): void {
    this.highlightGfx.clear();
    const s = this.sim.state;
    const r = this.hexRadius;

    // Highlight reachable hexes for selected Athenian unit
    const selUnit = this.sim.getUnitById(s.selectedUnitId);
    if (selUnit && selUnit.faction === 'athens') {
      const reachable = this.sim.getReachableHexIds(selUnit);
      for (const id of reachable) {
        const cell = this.sim.getHexById(id);
        if (!cell) continue;
        const { x, y } = this.hexToPixel(cell.col, cell.row);
        const pts = this.hexCorners(x, y, r - 3);
        const hasEnemy = this.sim.getUnitsAt(cell.col, cell.row).some((u) => u.faction === 'sparta');
        const fill = hasEnemy ? 0xd94336 : 0x3b86c9;
        this.highlightGfx.fillStyle(fill, hasEnemy ? 0.36 : 0.24);
        this.highlightGfx.fillPoints(pts, true);
        this.highlightGfx.lineStyle(2.5, hasEnemy ? 0xff8a7a : 0x7cc0f7, 0.95);
        this.highlightGfx.strokePoints(pts, true);
      }
    }

    // Selected hex crisp gold outline
    const selHex = this.sim.getHexById(s.selectedHexId);
    if (selHex) {
      const { x, y } = this.hexToPixel(selHex.col, selHex.row);
      const pts = this.hexCorners(x, y, r - 1.5);
      this.highlightGfx.lineStyle(3.2, 0xf7d88b, 1);
      this.highlightGfx.strokePoints(pts, true);
    }
  }

  private drawSupplyLines(): void {
    if (!this.laneGfx || !this.sim) return;
    this.laneGfx.clear();

    const blockedSet = new Set(this.sim.state.blockedLaneIds);
    const open = this.sim.state.grainRouteOpen;
    const pulse = 0.65 + 0.35 * Math.sin(this.animTime * 3.5);

    for (let i = 0; i < GRAIN_LANE_COORDS.length - 1; i++) {
      const a = GRAIN_LANE_COORDS[i];
      const b = GRAIN_LANE_COORDS[i + 1];
      const pa = this.hexToPixel(a.col, a.row);
      const pb = this.hexToPixel(b.col, b.row);

      const segBlocked = blockedSet.has(hexId(a.col, a.row)) || blockedSet.has(hexId(b.col, b.row));
      const color = segBlocked ? 0xe04838 : open ? 0xe5b952 : 0xc78f3b;
      const alpha = segBlocked ? pulse : 0.82;

      // Crisp supply line stroke
      this.laneGfx.lineStyle(segBlocked ? 4 : 3, color, alpha);
      this.laneGfx.lineBetween(pa.x, pa.y, pb.x, pb.y);

      // Animated directional chevron moving along the lane toward Athens
      const t = (this.animTime * 0.55 + i * 0.18) % 1;
      const mx = Phaser.Math.Linear(pa.x, pb.x, t);
      const my = Phaser.Math.Linear(pa.y, pb.y, t);
      const ang = Math.atan2(pb.y - pa.y, pb.x - pa.x);
      const headLen = Math.max(7, this.hexRadius * 0.22);

      this.laneGfx.fillStyle(segBlocked ? 0xff7b6b : 0xfff0c2, alpha);
      this.laneGfx.fillTriangle(
        mx + Math.cos(ang) * headLen,
        my + Math.sin(ang) * headLen,
        mx + Math.cos(ang + 2.45) * headLen * 0.8,
        my + Math.sin(ang + 2.45) * headLen * 0.8,
        mx + Math.cos(ang - 2.45) * headLen * 0.8,
        my + Math.sin(ang - 2.45) * headLen * 0.8
      );
    }
  }

  private drawDynamicFx(dt: number): void {
    this.fxGfx.clear();

    // Etesian wind streaks in Summer
    if (this.sim.state.activeEvent.windModifier < 0) {
      this.fxGfx.lineStyle(1.5, 0xf4ead3, 0.25);
      const w = this.scale.width;
      const h = this.scale.height;
      for (let i = 0; i < 14; i++) {
        const sx = ((i * 173 + this.animTime * 110) % (w + 120)) - 60;
        const sy = ((i * 97 + this.animTime * 180) % (h + 80)) - 40;
        this.fxGfx.lineBetween(sx, sy, sx - 24, sy + 36);
      }
    }

    // Volcanic ash tremor haze
    if (this.tremorTime > 0) {
      this.tremorTime = Math.max(0, this.tremorTime - dt);
      const a = Math.min(0.32, this.tremorTime * 0.16);
      this.fxGfx.fillStyle(0x52453b, a);
      this.fxGfx.fillRect(0, 0, this.scale.width, this.scale.height);
    }

    // Spartan harvest raid arrow from Sparta -> Athens
    if (this.raidFlashTime > 0) {
      this.raidFlashTime = Math.max(0, this.raidFlashTime - dt);
      const sp = this.hexToPixel(SPARTA_COORD.col, SPARTA_COORD.row);
      const at = this.hexToPixel(ATHENS_COORD.col, ATHENS_COORD.row);
      const a = Math.min(0.9, this.raidFlashTime * 0.7);
      this.fxGfx.lineStyle(5, 0xe04838, a);
      this.fxGfx.lineBetween(sp.x, sp.y, at.x, at.y);
      this.fxGfx.strokeCircle(at.x, at.y, this.hexRadius * (1.2 - this.raidFlashTime * 0.25));
    }

    // Naval combat bursts
    for (let i = this.combatBursts.length - 1; i >= 0; i--) {
      const b = this.combatBursts[i];
      b.t += dt;
      if (b.t > 0.75) {
        this.combatBursts.splice(i, 1);
        continue;
      }
      const p = this.hexToPixel(b.col, b.row);
      const prog = b.t / 0.75;
      this.fxGfx.lineStyle(3.5, 0xf7d88b, 1 - prog);
      this.fxGfx.strokeCircle(p.x, p.y, this.hexRadius * (0.35 + prog * 0.95));
    }
  }

  private pollGamepad(dt: number): void {
    if (this.gamepadCooldown > 0) {
      this.gamepadCooldown -= dt;
      return;
    }
    if (this.sim.state.screen !== 'playing') return;
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads[0];
    if (!pad) return;

    const dx = Math.abs(pad.axes[0] ?? 0) > 0.55 ? Math.sign(pad.axes[0]) : 0;
    const dy = Math.abs(pad.axes[1] ?? 0) > 0.55 ? Math.sign(pad.axes[1]) : 0;
    if (dx !== 0 || dy !== 0) {
      const cur = this.sim.getHexById(this.sim.state.selectedHexId) ?? this.sim.state.hexes[0];
      const nc = Phaser.Math.Clamp(cur.col + dx, 0, MAP_COLS - 1);
      const nr = Phaser.Math.Clamp(cur.row + dy, 0, MAP_ROWS - 1);
      const res = this.sim.selectHex(nc, nr);
      this.applyActionFeedback(res);
      this.gamepadCooldown = 0.22;
    } else if (pad.buttons[9]?.pressed) {
      // Start button -> End Season
      const res = this.sim.endSeason();
      this.applyActionFeedback(res);
      this.gamepadCooldown = 0.5;
    }
  }
}
