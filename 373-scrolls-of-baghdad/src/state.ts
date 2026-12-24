import EventEmitter from 'eventemitter3';
import {
  loadState,
  saveState,
  deleteState,
  registerAutoSave,
} from '@pillowfort/web-kit/platform';
import {
  BASE_PAPER_PER_PRESS,
  BREAKTHROUGHS,
  COURTYARD_EXPERIMENTS,
  DEBATE_PROMPTS,
  PACT_COSTS,
  PAPER_PER_TRANSLATION,
  RAGS_PER_PRESS,
  TRADITION_META,
  TRADITIONS,
  VISITING_QUESTIONS,
} from './data';
import {
  BreakthroughDef,
  CourtyardExperiment,
  DeskState,
  HallStateSnapshot,
  Manuscript,
  ScreenMode,
  SeasonType,
  Tradition,
  VisitingQuestion,
} from './types';

interface PersistedRun {
  schemaVersion: number;
  score: number;
  knowledge: number;
  paper: number;
  rags: number;
  tradePacts: number;
  day: number;
  dayProgress: number;
  codices: Record<Tradition, number>;
  unlockedIds: string[];
  totalCompleted: number;
}

const SAVE_KEY = 'baghdad_run_v1';
const HIGH_SCORE_KEY = 'baghdad_high_score_v1';

export class HallSimulation extends EventEmitter {
  public screen: ScreenMode = 'title';
  public paused = false;
  public endlessMode = false;

  public score = 0;
  public highScore = 0;
  public knowledge = 40;
  public paper = 14;
  public rags = 4;
  public tradePacts = 0;

  public day = 1;
  public dayProgress = 0; // 0..1, each day = 28s
  public readonly dayLengthSec = 28;

  public codices: Record<Tradition, number> = {
    greek: 0,
    indian: 0,
    persian: 0,
    arab: 0,
  };
  public unlockedBreakthroughs = new Set<string>();
  public totalCompleted = 0;

  public queue: Manuscript[] = [];
  public desks: Record<Tradition, DeskState>;

  public inspiredTimer = 0;
  public ragGatherCooldown = 0;
  public courtyardCooldown = 0;
  public visitorTimer = 18;
  public activeVisitor: VisitingQuestion | null = null;
  public activeExperimentIndex = 0;

  private scrollSpawnTimer = 1.5;
  private pactDeliveryTimer = 6;
  private naturalRagTimer = 9;
  private nextScrollId = 1;
  private rngSeed = 1337;
  private hasSavedRun = false;
  private unsubscribeAutoSave: (() => void) | null = null;

  constructor() {
    super();
    this.desks = this.createInitialDesks();
  }

  private createInitialDesks(): Record<Tradition, DeskState> {
    const out = {} as Record<Tradition, DeskState>;
    for (const t of TRADITIONS) {
      out[t] = {
        tradition: t,
        scholarTitle: TRADITION_META[t].scholarTitle,
        stamina: 100,
        resting: false,
        activeManuscript: null,
        progress: 0,
        copyErrors: 0,
        waitingForPaper: false,
        debate: null,
        completedCount: 0,
      };
    }
    return out;
  }

  private rand(): number {
    this.rngSeed = (this.rngSeed * 1664525 + 1013904223) >>> 0;
    return this.rngSeed / 0xffffffff;
  }

  async initStorage(): Promise<boolean> {
    const savedHigh = await loadState<number>(HIGH_SCORE_KEY, 0);
    if (Number.isFinite(savedHigh) && savedHigh > 0) {
      this.highScore = savedHigh;
    }
    const savedRun = await loadState<PersistedRun | null>(SAVE_KEY, null);
    if (
      savedRun &&
      typeof savedRun === 'object' &&
      savedRun.schemaVersion === 1 &&
      Array.isArray(savedRun.unlockedIds)
    ) {
      this.hasSavedRun = true;
    }
    return this.hasSavedRun;
  }

  canContinue(): boolean {
    return this.hasSavedRun;
  }

  async continueSavedRun(): Promise<void> {
    const savedRun = await loadState<PersistedRun | null>(SAVE_KEY, null);
    if (!savedRun || savedRun.schemaVersion !== 1) {
      this.startNewRun();
      return;
    }
    this.resetInternal();
    this.score = Number.isFinite(savedRun.score) ? savedRun.score : 0;
    this.knowledge = Number.isFinite(savedRun.knowledge) ? savedRun.knowledge : 40;
    this.paper = Number.isFinite(savedRun.paper) ? savedRun.paper : 14;
    this.rags = Number.isFinite(savedRun.rags) ? savedRun.rags : 4;
    this.tradePacts = Number.isFinite(savedRun.tradePacts) ? Math.min(3, Math.max(0, savedRun.tradePacts)) : 0;
    this.day = Number.isFinite(savedRun.day) ? Math.max(1, savedRun.day) : 1;
    this.dayProgress = Number.isFinite(savedRun.dayProgress) ? Math.min(0.99, Math.max(0, savedRun.dayProgress)) : 0;
    this.totalCompleted = Number.isFinite(savedRun.totalCompleted) ? savedRun.totalCompleted : 0;
    for (const t of TRADITIONS) {
      const val = savedRun.codices?.[t];
      this.codices[t] = Number.isFinite(val) ? Math.max(0, val) : 0;
    }
    for (const id of savedRun.unlockedIds) {
      if (BREAKTHROUGHS.some((b) => b.id === id)) {
        this.unlockedBreakthroughs.add(id);
      }
    }
    this.screen = 'playing';
    this.seedStartingQueue();
    this.setupAutoSave();
    this.emit('stateChanged');
  }

  startNewRun(): void {
    this.resetInternal();
    this.screen = 'playing';
    this.seedStartingQueue();
    void deleteState(SAVE_KEY);
    this.hasSavedRun = false;
    this.setupAutoSave();
    this.emit('stateChanged');
  }

  private resetInternal(): void {
    this.paused = false;
    this.endlessMode = false;
    this.score = 0;
    this.knowledge = 40;
    this.paper = 14;
    this.rags = 4;
    this.tradePacts = 0;
    this.day = 1;
    this.dayProgress = 0;
    this.codices = { greek: 0, indian: 0, persian: 0, arab: 0 };
    this.unlockedBreakthroughs.clear();
    this.totalCompleted = 0;
    this.queue = [];
    this.desks = this.createInitialDesks();
    this.inspiredTimer = 0;
    this.ragGatherCooldown = 0;
    this.courtyardCooldown = 0;
    this.visitorTimer = 20;
    this.activeVisitor = null;
    this.scrollSpawnTimer = 4.5;
    this.pactDeliveryTimer = 6;
    this.naturalRagTimer = 8;
    this.nextScrollId = 1;
  }

  private seedStartingQueue(): void {
    // Seed 3 diverse manuscripts right away so the player has immediate action
    this.spawnManuscript('indian');
    this.spawnManuscript('arab');
    this.spawnManuscript('greek');
  }

  private setupAutoSave(): void {
    if (this.unsubscribeAutoSave) {
      this.unsubscribeAutoSave();
      this.unsubscribeAutoSave = null;
    }
    this.unsubscribeAutoSave = registerAutoSave(
      () => {
        if (this.screen !== 'playing') return {};
        return {
          [HIGH_SCORE_KEY]: Math.max(this.highScore, this.score),
          [SAVE_KEY]: this.buildPersistedRun(),
        };
      },
      { intervalMs: 12000 }
    );
  }

  private buildPersistedRun(): PersistedRun {
    return {
      schemaVersion: 1,
      score: Math.round(this.score),
      knowledge: Math.round(this.knowledge),
      paper: Math.round(this.paper),
      rags: Math.round(this.rags),
      tradePacts: this.tradePacts,
      day: this.day,
      dayProgress: Math.round(this.dayProgress * 100) / 100,
      codices: { ...this.codices },
      unlockedIds: Array.from(this.unlockedBreakthroughs),
      totalCompleted: this.totalCompleted,
    };
  }

  private saveCheckpoint(): void {
    if (this.score > this.highScore) {
      this.highScore = Math.round(this.score);
      void saveState(HIGH_SCORE_KEY, this.highScore);
    }
    if (this.screen === 'playing') {
      void saveState(SAVE_KEY, this.buildPersistedRun());
    }
  }

  getSeason(): SeasonType {
    const cycleDay = ((this.day - 1) % 7) + 1;
    if (cycleDay <= 3) return 'lush';
    if (cycleDay <= 5) return 'harvest';
    return 'dry';
  }

  getSeasonLabel(): string {
    const s = this.getSeason();
    const name = s === 'lush' ? 'Lush Season' : s === 'harvest' ? 'Harvest Season' : 'Dry Season';
    return `${name} • Day ${this.day}`;
  }

  hasBonus(type: BreakthroughDef['bonusType']): boolean {
    for (const b of BREAKTHROUGHS) {
      if (b.bonusType === type && this.unlockedBreakthroughs.has(b.id)) {
        return true;
      }
    }
    return false;
  }

  getReadyBreakthroughs(): BreakthroughDef[] {
    return BREAKTHROUGHS.filter((b) => {
      if (this.unlockedBreakthroughs.has(b.id)) return false;
      const [t1, t2] = b.traditions;
      return this.codices[t1] >= 1 && this.codices[t2] >= 1;
    });
  }

  getNextPactCost(): number | null {
    if (this.tradePacts >= PACT_COSTS.length) return null;
    return PACT_COSTS[this.tradePacts];
  }

  getPaperPerPress(): number {
    return BASE_PAPER_PER_PRESS + (this.hasBonus('paper') ? 2 : 0);
  }

  getCurrentExperiment(): CourtyardExperiment {
    return COURTYARD_EXPERIMENTS[this.activeExperimentIndex % COURTYARD_EXPERIMENTS.length];
  }

  spawnManuscript(forcedTradition?: Tradition): Manuscript | null {
    if (this.queue.length >= 4) return null;
    // Slightly bias toward traditions needed for remaining breakthroughs
    let tradition = forcedTradition;
    if (!tradition) {
      const needed: Tradition[] = [];
      for (const b of BREAKTHROUGHS) {
        if (!this.unlockedBreakthroughs.has(b.id)) {
          for (const t of b.traditions) {
            if (this.codices[t] === 0) needed.push(t);
          }
        }
      }
      if (needed.length > 0 && this.rand() < 0.65) {
        tradition = needed[Math.floor(this.rand() * needed.length)];
      } else {
        tradition = TRADITIONS[Math.floor(this.rand() * TRADITIONS.length)];
      }
    }

    const meta = TRADITION_META[tradition];
    const pick = meta.scrollTitles[Math.floor(this.rand() * meta.scrollTitles.length)];
    const scroll: Manuscript = {
      id: `ms_${this.nextScrollId++}`,
      tradition,
      title: pick.title,
      topic: pick.topic,
      durationSec: 7.5 + this.rand() * 2.5,
      baseKnowledge: 30,
    };
    this.queue.push(scroll);
    this.emit('scrollArrived', scroll);
    return scroll;
  }

  assignManuscript(manuscriptId: string, deskTradition: Tradition): { ok: boolean; reason?: string } {
    if (this.screen !== 'playing') return { ok: false, reason: 'Game not active' };
    const idx = this.queue.findIndex((m) => m.id === manuscriptId);
    if (idx === -1) return { ok: false, reason: 'Scroll no longer in archive' };

    const scroll = this.queue[idx];
    if (scroll.tradition !== deskTradition) {
      return {
        ok: false,
        reason: `Route ${TRADITION_META[scroll.tradition].label} scrolls to the ${TRADITION_META[scroll.tradition].deskName}!`,
      };
    }

    const desk = this.desks[deskTradition];
    if (desk.activeManuscript) {
      return { ok: false, reason: `${TRADITION_META[deskTradition].deskName} is already translating!` };
    }
    if (desk.debate) {
      return { ok: false, reason: 'Mediate the scholarly debate at this desk first!' };
    }

    this.queue.splice(idx, 1);
    desk.resting = false;
    desk.activeManuscript = scroll;
    desk.progress = 0;
    desk.copyErrors = 0;

    if (this.paper >= PAPER_PER_TRANSLATION) {
      this.paper -= PAPER_PER_TRANSLATION;
      desk.waitingForPaper = false;
    } else {
      desk.waitingForPaper = true;
      this.emit('alert', `${TRADITION_META[deskTradition].deskName} needs ${PAPER_PER_TRANSLATION} Paper! Press cotton rags at the Mill.`);
    }

    this.emit('manuscriptAssigned', { deskTradition, scroll });
    this.emit('stateChanged');
    return { ok: true };
  }

  toggleRest(deskTradition: Tradition): void {
    const desk = this.desks[deskTradition];
    if (desk.debate) return;
    desk.resting = !desk.resting;
    this.emit('stateChanged');
  }

  resolveDebate(deskTradition: Tradition, optionIndex: number): {
    ok: boolean;
    best: boolean;
    explanation: string;
    bonusKnowledge: number;
  } {
    const desk = this.desks[deskTradition];
    if (!desk.debate) {
      return { ok: false, best: false, explanation: '', bonusKnowledge: 0 };
    }
    const prompt = desk.debate;
    const best = optionIndex === prompt.bestIndex;
    const bonusKnowledge = best ? 25 : 10;
    const staminaGain = (best ? 22 : 10) * (this.hasBonus('debate') ? 2 : 1);

    this.knowledge += bonusKnowledge;
    this.score += bonusKnowledge;
    desk.stamina = Math.min(100, desk.stamina + staminaGain);
    desk.debate = null;

    this.emit('debateResolved', { deskTradition, best, bonusKnowledge });
    this.emit('stateChanged');
    return { ok: true, best, explanation: prompt.explanation, bonusKnowledge };
  }

  gatherCottonRags(): { ok: boolean; gained: number; reason?: string } {
    if (this.ragGatherCooldown > 0) {
      return { ok: false, gained: 0, reason: 'Scouts are gathering rags — wait a moment.' };
    }
    const isDry = this.getSeason() === 'dry';
    const base = isDry ? 2 : 3;
    const gained = base + (this.hasBonus('rag') ? 1 : 0);
    this.rags += gained;
    this.ragGatherCooldown = isDry ? 5.0 : 3.5;
    this.emit('ragsGathered', { gained, isDry });
    this.emit('stateChanged');
    return { ok: true, gained };
  }

  buyCottonRags(): { ok: boolean; gained: number; reason?: string } {
    const cost = this.getSeason() === 'dry' ? 30 : 20;
    if (this.knowledge < cost) {
      return { ok: false, gained: 0, reason: `Need ${cost} Knowledge to trade for cotton rags.` };
    }
    this.knowledge -= cost;
    const gained = 4;
    this.rags += gained;
    this.emit('ragsGathered', { gained, isDry: false });
    this.emit('stateChanged');
    return { ok: true, gained };
  }

  pressPaper(): { ok: boolean; gained: number; reason?: string } {
    if (this.rags < RAGS_PER_PRESS) {
      return { ok: false, gained: 0, reason: `Need ${RAGS_PER_PRESS} Cotton Rags to press Samarkand paper.` };
    }
    this.rags -= RAGS_PER_PRESS;
    const gained = this.getPaperPerPress();
    this.paper += gained;
    this.tryResumePaperStarvedDesks();
    this.emit('paperPressed', { gained });
    this.emit('stateChanged');
    return { ok: true, gained };
  }

  signTradePact(): { ok: boolean; reason?: string } {
    const cost = this.getNextPactCost();
    if (cost === null) {
      return { ok: false, reason: 'All 3 Samarkand Paper Trade Pacts are active!' };
    }
    if (this.knowledge < cost) {
      return { ok: false, reason: `Need ${cost} Knowledge to sign this Trade Pact.` };
    }
    this.knowledge -= cost;
    this.tradePacts += 1;
    this.paper += 4;
    this.tryResumePaperStarvedDesks();
    this.saveCheckpoint();
    this.emit('pactSigned', { tradePacts: this.tradePacts });
    this.emit('stateChanged');
    return { ok: true };
  }

  unlockBreakthrough(id: string): { ok: boolean; def?: BreakthroughDef; reason?: string } {
    const def = BREAKTHROUGHS.find((b) => b.id === id);
    if (!def) return { ok: false, reason: 'Unknown breakthrough.' };
    if (this.unlockedBreakthroughs.has(id)) {
      return { ok: false, reason: 'Already unlocked!' };
    }
    const [t1, t2] = def.traditions;
    if (this.codices[t1] < 1 || this.codices[t2] < 1) {
      return {
        ok: false,
        reason: `Requires 1 ${TRADITION_META[t1].label} and 1 ${TRADITION_META[t2].label} translated codex.`,
      };
    }

    this.codices[t1] -= 1;
    this.codices[t2] -= 1;
    this.unlockedBreakthroughs.add(id);
    this.knowledge += 85;
    this.score += 200;

    this.emit('breakthroughUnlocked', def);

    if (this.unlockedBreakthroughs.size >= BREAKTHROUGHS.length && !this.endlessMode) {
      this.screen = 'victory';
      void deleteState(SAVE_KEY);
      this.hasSavedRun = false;
      if (this.score > this.highScore) {
        this.highScore = Math.round(this.score);
        void saveState(HIGH_SCORE_KEY, this.highScore);
      }
      this.emit('victory');
    } else {
      this.saveCheckpoint();
    }

    this.emit('stateChanged');
    return { ok: true, def };
  }

  continueEndless(): void {
    this.endlessMode = true;
    this.screen = 'playing';
    this.emit('stateChanged');
  }

  completeCourtyardExperiment(success: boolean): { knowledgeGained: number; inspired: boolean } {
    this.courtyardCooldown = 22;
    this.activeExperimentIndex += 1;
    const knowledgeGained = success ? 45 : 15;
    this.knowledge += knowledgeGained;
    this.score += knowledgeGained;
    if (success) {
      this.inspiredTimer = 20;
    }
    this.emit('experimentCompleted', { success, knowledgeGained });
    this.emit('stateChanged');
    return { knowledgeGained, inspired: success };
  }

  answerVisitor(choiceIndex: number): {
    ok: boolean;
    correct: boolean;
    insight: string;
    knowledgeGained: number;
    paperGained: number;
  } {
    if (!this.activeVisitor) {
      return { ok: false, correct: false, insight: '', knowledgeGained: 0, paperGained: 0 };
    }
    const q = this.activeVisitor;
    const correct = choiceIndex === q.correctIndex;
    const knowledgeGained = correct ? 75 : 25;
    const paperGained = correct ? 6 : 2;
    this.knowledge += knowledgeGained;
    this.score += knowledgeGained;
    this.paper += paperGained;
    this.tryResumePaperStarvedDesks();
    this.activeVisitor = null;
    this.visitorTimer = 42;
    this.emit('visitorAnswered', { correct, knowledgeGained, paperGained });
    this.emit('stateChanged');
    return { ok: true, correct, insight: q.insight, knowledgeGained, paperGained };
  }

  private tryResumePaperStarvedDesks(): void {
    for (const t of TRADITIONS) {
      const desk = this.desks[t];
      if (desk.activeManuscript && desk.waitingForPaper && this.paper >= PAPER_PER_TRANSLATION) {
        this.paper -= PAPER_PER_TRANSLATION;
        desk.waitingForPaper = false;
      }
    }
  }

  step(dt: number): void {
    if (this.screen !== 'playing' || this.paused || dt <= 0) return;
    const clamped = Math.min(dt, 0.25);

    // Cooldowns & buffs
    if (this.inspiredTimer > 0) this.inspiredTimer = Math.max(0, this.inspiredTimer - clamped);
    if (this.ragGatherCooldown > 0) this.ragGatherCooldown = Math.max(0, this.ragGatherCooldown - clamped);
    if (this.courtyardCooldown > 0) this.courtyardCooldown = Math.max(0, this.courtyardCooldown - clamped);

    // Season & Day Cycle
    const prevSeason = this.getSeason();
    this.dayProgress += clamped / this.dayLengthSec;
    if (this.dayProgress >= 1) {
      this.dayProgress -= 1;
      this.day += 1;
      const newSeason = this.getSeason();
      if (newSeason !== prevSeason) {
        if (newSeason === 'dry') {
          this.emit('seasonChanged', {
            season: newSeason,
            message: 'Dry Season has arrived! Cotton rags are scarce — use Trade Pacts or gather quickly.',
          });
        } else if (newSeason === 'lush') {
          this.emit('seasonChanged', {
            season: newSeason,
            message: 'Lush Season returns! Samarkand cotton rag caravans flow steadily.',
          });
        } else {
          this.emit('seasonChanged', {
            season: newSeason,
            message: 'Harvest Season begins — prepare paper stocks before the Dry Season!',
          });
        }
      }
    }

    const isDry = this.getSeason() === 'dry';

    // Incoming manuscript arrival
    this.scrollSpawnTimer -= clamped;
    if (this.scrollSpawnTimer <= 0) {
      this.spawnManuscript();
      this.scrollSpawnTimer = this.queue.length <= 1 ? 4.5 : 7.5;
    }

    // Natural rag trickle (slower in dry season)
    this.naturalRagTimer -= clamped;
    if (this.naturalRagTimer <= 0) {
      this.rags += isDry ? 1 : 2;
      this.naturalRagTimer = isDry ? 16 : 9;
    }

    // Trade pact steady paper deliveries (reliable even during Dry Season!)
    if (this.tradePacts > 0) {
      this.pactDeliveryTimer -= clamped;
      if (this.pactDeliveryTimer <= 0) {
        const delivered = this.tradePacts * 3;
        this.paper += delivered;
        this.tryResumePaperStarvedDesks();
        this.emit('pactDelivered', { delivered });
        this.pactDeliveryTimer = 9;
      }
    }

    // Visiting Scholar arrival
    if (!this.activeVisitor) {
      this.visitorTimer -= clamped;
      if (this.visitorTimer <= 0) {
        const q = VISITING_QUESTIONS[Math.floor(this.rand() * VISITING_QUESTIONS.length)];
        this.activeVisitor = q;
        this.emit('visitorArrived', q);
      }
    }

    // Translation Desks update
    const speedMult =
      (this.hasBonus('speed') ? 1.2 : 1.0) * (this.inspiredTimer > 0 ? 1.35 : 1.0);
    const staminaDrainMult = this.hasBonus('stamina') ? 0.78 : 1.0;

    for (const t of TRADITIONS) {
      const desk = this.desks[t];

      if (desk.debate) {
        continue;
      }

      if (desk.resting) {
        desk.stamina = Math.min(100, desk.stamina + clamped * 16);
        if (desk.stamina >= 100 && desk.activeManuscript) {
          desk.resting = false;
        }
        continue;
      }

      if (!desk.activeManuscript) {
        // Passive gentle recovery when idle
        desk.stamina = Math.min(100, desk.stamina + clamped * 6.5);
        continue;
      }

      if (desk.waitingForPaper) {
        continue;
      }

      const fatigued = desk.stamina < 30;
      const effectiveSpeed = speedMult * (fatigued ? 0.58 : 1.0);
      desk.progress += (clamped * effectiveSpeed) / desk.activeManuscript.durationSec;
      desk.stamina = Math.max(0, desk.stamina - clamped * 4.4 * staminaDrainMult);

      if (fatigued) {
        desk.copyErrors += clamped * 0.45;
      }

      // Chance for scholarly debate mid-translation when desk has done work
      if (
        desk.progress > 0.35 &&
        desk.progress < 0.72 &&
        this.totalCompleted >= 1 &&
        this.rand() < clamped * (fatigued ? 0.085 : 0.032)
      ) {
        const pool = DEBATE_PROMPTS.filter((p) => p.tradition === t);
        const prompt = pool.length > 0
          ? pool[Math.floor(this.rand() * pool.length)]
          : DEBATE_PROMPTS[Math.floor(this.rand() * DEBATE_PROMPTS.length)];
        desk.debate = prompt;
        this.emit('debateStarted', { deskTradition: t, prompt });
        continue;
      }

      if (desk.progress >= 1) {
        this.finishTranslation(desk);
      }
    }
  }

  private finishTranslation(desk: DeskState): void {
    const ms = desk.activeManuscript;
    if (!ms) return;

    const smudged = desk.copyErrors >= 1.2;
    const knowledgeMult = (this.hasBonus('knowledge') ? 1.2 : 1.0) * (smudged ? 0.65 : 1.0);
    const earned = Math.round(ms.baseKnowledge * knowledgeMult);

    this.knowledge += earned;
    this.score += earned + (smudged ? 10 : 25);
    this.codices[desk.tradition] += 1;
    desk.completedCount += 1;
    this.totalCompleted += 1;
    desk.activeManuscript = null;
    desk.progress = 0;
    desk.copyErrors = 0;

    this.saveCheckpoint();
    this.emit('translationCompleted', {
      deskTradition: desk.tradition,
      manuscript: ms,
      earned,
      smudged,
    });
    this.emit('stateChanged');
  }

  getSnapshot(): HallStateSnapshot {
    const desksSnap = {} as HallStateSnapshot['desks'];
    for (const t of TRADITIONS) {
      const d = this.desks[t];
      desksSnap[t] = {
        stamina: Math.round(d.stamina),
        resting: d.resting,
        busy: Boolean(d.activeManuscript),
        progress: Math.round(d.progress * 100) / 100,
        waitingForPaper: d.waitingForPaper,
        hasDebate: Boolean(d.debate),
        fatigued: d.stamina < 30,
      };
    }
    return {
      screen: this.screen,
      score: Math.round(this.score),
      knowledge: Math.round(this.knowledge),
      paper: Math.round(this.paper),
      rags: Math.round(this.rags),
      tradePacts: this.tradePacts,
      day: this.day,
      season: this.getSeason(),
      dayProgress: Math.round(this.dayProgress * 100) / 100,
      breakthroughsUnlocked: this.unlockedBreakthroughs.size,
      totalBreakthroughs: BREAKTHROUGHS.length,
      codices: { ...this.codices },
      queueCount: this.queue.length,
      inspiredTimer: Math.round(this.inspiredTimer * 10) / 10,
      visitorPresent: Boolean(this.activeVisitor),
      ragGatherCooldown: Math.round(this.ragGatherCooldown * 10) / 10,
      courtyardCooldown: Math.round(this.courtyardCooldown * 10) / 10,
      desks: desksSnap,
      highScore: Math.round(this.highScore),
    };
  }
}
