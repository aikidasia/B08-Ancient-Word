import {
  CategoryId,
  ClauseDef,
  CrisisDef,
  DelegationId,
  MetricDelta,
  PolicyChoice,
  ProjectionPoint,
  RatificationVerdict,
  SimulationState,
  TimelineMilestone,
} from '../types';
import { CLAUSES, CRISES, DELEGATIONS } from '../data/treatyData';

const clamp = (v: number, min = 0, max = 100): number => Math.max(min, Math.min(max, Math.round(v)));

export class TreatySimulation {
  private state: SimulationState;
  private listeners: Array<(s: SimulationState) => void> = [];

  constructor() {
    this.state = this.createInitialState();
  }

  private createInitialState(): SimulationState {
    const delegations: Record<DelegationId, number> = {
      us: 58,
      france: 56,
      britain: 60,
      colonial: 52,
    };
    for (const d of DELEGATIONS) {
      delegations[d.id] = d.initialApproval;
    }
    return {
      screen: 'title',
      politicalCapital: 85,
      delegations,
      economicStability: 52,
      democraticResilience: 50,
      revisionistResentment: 34,
      sealedClauses: {},
      activeCategory: 'territorial',
      selectedClauseId: CLAUSES[0].id,
      hoveredChoiceId: null,
      activeCrisisId: null,
      resolvedCrisisIds: [],
      dealsUsed: { us: 0, france: 0, britain: 0, colonial: 0 },
      turnCount: 0,
      verdict: null,
      lastEventMessage: 'Select a treaty clause on the parchment desk to begin drafting.',
    };
  }

  public getState(): SimulationState {
    return this.state;
  }

  public subscribe(listener: (s: SimulationState) => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private emit(): void {
    for (const l of this.listeners) {
      l(this.state);
    }
  }

  public startGame(): void {
    this.state = {
      ...this.createInitialState(),
      screen: 'playing',
      lastEventMessage: 'Delegates are seated. Draft and seal all 8 treaty clauses.',
    };
    this.emit();
  }

  public restart(): void {
    this.startGame();
  }

  public setCategory(cat: CategoryId): void {
    const firstInCat = CLAUSES.find((c) => c.category === cat);
    this.state.activeCategory = cat;
    if (firstInCat) {
      this.state.selectedClauseId = firstInCat.id;
    }
    this.state.hoveredChoiceId = null;
    this.emit();
  }

  public selectClause(clauseId: string): void {
    const clause = CLAUSES.find((c) => c.id === clauseId);
    if (!clause) return;
    this.state.activeCategory = clause.category;
    this.state.selectedClauseId = clause.id;
    this.state.hoveredChoiceId = null;
    this.emit();
  }

  public setHoveredChoice(choiceId: string | null): void {
    if (this.state.hoveredChoiceId === choiceId) return;
    this.state.hoveredChoiceId = choiceId;
    this.emit();
  }

  public getClause(clauseId: string): ClauseDef | undefined {
    return CLAUSES.find((c) => c.id === clauseId);
  }

  public getActiveCrisis(): CrisisDef | null {
    if (!this.state.activeCrisisId) return null;
    return CRISES.find((c) => c.id === this.state.activeCrisisId) ?? null;
  }

  public getSealedCount(): number {
    return Object.keys(this.state.sealedClauses).length;
  }

  public canRatify(): boolean {
    return (
      this.state.screen === 'playing' &&
      this.getSealedCount() === CLAUSES.length &&
      this.state.activeCrisisId === null
    );
  }

  /**
   * Computes a preview of metrics if the player applies a given MetricDelta.
   */
  public previewEffects(delta: MetricDelta | null): {
    economicStability: number;
    democraticResilience: number;
    revisionistResentment: number;
    delegations: Record<DelegationId, number>;
  } {
    const s = this.state;
    const base = {
      economicStability: s.economicStability,
      democraticResilience: s.democraticResilience,
      revisionistResentment: s.revisionistResentment,
      delegations: { ...s.delegations },
    };
    if (!delta) return base;
    base.economicStability = clamp(base.economicStability + (delta.economic ?? 0));
    base.democraticResilience = clamp(base.democraticResilience + (delta.democratic ?? 0));
    base.revisionistResentment = clamp(base.revisionistResentment + (delta.resentment ?? 0));
    if (delta.delegations) {
      for (const id of Object.keys(delta.delegations) as DelegationId[]) {
        base.delegations[id] = clamp(base.delegations[id] + (delta.delegations[id] ?? 0));
      }
    }
    return base;
  }

  private applyDelta(delta: MetricDelta): void {
    this.state.economicStability = clamp(this.state.economicStability + (delta.economic ?? 0));
    this.state.democraticResilience = clamp(this.state.democraticResilience + (delta.democratic ?? 0));
    this.state.revisionistResentment = clamp(this.state.revisionistResentment + (delta.resentment ?? 0));
    if (delta.capital) {
      this.state.politicalCapital = Math.max(0, this.state.politicalCapital + delta.capital);
    }
    if (delta.delegations) {
      for (const id of Object.keys(delta.delegations) as DelegationId[]) {
        this.state.delegations[id] = clamp(this.state.delegations[id] + (delta.delegations[id] ?? 0));
      }
    }
  }

  private subtractDelta(delta: MetricDelta): void {
    this.state.economicStability = clamp(this.state.economicStability - (delta.economic ?? 0));
    this.state.democraticResilience = clamp(this.state.democraticResilience - (delta.democratic ?? 0));
    this.state.revisionistResentment = clamp(this.state.revisionistResentment - (delta.resentment ?? 0));
    if (delta.delegations) {
      for (const id of Object.keys(delta.delegations) as DelegationId[]) {
        this.state.delegations[id] = clamp(this.state.delegations[id] - (delta.delegations[id] ?? 0));
      }
    }
  }

  private checkDelegationCollapse(): boolean {
    for (const d of DELEGATIONS) {
      if (this.state.delegations[d.id] <= 0) {
        this.state.screen = 'gameover';
        this.state.verdict = this.buildCollapseVerdict(d.id);
        this.state.lastEventMessage = `${d.name} delegation walked out! The Paris Conference has collapsed.`;
        return true;
      }
    }
    return false;
  }

  public sealClause(clauseId: string, choiceId: string): { ok: boolean; amended: boolean; crisisTriggered: CrisisDef | null } {
    if (this.state.screen !== 'playing') {
      return { ok: false, amended: false, crisisTriggered: null };
    }
    if (this.state.activeCrisisId) {
      this.state.lastEventMessage = 'Resolve the active regional uprising before sealing new clauses.';
      this.emit();
      return { ok: false, amended: false, crisisTriggered: null };
    }

    const clause = CLAUSES.find((c) => c.id === clauseId);
    if (!clause) return { ok: false, amended: false, crisisTriggered: null };
    const choice: PolicyChoice | undefined = clause.choices.find((ch) => ch.id === choiceId);
    if (!choice) return { ok: false, amended: false, crisisTriggered: null };

    const existingChoiceId = this.state.sealedClauses[clauseId];
    let amended = false;
    if (existingChoiceId) {
      if (existingChoiceId === choiceId) {
        return { ok: false, amended: false, crisisTriggered: null };
      }
      const amendCost = 15;
      if (this.state.politicalCapital < amendCost) {
        this.state.lastEventMessage = `Need ${amendCost} Political Capital to amend a sealed clause.`;
        this.emit();
        return { ok: false, amended: false, crisisTriggered: null };
      }
      const oldChoice = clause.choices.find((ch) => ch.id === existingChoiceId);
      if (oldChoice) {
        this.subtractDelta(oldChoice.effects);
      }
      this.state.politicalCapital -= amendCost;
      amended = true;
    }

    this.state.sealedClauses[clauseId] = choiceId;
    this.applyDelta(choice.effects);
    this.state.turnCount += 1;
    this.state.hoveredChoiceId = null;
    this.state.lastEventMessage = amended
      ? `Amended "${clause.title}" to: ${choice.label}.`
      : `Sealed "${clause.title}": ${choice.label}.`;

    if (this.checkDelegationCollapse()) {
      this.emit();
      return { ok: true, amended, crisisTriggered: null };
    }

    // Check if a regional border uprising triggers now
    let crisisTriggered: CrisisDef | null = null;
    const sealedCount = this.getSealedCount();
    if (!amended) {
      const nextCrisis = CRISES.find(
        (cr) =>
          cr.triggerAfterSealed === sealedCount &&
          !this.state.resolvedCrisisIds.includes(cr.id)
      );
      if (nextCrisis) {
        this.state.activeCrisisId = nextCrisis.id;
        this.state.lastEventMessage = `FLASHPOINT: ${nextCrisis.title} erupted in ${nextCrisis.regionName}!`;
        crisisTriggered = nextCrisis;
      } else {
        // Auto-advance selection to next unsealed clause for smooth pacing
        const nextUnsealed = CLAUSES.find((c) => !this.state.sealedClauses[c.id]);
        if (nextUnsealed) {
          this.state.selectedClauseId = nextUnsealed.id;
          this.state.activeCategory = nextUnsealed.category;
        }
      }
    }

    this.emit();
    return { ok: true, amended, crisisTriggered };
  }

  public executeBackroomDeal(delegationId: DelegationId): boolean {
    if (this.state.screen !== 'playing') return false;
    const def = DELEGATIONS.find((d) => d.id === delegationId);
    if (!def) return false;
    const deal = def.backroomDeal;
    if (this.state.politicalCapital < deal.capitalCost) {
      this.state.lastEventMessage = `Insufficient Political Capital (${deal.capitalCost} required) for ${deal.title}.`;
      this.emit();
      return false;
    }
    this.state.politicalCapital -= deal.capitalCost;
    this.state.dealsUsed[delegationId] = (this.state.dealsUsed[delegationId] ?? 0) + 1;
    this.applyDelta(deal.effects);
    this.state.lastEventMessage = `Backroom Deal struck: ${deal.title} (${def.shortName} reassured).`;
    this.checkDelegationCollapse();
    this.emit();
    return true;
  }

  public resolveCrisis(optionId: string): boolean {
    if (this.state.screen !== 'playing' || !this.state.activeCrisisId) return false;
    const crisis = this.getActiveCrisis();
    if (!crisis) return false;
    const opt = crisis.options.find((o) => o.id === optionId);
    if (!opt) return false;
    if (this.state.politicalCapital < opt.capitalCost) {
      this.state.lastEventMessage = `Need ${opt.capitalCost} Political Capital for "${opt.label}".`;
      this.emit();
      return false;
    }

    this.state.politicalCapital -= opt.capitalCost;
    this.applyDelta(opt.effects);
    this.state.resolvedCrisisIds.push(crisis.id);
    this.state.activeCrisisId = null;
    this.state.lastEventMessage = `Stabilized ${crisis.regionName}: ${opt.label}.`;

    if (!this.checkDelegationCollapse()) {
      const nextUnsealed = CLAUSES.find((c) => !this.state.sealedClauses[c.id]);
      if (nextUnsealed) {
        this.state.selectedClauseId = nextUnsealed.id;
        this.state.activeCategory = nextUnsealed.category;
      }
    }
    this.emit();
    return true;
  }

  /**
   * 1919–1939 Forward Projection Engine:
   * Simulates how current treaty terms compound over 20 years (1919, 1924, 1929, 1934, 1939),
   * including nonlinear compounding when low economic stability meets high revisionist resentment.
   */
  public computeProjectionSeries(override?: {
    economicStability: number;
    democraticResilience: number;
    revisionistResentment: number;
  }): ProjectionPoint[] {
    const econ0 = override ? override.economicStability : this.state.economicStability;
    const dem0 = override ? override.democraticResilience : this.state.democraticResilience;
    const res0 = override ? override.revisionistResentment : this.state.revisionistResentment;

    const years = [1919, 1924, 1929, 1934, 1939];
    const points: ProjectionPoint[] = [];

    let econ = econ0;
    let dem = dem0;
    let res = res0;

    for (let i = 0; i < years.length; i++) {
      points.push({
        year: years[i],
        economic: clamp(econ),
        democratic: clamp(dem),
        resentment: clamp(res),
      });

      // Step forward 5 years
      // 1929 market shock tests economic stability more sharply if fragile
      const shock = years[i] === 1924 ? -6 : years[i] === 1929 ? -4 : 0;
      const econDrift = (econ - 50) * 0.14 - (res > 55 ? (res - 55) * 0.18 : 0) + shock * (econ < 50 ? 1.3 : 0.45);
      const demDrift = (econ - 48) * 0.14 - (res - 42) * 0.18 + (dem - 50) * 0.08;
      const resDrift = (res - 45) * 0.16 + (econ < 45 ? (45 - econ) * 0.22 : -2) - (dem > 60 ? (dem - 60) * 0.14 : 0);

      econ = clamp(econ + econDrift);
      dem = clamp(dem + demDrift);
      res = clamp(res + resDrift);
    }

    return points;
  }

  public getOutlookHeadline(): string {
    const series = this.computeProjectionSeries();
    const end = series[series.length - 1];
    if (end.resentment >= 70) return '1939 Warning: Severe Revisionist Crisis';
    if (end.resentment >= 54) return '1939 Outlook: Fragile Armistice & Rising Strain';
    if (end.economic >= 62 && end.democratic >= 62 && end.resentment <= 38) {
      return '1939 Outlook: Durable Collective Peace';
    }
    if (end.democratic >= 54 && end.economic >= 52) {
      return '1939 Outlook: Stable Postwar Order';
    }
    return '1939 Outlook: Tense Diplomatic Balance';
  }

  public computeLiveScore(): number {
    const series = this.computeProjectionSeries();
    const end = series[series.length - 1];
    const minDel = Math.min(...Object.values(this.state.delegations));
    const avgDel = Object.values(this.state.delegations).reduce((a, b) => a + b, 0) / 4;
    const raw =
      end.economic * 0.30 +
      end.democratic * 0.30 +
      (100 - end.resentment) * 0.28 +
      avgDel * 0.12 -
      (minDel < 25 ? (25 - minDel) * 0.5 : 0);
    return Math.max(0, Math.round(raw * 10));
  }

  public ratifyTreaty(): boolean {
    if (!this.canRatify()) return false;
    this.state.screen = 'gameover';
    this.state.verdict = this.buildRatificationVerdict();
    this.state.lastEventMessage = 'Treaty of Versailles 1919 ratified! Reviewing 1919–1939 projection.';
    this.emit();
    return true;
  }

  private buildCollapseVerdict(delegationId: DelegationId): RatificationVerdict {
    const def = DELEGATIONS.find((d) => d.id === delegationId)!;
    return {
      grade: 'F',
      title: 'Conference Collapsed',
      summary: `The ${def.name} delegation withdrew from Paris after their core priorities were repeatedly sidelined. Without consensus, Europe fractured into rival bilateral pacts.`,
      collapsedBy: delegationId,
      finalScore: Math.round(this.computeLiveScore() * 0.35),
      milestones: [
        {
          year: 1920,
          headline: 'Fragmented Armistice',
          detail: 'Without a unified treaty, regional militias and unilateral occupations spread across borderlands.',
          tone: 'negative',
        },
        {
          year: 1929,
          headline: 'Unchecked Economic Contagion',
          detail: 'Disjointed tariffs and unresolved war debts deepen the global downturn.',
          tone: 'negative',
        },
        {
          year: 1939,
          headline: 'Return to Great Power Rivalry',
          detail: 'Competing alliances remilitarize with no functioning League assembly to mediate crises.',
          tone: 'negative',
        },
      ],
      historicalComparison:
        'In 1919, keeping all major delegations at the table required painful compromises—often at the expense of colonial petitions and long-term economic stability.',
    };
  }

  private buildRatificationVerdict(): RatificationVerdict {
    const series = this.computeProjectionSeries();
    const y1924 = series[1];
    const y1929 = series[2];
    const y1934 = series[3];
    const y1939 = series[4];
    const score = this.computeLiveScore();

    let grade: RatificationVerdict['grade'] = 'C';
    let title = 'Fragile Interwar Armistice';
    let summary =
      'Your treaty held the Paris delegations together, but lingering economic and border grievances leave Europe vulnerable by the late 1930s.';

    if (score >= 760 && y1939.resentment <= 38) {
      grade = 'S';
      title = 'Durable Concert of Nations';
      summary =
        'A landmark diplomatic achievement: balanced reconstruction, credible collective security, and meaningful mandate reforms keep Europe and colonized regions on a peaceful trajectory through 1939.';
    } else if (score >= 660 && y1939.resentment <= 48) {
      grade = 'A';
      title = 'Resilient Postwar Order';
      summary =
        'Pragmatic compromises preserve economic recovery and democratic institutions. While regional tensions surface in the 1930s, the League mediates them without continental war.';
    } else if (score >= 560) {
      grade = 'B';
      title = 'Uneasy Twenty-Year Truce';
      summary =
        'The conference avoided collapse and stabilized the 1920s, yet unresolved grievances test the League of Nations severely as the 1930s unfold.';
    } else if (score >= 450) {
      grade = 'C';
      title = 'Fragile Interwar Armistice';
      summary =
        'Harsh trade-offs placated immediate demands in 1919, but economic strain and rising revisionism erode democratic resilience by 1934.';
    } else {
      grade = 'D';
      title = 'The Road to 1939';
      summary =
        'Punitive terms and unaddressed petitions fuel severe revisionist resentment. Just as critics warned in 1919, this settlement proves to be a twenty-year armistice rather than a lasting peace.';
    }

    const milestones: TimelineMilestone[] = [
      {
        year: 1924,
        headline: y1924.economic >= 55 ? 'Postwar Credit Stabilizes' : 'Currency & Debt Strain',
        detail:
          y1924.economic >= 55
            ? 'Calibrated reconstruction terms allow European trade and industry to recover steadily.'
            : 'Heavy reparation schedules and trade barriers trigger inflation and political polarization.',
        tone: y1924.economic >= 55 ? 'positive' : 'negative',
      },
      {
        year: 1929,
        headline: y1929.democratic >= 56 ? 'League Weathers Global Slump' : 'Depression Tests Fragile Republics',
        detail:
          y1929.democratic >= 56
            ? 'Cross-border trade compacts and democratic safeguards blunt the shock of 1929.'
            : 'Global financial contraction undermines centrist coalitions and empowers nationalist movements.',
        tone: y1929.democratic >= 56 ? 'positive' : y1929.democratic >= 44 ? 'mixed' : 'negative',
      },
      {
        year: 1934,
        headline: y1934.resentment <= 45 ? 'Collective Security Holds' : 'Revisionist Rearmament',
        detail:
          y1934.resentment <= 45
            ? 'Binding arbitration and mandate oversight keep border disputes at the negotiating table.'
            : 'Revisionist factions exploit border and reparation grievances to challenge the 1919 settlement.',
        tone: y1934.resentment <= 45 ? 'positive' : 'negative',
      },
      {
        year: 1939,
        headline: y1939.resentment <= 42 ? 'Peace Preserved at Twenty Years' : 'Twenty-Year Reckoning',
        detail:
          y1939.resentment <= 42
            ? `Economic Stability (${y1939.economic}%), Democratic Resilience (${y1939.democratic}%), and contained Resentment (${y1939.resentment}%) avert continental war.`
            : `High Revisionist Resentment (${y1939.resentment}%) collides with strained institutions (${y1939.democratic}%), bringing Europe to the brink.`,
        tone: y1939.resentment <= 42 ? 'positive' : y1939.resentment <= 58 ? 'mixed' : 'negative',
      },
    ];

    const historicalComparison =
      'Historically, the 1919 Treaty of Versailles imposed Article 231 war guilt, heavy reparations, Rhineland demilitarization, and imperial mandates while excluding defeated powers from the early League—contributing to severe interwar instability.';

    return {
      grade,
      title,
      summary,
      finalScore: score,
      milestones,
      historicalComparison,
    };
  }
}
