import Phaser from 'phaser';
import {
  BOULDER_DAMAGE,
  BOULDER_FLIGHT_SEC,
  BOULDER_SPLASH_RADIUS,
  CATAPULT_COOLDOWN_SEC,
  CHAIN_END,
  CHAIN_START,
  DAY_CONFIGS,
  DECREE_CONFIGS,
  DROMON_PATROL_CENTER,
  DROMON_SPAWN,
  JUSTINIAN_REFORM_NAMES,
  MAX_ACTIVE_DROMONS,
  MAX_DAYS,
  PREFECT_POS,
  RAIDER_PATHS,
  ROUTE_BLACKSEA,
  ROUTE_GOLDEN_HORN,
  ROUTE_VENETIAN,
  SEA_TOWER_POS,
  TARIFF_CONFIGS,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../constants';
import { ByzantineAudio } from '../audio';
import {
  DecreeId,
  GameScreen,
  GameStateSnapshot,
  GuildType,
  ShipSummary,
  TariffLevel,
  Vec2,
} from '../types';

interface MerchantShip {
  id: number;
  guild: GuildType;
  name: string;
  sprite: Phaser.GameObjects.Image;
  badge: Phaser.GameObjects.Container;
  badgeText: Phaser.GameObjects.Text;
  route: Vec2[];
  segmentIdx: number;
  t: number; // 0..1 within segment
  speed: number;
  isRefuser: boolean;
  isTrapped: boolean;
  paid: boolean;
  resolved: boolean;
  bobPhase: number;
  diverting: boolean;
  waitTime: number;
}

interface RaiderShip {
  id: number;
  sprite: Phaser.GameObjects.Image;
  hpBarBg: Phaser.GameObjects.Rectangle;
  hpBarFill: Phaser.GameObjects.Rectangle;
  path: Vec2[];
  segmentIdx: number;
  t: number;
  speed: number;
  hp: number;
  maxHp: number;
  attackingWalls: boolean;
  attackCooldown: number;
  chainHoldTimer: number;
  bobPhase: number;
  flashTimer: number;
}

interface DromonShip {
  id: number;
  sprite: Phaser.GameObjects.Image;
  x: number;
  y: number;
  patrolAngle: number;
  fireCooldown: number;
  lifetime: number;
  bobPhase: number;
}

interface CatapultBoulder {
  sprite: Phaser.GameObjects.Image;
  shadow: Phaser.GameObjects.Ellipse;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  elapsed: number;
  duration: number;
}

export interface HarborSceneHooks {
  audio: ByzantineAudio;
  onStateChange: (snapshot: GameStateSnapshot) => void;
  onBanner: (text: string, variant?: 'default' | 'raid' | 'gold', durationMs?: number) => void;
  onShipSelect: (ship: ShipSummary) => void;
  onShipDeselect: () => void;
  onScoreMilestone: (bestScore: number) => void;
  onReady: () => void;
}

export class HarborScene extends Phaser.Scene {
  private hooks!: HarborSceneHooks;

  // World display objects
  private bgImage!: Phaser.GameObjects.Image;
  private waterShimmerGfx!: Phaser.GameObjects.Graphics;
  private tradeRoutesGfx!: Phaser.GameObjects.Graphics;
  private chainGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;
  private prefectSprite!: Phaser.GameObjects.Image;
  private catapultRingGfx!: Phaser.GameObjects.Graphics;
  private mapLabels: Phaser.GameObjects.Text[] = [];

  // Entities
  private merchants: MerchantShip[] = [];
  private raiders: RaiderShip[] = [];
  private dromons: DromonShip[] = [];
  private boulders: CatapultBoulder[] = [];
  private nextEntityId = 1;

  // Core simulation state
  private screen: GameScreen = 'title';
  private paused = false;
  private score = 0;
  private bestScore = 0;
  private gold = 85;
  private walls = 100;
  private morale = 100;
  private frustration = 0;
  private day = 1;
  private dayElapsed = 0;
  private tariff: TariffLevel = 'balanced';
  private chainRaised = false;
  private boycottTimer = 0;
  private raidSpawnedThisDay = false;
  private raidActive = false;
  private raidersToSpawn = 0;
  private raiderSpawnTimer = 0;
  private raidersSunk = 0;
  private shipsCollected = 0;

  private granaryLevel = 0;
  private cisternLevel = 0;
  private codeLevel = 0;
  private bannedGuild: GuildType | null = null;
  private banTimer = 0;

  private merchantSpawnTimer = 1.4;
  private catapultCooldown = 0;
  private animTime = 0;
  private hudEmitAccum = 0;
  private resizeHandler?: () => void;
  private lastGamepadButtons: boolean[] = [];

  constructor() {
    super({ key: 'HarborScene' });
  }

  configure(hooks: HarborSceneHooks, initialBestScore: number): void {
    this.hooks = hooks;
    this.bestScore = initialBestScore;
  }

  preload(): void {
    this.load.image('bosphorus_map', 'assets/backgrounds/bosphorus_map.png');
    this.load.image('prefect', 'assets/sprites/prefect.png');
    this.load.image('ship_venetian', 'assets/sprites/ship_venetian.png');
    this.load.image('ship_blacksea', 'assets/sprites/ship_blacksea.png');
    this.load.image('ship_raider', 'assets/sprites/ship_raider.png');
    this.load.image('ship_dromon', 'assets/sprites/ship_dromon.png');
    this.load.image('boulder', 'assets/sprites/boulder.png');
    this.load.image('gold_coin', 'assets/sprites/gold_coin.png');
  }

  create(): void {
    // Clear any stale arrays on scene restart
    this.merchants = [];
    this.raiders = [];
    this.dromons = [];
    this.boulders = [];
    this.mapLabels = [];

    // 1. Background panoramic map of Constantinople & Bosphorus Strait
    this.bgImage = this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, 'bosphorus_map');
    this.bgImage.setDisplaySize(1440, 720);
    this.bgImage.setDepth(0);

    // 2. Animated water shimmer & golden-mosaic trade route overlays
    this.waterShimmerGfx = this.add.graphics().setDepth(2);
    this.tradeRoutesGfx = this.add.graphics().setDepth(3);

    // 3. Subtle Byzantine geographic map labels (Grade 7 strategic geography!)
    this.createMapLabels();

    // 4. Iron Harbor Chain graphics layer
    this.chainGfx = this.add.graphics().setDepth(14);

    // 5. Effects graphics layer (Greek Fire beams, splashes, rings)
    this.fxGfx = this.add.graphics().setDepth(22);

    // 6. Sea Tower Prefect & Catapult Ready Ring
    this.catapultRingGfx = this.add.graphics().setDepth(15);
    this.prefectSprite = this.add.image(PREFECT_POS.x, PREFECT_POS.y, 'prefect');
    this.prefectSprite.setScale(0.24);
    this.prefectSprite.setOrigin(0.5, 0.85);
    this.prefectSprite.setDepth(16);

    // 7. Pointer input for firing boulders & clicking ships
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.hooks?.audio.unlockAndStartBgm();
      if (this.screen !== 'playing' || this.paused) return;

      const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);

      // Check if player tapped/clicked a merchant ship first
      const clickedMerchant = this.findMerchantAt(worldPt.x, worldPt.y, 44);
      if (clickedMerchant) {
        this.handleMerchantClick(clickedMerchant);
        return;
      }

      // Close popover if clicking elsewhere
      this.hooks?.onShipDeselect();

      // Otherwise, if clicking in water / strait area, fire Sea Tower Catapult Boulder!
      if (worldPt.x > 330 && worldPt.y > 40 && worldPt.y < 690) {
        this.fireBoulderAt(worldPt.x, worldPt.y);
      }
    });

    // 8. Keyboard shortcuts
    this.input.keyboard?.on('keydown-SPACE', (ev: KeyboardEvent) => {
      if (this.screen !== 'playing' || this.paused) return;
      ev.preventDefault();
      this.toggleChain();
    });
    this.input.keyboard?.on('keydown-ONE', () => {
      if (this.screen === 'playing' && !this.paused) this.setTariff('low');
    });
    this.input.keyboard?.on('keydown-TWO', () => {
      if (this.screen === 'playing' && !this.paused) this.setTariff('balanced');
    });
    this.input.keyboard?.on('keydown-THREE', () => {
      if (this.screen === 'playing' && !this.paused) this.setTariff('high');
    });
    this.input.keyboard?.on('keydown-Q', () => {
      if (this.screen === 'playing' && !this.paused) this.triggerDecree('granary');
    });
    this.input.keyboard?.on('keydown-W', () => {
      if (this.screen === 'playing' && !this.paused) this.triggerDecree('cistern');
    });
    this.input.keyboard?.on('keydown-E', () => {
      if (this.screen === 'playing' && !this.paused) this.triggerDecree('code');
    });
    this.input.keyboard?.on('keydown-R', () => {
      if (this.screen === 'playing' && !this.paused) this.triggerDecree('dromon');
    });

    // 9. Responsive viewport framing
    this.applyResponsiveCamera();
    this.resizeHandler = () => this.applyResponsiveCamera();
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
    });

    // Spawn 2 ambient merchant ships on the title screen so the strait is alive!
    this.spawnMerchant(true);
    this.spawnMerchant(true);

    this.drawStaticAndAnimatedWorld();
    this.emitState();
    this.hooks?.onReady();
  }

  private createMapLabels(): void {
    const labelStyle: Phaser.Types.GameObjects.Text.TextStyle = {
      fontFamily: 'Spectral, Georgia, serif',
      fontSize: '13px',
      fontStyle: 'bold',
      color: '#ffe8a3',
      backgroundColor: 'rgba(12, 22, 48, 0.72)',
      padding: { x: 7, y: 3 },
      stroke: '#0a1226',
      strokeThickness: 2,
    };

    const defs: Array<{ x: number; y: number; text: string }> = [
      { x: 165, y: 392, text: 'EUROPE • CONSTANTINOPLE' },
      { x: 266, y: 596, text: 'SEA TOWER' },
      { x: 395, y: 192, text: 'GOLDEN HORN' },
      { x: 970, y: 318, text: 'BOSPHORUS STRAIT' },
      { x: 1090, y: 155, text: 'ASIA • ANATOLIA' },
    ];

    for (const d of defs) {
      const txt = this.add.text(d.x, d.y, d.text, labelStyle).setOrigin(0.5).setDepth(5);
      this.mapLabels.push(txt);
    }
  }

  private applyResponsiveCamera(): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const vw = this.scale.width;
    const vh = this.scale.height;
    // Cover-fit balanced so the whole 1280x720 strait theater stays visible without black bars
    const scaleX = vw / WORLD_WIDTH;
    const scaleY = vh / WORLD_HEIGHT;
    const zoom = Math.max(scaleX, scaleY) * 0.96;
    const fitZoom = Math.min(scaleX, scaleY);
    // Blend toward fitZoom if viewport is very narrow so neither shore is cropped off
    const finalZoom = vw / vh < 1.35 ? fitZoom : Math.min(zoom, Math.max(scaleX, scaleY));
    cam.setZoom(finalZoom);
    cam.centerOn(WORLD_WIDTH / 2, WORLD_HEIGHT / 2);
  }

  // ---- Public Control API ----

  startNewRun(): void {
    this.hooks?.audio.unlockAndStartBgm();
    this.clearAllEntities();

    this.screen = 'playing';
    this.paused = false;
    this.score = 0;
    this.gold = 90;
    this.walls = 100;
    this.morale = 100;
    this.frustration = 0;
    this.day = 1;
    this.dayElapsed = 0;
    this.tariff = 'balanced';
    this.chainRaised = false;
    this.boycottTimer = 0;
    this.raidSpawnedThisDay = false;
    this.raidActive = false;
    this.raidersToSpawn = 0;
    this.raiderSpawnTimer = 0;
    this.raidersSunk = 0;
    this.shipsCollected = 0;

    this.granaryLevel = 0;
    this.cisternLevel = 0;
    this.codeLevel = 0;
    this.bannedGuild = null;
    this.banTimer = 0;
    this.merchantSpawnTimer = 0.8;
    this.catapultCooldown = 0;

    // Immediately bring first merchant ship onto the Bosphorus
    this.spawnMerchant(false);

    this.hooks?.onShipDeselect();
    this.hooks?.onBanner(`Day 1: ${DAY_CONFIGS[0].title} — Collect Tariffs & Guard the Strait!`, 'gold', 3500);
    this.emitState();
  }

  setPaused(p: boolean): void {
    this.paused = p;
  }

  setTariff(level: TariffLevel): void {
    if (this.tariff === level) return;
    this.tariff = level;
    this.hooks?.audio.playSfx('decree', { volume: 0.45, rate: level === 'high' ? 1.15 : level === 'low' ? 0.9 : 1.0 });
    this.emitState();
  }

  toggleChain(): void {
    if (this.screen !== 'playing') return;
    this.chainRaised = !this.chainRaised;
    this.hooks?.audio.playSfx('chain', { volume: 0.8 });
    this.hooks?.onBanner(
      this.chainRaised
        ? 'Iron Harbor Chain RAISED! Smugglers & northern raiders halted.'
        : 'Iron Harbor Chain LOWERED — Trade resumes freely.',
      this.chainRaised ? 'default' : 'gold',
      2400
    );

    // If lowered, release any trapped merchants
    if (!this.chainRaised) {
      for (const m of this.merchants) {
        if (m.isTrapped) {
          m.isTrapped = false;
        }
      }
      this.hooks?.onShipDeselect();
    }
    this.emitState();
  }

  triggerDecree(id: DecreeId): boolean {
    if (this.screen !== 'playing') return false;

    if (id === 'granary') {
      const cost = DECREE_CONFIGS.granary.baseCost + this.granaryLevel * 10;
      if (this.gold < cost) return false;
      this.gold -= cost;
      this.granaryLevel = Math.min(3, this.granaryLevel + 1);
      this.morale = Math.min(100, this.morale + 22);
      this.score += 60;
      this.hooks?.audio.playSfx('decree');
      this.spawnFloatingText(420, 440, 'Granary Funded! +22% Morale', '#9ae6b4');
      this.hooks?.onBanner('Imperial Granaries Filled — Constantinople Morale Restored!', 'gold', 2600);
      this.emitState();
      return true;
    }

    if (id === 'cistern') {
      const cost = DECREE_CONFIGS.cistern.baseCost + this.cisternLevel * 10;
      if (this.gold < cost) return false;
      this.gold -= cost;
      this.cisternLevel = Math.min(3, this.cisternLevel + 1);
      this.walls = Math.min(100, this.walls + 25);
      this.score += 75;
      this.hooks?.audio.playSfx('decree');
      this.spawnFloatingText(640, 480, 'Aqueduct Cistern! +25% Walls', '#90cdf4');
      this.hooks?.onBanner('Aqueduct Cistern Fortified — Theodosian Walls Repaired!', 'gold', 2600);
      this.emitState();
      return true;
    }

    if (id === 'code') {
      if (this.codeLevel >= DECREE_CONFIGS.code.maxLevel) return false;
      const cost = DECREE_CONFIGS.code.baseCost + this.codeLevel * 20;
      if (this.gold < cost) return false;
      this.gold -= cost;
      const reformName = JUSTINIAN_REFORM_NAMES[this.codeLevel] ?? "Justinian's Code";
      this.codeLevel += 1;
      this.frustration = Math.max(0, this.frustration - 35);
      this.morale = Math.min(100, this.morale + 10);
      this.score += 120;
      this.hooks?.audio.playSfx('decree');
      this.spawnFloatingText(340, 360, `Justinian's Code Lv.${this.codeLevel}!`, '#ffe082');
      this.hooks?.onBanner(`Reform Enacted: ${reformName}! (-Unrest, +Tariffs)`, 'gold', 3200);
      this.emitState();
      return true;
    }

    if (id === 'dromon') {
      if (this.dromons.length >= MAX_ACTIVE_DROMONS) return false;
      const cost = DECREE_CONFIGS.dromon.baseCost;
      if (this.gold < cost) return false;
      this.gold -= cost;
      this.spawnDromon();
      this.score += 50;
      this.hooks?.audio.playSfx('decree', { rate: 1.1 });
      this.hooks?.onBanner('Imperial Dromon Deployed with Greek Fire!', 'default', 2400);
      this.emitState();
      return true;
    }

    return false;
  }

  inspectAndFineShip(shipId: number): void {
    const m = this.merchants.find((x) => x.id === shipId);
    if (!m || m.resolved) return;

    const fine = 35 + this.codeLevel * 8;
    this.gold += fine;
    this.score += fine * 2;
    this.shipsCollected += 1;
    m.isRefuser = false;
    m.isTrapped = false;
    m.paid = true;
    m.resolved = true;
    m.badge.setVisible(false);
    m.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);

    this.hooks?.audio.playSfx('coin');
    this.spawnCoinShower(m.sprite.x, m.sprite.y, 10);
    this.spawnFloatingText(m.sprite.x, m.sprite.y - 26, `+${fine}g Seized!`, '#ffe082');
    this.emitState();
  }

  banShipGuild(shipId: number): void {
    const m = this.merchants.find((x) => x.id === shipId);
    if (!m) return;

    this.bannedGuild = m.guild;
    this.banTimer = 16;
    this.gold += 18;
    this.score += 40;
    this.frustration = Math.max(0, this.frustration - 20);
    m.isTrapped = false;
    m.isRefuser = false;
    m.resolved = true;
    m.diverting = true;
    m.badge.setVisible(false);

    const guildName = m.guild === 'venetian' ? 'Venetian' : 'Black Sea';
    this.hooks?.audio.playSfx('boycott', { rate: 1.1 });
    this.spawnFloatingText(m.sprite.x, m.sprite.y - 26, `${guildName} Guild Banned!`, '#feb2b2');
    this.hooks?.onBanner(`${guildName} Smugglers Banned for 16s!`, 'default', 2500);
    this.emitState();
  }

  fireBoulderAt(worldX: number, worldY: number): boolean {
    if (this.screen !== 'playing' || this.catapultCooldown > 0) return false;

    this.catapultCooldown = CATAPULT_COOLDOWN_SEC;
    this.hooks?.audio.playSfx('catapult', { jitter: 0.08 });

    const shadow = this.add.ellipse(SEA_TOWER_POS.x, SEA_TOWER_POS.y, 26, 12, 0x000000, 0.38).setDepth(17);
    const sprite = this.add.image(SEA_TOWER_POS.x, SEA_TOWER_POS.y - 10, 'boulder');
    sprite.setScale(0.15).setDepth(21);

    this.boulders.push({
      sprite,
      shadow,
      startX: SEA_TOWER_POS.x,
      startY: SEA_TOWER_POS.y,
      targetX: Phaser.Math.Clamp(worldX, 340, 1260),
      targetY: Phaser.Math.Clamp(worldY, 45, 680),
      elapsed: 0,
      duration: BOULDER_FLIGHT_SEC,
    });

    // Subtle Prefect command recoil
    this.tweens.add({
      targets: this.prefectSprite,
      scaleY: 0.26,
      duration: 90,
      yoyo: true,
    });

    return true;
  }

  spawnTestRaid(): void {
    if (this.screen !== 'playing') return;
    this.triggerRaid(2, 65, 48);
  }

  // ---- Main Update & Deterministic Sim ----

  update(_time: number, deltaMs: number): void {
    const dt = Math.min(deltaMs / 1000, 0.05);
    this.pollGamepad();
    this.stepSimulation(dt);
  }

  stepSimulation(dt: number): void {
    if (this.paused) return;
    this.animTime += dt;

    // Gentle Prefect breathing on Sea Tower
    if (this.prefectSprite) {
      this.prefectSprite.y = PREFECT_POS.y + Math.sin(this.animTime * 2.4) * 1.8;
    }

    if (this.screen === 'title') {
      this.updateMerchants(dt, true);
      if (this.merchants.length < 3) {
        this.merchantSpawnTimer -= dt;
        if (this.merchantSpawnTimer <= 0) {
          this.spawnMerchant(true);
          this.merchantSpawnTimer = 4.0;
        }
      }
      this.drawStaticAndAnimatedWorld();
      return;
    }

    if (this.screen !== 'playing') {
      this.drawStaticAndAnimatedWorld();
      return;
    }

    const dayCfg = DAY_CONFIGS[Math.min(this.day - 1, DAY_CONFIGS.length - 1)];

    // Cooldowns & timers
    if (this.catapultCooldown > 0) {
      this.catapultCooldown = Math.max(0, this.catapultCooldown - dt);
    }
    if (this.boycottTimer > 0) {
      this.boycottTimer = Math.max(0, this.boycottTimer - dt);
      if (this.boycottTimer === 0) {
        this.frustration = 25;
        this.hooks?.onBanner('Harbor Boycott Ended — Merchants Returning!', 'gold', 2500);
      }
    }
    if (this.banTimer > 0) {
      this.banTimer = Math.max(0, this.banTimer - dt);
      if (this.banTimer === 0) {
        this.bannedGuild = null;
      }
    }

    // Passive morale & chain trade drag
    const moraleDecay = Math.max(0.15, 0.55 - this.granaryLevel * 0.14);
    this.morale = Math.max(0, this.morale - moraleDecay * dt);
    if (this.chainRaised && !this.raidActive) {
      // Leaving the chain up unnecessarily slightly annoys honest merchants
      this.frustration = Math.min(100, this.frustration + 1.4 * dt);
    } else if (this.tariff === 'low') {
      this.frustration = Math.max(0, this.frustration - 3.5 * dt);
    }

    // Day progression & raid scheduling
    this.dayElapsed += dt;
    if (!this.raidSpawnedThisDay && this.dayElapsed >= dayCfg.raidAtSec) {
      this.raidSpawnedThisDay = true;
      this.triggerRaid(dayCfg.raiderCount, dayCfg.raiderHp, dayCfg.raiderSpeed);
    }

    // Spawn queued raiders
    if (this.raidersToSpawn > 0) {
      this.raiderSpawnTimer -= dt;
      if (this.raiderSpawnTimer <= 0) {
        this.spawnRaider(dayCfg.raiderHp, dayCfg.raiderSpeed);
        this.raidersToSpawn -= 1;
        this.raiderSpawnTimer = 2.6;
      }
    }

    // Spawn merchants (unless boycotted)
    this.merchantSpawnTimer -= dt;
    if (this.merchantSpawnTimer <= 0) {
      if (this.boycottTimer <= 0) {
        this.spawnMerchant(false);
      }
      this.merchantSpawnTimer = dayCfg.merchantIntervalSec;
    }

    // Update entities
    this.updateMerchants(dt, false);
    this.updateRaiders(dt);
    this.updateDromons(dt);
    this.updateBoulders(dt);

    // Check raid completion
    if (this.raidActive && this.raidersToSpawn === 0 && this.raiders.length === 0) {
      this.raidActive = false;
      this.score += 150;
      this.hooks?.onBanner('Naval Raid Repelled! +150 Prosperity', 'gold', 2800);
    }

    // Advance day when duration complete & raid cleared
    if (this.dayElapsed >= dayCfg.durationSec && !this.raidActive && this.raidersToSpawn === 0 && this.raiders.length === 0) {
      if (this.day >= MAX_DAYS) {
        this.finishGame('victory');
        return;
      } else {
        this.day += 1;
        this.dayElapsed = 0;
        this.raidSpawnedThisDay = false;
        const nextCfg = DAY_CONFIGS[this.day - 1];
        this.gold += 25;
        this.score += 200;
        this.hooks?.audio.playSfx('decree');
        this.hooks?.onBanner(`Day ${this.day}: ${nextCfg.title} (+25g Imperial Stipend)`, 'gold', 3400);
      }
    }

    // Check lose conditions
    if (this.walls <= 0 || this.morale <= 0) {
      this.finishGame('gameover');
      return;
    }

    this.drawStaticAndAnimatedWorld();

    this.hudEmitAccum += dt;
    if (this.hudEmitAccum >= 0.1) {
      this.hudEmitAccum = 0;
      this.emitState();
    }
  }

  private triggerRaid(count: number, hp: number, speed: number): void {
    this.raidActive = true;
    this.raidersToSpawn = Math.max(0, count - 1);
    this.raiderSpawnTimer = 2.2;
    this.spawnRaider(hp, speed);
    this.hooks?.audio.playSfx('horn', { volume: 0.9 });
    this.hooks?.onBanner('AMPHIBIOUS NAVAL RAID! Tap water to hurl boulders & deploy Dromons!', 'raid', 4200);
    this.emitState();
  }

  private spawnMerchant(ambientOnly: boolean): void {
    // Pick guild (respecting banned guild)
    let guild: GuildType = Math.random() < 0.52 ? 'venetian' : 'blacksea';
    if (!ambientOnly && this.bannedGuild === guild) {
      guild = guild === 'venetian' ? 'blacksea' : 'venetian';
    }

    const routes = guild === 'venetian' ? [ROUTE_VENETIAN, ROUTE_GOLDEN_HORN] : [ROUTE_BLACKSEA, ROUTE_GOLDEN_HORN];
    const route = routes[Math.floor(Math.random() * routes.length)];
    const start = route[0];

    const textureKey = guild === 'venetian' ? 'ship_venetian' : 'ship_blacksea';
    const sprite = this.add.image(start.x, start.y, textureKey);
    sprite.setScale(0.28);
    sprite.setDepth(10);

    // Determine refusal chance (reduced by Justinian's Code)
    const tCfg = TARIFF_CONFIGS[this.tariff];
    const codeReduction = Math.pow(0.6, this.codeLevel);
    const refusalProb = ambientOnly ? 0 : tCfg.refusalChance * codeReduction;
    const isRefuser = Math.random() < refusalProb;

    const badgeBg = this.add.circle(0, 0, 12, isRefuser ? 0xc53030 : 0xd69e2e, 0.95).setStrokeStyle(2, 0xffe082);
    const badgeText = this.add
      .text(0, 0, isRefuser ? '!' : '$', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#ffffff',
      })
      .setOrigin(0.5);

    const badge = this.add.container(start.x, start.y - 34, [badgeBg, badgeText]).setDepth(18);
    badge.setVisible(!ambientOnly && isRefuser);

    const ship: MerchantShip = {
      id: this.nextEntityId++,
      guild,
      name: guild === 'venetian' ? 'Venetian Silk Cog' : 'Black Sea Grain Ship',
      sprite,
      badge,
      badgeText,
      route,
      segmentIdx: 0,
      t: 0,
      speed: 62 + Math.random() * 14,
      isRefuser,
      isTrapped: false,
      paid: false,
      resolved: ambientOnly,
      bobPhase: Math.random() * Math.PI * 2,
      diverting: false,
      waitTime: 0,
    };

    this.merchants.push(ship);
  }

  private updateMerchants(dt: number, ambientOnly: boolean): void {
    for (let i = this.merchants.length - 1; i >= 0; i--) {
      const m = this.merchants[i];
      m.bobPhase += dt * 3.2;

      // Diverting ship sails away off-map
      if (m.diverting) {
        m.sprite.x += 95 * dt;
        m.sprite.y += 40 * dt;
        m.sprite.setAlpha(Math.max(0, m.sprite.alpha - dt * 0.6));
        if (m.sprite.alpha <= 0.05 || m.sprite.x > WORLD_WIDTH + 90) {
          this.destroyMerchant(i);
        }
        continue;
      }

      // Trapped at Iron Harbor Chain
      if (m.isTrapped) {
        m.waitTime += dt;
        m.sprite.y += Math.sin(m.bobPhase) * 0.25;
        m.badge.setPosition(m.sprite.x, m.sprite.y - 36 + Math.sin(m.bobPhase * 1.6) * 3);
        // Auto-escape if ignored for 12s
        if (m.waitTime > 12) {
          m.isTrapped = false;
          m.diverting = true;
          this.morale = Math.max(0, this.morale - 4);
        }
        continue;
      }

      const p0 = m.route[m.segmentIdx];
      const p1 = m.route[m.segmentIdx + 1];
      if (!p1) {
        this.destroyMerchant(i);
        continue;
      }

      const segLen = Math.hypot(p1.x - p0.x, p1.y - p0.y);
      const step = (m.speed * dt) / Math.max(1, segLen);
      m.t += step;

      // Check Harbor Chain / Toll Line crossing (midpoint of route = segment 1 -> 2)
      const curX = Phaser.Math.Linear(p0.x, p1.x, Math.min(1, m.t));
      const curY = Phaser.Math.Linear(p0.y, p1.y, Math.min(1, m.t));

      // Flip horizontally to match movement heading
      m.sprite.setFlipX(p1.x < p0.x);
      m.sprite.setPosition(curX, curY + Math.sin(m.bobPhase) * 2.2);
      m.badge.setPosition(curX, curY - 36);

      // Toll Gate check when reaching segmentIdx === 1 near t >= 0.88
      if (!ambientOnly && !m.resolved && m.segmentIdx === 1 && m.t >= 0.86) {
        if (m.isRefuser) {
          if (this.chainRaised) {
            // Trapped by the Iron Harbor Chain!
            m.isTrapped = true;
            m.badgeText.setText('!');
            m.badge.setVisible(true);
            this.hooks?.audio.playSfx('chain', { volume: 0.45, rate: 1.25 });
            this.spawnFloatingText(curX, curY - 40, 'TRAPPED! Tap Ship', '#feb2b2');
            continue;
          } else {
            // Escaped without paying!
            m.resolved = true;
            this.morale = Math.max(0, this.morale - 3);
            this.spawnFloatingText(curX, curY - 30, 'Smuggler Escaped!', '#fc8181');
            this.hooks?.audio.playSfx('boycott', { volume: 0.5 });
          }
        } else {
          // Honest merchant pays tariff (unless chain blocks them briefly)
          if (this.chainRaised) {
            m.waitTime += dt;
            if (m.waitTime < 2.2) {
              m.t -= step; // pause politely at chain
              continue;
            }
          }
          this.collectTariffFromMerchant(m);
        }
      }

      if (m.t >= 1) {
        m.t -= 1;
        m.segmentIdx += 1;
        if (m.segmentIdx >= m.route.length - 1) {
          this.destroyMerchant(i);
        }
      }
    }
  }

  private collectTariffFromMerchant(m: MerchantShip, bonus = 0): void {
    if (m.paid) return;
    m.paid = true;
    m.resolved = true;
    m.badge.setVisible(false);

    const tCfg = TARIFF_CONFIGS[this.tariff];
    const codeBonusMult = 1 + this.codeLevel * 0.2;
    const earned = Math.round(tCfg.baseGold * codeBonusMult) + bonus;

    this.gold += earned;
    this.score += earned * 2;
    this.shipsCollected += 1;
    this.morale = Phaser.Math.Clamp(this.morale + tCfg.moraleDelta, 0, 100);

    // Frustration changes (Justinian's Code mitigates unrest)
    const unrestScale = Math.max(0.25, 1 - this.codeLevel * 0.25);
    const deltaF = tCfg.frustrationDelta > 0 ? tCfg.frustrationDelta * unrestScale : tCfg.frustrationDelta;
    this.frustration = Phaser.Math.Clamp(this.frustration + deltaF, 0, 100);

    // Trigger Harbor Boycott if frustration hits 100%
    if (this.frustration >= 100 && this.boycottTimer <= 0) {
      this.boycottTimer = 14;
      this.morale = Math.max(0, this.morale - 10);
      this.hooks?.audio.playSfx('boycott', { volume: 0.85 });
      this.hooks?.onBanner('HARBOR BOYCOTT! Tariffs too high — Merchants diverting for 14s!', 'raid', 3800);
      // Divert remaining unpaid merchants
      for (const other of this.merchants) {
        if (!other.paid && !other.isTrapped) {
          other.diverting = true;
        }
      }
    }

    // Golden chime + coin shower pop effect!
    this.hooks?.audio.playSfx('coin', { jitter: 0.06 });
    this.spawnCoinShower(m.sprite.x, m.sprite.y, 8);
    this.spawnFloatingText(m.sprite.x, m.sprite.y - 28, `+${earned}g`, '#ffe082');
    this.emitState();
  }

  private handleMerchantClick(m: MerchantShip): void {
    if (m.isRefuser || m.isTrapped) {
      const cam = this.cameras.main;
      const screenX = (m.sprite.x - cam.worldView.x) * cam.zoom;
      const screenY = (m.sprite.y - cam.worldView.y) * cam.zoom;
      this.hooks?.onShipSelect({
        id: m.id,
        guild: m.guild,
        name: m.name,
        isRefuser: m.isRefuser,
        isTrapped: m.isTrapped,
        screenX,
        screenY,
      });
    } else if (!m.paid) {
      // Expedited harbor inspection bonus!
      this.collectTariffFromMerchant(m, 5);
    }
  }

  private findMerchantAt(wx: number, wy: number, radius: number): MerchantShip | null {
    let best: MerchantShip | null = null;
    let bestDist = radius;
    for (const m of this.merchants) {
      if (m.diverting) continue;
      const d = Math.hypot(m.sprite.x - wx, m.sprite.y - wy);
      if (d < bestDist) {
        bestDist = d;
        best = m;
      }
    }
    return best;
  }

  private destroyMerchant(index: number): void {
    const m = this.merchants[index];
    m.sprite.destroy();
    m.badge.destroy();
    this.merchants.splice(index, 1);
  }

  // ---- Raiders & Defense ----

  private spawnRaider(hp: number, speed: number): void {
    const path = RAIDER_PATHS[Math.floor(Math.random() * RAIDER_PATHS.length)];
    const start = path[0];
    const sprite = this.add.image(start.x, start.y, 'ship_raider');
    sprite.setScale(0.31).setDepth(12);

    const hpBarBg = this.add.rectangle(start.x, start.y - 36, 44, 6, 0x1a0b0b, 0.9).setDepth(19);
    const hpBarFill = this.add.rectangle(start.x - 21, start.y - 36, 42, 4, 0xe53e3e, 1).setOrigin(0, 0.5).setDepth(20);

    this.raiders.push({
      id: this.nextEntityId++,
      sprite,
      hpBarBg,
      hpBarFill,
      path,
      segmentIdx: 0,
      t: 0,
      speed,
      hp,
      maxHp: hp,
      attackingWalls: false,
      attackCooldown: 1.0,
      chainHoldTimer: 0,
      bobPhase: Math.random() * Math.PI * 2,
      flashTimer: 0,
    });
  }

  private updateRaiders(dt: number): void {
    for (let i = this.raiders.length - 1; i >= 0; i--) {
      const r = this.raiders[i];
      r.bobPhase += dt * 3.8;

      if (r.flashTimer > 0) {
        r.flashTimer -= dt;
        if (r.flashTimer <= 0) {
          r.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
        }
      }

      if (r.attackingWalls) {
        r.sprite.y += Math.sin(r.bobPhase) * 0.35;
        r.hpBarBg.setPosition(r.sprite.x, r.sprite.y - 36);
        r.hpBarFill.setPosition(r.sprite.x - 21, r.sprite.y - 36);

        r.attackCooldown -= dt;
        if (r.attackCooldown <= 0) {
          r.attackCooldown = 2.0;
          // Cistern reduces siege fire damage to the Theodosian Walls
          const dmg = Math.max(2.5, 5.5 - this.cisternLevel * 0.9);
          this.walls = Math.max(0, this.walls - dmg);
          this.hooks?.audio.playSfx('impact', { volume: 0.55, rate: 0.85 });
          this.spawnExplosion(r.sprite.x - 28, r.sprite.y - 6, 0xff6b35);
          this.cameras.main.shake(110, 0.003);
        }
        continue;
      }

      const p0 = r.path[r.segmentIdx];
      const p1 = r.path[r.segmentIdx + 1];
      if (!p1) {
        r.attackingWalls = true;
        continue;
      }

      // Northern raiders hitting the raised Iron Harbor Chain get delayed!
      if (this.chainRaised && r.path.length === 4 && r.segmentIdx === 1 && r.t >= 0.82 && r.chainHoldTimer < 4.5) {
        r.chainHoldTimer += dt;
        r.sprite.y += Math.sin(r.bobPhase) * 0.3;
        r.hpBarBg.setPosition(r.sprite.x, r.sprite.y - 36);
        r.hpBarFill.setPosition(r.sprite.x - 21, r.sprite.y - 36);
        continue;
      }

      const segLen = Math.hypot(p1.x - p0.x, p1.y - p0.y);
      r.t += (r.speed * dt) / Math.max(1, segLen);

      const curX = Phaser.Math.Linear(p0.x, p1.x, Math.min(1, r.t));
      const curY = Phaser.Math.Linear(p0.y, p1.y, Math.min(1, r.t));

      // ship_raider faces LEFT by default; flip if moving right
      r.sprite.setFlipX(p1.x > p0.x);
      r.sprite.setPosition(curX, curY + Math.sin(r.bobPhase) * 2.5);
      r.hpBarBg.setPosition(curX, curY - 36);
      r.hpBarFill.setPosition(curX - 21, curY - 36);

      if (r.t >= 1) {
        r.t -= 1;
        r.segmentIdx += 1;
        if (r.segmentIdx >= r.path.length - 1) {
          r.attackingWalls = true;
        }
      }
    }
  }

  private damageRaider(index: number, amount: number): void {
    const r = this.raiders[index];
    if (!r) return;
    r.hp -= amount;
    r.flashTimer = 0.14;
    r.sprite.setTint(0xffffff).setTintMode(Phaser.TintModes.FILL);
    r.hpBarFill.width = Math.max(0, 42 * (r.hp / r.maxHp));

    if (r.hp <= 0) {
      const rx = r.sprite.x;
      const ry = r.sprite.y;
      r.sprite.destroy();
      r.hpBarBg.destroy();
      r.hpBarFill.destroy();
      this.raiders.splice(index, 1);

      this.raidersSunk += 1;
      this.gold += 20;
      this.score += 100;
      this.spawnExplosion(rx, ry, 0xff9f1c);
      this.spawnCoinShower(rx, ry, 6);
      this.spawnFloatingText(rx, ry - 26, 'Raider Sunk! +20g', '#ffe082');
      this.emitState();
    }
  }

  // ---- Dromon Warships ----

  private spawnDromon(): void {
    const sprite = this.add.image(DROMON_SPAWN.x, DROMON_SPAWN.y, 'ship_dromon');
    sprite.setScale(0.30).setDepth(13);

    this.dromons.push({
      id: this.nextEntityId++,
      sprite,
      x: DROMON_SPAWN.x,
      y: DROMON_SPAWN.y,
      patrolAngle: Math.random() * Math.PI * 2,
      fireCooldown: 0.4,
      lifetime: 42,
      bobPhase: Math.random() * Math.PI * 2,
    });
  }

  private updateDromons(dt: number): void {
    for (let i = this.dromons.length - 1; i >= 0; i--) {
      const d = this.dromons[i];
      d.bobPhase += dt * 3.4;
      d.lifetime -= dt;
      if (d.lifetime <= 0) {
        d.sprite.destroy();
        this.dromons.splice(i, 1);
        continue;
      }

      // Find nearest raider to intercept
      let targetIdx = -1;
      let bestDist = Infinity;
      for (let j = 0; j < this.raiders.length; j++) {
        const dist = Math.hypot(this.raiders[j].sprite.x - d.x, this.raiders[j].sprite.y - d.y);
        if (dist < bestDist) {
          bestDist = dist;
          targetIdx = j;
        }
      }

      let destX = DROMON_PATROL_CENTER.x + Math.cos(d.patrolAngle) * 115;
      let destY = DROMON_PATROL_CENTER.y + Math.sin(d.patrolAngle) * 75;
      d.patrolAngle += dt * 0.55;

      if (targetIdx >= 0) {
        const r = this.raiders[targetIdx];
        destX = r.sprite.x - 70;
        destY = r.sprite.y;
      }

      const dx = destX - d.x;
      const dy = destY - d.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 6) {
        const move = Math.min(dist, 92 * dt);
        d.x += (dx / dist) * move;
        d.y += (dy / dist) * move;
        d.sprite.setFlipX(dx < 0);
      }

      d.sprite.setPosition(d.x, d.y + Math.sin(d.bobPhase) * 2.2);

      // Spray Greek Fire at nearby raider!
      if (d.fireCooldown > 0) d.fireCooldown -= dt;
      if (targetIdx >= 0 && bestDist < 170 && d.fireCooldown <= 0) {
        d.fireCooldown = 1.25;
        const r = this.raiders[targetIdx];
        this.hooks?.audio.playSfx('fire', { volume: 0.65, jitter: 0.08 });
        this.spawnGreekFireJet(d.x, d.y - 6, r.sprite.x, r.sprite.y - 6);
        this.damageRaider(targetIdx, 32);
      }
    }
  }

  // ---- Catapult Boulders ----

  private updateBoulders(dt: number): void {
    for (let i = this.boulders.length - 1; i >= 0; i--) {
      const b = this.boulders[i];
      b.elapsed += dt;
      const p = Math.min(1, b.elapsed / b.duration);

      const x = Phaser.Math.Linear(b.startX, b.targetX, p);
      const groundY = Phaser.Math.Linear(b.startY, b.targetY, p);
      const arcHeight = Math.sin(p * Math.PI) * 165;

      b.sprite.setPosition(x, groundY - arcHeight);
      b.sprite.rotation += dt * 9;
      b.sprite.setScale(0.14 + Math.sin(p * Math.PI) * 0.07);
      b.shadow.setPosition(x, groundY);
      b.shadow.setScale(0.6 + (1 - Math.sin(p * Math.PI)) * 0.5);

      if (p >= 1) {
        // Impact!
        b.sprite.destroy();
        b.shadow.destroy();
        this.boulders.splice(i, 1);

        this.hooks?.audio.playSfx('impact', { volume: 0.78, jitter: 0.1 });
        this.spawnSplashRing(b.targetX, b.targetY);

        let hitAny = false;
        for (let j = this.raiders.length - 1; j >= 0; j--) {
          const r = this.raiders[j];
          const dist = Math.hypot(r.sprite.x - b.targetX, r.sprite.y - b.targetY);
          if (dist <= BOULDER_SPLASH_RADIUS) {
            hitAny = true;
            this.damageRaider(j, BOULDER_DAMAGE);
          }
        }
        if (hitAny) {
          this.cameras.main.shake(120, 0.004);
        }
      }
    }
  }

  // ---- Visual Drawing & Juice ----

  private drawStaticAndAnimatedWorld(): void {
    // 1. Subtle animated cobalt water mosaic glints
    this.waterShimmerGfx.clear();
    const shimmerSpots: Vec2[] = [
      { x: 580, y: 120 },
      { x: 760, y: 210 },
      { x: 920, y: 360 },
      { x: 1080, y: 490 },
      { x: 860, y: 580 },
      { x: 460, y: 245 },
    ];
    for (let i = 0; i < shimmerSpots.length; i++) {
      const s = shimmerSpots[i];
      const alpha = 0.12 + 0.14 * (0.5 + 0.5 * Math.sin(this.animTime * 2.2 + i * 1.4));
      this.waterShimmerGfx.lineStyle(2, 0xffe082, alpha);
      this.waterShimmerGfx.beginPath();
      this.waterShimmerGfx.moveTo(s.x - 18, s.y);
      this.waterShimmerGfx.lineTo(s.x + 18, s.y + Math.sin(this.animTime + i) * 3);
      this.waterShimmerGfx.strokePath();
    }

    // 2. Crisp animated maritime trade routes (dashed golden-mosaic lines)
    this.tradeRoutesGfx.clear();
    this.drawAnimatedDashedRoute(ROUTE_BLACKSEA, 0x81e6d9, 0.42);
    this.drawAnimatedDashedRoute(ROUTE_VENETIAN, 0xffe082, 0.45);
    this.drawAnimatedDashedRoute(ROUTE_GOLDEN_HORN, 0xfbd38d, 0.35);

    // 3. Giant Iron Harbor Chain across the strait
    this.chainGfx.clear();
    const links = 14;
    if (this.chainRaised) {
      // Taut heavy iron chain with golden-bronze floating booms & foam
      this.chainGfx.lineStyle(9, 0x1a202c, 0.85);
      this.chainGfx.beginPath();
      this.chainGfx.moveTo(CHAIN_START.x, CHAIN_START.y);
      this.chainGfx.lineTo(CHAIN_END.x, CHAIN_END.y);
      this.chainGfx.strokePath();

      this.chainGfx.lineStyle(4, 0xcbd5e0, 0.95);
      this.chainGfx.beginPath();
      this.chainGfx.moveTo(CHAIN_START.x, CHAIN_START.y);
      this.chainGfx.lineTo(CHAIN_END.x, CHAIN_END.y);
      this.chainGfx.strokePath();

      for (let k = 0; k <= links; k++) {
        const u = k / links;
        const lx = Phaser.Math.Linear(CHAIN_START.x, CHAIN_END.x, u);
        const ly = Phaser.Math.Linear(CHAIN_START.y, CHAIN_END.y, u);
        // Iron link & timber float
        this.chainGfx.fillStyle(k % 2 === 0 ? 0xe6b84c : 0x4a5568, 1);
        this.chainGfx.fillCircle(lx, ly, k % 2 === 0 ? 5.5 : 4.2);
      }
    } else {
      // Lowered submerged buoys showing where the chain stretches
      for (let k = 1; k < links; k += 2) {
        const u = k / links;
        const lx = Phaser.Math.Linear(CHAIN_START.x, CHAIN_END.x, u);
        const ly = Phaser.Math.Linear(CHAIN_START.y, CHAIN_END.y, u) + 6;
        this.chainGfx.fillStyle(0xe6b84c, 0.42);
        this.chainGfx.fillCircle(lx, ly, 3.2);
      }
    }
    // Anchor posts on both shores
    this.chainGfx.fillStyle(0xe6b84c, 1);
    this.chainGfx.fillCircle(CHAIN_START.x, CHAIN_START.y, 7);
    this.chainGfx.fillCircle(CHAIN_END.x, CHAIN_END.y, 7);

    // 4. Sea Tower Catapult Cooldown Ring
    this.catapultRingGfx.clear();
    if (this.screen === 'playing') {
      const readyRatio = 1 - this.catapultCooldown / CATAPULT_COOLDOWN_SEC;
      this.catapultRingGfx.lineStyle(3, 0xffe082, 0.35);
      this.catapultRingGfx.strokeCircle(SEA_TOWER_POS.x, SEA_TOWER_POS.y + 8, 34);
      if (readyRatio > 0.02) {
        this.catapultRingGfx.lineStyle(3.5, readyRatio >= 0.99 ? 0xffe082 : 0xf6ad55, 0.92);
        this.catapultRingGfx.beginPath();
        this.catapultRingGfx.arc(
          SEA_TOWER_POS.x,
          SEA_TOWER_POS.y + 8,
          34,
          -Math.PI / 2,
          -Math.PI / 2 + Math.PI * 2 * readyRatio
        );
        this.catapultRingGfx.strokePath();
      }
    }
  }

  private drawAnimatedDashedRoute(points: Vec2[], color: number, alpha: number): void {
    this.tradeRoutesGfx.lineStyle(2.5, color, alpha);
    const dashLen = 14;
    const gapLen = 14;
    const offset = (this.animTime * 28) % (dashLen + gapLen);

    for (let i = 0; i < points.length - 1; i++) {
      const a = points[i];
      const b = points[i + 1];
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      const dx = (b.x - a.x) / dist;
      const dy = (b.y - a.y) / dist;

      let d = -offset;
      while (d < dist) {
        const s = Math.max(0, d);
        const e = Math.min(dist, d + dashLen);
        if (e > s) {
          this.tradeRoutesGfx.beginPath();
          this.tradeRoutesGfx.moveTo(a.x + dx * s, a.y + dy * s);
          this.tradeRoutesGfx.lineTo(a.x + dx * e, a.y + dy * e);
          this.tradeRoutesGfx.strokePath();
        }
        d += dashLen + gapLen;
      }
    }
  }

  private spawnCoinShower(x: number, y: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const coin = this.add.image(x, y, 'gold_coin').setScale(0.085).setDepth(24);
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.5;
      const dist = 32 + Math.random() * 44;
      const tx = x + Math.cos(angle) * dist;
      const ty = y + Math.sin(angle) * dist - 14;

      this.tweens.add({
        targets: coin,
        x: tx,
        y: ty,
        angle: (Math.random() - 0.5) * 320,
        alpha: { from: 1, to: 0 },
        scale: { from: 0.095, to: 0.04 },
        duration: 580 + Math.random() * 240,
        ease: 'Cubic.easeOut',
        onComplete: () => coin.destroy(),
      });
    }
  }

  private spawnFloatingText(x: number, y: number, msg: string, color: string): void {
    const txt = this.add
      .text(x, y, msg, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color,
        stroke: '#0a1226',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(26);

    this.tweens.add({
      targets: txt,
      y: y - 42,
      alpha: 0,
      duration: 1150,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  private spawnSplashRing(x: number, y: number): void {
    const ring = this.add.circle(x, y, 10, 0x90cdf4, 0.35).setStrokeStyle(3, 0xebf8ff, 0.9).setDepth(22);
    this.tweens.add({
      targets: ring,
      radius: 56,
      alpha: 0,
      duration: 420,
      ease: 'Quad.easeOut',
      onComplete: () => ring.destroy(),
    });
  }

  private spawnExplosion(x: number, y: number, color: number): void {
    const burst = this.add.circle(x, y, 12, color, 0.85).setStrokeStyle(3, 0xffe082, 1).setDepth(23);
    this.tweens.add({
      targets: burst,
      radius: 44,
      alpha: 0,
      duration: 360,
      ease: 'Cubic.easeOut',
      onComplete: () => burst.destroy(),
    });
  }

  private spawnGreekFireJet(x1: number, y1: number, x2: number, y2: number): void {
    const line = this.add.graphics().setDepth(23);
    line.lineStyle(7, 0xff6b00, 0.9);
    line.beginPath();
    line.moveTo(x1, y1);
    line.lineTo(x2, y2);
    line.strokePath();
    line.lineStyle(3, 0xffe066, 1);
    line.beginPath();
    line.moveTo(x1, y1);
    line.lineTo(x2, y2);
    line.strokePath();

    this.tweens.add({
      targets: line,
      alpha: 0,
      duration: 300,
      onComplete: () => line.destroy(),
    });
    this.spawnExplosion(x2, y2, 0xff5500);
  }

  private pollGamepad(): void {
    if (this.screen !== 'playing' || this.paused) return;
    const pads = navigator.getGamepads?.();
    const gp = pads?.[0];
    if (!gp) return;
    const pressed = (idx: number): boolean => {
      const now = Boolean(gp.buttons[idx]?.pressed);
      const prev = this.lastGamepadButtons[idx] ?? false;
      this.lastGamepadButtons[idx] = now;
      return now && !prev;
    };
    if (pressed(0)) this.toggleChain(); // A
    if (pressed(2)) this.triggerDecree('dromon'); // X
    if (pressed(3)) this.triggerDecree('granary'); // Y
    if (pressed(1)) this.triggerDecree('cistern'); // B
  }

  private finishGame(result: 'victory' | 'gameover'): void {
    this.screen = result;
    if (this.score > this.bestScore) {
      this.bestScore = Math.round(this.score);
      this.hooks?.onScoreMilestone(this.bestScore);
    }
    this.hooks?.audio.playSfx(result === 'victory' ? 'decree' : 'boycott', { volume: 0.9 });
    this.emitState();
  }

  private clearAllEntities(): void {
    for (const m of this.merchants) {
      m.sprite.destroy();
      m.badge.destroy();
    }
    this.merchants = [];

    for (const r of this.raiders) {
      r.sprite.destroy();
      r.hpBarBg.destroy();
      r.hpBarFill.destroy();
    }
    this.raiders = [];

    for (const d of this.dromons) {
      d.sprite.destroy();
    }
    this.dromons = [];

    for (const b of this.boulders) {
      b.sprite.destroy();
      b.shadow.destroy();
    }
    this.boulders = [];
  }

  getStateSnapshot(): GameStateSnapshot {
    const dayCfg = DAY_CONFIGS[Math.min(this.day - 1, DAY_CONFIGS.length - 1)];
    return {
      screen: this.screen,
      score: Math.round(this.score),
      bestScore: Math.round(this.bestScore),
      gold: Math.floor(this.gold),
      walls: Math.round(this.walls),
      morale: Math.round(this.morale),
      frustration: Math.round(this.frustration),
      day: this.day,
      maxDays: MAX_DAYS,
      dayProgress: Math.min(1, this.dayElapsed / dayCfg.durationSec),
      tariff: this.tariff,
      chainRaised: this.chainRaised,
      boycottTimer: this.boycottTimer,
      raidActive: this.raidActive,
      raidersRemaining: this.raiders.length + this.raidersToSpawn,
      raidersSunk: this.raidersSunk,
      shipsCollected: this.shipsCollected,
      granaryLevel: this.granaryLevel,
      cisternLevel: this.cisternLevel,
      codeLevel: this.codeLevel,
      activeDromons: this.dromons.length,
      bannedGuild: this.bannedGuild,
      banTimer: this.banTimer,
      lives: Math.max(0, Math.ceil(this.walls / 34)),
      player: {
        x: PREFECT_POS.x,
        y: PREFECT_POS.y,
        chainRaised: this.chainRaised,
        tariff: this.tariff,
      },
    };
  }

  private emitState(): void {
    this.hooks?.onStateChange(this.getStateSnapshot());
  }
}
