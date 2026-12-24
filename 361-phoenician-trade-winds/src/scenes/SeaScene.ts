import Phaser from 'phaser';
import {
  CARTHAGE_TIERS,
  COVES,
  GOODS,
  PORTS,
  REEFS,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  createContract,
  getPortPrice,
} from '../data/worldData';
import { gameAudio } from '../systems/audio';
import { gameBus } from '../systems/events';
import {
  Contract,
  GameScreen,
  GoodId,
  HudSnapshot,
  PlayerCargo,
  PortConfig,
  WeatherKind,
} from '../types';

interface PirateEntity {
  sprite: Phaser.GameObjects.Sprite;
  homeX: number;
  homeY: number;
  patrolAngle: number;
  vx: number;
  vy: number;
  chasing: boolean;
  raidCooldown: number;
}

interface RivalEntity {
  name: string;
  sprite: Phaser.GameObjects.Sprite;
  label: Phaser.GameObjects.Text;
  routeIdx: number;
  route: string[];
  speed: number;
}

interface LighthouseVisual {
  x: number;
  y: number;
  glow: Phaser.GameObjects.Image;
  beam: Phaser.GameObjects.Graphics;
  phase: number;
}

export class SeaScene extends Phaser.Scene {
  // Core state
  public screen: GameScreen = 'title';
  public silver = 180;
  public bestSilver = 180;
  public hull = 100;
  public maxHull = 100;
  public cargo: PlayerCargo = { purple_dye: 0, cedar_timber: 0, silver_ore: 0 };
  public cargoCapacity = 12;
  public alphabetPorts: string[] = [];
  public carthageTier = 0;
  public contractsWon = 0;
  public contractCounter = 0;
  public activeContract: Contract | null = null;
  public weather: WeatherKind = 'clear';
  public weatherTimer = 36;
  public shelteredAt: string | null = null;
  public nearbyPortId: string | null = null;
  public activePortId: string | null = null;
  public victoryAcknowledged = false;

  // Player ship kinematics
  public playerSprite!: Phaser.GameObjects.Sprite;
  private playerVx = 0;
  private playerVy = 0;
  private playerAngle = Math.PI; // Facing west from Tyre toward the Mediterranean
  private damageInvulnTimer = 0;
  private galeDamageAccum = 0;
  private wakeTimer = 0;
  private hudEmitTimer = 0;

  // Waypoint autopilot
  private waypoint: { x: number; y: number } | null = null;
  private waypointGfx!: Phaser.GameObjects.Graphics;

  // World visuals
  private seaTile!: Phaser.GameObjects.TileSprite;
  private lighthouses: LighthouseVisual[] = [];
  private pirates: PirateEntity[] = [];
  private rivals: RivalEntity[] = [];
  private worldOverlayGfx!: Phaser.GameObjects.Graphics;
  private fogOverlayGfx!: Phaser.GameObjects.Graphics;
  private minimapGfx!: Phaser.GameObjects.Graphics;
  private northStarLabel!: Phaser.GameObjects.Text;
  private windStreaks: Array<{ x: number; y: number; len: number; speed: number }> = [];

  // Input
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys!: {
    W: Phaser.Input.Keyboard.Key;
    A: Phaser.Input.Keyboard.Key;
    S: Phaser.Input.Keyboard.Key;
    D: Phaser.Input.Keyboard.Key;
    E: Phaser.Input.Keyboard.Key;
    SPACE: Phaser.Input.Keyboard.Key;
  };

  private resizeHandler?: () => void;
  private busUnsubs: Array<() => void> = [];

  constructor() {
    super({ key: 'SeaScene' });
  }

  preload(): void {
    this.load.image('mediterranean_sea', 'assets/backgrounds/mediterranean_sea.png');
    this.load.image('player_galley', 'assets/sprites/player_galley.png');
    this.load.image('pirate_galley', 'assets/sprites/pirate_galley.png');
    this.load.image('rival_galley', 'assets/sprites/rival_galley.png');
    this.load.image('port_city', 'assets/sprites/port_city.png');
    this.load.image('carthage_colony', 'assets/sprites/carthage_colony.png');
    this.load.image('shelter_cove', 'assets/sprites/shelter_cove.png');
    this.load.image('reef_shoal', 'assets/sprites/reef_shoal.png');
  }

  create(): void {
    this.resetRunState();
    this.ensureProceduralTextures();

    // Seamless Mediterranean sea background
    this.seaTile = this.add
      .tileSprite(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, WORLD_WIDTH, WORLD_HEIGHT, 'mediterranean_sea')
      .setDepth(0);

    // World overlay graphics (trade route lines, harbor rings, pirate chase lines, North Star compass)
    this.worldOverlayGfx = this.add.graphics().setDepth(5);
    this.waypointGfx = this.add.graphics().setDepth(6);

    // Build reefs, coves, and ports
    this.buildReefs();
    this.buildCoves();
    this.buildPorts();

    // Player Phoenician Galley starting near Tyre
    this.playerSprite = this.add
      .sprite(2490, 960, 'player_galley')
      .setScale(0.32)
      .setDepth(15)
      .setRotation(this.playerAngle + Math.PI / 2);

    // Spawn AI Pirates & Rival Phoenician Captains
    this.buildPirates();
    this.buildRivals();

    // Screen-space atmospheric fog / gale wind & North Star constellation overlay
    this.fogOverlayGfx = this.add.graphics().setScrollFactor(0).setDepth(40);
    this.northStarLabel = this.add
      .text(0, 0, '★ POLARIS — FOLLOW STARLIGHT TO HARBOR', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#ffe89a',
        stroke: '#0a1f36',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0)
      .setScrollFactor(0)
      .setDepth(42)
      .setVisible(false);

    // Screen-space Minimap
    this.minimapGfx = this.add.graphics().setScrollFactor(0).setDepth(45);

    // Seed wind streaks for gale weather
    this.windStreaks = [];
    for (let i = 0; i < 42; i++) {
      this.windStreaks.push({
        x: Math.random() * 1400,
        y: Math.random() * 900,
        len: 45 + Math.random() * 55,
        speed: 480 + Math.random() * 260,
      });
    }

    // Camera setup
    this.cameras.main.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    this.cameras.main.startFollow(this.playerSprite, true, 0.1, 0.1);
    this.applyResponsiveCamera();

    // Resize listener with clean shutdown teardown
    this.resizeHandler = () => this.applyResponsiveCamera();
    this.scale.on('resize', this.resizeHandler);

    // Input setup
    this.setupInputs();
    this.bindBusHandlers();

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
      for (const unsub of this.busUnsubs) unsub();
      this.busUnsubs = [];
    });

    // Notify UI & start ambient title-screen pan
    gameBus.emit('scene-ready');
    this.emitHudSnapshot();
  }

  private resetRunState(): void {
    const titleHidden =
      typeof document !== 'undefined' &&
      document.getElementById('title-modal')?.classList.contains('hidden');
    this.screen = titleHidden ? 'playing' : 'title';
    this.silver = 180;
    this.hull = 100;
    this.maxHull = 100;
    this.cargo = { purple_dye: 1, cedar_timber: 1, silver_ore: 0 };
    this.cargoCapacity = 12;
    this.alphabetPorts = [];
    this.carthageTier = 0;
    this.contractsWon = 0;
    this.contractCounter = 0;
    this.activeContract = createContract(0);
    this.weather = 'clear';
    this.weatherTimer = 34;
    this.shelteredAt = null;
    this.nearbyPortId = null;
    this.activePortId = null;
    this.victoryAcknowledged = false;
    this.playerVx = 0;
    this.playerVy = 0;
    this.playerAngle = Math.PI;
    this.damageInvulnTimer = 0;
    this.galeDamageAccum = 0;
    this.waypoint = null;
    this.lighthouses = [];
    this.pirates = [];
    this.rivals = [];
  }

  private ensureProceduralTextures(): void {
    if (!this.textures.exists('beacon_glow')) {
      const tex = this.textures.createCanvas('beacon_glow', 128, 128);
      if (tex) {
        const ctx = tex.getContext();
        const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
        grad.addColorStop(0, 'rgba(255, 245, 190, 0.95)');
        grad.addColorStop(0.35, 'rgba(255, 190, 70, 0.55)');
        grad.addColorStop(1, 'rgba(255, 150, 30, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 128, 128);
        tex.refresh();
      }
    }
    if (!this.textures.exists('wake_dot')) {
      const tex = this.textures.createCanvas('wake_dot', 32, 32);
      if (tex) {
        const ctx = tex.getContext();
        const grad = ctx.createRadialGradient(16, 16, 2, 16, 16, 15);
        grad.addColorStop(0, 'rgba(240, 252, 255, 0.72)');
        grad.addColorStop(0.6, 'rgba(180, 232, 255, 0.35)');
        grad.addColorStop(1, 'rgba(180, 232, 255, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 32, 32);
        tex.refresh();
      }
    }
  }

  private buildReefs(): void {
    for (const r of REEFS) {
      this.add.image(r.x, r.y, 'reef_shoal').setScale(r.scale).setDepth(4);
    }
  }

  private buildCoves(): void {
    for (const c of COVES) {
      this.add.image(c.x, c.y, 'shelter_cove').setScale(c.scale).setDepth(7);

      const lx = c.x + c.beaconOffset.x;
      const ly = c.y + c.beaconOffset.y;
      const glow = this.add
        .image(lx, ly, 'beacon_glow')
        .setScale(0.75)
        .setDepth(18)
        .setBlendMode(Phaser.BlendModes.ADD);
      const beam = this.add.graphics().setDepth(17);
      this.lighthouses.push({
        x: lx,
        y: ly,
        glow,
        beam,
        phase: Math.random() * Math.PI * 2,
      });

      this.add
        .text(c.x, c.y + 84, `⚓ ${c.name}`, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '14px',
          fontStyle: 'bold',
          color: '#e8fff0',
          backgroundColor: 'rgba(19, 64, 48, 0.78)',
          padding: { x: 7, y: 3 },
        })
        .setOrigin(0.5)
        .setDepth(22);
    }
  }

  private buildPorts(): void {
    for (const p of PORTS) {
      this.add.image(p.x, p.y, p.spriteKey).setScale(p.scale).setDepth(8);

      const lx = p.x + p.lighthouseOffset.x;
      const ly = p.y + p.lighthouseOffset.y;
      const glow = this.add
        .image(lx, ly, 'beacon_glow')
        .setScale(1.05)
        .setDepth(18)
        .setBlendMode(Phaser.BlendModes.ADD);
      const beam = this.add.graphics().setDepth(17);
      this.lighthouses.push({
        x: lx,
        y: ly,
        glow,
        beam,
        phase: Math.random() * Math.PI * 2,
      });

      const badgeColor = p.isCarthage ? '#6a1b5d' : '#7d2d1a';
      this.add
        .text(p.x, p.y + 116, p.isCarthage ? `★ ${p.name} Colony` : p.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '17px',
          fontStyle: 'bold',
          color: '#fff9e6',
          backgroundColor: badgeColor,
          padding: { x: 10, y: 4 },
        })
        .setOrigin(0.5)
        .setDepth(22);
    }
  }

  private buildPirates(): void {
    const pirateHomes = [
      { x: 1960, y: 880 },
      { x: 1280, y: 690 },
      { x: 750, y: 1120 },
    ];
    for (const h of pirateHomes) {
      const sprite = this.add
        .sprite(h.x, h.y, 'pirate_galley')
        .setScale(0.30)
        .setDepth(14);
      this.pirates.push({
        sprite,
        homeX: h.x,
        homeY: h.y,
        patrolAngle: Math.random() * Math.PI * 2,
        vx: 0,
        vy: 0,
        chasing: false,
        raidCooldown: 0,
      });
    }
  }

  private buildRivals(): void {
    const configs = [
      { name: 'Capt. Hanno', route: ['tyre', 'cyprus', 'crete', 'sicily', 'carthage'], startIdx: 1, speed: 120 },
      { name: 'Capt. Bodashtart', route: ['carthage', 'sicily', 'crete', 'tyre'], startIdx: 2, speed: 112 },
    ];
    for (const cfg of configs) {
      const startPort = PORTS.find((p) => p.id === cfg.route[cfg.startIdx]) ?? PORTS[0];
      const sprite = this.add
        .sprite(startPort.x + 120, startPort.y - 60, 'rival_galley')
        .setScale(0.29)
        .setDepth(13);
      const label = this.add
        .text(startPort.x + 120, startPort.y - 100, cfg.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#fff6d6',
          backgroundColor: 'rgba(20, 62, 82, 0.72)',
          padding: { x: 5, y: 2 },
        })
        .setOrigin(0.5)
        .setDepth(21);
      this.rivals.push({
        name: cfg.name,
        sprite,
        label,
        routeIdx: (cfg.startIdx + 1) % cfg.route.length,
        route: cfg.route,
        speed: cfg.speed,
      });
    }
  }

  private setupInputs(): void {
    if (this.input.keyboard) {
      this.cursors = this.input.keyboard.createCursorKeys();
      this.keys = {
        W: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        A: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        S: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
        D: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
        E: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E),
        SPACE: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
      };

      this.keys.E.on('down', () => {
        if (this.screen === 'playing' && this.nearbyPortId) {
          this.openPort(this.nearbyPortId);
        }
      });
      this.keys.SPACE.on('down', () => {
        if (this.screen === 'playing' && this.nearbyPortId) {
          this.openPort(this.nearbyPortId);
        }
      });
    }

    // Click / Tap anywhere on sea to plot a sailing waypoint
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.screen !== 'playing') return;
      gameAudio.unlockAndStartBgm();
      const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
      const clampedX = Phaser.Math.Clamp(worldPt.x, 70, WORLD_WIDTH - 70);
      const clampedY = Phaser.Math.Clamp(worldPt.y, 70, WORLD_HEIGHT - 70);
      this.waypoint = { x: clampedX, y: clampedY };
      gameAudio.playClick();
    });
  }

  private bindBusHandlers(): void {
    const on = <K extends keyof import('../systems/events').GameEvents>(
      evt: K,
      fn: import('../systems/events').GameEvents[K]
    ) => {
      gameBus.on(evt, fn as any);
      this.busUnsubs.push(() => gameBus.off(evt, fn as any));
    };

    on('ui-start-game', () => {
      this.screen = 'playing';
      this.emitHudSnapshot();
    });

    on('ui-restart-game', () => {
      this.resetRunState();
      this.playerSprite.setPosition(2490, 960).setRotation(this.playerAngle + Math.PI / 2);
      this.screen = 'playing';
      this.emitHudSnapshot();
    });

    on('ui-keep-sailing', () => {
      this.victoryAcknowledged = true;
      this.screen = 'playing';
      this.emitHudSnapshot();
    });

    on('ui-open-dock', () => {
      if (this.screen === 'playing' && this.nearbyPortId) {
        this.openPort(this.nearbyPortId);
      }
    });

    on('ui-close-port', () => {
      if (this.screen === 'port') {
        this.activePortId = null;
        this.screen = 'playing';
        gameBus.emit('port-closed');
        this.emitHudSnapshot();
      }
    });

    on('ui-trade', ({ portId, goodId, action }) => {
      this.handleTrade(portId, goodId, action);
    });

    on('ui-adopt-alphabet', (portId) => {
      if (!this.alphabetPorts.includes(portId)) {
        this.alphabetPorts.push(portId);
        const port = PORTS.find((p) => p.id === portId);
        this.silver += 45;
        this.bestSilver = Math.max(this.bestSilver, this.silver);
        gameAudio.playJingle();
        gameBus.emit('route-banner', {
          title: '22-Letter Phonetic Alphabet Adopted!',
          subtitle: `${port?.name ?? 'Port'} clearance speed doubled (2×) & +25% silver bonus (+45 Silver grant)`,
        });
        this.emitHudSnapshot();
      }
    });

    on('ui-repair-hull', () => {
      const missing = this.maxHull - this.hull;
      if (missing <= 1) return;
      const cost = Math.max(15, Math.round(missing * 0.6));
      if (this.silver >= cost) {
        this.silver -= cost;
        this.hull = this.maxHull;
        gameAudio.playDock();
        this.emitHudSnapshot();
      }
    });

    on('ui-deliver-contract', () => {
      this.handleDeliverContract();
    });

    on('ui-upgrade-carthage', () => {
      this.handleUpgradeCarthage();
    });
  }

  private applyResponsiveCamera(): void {
    const w = this.scale.width;
    const h = this.scale.height;
    const minDim = Math.min(w, h);
    const zoom = minDim < 480 ? 0.68 : minDim < 720 ? 0.82 : 0.94;
    this.cameras.main.setZoom(zoom);
  }

  public getCargoWeight(): number {
    return (
      this.cargo.purple_dye * GOODS.purple_dye.weight +
      this.cargo.cedar_timber * GOODS.cedar_timber.weight +
      this.cargo.silver_ore * GOODS.silver_ore.weight
    );
  }

  public getCargoValue(): number {
    return (
      this.cargo.purple_dye * GOODS.purple_dye.basePrice +
      this.cargo.cedar_timber * GOODS.cedar_timber.basePrice +
      this.cargo.silver_ore * GOODS.silver_ore.basePrice
    );
  }

  public getPiracyRisk(): 'low' | 'med' | 'high' {
    const fillRatio = this.getCargoWeight() / Math.max(1, this.cargoCapacity);
    const val = this.getCargoValue();
    if (fillRatio >= 0.65 || val >= 320) return 'high';
    if (fillRatio >= 0.32 || val >= 140) return 'med';
    return 'low';
  }

  public openPort(portId: string): boolean {
    const port = PORTS.find((p) => p.id === portId);
    if (!port) return false;
    this.screen = 'port';
    this.activePortId = port.id;
    this.playerVx = 0;
    this.playerVy = 0;
    this.waypoint = null;
    gameAudio.playDock();
    this.emitHudSnapshot();
    gameBus.emit('port-opened', port.id);
    return true;
  }

  public dockNearest(): boolean {
    if (this.nearbyPortId) {
      return this.openPort(this.nearbyPortId);
    }
    return false;
  }

  private handleTrade(portId: string, goodId: GoodId, action: 'buy' | 'sell'): void {
    const port = PORTS.find((p) => p.id === portId);
    if (!port) return;
    const hasAlphabet = this.alphabetPorts.includes(port.id);
    const basePrice = getPortPrice(port, goodId);
    const good = GOODS[goodId];

    if (action === 'buy') {
      if (this.silver >= basePrice && this.getCargoWeight() + good.weight <= this.cargoCapacity) {
        this.silver -= basePrice;
        this.cargo[goodId] += 1;
        gameAudio.playCoin();
      }
    } else {
      if (this.cargo[goodId] > 0) {
        const sellPrice = hasAlphabet ? Math.round(basePrice * 1.25) : basePrice;
        this.cargo[goodId] -= 1;
        this.silver += sellPrice;
        this.bestSilver = Math.max(this.bestSilver, this.silver);
        gameAudio.playCoin();
      }
    }
    this.emitHudSnapshot();
  }

  private handleDeliverContract(): void {
    const c = this.activeContract;
    if (!c || this.activePortId !== c.destinationPortId) return;
    if (this.cargo[c.goodId] < c.quantity) return;

    const hasAlphabet = this.alphabetPorts.includes(c.destinationPortId);
    const payout = hasAlphabet ? Math.round(c.rewardSilver * 1.25) : c.rewardSilver;
    this.cargo[c.goodId] -= c.quantity;
    this.silver += payout;
    this.bestSilver = Math.max(this.bestSilver, this.silver);
    this.contractsWon += 1;
    this.contractCounter += 1;
    this.activeContract = createContract(this.contractCounter);

    gameAudio.playJingle();
    gameBus.emit('route-banner', {
      title: 'Colony Contract Completed!',
      subtitle: `Out-sailed ${c.rivalName} for +${payout} Silver!`,
    });
    this.emitHudSnapshot();
  }

  private handleUpgradeCarthage(): void {
    if (this.activePortId !== 'carthage') return;
    if (this.carthageTier >= CARTHAGE_TIERS.length) return;
    const tierCfg = CARTHAGE_TIERS[this.carthageTier];
    if (this.silver < tierCfg.silverCost) return;
    for (const [gid, qty] of Object.entries(tierCfg.cargoReq)) {
      if (this.cargo[gid as GoodId] < (qty ?? 0)) return;
    }

    this.silver -= tierCfg.silverCost;
    for (const [gid, qty] of Object.entries(tierCfg.cargoReq)) {
      this.cargo[gid as GoodId] -= qty ?? 0;
    }
    this.carthageTier += 1;
    this.cargoCapacity += tierCfg.bonusHoldCapacity;
    this.hull = this.maxHull;

    gameAudio.playJingle();
    gameBus.emit('route-banner', {
      title: 'New Trade Route Opened!',
      subtitle: tierCfg.routeBanner,
    });

    if (this.carthageTier >= CARTHAGE_TIERS.length && !this.victoryAcknowledged) {
      this.screen = 'victory';
      this.activePortId = null;
      gameBus.emit('port-closed');
      this.emitHudSnapshot();
      gameBus.emit('game-ended', { victory: true, snapshot: this.buildSnapshot() });
      return;
    }

    this.emitHudSnapshot();
  }

  update(_time: number, deltaMs: number): void {
    const dt = Math.min(deltaMs / 1000, 0.05);
    this.stepSimulation(dt);
  }

  public stepSimulation(dt: number): void {
    // Always animate sea ripple drift & coastal lighthouse beacons
    this.seaTile.tilePositionX += dt * 7;
    this.seaTile.tilePositionY += dt * 3;
    this.updateLighthouses(dt);

    if (this.screen === 'title') {
      // Gentle living world preview on title screen
      this.updateRivals(dt);
      this.updatePirates(dt, false);
      this.drawWorldOverlays();
      return;
    }

    if (this.screen !== 'playing') {
      this.drawWorldOverlays();
      this.drawMinimap();
      return;
    }

    this.damageInvulnTimer = Math.max(0, this.damageInvulnTimer - dt);

    this.updateWeather(dt);
    this.updatePlayerMovement(dt);
    this.checkPortAndCoveProximity(dt);
    this.checkReefCollisions();
    this.updatePirates(dt, true);
    this.updateRivals(dt);
    this.updateContractRace(dt);

    this.drawWorldOverlays();
    this.drawFogAndNorthStar(dt);
    this.drawMinimap();

    this.hudEmitTimer += dt;
    if (this.hudEmitTimer >= 0.14) {
      this.hudEmitTimer = 0;
      this.emitHudSnapshot();
    }
  }

  private updateLighthouses(dt: number): void {
    for (const lh of this.lighthouses) {
      lh.phase += dt * 1.45;
      const pulse = 0.85 + Math.sin(lh.phase * 2.1) * 0.18;
      lh.glow.setScale(pulse);

      // Sweeping golden coastal lighthouse beam
      lh.beam.clear();
      const beamLen = this.weather === 'fog' ? 140 : 95;
      const spread = 0.24;
      const a1 = lh.phase;
      const a2 = lh.phase + spread;
      lh.beam.fillStyle(0xffe699, this.weather === 'fog' ? 0.28 : 0.16);
      lh.beam.beginPath();
      lh.beam.moveTo(lh.x, lh.y);
      lh.beam.lineTo(lh.x + Math.cos(a1) * beamLen, lh.y + Math.sin(a1) * beamLen);
      lh.beam.lineTo(lh.x + Math.cos(a2) * beamLen, lh.y + Math.sin(a2) * beamLen);
      lh.beam.closePath();
      lh.beam.fillPath();
    }
  }

  private updateWeather(dt: number): void {
    this.weatherTimer -= dt;
    if (this.weatherTimer <= 0) {
      if (this.weather === 'clear') {
        // Alternate between Heavy Fog (North Star) and Gale Warning
        if (Math.random() < 0.5) {
          this.weather = 'fog';
          this.weatherTimer = 18;
        } else {
          this.weather = 'gale_warning';
          this.weatherTimer = 8.5;
          gameAudio.playStormWarn();
        }
      } else if (this.weather === 'fog') {
        this.weather = 'clear';
        this.weatherTimer = 28;
      } else if (this.weather === 'gale_warning') {
        this.weather = 'gale';
        this.weatherTimer = 13;
        gameAudio.playStormWarn();
      } else {
        this.weather = 'clear';
        this.weatherTimer = 30;
      }
      this.emitHudSnapshot();
    }

    // Apply gale hull damage if unsheltered
    if (this.weather === 'gale' && !this.shelteredAt) {
      this.galeDamageAccum += dt * 3.4;
      if (this.galeDamageAccum >= 2) {
        const dmg = Math.floor(this.galeDamageAccum);
        this.galeDamageAccum -= dmg;
        this.damageHull(dmg, false);
      }
    }
  }

  private updatePlayerMovement(dt: number): void {
    let ix = 0;
    let iy = 0;

    if (this.cursors && this.keys) {
      if (this.cursors.left.isDown || this.keys.A.isDown) ix -= 1;
      if (this.cursors.right.isDown || this.keys.D.isDown) ix += 1;
      if (this.cursors.up.isDown || this.keys.W.isDown) iy -= 1;
      if (this.cursors.down.isDown || this.keys.S.isDown) iy += 1;
    }

    // Hardware gamepad support
    const pads = navigator.getGamepads?.();
    if (pads && pads[0]) {
      const pad = pads[0];
      const ax = pad.axes[0] ?? 0;
      const ay = pad.axes[1] ?? 0;
      if (Math.hypot(ax, ay) > 0.22) {
        ix = ax;
        iy = ay;
      }
      if (pad.buttons[0]?.pressed && this.nearbyPortId) {
        this.openPort(this.nearbyPortId);
        return;
      }
    }

    // Manual input clears waypoint
    if (Math.hypot(ix, iy) > 0.1) {
      this.waypoint = null;
    } else if (this.waypoint) {
      const dx = this.waypoint.x - this.playerSprite.x;
      const dy = this.waypoint.y - this.playerSprite.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 24) {
        this.waypoint = null;
      } else {
        ix = dx / dist;
        iy = dy / dist;
      }
    }

    // Weight slows the galley slightly (heavier cargo = slower top speed)
    const weightRatio = this.getCargoWeight() / Math.max(1, this.cargoCapacity);
    const maxSpeed = 235 * (1 - weightRatio * 0.24);
    const accel = 440;

    if (Math.hypot(ix, iy) > 0.08) {
      const len = Math.hypot(ix, iy);
      const nx = ix / len;
      const ny = iy / len;
      this.playerVx += nx * accel * dt;
      this.playerVy += ny * accel * dt;

      const targetAngle = Math.atan2(ny, nx);
      this.playerAngle = Phaser.Math.Angle.RotateTo(this.playerAngle, targetAngle, dt * 4.8);
    } else {
      // Water drag
      const drag = Math.pow(0.18, dt);
      this.playerVx *= drag;
      this.playerVy *= drag;
    }

    // Gale wind push when in open sea
    if (this.weather === 'gale' && !this.shelteredAt) {
      this.playerVx += -26 * dt;
      this.playerVy += 18 * dt;
    }

    const spd = Math.hypot(this.playerVx, this.playerVy);
    if (spd > maxSpeed) {
      this.playerVx = (this.playerVx / spd) * maxSpeed;
      this.playerVy = (this.playerVy / spd) * maxSpeed;
    }

    this.playerSprite.x = Phaser.Math.Clamp(
      this.playerSprite.x + this.playerVx * dt,
      56,
      WORLD_WIDTH - 56
    );
    this.playerSprite.y = Phaser.Math.Clamp(
      this.playerSprite.y + this.playerVy * dt,
      56,
      WORLD_HEIGHT - 56
    );
    // Sprite faces upward (-PI/2), so add PI/2 to math heading
    this.playerSprite.setRotation(this.playerAngle + Math.PI / 2);

    // Gentle foam wake trail behind moving galley
    this.wakeTimer += dt;
    if (spd > 38 && this.wakeTimer >= 0.085) {
      this.wakeTimer = 0;
      const sternX = this.playerSprite.x - Math.cos(this.playerAngle) * 32;
      const sternY = this.playerSprite.y - Math.sin(this.playerAngle) * 32;
      const dot = this.add
        .image(sternX, sternY, 'wake_dot')
        .setScale(0.45)
        .setAlpha(0.65)
        .setDepth(9);
      this.tweens.add({
        targets: dot,
        scale: 1.35,
        alpha: 0,
        duration: 720,
        onComplete: () => dot.destroy(),
      });
    }
  }

  private checkPortAndCoveProximity(dt: number): void {
    let foundShelter: string | null = null;
    let foundPort: PortConfig | null = null;

    for (const p of PORTS) {
      const d = Phaser.Math.Distance.Between(this.playerSprite.x, this.playerSprite.y, p.x, p.y);
      if (d <= p.shelterRadius) {
        foundShelter = p.name;
      }
      if (d <= p.dockRadius) {
        foundPort = p;
      }
    }

    if (!foundShelter) {
      for (const c of COVES) {
        const d = Phaser.Math.Distance.Between(this.playerSprite.x, this.playerSprite.y, c.x, c.y);
        if (d <= c.shelterRadius) {
          foundShelter = c.name;
          // Hidden coves gently patch up cedar hull while sheltering
          if (this.hull < this.maxHull) {
            this.hull = Math.min(this.maxHull, this.hull + dt * 4.5);
          }
          break;
        }
      }
    }

    this.shelteredAt = foundShelter;
    this.nearbyPortId = foundPort ? foundPort.id : null;
  }

  private checkReefCollisions(): void {
    for (const r of REEFS) {
      const dx = this.playerSprite.x - r.x;
      const dy = this.playerSprite.y - r.y;
      const dist = Math.hypot(dx, dy);
      const minDist = r.radius + 22;
      if (dist < minDist && dist > 0.001) {
        const nx = dx / dist;
        const ny = dy / dist;
        this.playerSprite.x = r.x + nx * (minDist + 2);
        this.playerSprite.y = r.y + ny * (minDist + 2);
        this.playerVx = nx * 120;
        this.playerVy = ny * 120;
        this.waypoint = null;

        if (this.damageInvulnTimer <= 0) {
          this.damageInvulnTimer = 1.1;
          this.damageHull(12, true);
        }
      }
    }
  }

  private updatePirates(dt: number, allowChase: boolean): void {
    const risk = this.getPiracyRisk();
    const aggroRadius = risk === 'high' ? 420 : risk === 'med' ? 300 : 185;
    const chaseSpeed = risk === 'high' ? 168 : 148;

    for (const p of this.pirates) {
      p.raidCooldown = Math.max(0, p.raidCooldown - dt);

      const distToPlayer = Phaser.Math.Distance.Between(
        p.sprite.x,
        p.sprite.y,
        this.playerSprite.x,
        this.playerSprite.y
      );
      const distToHome = Phaser.Math.Distance.Between(p.sprite.x, p.sprite.y, p.homeX, p.homeY);

      if (
        allowChase &&
        !this.shelteredAt &&
        p.raidCooldown <= 0 &&
        distToPlayer < aggroRadius &&
        distToHome < 620
      ) {
        p.chasing = true;
        const angle = Math.atan2(
          this.playerSprite.y - p.sprite.y,
          this.playerSprite.x - p.sprite.x
        );
        p.vx = Math.cos(angle) * chaseSpeed;
        p.vy = Math.sin(angle) * chaseSpeed;
        p.sprite.setRotation(angle + Math.PI / 2);

        if (distToPlayer < 42) {
          p.raidCooldown = 5.0;
          p.chasing = false;
          const stolen = Math.min(this.silver, 28);
          this.silver -= stolen;
          this.damageHull(14, true);
          gameBus.emit('route-banner', {
            title: 'Pirate Raid!',
            subtitle: `Raiders struck your hull & seized ${stolen} Silver! Sail to a harbor for safety.`,
          });
        }
      } else {
        p.chasing = false;
        p.patrolAngle += dt * 0.55;
        const tx = p.homeX + Math.cos(p.patrolAngle) * 125;
        const ty = p.homeY + Math.sin(p.patrolAngle) * 95;
        const angle = Math.atan2(ty - p.sprite.y, tx - p.sprite.x);
        p.vx = Math.cos(angle) * 78;
        p.vy = Math.sin(angle) * 78;
        p.sprite.setRotation(angle + Math.PI / 2);
      }

      p.sprite.x += p.vx * dt;
      p.sprite.y += p.vy * dt;
    }
  }

  private updateRivals(dt: number): void {
    for (const r of this.rivals) {
      const targetPort = PORTS.find((p) => p.id === r.route[r.routeIdx]);
      if (!targetPort) continue;

      const dx = targetPort.x - r.sprite.x;
      const dy = targetPort.y - r.sprite.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 110) {
        r.routeIdx = (r.routeIdx + 1) % r.route.length;
      } else {
        const angle = Math.atan2(dy, dx);
        r.sprite.x += Math.cos(angle) * r.speed * dt;
        r.sprite.y += Math.sin(angle) * r.speed * dt;
        r.sprite.setRotation(angle + Math.PI / 2);
      }
      r.label.setPosition(r.sprite.x, r.sprite.y - 42);
    }
  }

  private updateContractRace(dt: number): void {
    const c = this.activeContract;
    if (!c) return;
    c.rivalProgress += c.rivalRatePerSec * dt;
    if (c.rivalProgress >= 100) {
      const winner = c.rivalName;
      this.contractCounter += 1;
      this.activeContract = createContract(this.contractCounter);
      gameBus.emit('route-banner', {
        title: `${winner} Claimed Contract!`,
        subtitle: `A new Colony Contract to ${this.activeContract.destinationName} has been posted.`,
      });
      this.emitHudSnapshot();
    }
  }

  private damageHull(amount: number, flashShip: boolean): void {
    this.hull = Math.max(0, this.hull - amount);
    gameAudio.playDamage();
    navigator.vibrate?.(20);

    if (flashShip) {
      this.cameras.main.shake(160, 0.006);
      this.playerSprite.setTint(0xff4444).setTintMode(Phaser.TintModes.FILL);
      this.time.delayedCall(150, () => {
        if (this.playerSprite && this.playerSprite.active) {
          this.playerSprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
        }
      });
    }

    if (this.hull <= 0 && this.screen === 'playing') {
      this.screen = 'gameover';
      this.playerVx = 0;
      this.playerVy = 0;
      this.emitHudSnapshot();
      gameBus.emit('game-ended', { victory: false, snapshot: this.buildSnapshot() });
    }
  }

  private drawWorldOverlays(): void {
    const g = this.worldOverlayGfx;
    g.clear();

    // Faint golden Mediterranean sea trade lanes (stronger when Carthage routes open)
    const routeAlpha = this.carthageTier > 0 ? 0.42 : 0.18;
    g.lineStyle(this.carthageTier > 0 ? 4 : 2, 0xf7d372, routeAlpha);
    for (let i = 0; i < PORTS.length - 1; i++) {
      g.lineBetween(PORTS[i].x, PORTS[i].y, PORTS[i + 1].x, PORTS[i + 1].y);
    }

    // Harbor dock rings & shelter rings
    for (const p of PORTS) {
      const isContractDest = this.activeContract?.destinationPortId === p.id;
      const ringColor = isContractDest ? 0xf7d372 : 0xffffff;
      g.lineStyle(isContractDest ? 3.5 : 2, ringColor, isContractDest ? 0.65 : 0.25);
      g.strokeCircle(p.x, p.y, p.dockRadius);

      if (this.weather === 'gale_warning' || this.weather === 'gale') {
        g.lineStyle(2.5, 0x6ef0a0, 0.42);
        g.strokeCircle(p.x, p.y, p.shelterRadius);
      }
    }

    // Cove shelter rings
    for (const c of COVES) {
      const activeStorm = this.weather === 'gale_warning' || this.weather === 'gale';
      g.lineStyle(activeStorm ? 3 : 1.5, 0x6ef0a0, activeStorm ? 0.68 : 0.25);
      g.strokeCircle(c.x, c.y, c.shelterRadius);
    }

    // Pirate chase alert lines
    for (const pir of this.pirates) {
      if (pir.chasing) {
        g.lineStyle(2.5, 0xff4d4d, 0.6);
        g.lineBetween(pir.sprite.x, pir.sprite.y, this.playerSprite.x, this.playerSprite.y);
      }
    }

    // Active Waypoint marker
    this.waypointGfx.clear();
    if (this.waypoint) {
      this.waypointGfx.lineStyle(2, 0xffe484, 0.55);
      this.waypointGfx.lineBetween(
        this.playerSprite.x,
        this.playerSprite.y,
        this.waypoint.x,
        this.waypoint.y
      );
      this.waypointGfx.lineStyle(3, 0xffe484, 0.9);
      this.waypointGfx.strokeCircle(this.waypoint.x, this.waypoint.y, 16);
      this.waypointGfx.fillStyle(0xffe484, 0.5);
      this.waypointGfx.fillCircle(this.waypoint.x, this.waypoint.y, 5);
    }

    // North Star Compass pointer around player ship (always subtle for contract, bright starlight in fog!)
    const target = this.getNavigationTarget();
    if (target) {
      const angle = Math.atan2(target.y - this.playerSprite.y, target.x - this.playerSprite.x);
      const r = 64;
      const tipX = this.playerSprite.x + Math.cos(angle) * (r + 18);
      const tipY = this.playerSprite.y + Math.sin(angle) * (r + 18);
      const leftX = this.playerSprite.x + Math.cos(angle - 0.22) * r;
      const leftY = this.playerSprite.y + Math.sin(angle - 0.22) * r;
      const rightX = this.playerSprite.x + Math.cos(angle + 0.22) * r;
      const rightY = this.playerSprite.y + Math.sin(angle + 0.22) * r;

      const isFog = this.weather === 'fog';
      g.fillStyle(isFog ? 0xfff099 : 0xf7d372, isFog ? 0.95 : 0.72);
      g.fillTriangle(tipX, tipY, leftX, leftY, rightX, rightY);
    }
  }

  private getNavigationTarget(): { x: number; y: number } | null {
    // During gale warning / gale, point to nearest shelter (port or cove)
    if (this.weather === 'gale_warning' || this.weather === 'gale') {
      let best: { x: number; y: number } | null = null;
      let bestDist = Infinity;
      for (const p of PORTS) {
        const d = Phaser.Math.Distance.Between(this.playerSprite.x, this.playerSprite.y, p.x, p.y);
        if (d < bestDist) {
          bestDist = d;
          best = p;
        }
      }
      for (const c of COVES) {
        const d = Phaser.Math.Distance.Between(this.playerSprite.x, this.playerSprite.y, c.x, c.y);
        if (d < bestDist) {
          bestDist = d;
          best = c;
        }
      }
      return best;
    }

    if (this.activeContract) {
      const dest = PORTS.find((p) => p.id === this.activeContract!.destinationPortId);
      if (dest) return dest;
    }
    return PORTS.find((p) => p.id === 'carthage') ?? null;
  }

  private drawFogAndNorthStar(dt: number): void {
    const g = this.fogOverlayGfx;
    g.clear();
    const w = this.scale.width;
    const h = this.scale.height;

    if (this.weather === 'fog') {
      // Heavy coastal fog mist with clear center around ship
      g.fillStyle(0xbfd5e6, 0.44);
      g.fillRect(0, 0, w, h);

      // Draw glowing North Star Constellation (Ursa Minor / Polaris) in upper sky
      const cx = w * 0.5;
      const cy = 96;
      const stars = [
        { x: cx - 72, y: cy + 16 },
        { x: cx - 44, y: cy + 8 },
        { x: cx - 18, y: cy + 12 },
        { x: cx + 8, y: cy + 2 },
        { x: cx + 32, y: cy - 12 },
        { x: cx + 52, y: cy + 6 },
        { x: cx + 24, y: cy + 16 },
      ];
      g.lineStyle(2, 0xffe89a, 0.72);
      for (let i = 0; i < stars.length - 1; i++) {
        g.lineBetween(stars[i].x, stars[i].y, stars[i + 1].x, stars[i + 1].y);
      }
      for (let i = 0; i < stars.length; i++) {
        const r = i === 0 ? 6 : 3.2;
        g.fillStyle(0xfff6c4, 0.95);
        g.fillCircle(stars[i].x, stars[i].y, r);
      }
      this.northStarLabel.setPosition(cx, cy + 26).setVisible(true);
    } else {
      this.northStarLabel.setVisible(false);
    }

    if (this.weather === 'gale') {
      g.fillStyle(0x0b2238, 0.24);
      g.fillRect(0, 0, w, h);
      g.lineStyle(2, 0xd4efff, 0.48);
      for (const s of this.windStreaks) {
        s.x -= s.speed * dt;
        s.y += s.speed * 0.42 * dt;
        if (s.x < -80) s.x = w + 60;
        if (s.y > h + 60) s.y = -40;
        g.lineBetween(s.x, s.y, s.x + s.len, s.y - s.len * 0.42);
      }
    }
  }

  private drawMinimap(): void {
    const g = this.minimapGfx;
    g.clear();
    const w = this.scale.width;
    const h = this.scale.height;

    const mapW = w < 640 ? 132 : 176;
    const mapH = Math.round((mapW * WORLD_HEIGHT) / WORLD_WIDTH);
    const x0 = w - mapW - 14;
    const y0 = h - mapH - 14;

    // Parchment-bordered Mediterranean chart frame
    g.fillStyle(0x0d3654, 0.84);
    g.fillRoundedRect(x0, y0, mapW, mapH, 8);
    g.lineStyle(2, 0xd9a036, 0.9);
    g.strokeRoundedRect(x0, y0, mapW, mapH, 8);

    const sx = mapW / WORLD_WIDTH;
    const sy = mapH / WORLD_HEIGHT;

    // Trade lane line
    g.lineStyle(1.2, 0xf7d372, 0.35);
    for (let i = 0; i < PORTS.length - 1; i++) {
      g.lineBetween(
        x0 + PORTS[i].x * sx,
        y0 + PORTS[i].y * sy,
        x0 + PORTS[i + 1].x * sx,
        y0 + PORTS[i + 1].y * sy
      );
    }

    // Coves (emerald dots)
    for (const c of COVES) {
      g.fillStyle(0x64e095, 0.9);
      g.fillCircle(x0 + c.x * sx, y0 + c.y * sy, 3);
    }

    // Ports (gold/purple dots)
    for (const p of PORTS) {
      const isDest = this.activeContract?.destinationPortId === p.id;
      g.fillStyle(p.isCarthage ? 0xd95fd0 : 0xf7d372, 1);
      g.fillCircle(x0 + p.x * sx, y0 + p.y * sy, isDest ? 5.2 : 3.8);
    }

    // Pirates (red dots)
    for (const pir of this.pirates) {
      g.fillStyle(0xff4a4a, 0.85);
      g.fillCircle(x0 + pir.sprite.x * sx, y0 + pir.sprite.y * sy, 2.5);
    }

    // Rivals (cyan dots)
    for (const r of this.rivals) {
      g.fillStyle(0x52e0e0, 0.85);
      g.fillCircle(x0 + r.sprite.x * sx, y0 + r.sprite.y * sy, 2.5);
    }

    // Player galley (bright white/purple dot)
    g.fillStyle(0xffffff, 1);
    g.fillCircle(x0 + this.playerSprite.x * sx, y0 + this.playerSprite.y * sy, 4.2);
  }

  public buildSnapshot(): HudSnapshot {
    const nearbyPort = PORTS.find((p) => p.id === this.nearbyPortId);
    return {
      screen: this.screen,
      silver: this.silver,
      bestSilver: this.bestSilver,
      hull: Math.round(this.hull),
      maxHull: this.maxHull,
      cargo: { ...this.cargo },
      cargoWeight: this.getCargoWeight(),
      cargoCapacity: this.cargoCapacity,
      piracyRisk: this.getPiracyRisk(),
      alphabetPorts: [...this.alphabetPorts],
      totalPorts: PORTS.length,
      carthageTier: this.carthageTier,
      contractsWon: this.contractsWon,
      weather: this.weather,
      weatherTimer: this.weatherTimer,
      shelteredAt: this.shelteredAt,
      nearbyPortId: this.nearbyPortId,
      nearbyPortName: nearbyPort?.name ?? null,
      activePortId: this.activePortId,
      activeContract: this.activeContract ? { ...this.activeContract } : null,
      playerX: Math.round(this.playerSprite?.x ?? 0),
      playerY: Math.round(this.playerSprite?.y ?? 0),
    };
  }

  private emitHudSnapshot(): void {
    gameBus.emit('hud-update', this.buildSnapshot());
  }
}
