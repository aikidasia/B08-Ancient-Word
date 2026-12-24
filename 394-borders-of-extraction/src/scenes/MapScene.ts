import Phaser from 'phaser';
import { SimulationEngine } from '../simulation';
import { CorridorEdge, MapNode, ResourceType, ScenarioData, SimulationState } from '../types';

const ATLAS_W = 1200;
const ATLAS_H = 760;

const ICON_KEY_BY_KIND: Record<MapNode['kind'], string> = {
  mine_copper: 'icon_mine_copper',
  rubber: 'icon_rubber',
  palm_oil: 'icon_palm_oil',
  port: 'icon_port',
  city: 'icon_city',
  fort: 'icon_fort'
};

const RESOURCE_COLORS: Record<ResourceType, number> = {
  rubber: 0x4f7036,
  copper: 0xb35d2e,
  palm_oil: 0xc98b24,
  none: 0x246662
};

interface NodeVisual {
  id: string;
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Graphics;
  labelBg: Phaser.GameObjects.Graphics;
  labelText: Phaser.GameObjects.Text;
}

export class MapScene extends Phaser.Scene {
  private sim!: SimulationEngine;
  private backdrop!: Phaser.GameObjects.TileSprite;
  private oceanGfx!: Phaser.GameObjects.Graphics;
  private terrainGfx!: Phaser.GameObjects.Graphics;
  private indigenousGfx!: Phaser.GameObjects.Graphics;
  private colonialGfx!: Phaser.GameObjects.Graphics;
  private railGfx!: Phaser.GameObjects.Graphics;
  private flowGfx!: Phaser.GameObjects.Graphics;
  private compass!: Phaser.GameObjects.Image;

  private mapLabels: Phaser.GameObjects.Text[] = [];
  private indigenousLabels: Phaser.GameObjects.Text[] = [];
  private colonialLabels: Phaser.GameObjects.Text[] = [];
  private nodeVisuals: Map<string, NodeVisual> = new Map();

  private flowPhase = 0;
  private isDragging = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private camStartX = 0;
  private camStartY = 0;
  private dragMoved = false;
  private baseZoom = 1;
  private userZoomFactor = 1;

  private onStateChangedBound = () => this.refreshVisuals();
  private onScenarioChangedBound = () => this.rebuildScenarioLayers();
  private onResizeBound = () => this.applyCameraLayout();

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindSimulation(sim: SimulationEngine): void {
    this.sim = sim;
  }

  public preload(): void {
    this.load.image('parchment_atlas', 'assets/backgrounds/parchment_atlas.png');
    this.load.image('icon_mine_copper', 'assets/sprites/icon_mine_copper.png');
    this.load.image('icon_rubber', 'assets/sprites/icon_rubber.png');
    this.load.image('icon_palm_oil', 'assets/sprites/icon_palm_oil.png');
    this.load.image('icon_port', 'assets/sprites/icon_port.png');
    this.load.image('icon_city', 'assets/sprites/icon_city.png');
    this.load.image('icon_fort', 'assets/sprites/icon_fort.png');
    this.load.image('compass_rose', 'assets/sprites/compass_rose.png');
  }

  public create(): void {
    this.flowPhase = 0;
    this.isDragging = false;
    this.dragMoved = false;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.camStartX = 0;
    this.camStartY = 0;
    this.userZoomFactor = 1;
    this.nodeVisuals.clear();
    this.mapLabels = [];
    this.indigenousLabels = [];
    this.colonialLabels = [];

    // Seamless parchment backdrop covering wide pan bounds
    this.backdrop = this.add.tileSprite(ATLAS_W / 2, ATLAS_H / 2, 3200, 2200, 'parchment_atlas');
    this.backdrop.setDepth(0);

    // Layered graphics stack
    this.oceanGfx = this.add.graphics().setDepth(2);
    this.terrainGfx = this.add.graphics().setDepth(4);
    this.indigenousGfx = this.add.graphics().setDepth(6);
    this.colonialGfx = this.add.graphics().setDepth(8);
    this.railGfx = this.add.graphics().setDepth(10);
    this.flowGfx = this.add.graphics().setDepth(12);

    this.compass = this.add.image(118, ATLAS_H - 110, 'compass_rose');
    this.compass.setScale(0.46);
    this.compass.setAlpha(0.84);
    this.compass.setDepth(14);

    this.setupCameraControls();
    this.rebuildScenarioLayers();
    this.applyCameraLayout();

    if (this.sim) {
      this.sim.on('stateChanged', this.onStateChangedBound);
      this.sim.on('scenarioChanged', this.onScenarioChangedBound);
    }
    this.scale.on('resize', this.onResizeBound);

    this.events.once('shutdown', () => {
      if (this.sim) {
        this.sim.off('stateChanged', this.onStateChangedBound);
        this.sim.off('scenarioChanged', this.onScenarioChangedBound);
      }
      this.scale.off('resize', this.onResizeBound);
    });
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta, 50) / 1000;
    this.flowPhase = (this.flowPhase + dt * 0.42) % 1;
    this.drawAnimatedFlows();
    this.updateNodePulse();
  }

  public zoomBy(factor: number): void {
    this.userZoomFactor = Phaser.Math.Clamp(this.userZoomFactor * factor, 0.75, 2.1);
    this.cameras.main.setZoom(this.baseZoom * this.userZoomFactor);
  }

  public resetView(): void {
    this.userZoomFactor = 1;
    this.applyCameraLayout();
  }

  private setupCameraControls(): void {
    const cam = this.cameras.main;
    cam.setBounds(-300, -200, ATLAS_W + 600, ATLAS_H + 400);

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.isDragging = true;
      this.dragMoved = false;
      this.dragStartX = pointer.x;
      this.dragStartY = pointer.y;
      this.camStartX = cam.scrollX;
      this.camStartY = cam.scrollY;
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.isDragging || !pointer.isDown) return;
      const dx = pointer.x - this.dragStartX;
      const dy = pointer.y - this.dragStartY;
      if (Math.hypot(dx, dy) > 7) {
        this.dragMoved = true;
      }
      if (this.dragMoved) {
        cam.scrollX = this.camStartX - dx / cam.zoom;
        cam.scrollY = this.camStartY - dy / cam.zoom;
      }
    });

    this.input.on('pointerup', () => {
      this.isDragging = false;
    });

    this.input.on('wheel', (_pointer: Phaser.Input.Pointer, _gos: unknown[], _dx: number, dy: number) => {
      const factor = dy > 0 ? 0.92 : 1.09;
      this.zoomBy(factor);
    });
  }

  private applyCameraLayout(): void {
    if (!this.cameras || !this.cameras.main) return;
    const w = this.scale.width;
    const h = this.scale.height;
    // Account for top/bottom bars and side docks on wide screens
    const usableW = w > 900 ? Math.max(460, w - 440) : Math.max(320, w - 120);
    const usableH = Math.max(260, h - 115);

    this.baseZoom = Math.min(usableW / ATLAS_W, usableH / ATLAS_H) * 1.04;
    this.baseZoom = Phaser.Math.Clamp(this.baseZoom, 0.36, 1.35);

    const cam = this.cameras.main;
    cam.setZoom(this.baseZoom * this.userZoomFactor);
    // Slightly offset center horizontally on wide screens so the map sits centered between left dock & right inspector
    const offsetX = w > 900 ? 45 : 0;
    cam.centerOn(ATLAS_W / 2 + offsetX, ATLAS_H / 2 + 8);
  }

  private clearDynamicLabels(): void {
    for (const t of this.mapLabels) t.destroy();
    for (const t of this.indigenousLabels) t.destroy();
    for (const t of this.colonialLabels) t.destroy();
    this.mapLabels = [];
    this.indigenousLabels = [];
    this.colonialLabels = [];

    for (const nv of this.nodeVisuals.values()) {
      nv.container.destroy();
    }
    this.nodeVisuals.clear();
  }

  private rebuildScenarioLayers(): void {
    if (!this.sim) return;
    this.clearDynamicLabels();

    const sc = this.sim.scenario;
    this.drawBaseGeography(sc);
    this.buildNodeSprites(this.sim.state);
    this.refreshVisuals();
  }

  private drawBaseGeography(sc: ScenarioData): void {
    this.oceanGfx.clear();
    this.terrainGfx.clear();

    // Subtle ocean watercolor wash over the parchment
    this.oceanGfx.fillStyle(0xb9c7c4, 0.44);
    this.oceanGfx.fillRect(-300, -200, ATLAS_W + 600, ATLAS_H + 400);

    // Draw landmass parchment shapes with antique double coastal ink outline
    for (const feat of sc.topography) {
      if (feat.kind === 'landmass') {
        const pts = feat.points.map(([x, y]) => new Phaser.Math.Vector2(x, y));
        // Coastal bathymetry halo
        this.oceanGfx.lineStyle(14, 0x8ea3a2, 0.32);
        this.strokePolygon(this.oceanGfx, pts);
        this.oceanGfx.lineStyle(6, 0x6e8586, 0.35);
        this.strokePolygon(this.oceanGfx, pts);

        // Warm parchment land fill
        this.oceanGfx.fillStyle(0xeadfc6, 0.94);
        this.oceanGfx.fillPoints(pts, true);

        // Crisp engraved coastline
        this.oceanGfx.lineStyle(2.5, 0x52402e, 0.85);
        this.strokePolygon(this.oceanGfx, pts);
      }
    }

    // Terrain features (drawn onto terrainGfx so Terrain toggle controls visibility)
    for (const feat of sc.topography) {
      const pts = feat.points.map(([x, y]) => new Phaser.Math.Vector2(x, y));
      if (feat.kind === 'jungle') {
        this.terrainGfx.fillStyle(0x6e8455, 0.24);
        this.terrainGfx.fillPoints(pts, true);
        this.terrainGfx.lineStyle(1.5, 0x4f6339, 0.4);
        this.strokePolygon(this.terrainGfx, pts);
        this.drawCanopyHatch(feat.points);
      } else if (feat.kind === 'mountain') {
        this.terrainGfx.fillStyle(0x9a8263, 0.25);
        this.terrainGfx.fillPoints(pts, true);
        this.drawMountainPeaks(feat.points);
      } else if (feat.kind === 'lake') {
        this.terrainGfx.fillStyle(0x88a5a8, 0.65);
        this.terrainGfx.fillPoints(pts, true);
        this.terrainGfx.lineStyle(1.5, 0x4b6466, 0.7);
        this.strokePolygon(this.terrainGfx, pts);
      } else if (feat.kind === 'river') {
        this.terrainGfx.lineStyle(5, 0x6f949a, 0.72);
        this.terrainGfx.beginPath();
        feat.points.forEach(([x, y], idx) => {
          if (idx === 0) this.terrainGfx.moveTo(x, y);
          else this.terrainGfx.lineTo(x, y);
        });
        this.terrainGfx.strokePath();
        this.terrainGfx.lineStyle(1.8, 0xb8d1d4, 0.55);
        this.terrainGfx.beginPath();
        feat.points.forEach(([x, y], idx) => {
          if (idx === 0) this.terrainGfx.moveTo(x, y);
          else this.terrainGfx.lineTo(x, y);
        });
        this.terrainGfx.strokePath();
      }

      if (feat.label && feat.points.length > 0) {
        const cx = feat.points.reduce((s, p) => s + p[0], 0) / feat.points.length;
        const cy = feat.points.reduce((s, p) => s + p[1], 0) / feat.points.length;
        const lbl = this.add.text(cx, cy, feat.label.toUpperCase(), {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'italic',
          color: '#5a4a38',
          letterSpacing: 2
        });
        lbl.setOrigin(0.5);
        lbl.setAlpha(0.75);
        lbl.setDepth(5);
        this.mapLabels.push(lbl);
      }
    }

    // Engraved atlas frame border
    this.oceanGfx.lineStyle(3, 0x6e5539, 0.65);
    this.oceanGfx.strokeRect(26, 26, ATLAS_W - 52, ATLAS_H - 52);
    this.oceanGfx.lineStyle(1, 0x6e5539, 0.45);
    this.oceanGfx.strokeRect(34, 34, ATLAS_W - 68, ATLAS_H - 68);
  }

  private drawMountainPeaks(points: Array<[number, number]>): void {
    const minX = Math.min(...points.map((p) => p[0]));
    const maxX = Math.max(...points.map((p) => p[0]));
    const minY = Math.min(...points.map((p) => p[1]));
    const maxY = Math.max(...points.map((p) => p[1]));

    this.terrainGfx.lineStyle(1.6, 0x5c4632, 0.6);
    for (let y = minY + 26; y < maxY - 18; y += 34) {
      for (let x = minX + 26; x < maxX - 24; x += 42) {
        const jitterX = ((x * 13 + y * 7) % 15) - 7;
        const px = x + jitterX;
        this.terrainGfx.beginPath();
        this.terrainGfx.moveTo(px - 13, y + 8);
        this.terrainGfx.lineTo(px, y - 9);
        this.terrainGfx.lineTo(px + 13, y + 8);
        this.terrainGfx.strokePath();
        // Right slope shadow hatching
        this.terrainGfx.lineStyle(1, 0x5c4632, 0.35);
        this.terrainGfx.lineBetween(px, y - 9, px + 5, y + 7);
        this.terrainGfx.lineStyle(1.6, 0x5c4632, 0.6);
      }
    }
  }

  private drawCanopyHatch(points: Array<[number, number]>): void {
    const minX = Math.min(...points.map((p) => p[0]));
    const maxX = Math.max(...points.map((p) => p[0]));
    const minY = Math.min(...points.map((p) => p[1]));
    const maxY = Math.max(...points.map((p) => p[1]));

    this.terrainGfx.lineStyle(1.2, 0x455c33, 0.42);
    for (let y = minY + 22; y < maxY - 18; y += 30) {
      for (let x = minX + 24; x < maxX - 20; x += 36) {
        const ox = ((x * 11 + y * 5) % 14) - 7;
        this.terrainGfx.strokeCircle(x + ox, y, 6);
      }
    }
  }

  private strokePolygon(gfx: Phaser.GameObjects.Graphics, pts: Array<{ x: number; y: number }>): void {
    if (pts.length < 2) return;
    gfx.beginPath();
    gfx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      gfx.lineTo(pts[i].x, pts[i].y);
    }
    gfx.closePath();
    gfx.strokePath();
  }

  private buildNodeSprites(state: SimulationState): void {
    for (const node of state.nodes) {
      const container = this.add.container(node.x, node.y);
      container.setDepth(16);

      const ring = this.add.graphics();
      const sprite = this.add.image(0, 0, ICON_KEY_BY_KIND[node.kind]);
      sprite.setScale(0.24); // 256 * 0.24 ≈ 61px crisp mipmapped medallion
      sprite.setInteractive({ useHandCursor: true });

      sprite.on('pointerup', () => {
        if (this.dragMoved) return;
        this.sim.selectNode(node.id);
      });

      const labelText = this.add.text(0, 38, node.name, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#271e15'
      });
      labelText.setOrigin(0.5, 0.5);

      const padX = 7;
      const bw = labelText.width + padX * 2;
      const bh = 19;
      const labelBg = this.add.graphics();
      labelBg.fillStyle(0xf6efde, 0.9);
      labelBg.fillRoundedRect(-bw / 2, 38 - bh / 2, bw, bh, 3);
      labelBg.lineStyle(1, 0x8c7048, 0.7);
      labelBg.strokeRoundedRect(-bw / 2, 38 - bh / 2, bw, bh, 3);

      container.add([ring, sprite, labelBg, labelText]);
      this.nodeVisuals.set(node.id, {
        id: node.id,
        container,
        sprite,
        ring,
        labelBg,
        labelText
      });
    }
  }

  private refreshVisuals(): void {
    if (!this.sim || !this.indigenousGfx) return;
    const state = this.sim.state;
    const sc = this.sim.scenario;

    // 1. Terrain visibility
    this.terrainGfx.setVisible(state.layers.terrain);
    for (const lbl of this.mapLabels) lbl.setVisible(state.layers.terrain);

    // 2. Indigenous borders
    this.indigenousGfx.clear();
    for (const t of this.indigenousLabels) t.destroy();
    this.indigenousLabels = [];

    if (state.layers.indigenous) {
      for (const reg of sc.indigenousRegions) {
        const pts = reg.points.map(([x, y]) => new Phaser.Math.Vector2(x, y));
        this.indigenousGfx.fillStyle(reg.color, 0.16);
        this.indigenousGfx.fillPoints(pts, true);

        // Organic dashed polity boundary
        this.drawDashedPolyline(this.indigenousGfx, reg.points, true, reg.color, 2.5, 0.78, 10, 7);

        const lbl = this.add.text(reg.labelX, reg.labelY, reg.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '14px',
          fontStyle: 'bold italic',
          color: '#4c3825'
        });
        lbl.setOrigin(0.5);
        lbl.setAlpha(0.75);
        lbl.setDepth(7);
        this.indigenousLabels.push(lbl);
      }
    }

    // 3. Artificial colonial borders
    this.colonialGfx.clear();
    for (const t of this.colonialLabels) t.destroy();
    this.colonialLabels = [];

    if (state.layers.colonial) {
      for (const line of state.colonialBorders) {
        const strokeColor = line.treatyLocked ? 0x246662 : line.color;
        this.colonialGfx.lineStyle(3.2, strokeColor, 0.88);
        this.colonialGfx.beginPath();
        line.points.forEach(([x, y], idx) => {
          if (idx === 0) this.colonialGfx.moveTo(x, y);
          else this.colonialGfx.lineTo(x, y);
        });
        this.colonialGfx.strokePath();

        // Rigid surveyor cross-ticks emphasizing artificial straight-line borders
        for (let i = 0; i < line.points.length - 1; i++) {
          const [x1, y1] = line.points[i];
          const [x2, y2] = line.points[i + 1];
          const dist = Math.hypot(x2 - x1, y2 - y1);
          const steps = Math.max(2, Math.floor(dist / 26));
          const nx = -(y2 - y1) / dist;
          const ny = (x2 - x1) / dist;
          this.colonialGfx.lineStyle(1.6, strokeColor, 0.75);
          for (let s = 1; s < steps; s++) {
            const t = s / steps;
            const px = x1 + (x2 - x1) * t;
            const py = y1 + (y2 - y1) * t;
            this.colonialGfx.lineBetween(px - nx * 5, py - ny * 5, px + nx * 5, py + ny * 5);
          }
        }

        const mid = line.points[Math.floor(line.points.length / 2)];
        const tag = line.treatyLocked ? `${line.label} [TREATY]` : line.label;
        const lbl = this.add.text(mid[0], mid[1] - 14, tag.toUpperCase(), {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '10.5px',
          color: line.treatyLocked ? '#194c49' : '#781f1a',
          backgroundColor: 'rgba(246, 239, 222, 0.84)',
          padding: { x: 4, y: 2 }
        });
        lbl.setOrigin(0.5);
        lbl.setDepth(9);
        this.colonialLabels.push(lbl);
      }
    }

    // 4. Rail Corridors & Local Networks
    this.drawCorridors(state);
    this.drawNodeRings(state);
    this.drawAnimatedFlows();
  }

  private drawCorridors(state: SimulationState): void {
    this.railGfx.clear();

    for (const edge of state.edges) {
      const a = this.sim.getNode(edge.from);
      const b = this.sim.getNode(edge.to);
      if (!a || !b) continue;

      const isAdjacentToSelected =
        state.selectedNodeId === edge.from || state.selectedNodeId === edge.to;

      if (edge.network === 'none') {
        const alpha = state.buildMode !== 'inspect' && isAdjacentToSelected ? 0.78 : 0.28;
        const color =
          state.buildMode === 'extractive' && isAdjacentToSelected
            ? 0x9e2f28
            : state.buildMode === 'local' && isAdjacentToSelected
              ? 0x246662
              : 0x6b5640;
        this.drawDashedPolyline(
          this.railGfx,
          [[a.x, a.y], [b.x, b.y]],
          false,
          color,
          state.buildMode !== 'inspect' && isAdjacentToSelected ? 3 : 1.6,
          alpha,
          7,
          7
        );
      } else if (edge.network === 'extractive') {
        // Iron-red double extractive rail with cross-ties
        this.drawRailTrack(a.x, a.y, b.x, b.y, 0x8f2720, true);
      } else {
        // Integrated local network (warm teal double line with soft golden aura)
        this.railGfx.lineStyle(9, 0x246662, 0.16);
        this.railGfx.lineBetween(a.x, a.y, b.x, b.y);
        this.drawRailTrack(a.x, a.y, b.x, b.y, 0x1f6b66, false);
      }
    }
  }

  private drawRailTrack(x1: number, y1: number, x2: number, y2: number, color: number, sleepers: boolean): void {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    if (dist < 1) return;
    const nx = -(y2 - y1) / dist;
    const ny = (x2 - x1) / dist;

    // Twin rails
    this.railGfx.lineStyle(2.4, color, 0.94);
    this.railGfx.lineBetween(x1 + nx * 2.5, y1 + ny * 2.5, x2 + nx * 2.5, y2 + ny * 2.5);
    this.railGfx.lineBetween(x1 - nx * 2.5, y1 - ny * 2.5, x2 - nx * 2.5, y2 - ny * 2.5);

    if (sleepers) {
      const steps = Math.max(3, Math.floor(dist / 12));
      this.railGfx.lineStyle(1.6, 0x3b261d, 0.72);
      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const px = x1 + (x2 - x1) * t;
        const py = y1 + (y2 - y1) * t;
        this.railGfx.lineBetween(px - nx * 5.2, py - ny * 5.2, px + nx * 5.2, py + ny * 5.2);
      }
    }
  }

  private drawAnimatedFlows(): void {
    if (!this.flowGfx || !this.sim) return;
    this.flowGfx.clear();
    const state = this.sim.state;
    if (!state.layers.flows) return;

    const portConnected = this.sim.computePortConnectedNodes();

    for (const edge of state.edges) {
      if (edge.network === 'none') continue;
      const a = this.sim.getNode(edge.from);
      const b = this.sim.getNode(edge.to);
      if (!a || !b) continue;

      const blocked = a.unrestStrike || b.unrestStrike;
      if (blocked) continue;

      // Determine flow direction (resource -> port if extractive)
      let start = a;
      let end = b;
      if (a.kind === 'port' && b.kind !== 'port') {
        start = b;
        end = a;
      }

      const activeExport = edge.network === 'extractive' && (portConnected.has(a.id) || portConnected.has(b.id));
      const color =
        edge.network === 'local'
          ? 0xd49b35
          : activeExport
            ? RESOURCE_COLORS[edge.flowResource]
            : 0x9e2f28;

      const dx = end.x - start.x;
      const dy = end.y - start.y;
      const angle = Math.atan2(dy, dx);
      const count = 3;

      for (let i = 0; i < count; i++) {
        const t = (this.flowPhase + i / count) % 1;
        const px = start.x + dx * t;
        const py = start.y + dy * t;
        this.drawChevron(px, py, angle, color);
      }
    }
  }

  private drawChevron(x: number, y: number, angle: number, color: number): void {
    const size = 7;
    const tipX = x + Math.cos(angle) * size;
    const tipY = y + Math.sin(angle) * size;
    const leftX = x + Math.cos(angle + 2.45) * size;
    const leftY = y + Math.sin(angle + 2.45) * size;
    const rightX = x + Math.cos(angle - 2.45) * size;
    const rightY = y + Math.sin(angle - 2.45) * size;

    this.flowGfx.fillStyle(color, 0.95);
    this.flowGfx.fillTriangle(tipX, tipY, leftX, leftY, rightX, rightY);
    this.flowGfx.lineStyle(1, 0xfdf8ee, 0.85);
    this.flowGfx.strokeTriangle(tipX, tipY, leftX, leftY, rightX, rightY);
  }

  private drawNodeRings(state: SimulationState): void {
    for (const node of state.nodes) {
      const nv = this.nodeVisuals.get(node.id);
      if (!nv) continue;
      const g = nv.ring;
      g.clear();

      const isSelected = state.selectedNodeId === node.id;
      const isPending = state.pendingFromNodeId === node.id && state.buildMode !== 'inspect';

      // Selection brass halo
      if (isSelected || isPending) {
        g.lineStyle(3.5, isPending ? 0x9e2f28 : 0xb87e28, 0.95);
        g.strokeCircle(0, 0, 36);
        g.fillStyle(0xd9a84e, 0.18);
        g.fillCircle(0, 0, 36);
      }

      // Fortification shield ring (when Terrain & Defense layer is active or node fortified)
      if (node.fortified) {
        g.lineStyle(2.5, 0x246662, 0.9);
        g.strokeCircle(0, 0, 32);
      }

      // Resource reserve arc on resource nodes
      if (node.resource !== 'none') {
        const frac = node.reserves / 100;
        const arcColor = node.reserves <= 20 ? 0x9e2f28 : RESOURCE_COLORS[node.resource];
        g.lineStyle(4, 0x3b2d1f, 0.25);
        g.beginPath();
        g.arc(0, 0, 32, -Math.PI / 2, Math.PI * 1.5, false);
        g.strokePath();

        if (frac > 0) {
          g.lineStyle(4, arcColor, 0.92);
          g.beginPath();
          g.arc(0, 0, 32, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac, false);
          g.strokePath();
        }
      }

      // Labor strike warning ring
      if (node.unrestStrike) {
        g.lineStyle(3.5, 0xc92a22, 0.95);
        g.strokeCircle(0, 0, 40);
      }
    }
  }

  private updateNodePulse(): void {
    if (!this.sim) return;
    const pulse = 1 + Math.sin(this.flowPhase * Math.PI * 2) * 0.06;
    for (const node of this.sim.state.nodes) {
      const nv = this.nodeVisuals.get(node.id);
      if (!nv) continue;
      if (node.unrestStrike) {
        nv.sprite.setScale(0.24 * pulse);
        nv.sprite.setTint(0xffb3ad);
      } else if (this.sim.state.selectedNodeId === node.id) {
        nv.sprite.setScale(0.26);
        nv.sprite.clearTint();
      } else {
        nv.sprite.setScale(0.24);
        nv.sprite.clearTint();
      }
    }
  }

  private drawDashedPolyline(
    gfx: Phaser.GameObjects.Graphics,
    points: Array<[number, number]>,
    closed: boolean,
    color: number,
    width: number,
    alpha: number,
    dashLen: number,
    gapLen: number
  ): void {
    gfx.lineStyle(width, color, alpha);
    const total = closed ? points.length : points.length - 1;
    for (let i = 0; i < total; i++) {
      const [x1, y1] = points[i];
      const [x2, y2] = points[(i + 1) % points.length];
      const dist = Math.hypot(x2 - x1, y2 - y1);
      if (dist < 1) continue;
      const ux = (x2 - x1) / dist;
      const uy = (y2 - y1) / dist;
      let d = 0;
      while (d < dist) {
        const segEnd = Math.min(d + dashLen, dist);
        gfx.lineBetween(x1 + ux * d, y1 + uy * d, x1 + ux * segEnd, y1 + uy * segEnd);
        d += dashLen + gapLen;
      }
    }
  }
}
