import EventEmitter from 'eventemitter3';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import {
  NEGOTIATION_ROUNDS,
  createFactionCrisis,
  createMidpointCrisis,
} from './data/charterData';
import {
  CrisisEvent,
  FactionKey,
  GameState,
  MeterDelta,
  Meters,
  NegotiationRound,
  SealedArticle,
} from './types';

export interface GameEvents {
  stateChanged: (state: GameState) => void;
  clauseSealed: (article: SealedArticle, cloutGain: number) => void;
  crisisStarted: (crisis: CrisisEvent) => void;
  crisisResolved: (usedClout: number) => void;
  gameEnded: (state: GameState) => void;
  toast: (message: string) => void;
}

const BEST_SCORE_KEY = 'seals_of_runnymede_best_score_v1';

function clampMeter(v: number): number {
  return Math.max(0, Math.min(100, Math.round(v)));
}

export class GameController extends EventEmitter<GameEvents> {
  public state: GameState;
  private triggeredMidCrises = new Set<number>();

  constructor() {
    super();
    this.state = this.createInitialState(0);
    this.hydrateBestScore();
  }

  private async hydrateBestScore(): Promise<void> {
    try {
      const saved = await loadState<number>(BEST_SCORE_KEY, 0);
      if (typeof saved === 'number' && saved > this.state.bestScore) {
        this.state.bestScore = saved;
        this.emit('stateChanged', this.state);
      }
    } catch {
      // Ignore storage errors
    }
  }

  private createInitialState(bestScore: number): GameState {
    return {
      screen: 'title',
      outcome: 'none',
      roundIndex: 0,
      totalRounds: NEGOTIATION_ROUNDS.length,
      meters: {
        barons: 48,
        merchants: 52,
        church: 52,
        authority: 66,
        defense: 56,
      },
      clout: 2,
      score: 0,
      bestScore,
      lives: 1,
      crisesResolved: 0,
      sealedArticles: [],
      activeCrisis: null,
      player: {
        role: 'Royal Clerk at Runnymede',
        clausesSealed: 0,
        clout: 2,
      },
    };
  }

  public getCurrentRound(): NegotiationRound | null {
    if (this.state.roundIndex < 0 || this.state.roundIndex >= NEGOTIATION_ROUNDS.length) {
      return null;
    }
    return NEGOTIATION_ROUNDS[this.state.roundIndex];
  }

  public startGame(): void {
    const best = this.state.bestScore;
    this.triggeredMidCrises.clear();
    this.state = this.createInitialState(best);
    this.state.screen = 'playing';
    this.emit('stateChanged', this.state);
  }

  public restartGame(): void {
    this.startGame();
  }

  public selectClause(optionIndex: number): void {
    if (this.state.screen !== 'playing') return;
    const round = this.getCurrentRound();
    if (!round) return;
    const option = round.options[optionIndex];
    if (!option) return;

    // Apply meter deltas
    this.applyDelta(option.effects);

    // Earn Political Clout from compromise clauses
    if (option.cloutGain > 0) {
      this.state.clout += option.cloutGain;
      this.state.player.clout = this.state.clout;
    }

    // Record sealed article
    const sealed: SealedArticle = {
      roundNumber: round.roundNumber,
      articleNumeral: round.articleNumeral,
      clauseId: option.id,
      clauseTitle: option.title,
      stance: option.stance,
      tag: option.tag,
    };
    this.state.sealedArticles.push(sealed);
    this.state.player.clausesSealed = this.state.sealedArticles.length;
    this.state.score = this.computeScore();

    this.emit('clauseSealed', sealed, option.cloutGain);
    if (option.cloutGain > 0) {
      this.emit('toast', `Article ${round.articleNumeral} Sealed! +${option.cloutGain} Political Clout earned.`);
    } else {
      this.emit('toast', `Article ${round.articleNumeral} Sealed in Crimson Wax!`);
    }

    // Check immediate critical losses
    if (this.checkLossConditions()) {
      return;
    }

    // Advance round index
    this.state.roundIndex += 1;

    // Check faction walkout crisis (any faction == 0)
    const zeroFaction = this.findCollapsedFaction();
    if (zeroFaction) {
      this.triggerCrisis(createFactionCrisis(zeroFaction));
      return;
    }

    // Check victory if all 7 articles are sealed
    if (this.state.roundIndex >= this.state.totalRounds) {
      this.finishVictory();
      return;
    }

    // Scripted mid-charter Runnymede Crisis Summit after round 3 or 5 when tension is high
    if (
      (round.roundNumber === 3 && !this.triggeredMidCrises.has(3)) ||
      (round.roundNumber === 5 && !this.triggeredMidCrises.has(5) && (this.state.meters.authority >= 70 || this.minFaction() <= 35))
    ) {
      this.triggeredMidCrises.add(round.roundNumber);
      this.triggerCrisis(createMidpointCrisis(round.roundNumber));
      return;
    }

    this.emit('stateChanged', this.state);
  }

  public resolveCrisis(choiceIndex: number): void {
    if (this.state.screen !== 'crisis' || !this.state.activeCrisis) return;
    const choice = this.state.activeCrisis.choices[choiceIndex];
    if (!choice) return;
    if (choice.cloutCost > this.state.clout) return;

    this.state.clout -= choice.cloutCost;
    this.state.player.clout = this.state.clout;
    this.applyDelta(choice.effects);
    this.state.crisesResolved += 1;
    this.state.activeCrisis = null;
    this.state.score = this.computeScore();

    this.emit('crisisResolved', choice.cloutCost);
    this.emit(
      'toast',
      choice.cloutCost > 0
        ? `Crisis de-escalated with ${choice.cloutCost} Political Clout!`
        : 'Crisis Summit concluded.'
    );

    if (this.checkLossConditions()) {
      return;
    }

    // Ensure no faction remains stuck at 0 after de-escalation
    (['barons', 'merchants', 'church'] as FactionKey[]).forEach(f => {
      if (this.state.meters[f] <= 0) {
        this.state.meters[f] = 10;
      }
    });

    // If all 7 articles were already sealed before the walkout crisis, finish with victory
    if (this.state.roundIndex >= this.state.totalRounds) {
      this.finishVictory();
      return;
    }

    this.state.screen = 'playing';
    this.emit('stateChanged', this.state);
  }

  private applyDelta(delta: MeterDelta): void {
    const m: Meters = this.state.meters;
    if (delta.barons) m.barons = clampMeter(m.barons + delta.barons);
    if (delta.merchants) m.merchants = clampMeter(m.merchants + delta.merchants);
    if (delta.church) m.church = clampMeter(m.church + delta.church);
    if (delta.authority) m.authority = clampMeter(m.authority + delta.authority);
    if (delta.defense) m.defense = clampMeter(m.defense + delta.defense);
  }

  private findCollapsedFaction(): FactionKey | null {
    if (this.state.meters.barons <= 0) return 'barons';
    if (this.state.meters.merchants <= 0) return 'merchants';
    if (this.state.meters.church <= 0) return 'church';
    return null;
  }

  private minFaction(): number {
    return Math.min(this.state.meters.barons, this.state.meters.merchants, this.state.meters.church);
  }

  private triggerCrisis(crisis: CrisisEvent): void {
    this.state.activeCrisis = crisis;
    this.state.screen = 'crisis';
    this.emit('crisisStarted', crisis);
    this.emit('stateChanged', this.state);
  }

  private checkLossConditions(): boolean {
    if (this.state.meters.authority >= 100) {
      this.state.outcome = 'civil_war';
      this.state.screen = 'gameover';
      this.state.lives = 0;
      this.state.activeCrisis = null;
      this.state.score = this.computeScore();
      this.emit('stateChanged', this.state);
      this.emit('gameEnded', this.state);
      return true;
    }
    if (this.state.meters.defense <= 0) {
      this.state.outcome = 'defense_collapse';
      this.state.screen = 'gameover';
      this.state.lives = 0;
      this.state.activeCrisis = null;
      this.state.score = this.computeScore();
      this.emit('stateChanged', this.state);
      this.emit('gameEnded', this.state);
      return true;
    }
    return false;
  }

  private finishVictory(): void {
    this.state.outcome = 'victory';
    this.state.screen = 'gameover';
    this.state.lives = 1;
    this.state.activeCrisis = null;
    this.state.score = this.computeScore() + 300;
    if (this.state.score > this.state.bestScore) {
      this.state.bestScore = this.state.score;
      saveState(BEST_SCORE_KEY, this.state.bestScore).catch(() => {});
    }
    this.emit('stateChanged', this.state);
    this.emit('gameEnded', this.state);
  }

  private computeScore(): number {
    const m = this.state.meters;
    const sealedBonus = this.state.sealedArticles.length * 100;
    const factionAvg = Math.round((m.barons + m.merchants + m.church) / 3);
    const crownCheckBonus = Math.max(0, 100 - m.authority);
    const defenseBonus = m.defense;
    const cloutBonus = this.state.clout * 35;
    return sealedBonus + factionAvg * 3 + crownCheckBonus * 2 + defenseBonus * 2 + cloutBonus;
  }
}
