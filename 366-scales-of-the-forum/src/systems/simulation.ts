import EventEmitter from 'eventemitter3';
import { CRISES, EMERGENCY_TRIALS } from '../data/crises';
import type {
  CheckKind,
  CheckRecord,
  EndingInfo,
  ForumReaction,
  MeterKey,
  Meters,
  PolicyOption,
  SimulationState,
} from '../types';

export interface SimEvents {
  'state-change': (state: SimulationState) => void;
  'forum-reaction': (reaction: ForumReaction) => void;
  'sfx': (kind: 'click' | 'scroll' | 'stamp' | 'scale' | 'veto' | 'cheer' | 'decree' | 'trial') => void;
}

const MAX_TURNS = 8;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

export class ForumSimulation extends EventEmitter<SimEvents> {
  public state: SimulationState;
  private checkTimer = 0;
  private paused = false;
  private trialCounter = 0;
  private lastTrialTurn = -3;

  constructor() {
    super();
    this.state = this.createInitialState('title');
  }

  private createInitialState(screen: 'title' | 'playing'): SimulationState {
    const meters: Meters = {
      senate: 62,
      plebs: 62,
      consuls: 65,
      treasury: 64,
      stability: 100,
      maxStability: 100,
    };
    return {
      screen,
      phase: 'drafting',
      turn: 1,
      maxTurns: MAX_TURNS,
      score: 0,
      lives: 3,
      meters,
      rank: 'Aedile of the Forum',
      autocracyLevel: 0,
      decreesBypassed: 0,
      vetoesRespected: 0,
      lawsPassed: 0,
      trialsSurvived: 0,
      currentCrisis: CRISES[0],
      selectedPolicy: null,
      checks: this.createFreshChecks(),
      activeCheckIndex: -1,
      lastOutcomeText: '',
      currentTrial: null,
      ending: null,
      twelveTablesOpen: false,
      muted: false,
    };
  }

  private createFreshChecks(): CheckRecord[] {
    return [
      { kind: 'tribune', title: 'Tribune Veto Check', status: 'pending', reason: '' },
      { kind: 'senate', title: 'Senate Treasury Approval', status: 'pending', reason: '' },
      { kind: 'assembly', title: 'Public Assembly Vote', status: 'pending', reason: '' },
    ];
  }

  startNewGame(): void {
    this.checkTimer = 0;
    this.paused = false;
    this.trialCounter = 0;
    this.lastTrialTurn = -3;
    const prevMuted = this.state.muted;
    this.state = this.createInitialState('playing');
    this.state.muted = prevMuted;
    this.emit('sfx', 'scroll');
    this.emit('forum-reaction', {
      actor: 'magistrate',
      text: 'The Forum is in session!',
      tone: 'neutral',
    });
    this.emitState();
  }

  setPaused(paused: boolean): void {
    this.paused = paused;
  }

  setMutedFlag(muted: boolean): void {
    this.state.muted = muted;
    this.emitState();
  }

  toggleTwelveTables(open?: boolean): void {
    this.state.twelveTablesOpen = open ?? !this.state.twelveTablesOpen;
    this.emit('sfx', 'scroll');
    this.emitState();
  }

  /** Advance deterministic timers (used by Phaser update & window.game.sim) */
  step(dt: number): void {
    if (this.paused || this.state.screen !== 'playing') return;
    if (this.state.phase === 'checking' && this.checkTimer > 0) {
      this.checkTimer -= dt;
      if (this.checkTimer <= 0) {
        this.evaluateNextCheck();
      }
    }
  }

  selectPolicy(index: number): void {
    if (this.state.screen !== 'playing' || this.state.phase !== 'drafting') return;
    const crisis = this.state.currentCrisis;
    if (!crisis || index < 0 || index >= crisis.options.length) return;

    const option = crisis.options[index];
    this.state.selectedPolicy = option;
    this.state.checks = this.createFreshChecks();
    this.state.activeCheckIndex = 0;
    this.state.checks[0].status = 'active';
    this.state.phase = 'checking';
    this.state.lastOutcomeText = `Drafting "${option.label}" — submitting to constitutional review...`;
    this.checkTimer = 0.55;

    this.emit('sfx', 'scroll');
    this.emit('forum-reaction', {
      actor: 'magistrate',
      text: option.label,
      tone: 'neutral',
    });
    this.emitState();
  }

  private evaluateCheckScore(kind: CheckKind, policy: PolicyOption): { passed: boolean; reason: string } {
    const m = this.state.meters;
    if (kind === 'tribune') {
      const score = m.plebs + policy.tribunePassBias;
      if (score >= 48) {
        return { passed: true, reason: 'Tribunes stand down — Plebeian rights are respected.' };
      }
      return {
        passed: false,
        reason: 'VETO! Plebeian Tribunes block the bill to shield common citizens from hardship.',
      };
    }
    if (kind === 'senate') {
      const treasuryDrag = (policy.effects.treasury ?? 0) < -12 && m.treasury < 38 ? -14 : 0;
      const score = m.senate + policy.senatePassBias + treasuryDrag;
      if (score >= 48) {
        return { passed: true, reason: 'The Senate ratifies the funding and legal terms.' };
      }
      return {
        passed: false,
        reason: 'SENATE BLOCK! Patrician Senators refuse to authorize Treasury funds for this bill.',
      };
    }
    // Public Assembly Vote
    const combined = m.plebs * 0.55 + m.consuls * 0.45 + policy.assemblyPassBias;
    if (combined >= 50) {
      return { passed: true, reason: 'The Public Assembly cheers and votes the law into force!' };
    }
    return {
      passed: false,
      reason: 'ASSEMBLY REJECTION! Citizens shout down the proposal on the Forum steps.',
    };
  }

  private evaluateNextCheck(): void {
    const idx = this.state.activeCheckIndex;
    const policy = this.state.selectedPolicy;
    if (!policy || idx < 0 || idx >= this.state.checks.length) return;

    const check = this.state.checks[idx];
    const result = this.evaluateCheckScore(check.kind, policy);

    if (result.passed) {
      check.status = 'passed';
      check.reason = result.reason;
      this.emit('sfx', 'scale');
      const actor =
        check.kind === 'tribune' ? 'tribune' : check.kind === 'senate' ? 'senator' : 'consul';
      this.emit('forum-reaction', {
        actor,
        text: check.kind === 'tribune' ? 'No Veto' : check.kind === 'senate' ? 'Approved!' : 'Aye!',
        tone: 'positive',
      });
      this.advanceCheckPipeline();
    } else {
      check.status = 'blocked';
      check.reason = result.reason;
      this.state.phase = 'blocked';
      this.state.lastOutcomeText = result.reason;
      this.emit('sfx', 'veto');
      const actor =
        check.kind === 'tribune' ? 'tribune' : check.kind === 'senate' ? 'senator' : 'scales';
      this.emit('forum-reaction', {
        actor,
        text: check.kind === 'tribune' ? 'VETO!' : check.kind === 'senate' ? 'BLOCKED!' : 'NAY!',
        tone: 'negative',
      });
      this.emitState();
    }
  }

  resolveBlocked(action: 'compromise' | 'bypass' | 'withdraw'): void {
    if (this.state.screen !== 'playing' || this.state.phase !== 'blocked') return;
    const idx = this.state.activeCheckIndex;
    const policy = this.state.selectedPolicy;
    if (!policy || idx < 0 || idx >= this.state.checks.length) return;

    const check = this.state.checks[idx];

    if (action === 'compromise') {
      // Respect the check, amend the law with compromise costs, and pass this check cleanly
      this.applyEffects(policy.compromiseEffects);
      this.applyEffects({ stability: 3 });
      this.state.vetoesRespected += 1;
      this.state.score += 120;
      check.status = 'passed';
      check.reason = `Amended by compromise: ${policy.compromiseNote}`;
      this.emit('sfx', 'scale');
      this.emit('forum-reaction', {
        actor: 'scales',
        text: 'Compromise Struck!',
        tone: 'positive',
      });
      this.advanceCheckPipeline();
      return;
    }

    if (action === 'bypass') {
      // Emergency Decree! Permanently erodes max Republic Stability -> Autocracy Drift
      const permanentLoss = 24;
      this.state.decreesBypassed += 1;
      this.state.meters.maxStability = clamp(this.state.meters.maxStability - permanentLoss, 0, 100);
      this.state.meters.stability = clamp(
        Math.min(this.state.meters.stability - permanentLoss, this.state.meters.maxStability),
        0,
        this.state.meters.maxStability
      );
      this.state.lives = Math.max(0, 3 - this.state.decreesBypassed);
      check.status = 'bypassed';
      check.reason =
        'BYPASSED BY EMERGENCY DECREE! The crisis is forced through, but constitutional stability is permanently eroded.';
      this.updateRankAndAutocracy();
      this.emit('sfx', 'decree');
      this.emit('forum-reaction', {
        actor: 'magistrate',
        text: 'EMERGENCY DECREE!',
        tone: 'decree',
      });

      if (this.checkImmediateEnding()) {
        this.emitState();
        return;
      }

      // Bypassing pushes straight through the remaining check(s) for this crisis
      this.advanceCheckPipeline();
      return;
    }

    // Withdraw the bill cleanly without autocracy drift
    this.state.vetoesRespected += 1;
    this.applyEffects({ stability: -4, consuls: -5 });
    this.state.phase = 'resolved';
    this.state.lastOutcomeText =
      'You respectfully withdrew the contested bill. Constitutional checks held firm, though the crisis lingers.';
    this.emit('sfx', 'stamp');
    this.emit('forum-reaction', {
      actor: 'magistrate',
      text: 'Bill Withdrawn',
      tone: 'neutral',
    });
    this.checkImmediateEnding();
    this.emitState();
  }

  private advanceCheckPipeline(): void {
    const nextIdx = this.state.activeCheckIndex + 1;
    if (nextIdx < this.state.checks.length) {
      this.state.activeCheckIndex = nextIdx;
      this.state.checks[nextIdx].status = 'active';
      this.state.phase = 'checking';
      this.checkTimer = 0.52;
      this.emitState();
      return;
    }

    // All 3 constitutional checks cleared! Enact the law.
    const policy = this.state.selectedPolicy!;
    this.applyEffects(policy.effects);
    this.state.lawsPassed += 1;

    // Bonus points for balanced Republic governance
    const balanceGap = Math.abs(this.state.meters.senate - this.state.meters.plebs);
    const balanceBonus = balanceGap <= 15 ? 200 : balanceGap <= 30 ? 100 : 40;
    this.state.score += 150 + balanceBonus;

    this.updateRankAndAutocracy();
    this.state.phase = 'resolved';
    this.state.lastOutcomeText = `Law Enacted: "${policy.label}" is inscribed upon the Forum tablets!`;

    const anyBypassed = this.state.checks.some((c) => c.status === 'bypassed');
    this.emit('sfx', anyBypassed ? 'stamp' : 'cheer');
    this.emit('forum-reaction', {
      actor: 'scales',
      text: anyBypassed ? 'Decree Enforced' : 'Law Enacted!',
      tone: anyBypassed ? 'decree' : 'positive',
    });

    this.checkImmediateEnding();
    this.emitState();
  }

  nextTurn(): void {
    if (this.state.screen !== 'playing' || this.state.phase !== 'resolved') return;

    if (this.checkImmediateEnding()) {
      this.emitState();
      return;
    }

    // Check whether high Senate pressure or Autocracy Drift triggers an Emergency Trial
    const shouldTriggerTrial =
      this.state.turn >= 2 &&
      this.state.turn < this.state.maxTurns &&
      this.state.turn - this.lastTrialTurn >= 3 &&
      (this.state.meters.senate <= 36 ||
        this.state.meters.plebs <= 36 ||
        this.state.decreesBypassed >= 2);

    if (shouldTriggerTrial) {
      this.lastTrialTurn = this.state.turn;
      const trial = EMERGENCY_TRIALS[this.trialCounter % EMERGENCY_TRIALS.length];
      this.trialCounter += 1;
      this.state.currentTrial = trial;
      this.state.phase = 'trial';
      this.emit('sfx', 'trial');
      this.emit('forum-reaction', {
        actor: 'senator',
        text: 'EMERGENCY TRIAL!',
        tone: 'negative',
      });
      this.emitState();
      return;
    }

    this.advanceToNextCrisis();
  }

  resolveTrial(choiceIndex: number): void {
    if (this.state.screen !== 'playing' || this.state.phase !== 'trial') return;
    const trial = this.state.currentTrial;
    if (!trial || choiceIndex < 0 || choiceIndex >= trial.choices.length) return;

    const choice = trial.choices[choiceIndex];
    this.applyEffects(choice.effects);

    if (choice.isDecree) {
      const pen = choice.maxStabilityPenalty ?? 22;
      this.state.decreesBypassed += 1;
      this.state.meters.maxStability = clamp(this.state.meters.maxStability - pen, 0, 100);
      this.state.meters.stability = clamp(
        Math.min(this.state.meters.stability - pen, this.state.meters.maxStability),
        0,
        this.state.meters.maxStability
      );
      this.state.lives = Math.max(0, 3 - this.state.decreesBypassed);
      this.emit('sfx', 'decree');
      this.emit('forum-reaction', {
        actor: 'magistrate',
        text: 'COURT DISPERSED!',
        tone: 'decree',
      });
    } else {
      this.state.trialsSurvived += 1;
      this.state.score += 180;
      this.emit('sfx', 'cheer');
      this.emit('forum-reaction', {
        actor: 'consul',
        text: 'Trial Adjourned',
        tone: 'positive',
      });
    }

    this.updateRankAndAutocracy();
    this.state.currentTrial = null;
    this.state.lastOutcomeText = choice.outcomeText;

    if (this.checkImmediateEnding()) {
      this.emitState();
      return;
    }

    this.advanceToNextCrisis();
  }

  private advanceToNextCrisis(): void {
    if (this.state.turn >= this.state.maxTurns) {
      this.finishTermEnding();
      this.emitState();
      return;
    }

    this.state.turn += 1;
    this.state.currentCrisis = CRISES[(this.state.turn - 1) % CRISES.length];
    this.state.selectedPolicy = null;
    this.state.checks = this.createFreshChecks();
    this.state.activeCheckIndex = -1;
    this.state.phase = 'drafting';
    this.updateRankAndAutocracy();
    this.emit('sfx', 'scroll');
    this.emitState();
  }

  private applyEffects(effects: Partial<Record<MeterKey, number>>): void {
    const m = this.state.meters;
    if (effects.senate) m.senate = clamp(m.senate + effects.senate, 0, 100);
    if (effects.plebs) m.plebs = clamp(m.plebs + effects.plebs, 0, 100);
    if (effects.consuls) m.consuls = clamp(m.consuls + effects.consuls, 0, 100);
    if (effects.treasury) m.treasury = clamp(m.treasury + effects.treasury, 0, 100);
    if (effects.stability) {
      m.stability = clamp(m.stability + effects.stability, 0, m.maxStability);
    }
  }

  private updateRankAndAutocracy(): void {
    const s = this.state;
    const cap = s.meters.maxStability;
    if (s.meters.stability <= 0 || cap <= 10) {
      s.autocracyLevel = 3;
      s.rank = 'Dictator Perpetuo';
    } else if (cap <= 55 || s.decreesBypassed >= 2) {
      s.autocracyLevel = 2;
      s.rank = 'Dictator Rei Publicae';
    } else if (cap <= 80 || s.decreesBypassed === 1) {
      s.autocracyLevel = 1;
      s.rank = 'Censor Extraordinary';
    } else {
      s.autocracyLevel = 0;
      if (s.turn >= 6) s.rank = 'Consul of Rome';
      else if (s.turn >= 3) s.rank = 'Praetor of the Forum';
      else s.rank = 'Aedile of the Forum';
    }
  }

  private checkImmediateEnding(): boolean {
    const m = this.state.meters;
    if (m.stability <= 0) {
      this.setEnding({
        kind: 'autocracy',
        title: 'Absolute Dictator',
        subtitle: 'The Republic Has Fallen to Autocracy',
        verdict:
          'By repeatedly bypassing Tribunes, Senators, and Assemblies through Emergency Decrees, you permanently shattered Rome’s constitutional checks. You rule alone—and the Republic is no more.',
      });
      return true;
    }

    const collapsed: string[] = [];
    if (m.senate <= 0) collapsed.push('Senate Influence');
    if (m.plebs <= 0) collapsed.push('Plebeian Trust');
    if (m.consuls <= 0) collapsed.push('Consular Unity');
    if (m.treasury <= 0) collapsed.push('the Roman Treasury');

    if (collapsed.length > 0) {
      this.setEnding({
        kind: 'impeached',
        title: 'Impeached by the Forum',
        subtitle: `Collapse of ${collapsed[0]}`,
        verdict: `With ${collapsed.join(' and ')} exhausted, rival factions drove you from the Rostra. A Roman magistrate must keep every pillar of the Republic standing.`,
      });
      return true;
    }

    return false;
  }

  private finishTermEnding(): void {
    const m = this.state.meters;
    if (m.stability >= 55 && this.state.decreesBypassed <= 1) {
      this.state.score += 500 + m.stability * 4;
      this.setEnding({
        kind: 'true_republican',
        title: 'True Republican',
        subtitle: 'Guardian of the Twelve Tables',
        verdict:
          'You guided Rome through eight crises while honoring Tribune vetoes, Senate deliberation, and public votes. The Scales of the Forum stand balanced and free!',
      });
    } else {
      this.state.score += 250 + m.stability * 2;
      this.setEnding({
        kind: 'fragile_republic',
        title: 'Fragile Republic',
        subtitle: 'Term Survived Under Strain',
        verdict:
          'Rome weathered the crises, yet emergency decrees left lasting scars on constitutional checks. Future magistrates will face a heavier burden to keep autocracy at bay.',
      });
    }
  }

  private setEnding(info: EndingInfo): void {
    this.state.ending = info;
    this.state.screen = 'gameover';
    this.emit('sfx', info.kind === 'true_republican' ? 'cheer' : 'decree');
  }

  private emitState(): void {
    this.emit('state-change', this.state);
  }
}
